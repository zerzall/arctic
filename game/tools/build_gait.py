"""Turns recorded walks and runs into the loops in js/gait.js.

    python3 tools/build_gait.py        # needs numpy, scipy and h5py; fetches 480 MB the first time

The recordings are from mocap.cs.cmu.edu (free to copy, change and share), as
fitted to a skeleton by DeepMind for their dm_control package. Every step of a
set of walks is averaged into one clean stride, evened out between left and
right, and kept as a few waves for each joint. The same numbers fit any body:
lengths are in legs, turns are measured from standing straight with arms down.
"""
import hashlib
import json
import os
import pathlib
import urllib.request

import h5py
import numpy as np
from scipy.spatial.transform import Rotation as R

URL = "https://storage.googleapis.com/dm_control/cmu_2020_dfe3e9e0.h5"
SHA256 = "dfe3e9e0b08d32960bdafbf89e541339ca8908a9a5e7f4a2c986362890d72863"
CACHE = pathlib.Path(os.environ.get("MOCAP_CACHE", pathlib.Path.home() / ".cache" / "starbough" / "mocap"))
OUT = pathlib.Path(__file__).resolve().parent.parent / "js" / "gait.js"

CLIPS = {  # slowest first; the first number is the performer
    "walk": ["007_01", "007_02", "007_03", "007_06", "007_07", "007_08"],
    "brisk": ["007_09", "007_10", "007_11"],
    "jog": [f"016_{i}" for i in range(35, 40)],
    "run": [f"009_{i:02d}" for i in range(1, 12)],
}
BODIES = """root lfemur ltibia lfoot ltoes rhip rfemur rtibia rfoot rtoes lowerback upperback thorax lowerneck upperneck head crown
    lclavicle lhumerus lradius lwrist lhand lfingers lthumb rclavicle rhumerus rradius rwrist rhand rfingers rthumb""".split()
AT = {name: i for i, name in enumerate(BODIES)}
CENTRE = {"root", "rhip", "lowerback", "upperback", "thorax", "lowerneck", "upperneck", "head", "crown"}
OTHER = [i if n in CENTRE else AT[("r" if n[0] == "l" else "l") + n[1:]] for i, n in enumerate(BODIES)]
FLIP = np.diag([-1.0, 1, 1])
UP = R.from_euler("x", -90, degrees=True)  # the recordings have z up
DT, N, WAVES = 0.03, 96, 9


def recordings():
    path = CACHE / "cmu_2020.h5"
    if not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(URL, path)
        if hashlib.sha256(path.read_bytes()).hexdigest() != SHA256:
            path.unlink()
            raise SystemExit("the recordings did not arrive whole; try again")
    return h5py.File(path, "r")


def load(file, clip):
    g = file[f"CMU_{clip}/walkers/walker_0"]
    pos = g["body_positions"][()].T.reshape(-1, 3)
    quat = g["body_quaternions"][()].T.reshape(-1, 4)[:, [1, 2, 3, 0]]
    pos = UP.apply(pos).reshape(-1, 31, 3)
    # Bodies were enlarged to fit the skeleton, but not the distances they covered: back to life size.
    across = pos[:, :1] * [1, 0, 1]
    pos = (pos - across) / g["scaling/subtree_0"].attrs["size_factor"] + across
    return pos, (UP * R.from_quat(quat)).as_matrix().reshape(-1, 31, 3, 3)


def nearest_turns(m):
    u, _, v = np.linalg.svd(m)
    return u @ v


def strides(pos, rot):
    """Every full stride, facing +z, from the furthest reach of one foot to the next."""
    way = pos[-3, 0] - pos[3, 0]
    ahead = R.from_euler("y", -np.arctan2(way[0], way[2])).as_matrix()
    pos, rot = pos @ ahead.T, ahead @ rot
    for mine, yours in (("lfoot", "rfoot"), ("rfoot", "lfoot")):
        z = pos[:, AT[mine], 2] - pos[:, AT[yours], 2]
        peaks = [i for i in range(1, len(z) - 1) if z[i - 1] < z[i] >= z[i + 1] and z[i] > 0.25 * z.max() + 0.05]
        peaks = [i + (z[i - 1] - z[i + 1]) / (2 * (z[i - 1] - 2 * z[i] + z[i + 1])) for i in peaks]
        for a, b in zip(peaks, peaks[1:]):
            if not 0.5 < (b - a) * DT < 1.6:
                continue
            part = np.arange(N + 1) / N
            t = np.minimum(a + (b - a) * part, len(pos) - 1.001)
            i = t.astype(int)
            f = (t - i)[:, None, None]
            p = pos[i] * (1 - f) + pos[i + 1] * f
            r = rot[i] * (1 - f[..., None]) + rot[i + 1] * f[..., None]
            start, end = p[0, 0, [0, 2]].copy(), p[-1, 0, [0, 2]].copy()
            p[:, :, [0, 2]] -= (start + (end - start) * part[:, None])[:, None]
            # No two strides are quite alike: share out the difference, so that the end meets the beginning.
            p = (p - (p[-1] - p[0]) * part[:, None, None])[:-1]
            r = nearest_turns((r - (r[-1] - r[0]) * part[:, None, None, None])[:-1])
            if mine == "rfoot":
                p, r = p[:, OTHER] @ FLIP, FLIP @ r[:, OTHER] @ FLIP
            yield p, r, (b - a) * DT, end[1] - start[1]


def average(file, clips):
    every = [s for c in clips for s in strides(*load(file, c))]
    for p, *_ in every:
        p[:, :, [0, 2]] -= p[:, 0].mean(0)[[0, 2]]
    pos, rot = np.mean([s[0] for s in every], 0), np.mean([s[1] for s in every], 0)
    # The left half of the stride should mirror the right.
    pos = (pos + np.roll(pos[:, OTHER] @ FLIP, N // 2, 0)) / 2
    rot = nearest_turns(rot + np.roll(FLIP @ rot[:, OTHER] @ FLIP, N // 2, 0))
    time, length = (float(np.mean([s[k] for s in every])) for k in (2, 3))
    return pos, rot, time, length, len(every)


def degrees(m):
    return R.from_matrix(m).as_rotvec(degrees=True)


def waves(x):
    f = np.fft.rfft(x) / N
    return np.r_[f[0].real, *[(2 * f[k].real, -2 * f[k].imag) for k in range(1, WAVES + 1)]]


def describe(file, name, clips):
    pos, rot, time, length, count = average(file, clips)
    at, turn = (lambda b: pos[:, AT[b]]), (lambda b: rot[:, AT[b]])
    bone = lambda a, b: float(np.linalg.norm(at(a) - at(b), axis=1).mean())
    leg = bone("lfemur", "ltibia") + bone("ltibia", "lfoot")
    out = {}

    # When is the left foot on the ground, and when does its weight move from heel to toe?
    ankle, ball = at("lfoot"), at("ltoes")
    speed = length / N
    still = lambda q: np.hypot((np.roll(q[:, 2], -1) - np.roll(q[:, 2], 1)) / 2 + speed, (np.roll(q[:, 1], -1) - np.roll(q[:, 1], 1)) / 2) / speed
    held = np.minimum(still(ankle), still(ball)) < 0.35
    on = [i for i in range(N) if held[i] and held[(i + 1) % N]]
    on = [i for i in on if i < 0.75 * N]
    lifting = next(i for i in range(on[0] + N // 10, N) if still(ankle)[i] > 0.3)
    flat = slice(on[0] + (lifting - on[0]) // 2 - 3, on[0] + (lifting - on[0]) // 2 + 4)

    floor = ankle[flat, 1].mean()  # how high an ankle is above the ground
    middle = (at("lfemur") + at("rfemur")) / 2
    for axis, k in (("x", 0), ("y", 1), ("z", 2)):
        out["hip" + axis] = (middle[:, k] - (floor if k == 1 else middle[:, k].mean() if k == 0 else 0)) / leg
        out["foot" + axis] = (ankle[:, k] - (floor if k == 1 else 0)) / leg

    lean = {}
    for part, bodies in (("pelvis", ["root"]), ("spine", ["lowerback"]), ("chest", ["upperback"]), ("upper", ["thorax"]), ("head", ["head"])):
        d = np.mean([degrees(turn(b)) for b in bodies], 0)
        lean[part] = float(d[:, 0].mean())
        for k in range(3):
            out[part + "xyz"[k]] = d[:, k] - d[:, k].mean()

    upright = R.from_euler("x", 90, degrees=True).as_matrix()
    foot = turn("lfoot") @ upright
    rest = R.from_matrix(foot[flat]).mean().as_euler("YXZ")
    level = R.from_matrix(R.from_euler("Y", rest[0]).as_matrix().T @ R.from_matrix(foot[flat]).mean().as_matrix()).inv().as_matrix()
    for k, v in enumerate(degrees(foot @ level).T):
        out["sole" + "xyz"[k]] = v
    knee = turn("lfemur") @ np.array([0, 0, 1.0])
    out["knee"] = np.degrees(np.arctan2(knee[:, 0], knee[:, 2]))

    front = R.from_euler("y", 180, degrees=True).as_matrix()  # the recorded arm bones face backwards
    for k, v in enumerate(degrees(turn("lhumerus") @ front).T):
        out["arm" + "xyz"[k]] = v
    upper, fore = (turn(b) @ np.array([0, -1.0, 0]) for b in ("lhumerus", "lradius"))
    out["elbow"] = np.degrees(np.arccos(np.clip((upper * fore).sum(1), -1, 1)))
    shrug = degrees(np.swapaxes(turn("thorax"), 1, 2) @ turn("lclavicle"))
    for k in (1, 2):
        out["shoulder" + "xyz"[k]] = shrug[:, k] - shrug[:, k].mean()

    print(f"{name:6}{count:3d} strides  {length / time:.2f} m/s  stride {length:.2f} m  foot down {on[0] / N:.2f} to {on[-1] / N:.2f}, "
          f"heel up {lifting / N:.2f}  lean {lean['upper']:.0f}  hips {np.ptp(out['pelvisz']):.0f} deg")
    return {
        "name": name, "speed": round(length / time, 3), "length": round(length / leg, 4), "leg": round(leg, 4),
        "down": round(on[0] / N, 3), "heel": round(lifting / N, 3), "up": round((on[-1] + 1) / N, 3),
        "lean": {k: round(v, 1) for k, v in lean.items()},
        "waves": {k: [round(float(x), 4 if k[:-1] in ("hip", "foot") else 2) for x in waves(v)] for k, v in out.items()},
    }


if __name__ == "__main__":
    file = recordings()
    gaits = [describe(file, name, clips) for name, clips in CLIPS.items()]
    lines = ",\n".join(json.dumps(g, separators=(",", ":")).replace('"waves":{', '"waves":{\n    ').replace("],", "],\n    ") for g in gaits)
    OUT.write_text("// Made by tools/build_gait.py from recordings of people walking and running (mocap.cs.cmu.edu).\n"
                   "// Each list is a mean, then a cosine and a sine for every wave of one stride.\n"
                   f"export const GAITS = [\n{lines}\n];\n")
    print(OUT.name, OUT.stat().st_size // 1024, "KB")
