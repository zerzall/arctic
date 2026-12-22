"""Grows locks of hair over a painted hair shell, along the way its strands are combed."""

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.spatial import cKDTree

SIDE, BAND, LANES = 768, 256, 6  # the shell's picture, the strip of locks below it, and how many kinds of lock


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def lock_picture(rng, curly):
    """Six locks lying side by side, root at the left: many fine strands that run out one by one."""
    big, high = 3, BAND // LANES
    light, clear = Image.new("L", (SIDE * big, BAND * big), 150), Image.new("L", (SIDE * big, BAND * big), 0)
    paint, cut = ImageDraw.Draw(light), ImageDraw.Draw(clear)
    t = np.linspace(0, 1, 40)
    for lane in range(LANES):
        middle = (lane + 0.5) * high
        for _ in range(20 if curly else 24):
            start, end = rng.uniform(0, 0.12), rng.uniform(0.55, 0.99)
            off, wave = rng.uniform(-0.36, 0.36), rng.uniform(0, 6.28)
            if curly:
                y = off * (1 - 0.2 * t) + 0.13 * np.sin(t * rng.uniform(16, 30) + wave)
            else:
                y = off * (1 - 0.55 * t ** 1.5) + 0.045 * np.sin(t * rng.uniform(3, 6) + wave)
            x = start + (end - start) * t
            line = [(a * SIDE * big, (middle + b * high) * big) for a, b in zip(x, np.clip(y, -0.44, 0.44))]
            tone, wide = int(rng.uniform(115, 255)), rng.uniform(0.8, 1.6)
            for i in range(len(line) - 1):
                w = max(1, round(big * wide * min(1, 2.4 * (1 - t[i]) + 0.25)))
                dim = int(tone * (0.62 + 0.38 * min(1, t[i] * 3)))
                paint.line(line[i:i + 2], fill=dim, width=w)
                cut.line(line[i:i + 2], fill=255, width=w)
    light, clear = (np.asarray(p.resize((SIDE, BAND), Image.LANCZOS), dtype=np.float32) for p in (light, clear))
    return np.dstack([light, light, light, clear]).clip(0, 255).astype("u1")


def combed(picture):
    """At each point of the shell's picture, the way its strands run (x, y) and how sure that is."""
    grey = ndimage.gaussian_filter(np.asarray(picture.convert("L"), dtype=np.float32) / 255, 1.2)
    gy, gx = np.gradient(grey)
    xx, yy, xy = (ndimage.gaussian_filter(g, 13) for g in (gx * gx, gy * gy, gx * gy))
    angle = 0.5 * np.arctan2(2 * xy, xx - yy) + np.pi / 2
    sure = np.hypot(xx - yy, 2 * xy) / np.maximum(xx + yy, 1e-7)
    return np.dstack([np.cos(angle), np.sin(angle), sure])


def grow(part, picture, rng, centre, way="down", count=800, length=0.05, width=0.015, lift=0.006, past=0.45):
    """Return (picture, positions, normals, uvs, weights, triangles) of the shell with its locks.

    `way`: down from the crown, back from the brow, or out in curls. `past`: how freely locks run on beyond the shell.
    """
    picture = picture.convert("RGBA").resize((SIDE, SIDE), Image.LANCZOS)
    curly = way == "out"
    sheet = Image.fromarray(np.vstack([np.asarray(picture), lock_picture(rng, curly)]), "RGBA")
    seen = np.asarray(picture)[..., 3] / 255.0
    comb = combed(picture)

    tris = np.array([(f[0], f[k], f[k + 1]) for f in part["faces"] for k in range(1, len(f) - 1)])
    maps = np.array([(f[0], f[k], f[k + 1]) for f in part["face_uvs"] for k in range(1, len(f) - 1)])
    p, uv = part["pos"][tris], part["uvs"][maps] * [1, -1] + [0, 1]
    cross = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
    size = np.linalg.norm(cross, axis=1)
    pick = rng.choice(len(tris), 24000, p=size / size.sum())
    b = np.sort(rng.random((len(pick), 2)), axis=1)
    b = np.stack([b[:, 0], b[:, 1] - b[:, 0], 1 - b[:, 1]], axis=1)
    at, here = np.einsum("ij,ijk->ik", b, p[pick]), np.einsum("ij,ijk->ik", b, uv[pick])
    # Texture directions become directions on the head.
    e1, e2 = p[pick, 1] - p[pick, 0], p[pick, 2] - p[pick, 0]
    d1, d2 = uv[pick, 1] - uv[pick, 0], uv[pick, 2] - uv[pick, 0]
    det = d1[:, 0] * d2[:, 1] - d1[:, 1] * d2[:, 0]
    col = np.clip((here[:, 0] * SIDE).astype(int), 0, SIDE - 1)
    row = np.clip((here[:, 1] * SIDE).astype(int), 0, SIDE - 1)
    outward = unit(at - centre)
    normal = unit(cross[pick])
    normal *= np.sign((normal * outward).sum(axis=1, keepdims=True) + 1e-9)
    good = (np.abs(det) > 1e-9) & (seen[row, col] > 0.6) & ((normal * outward).sum(axis=1) > 0.35)
    at, normal, outward, e1, e2, d1, d2, det, col, row, pick = (a[good] for a in (at, normal, outward, e1, e2, d1, d2, det, col, row, pick))
    if curly:  # this shell has several layers: curls grow from the outermost
        far = np.linalg.norm(at - centre, axis=1)
        top = far > far[cKDTree(outward).query(outward, 60)[1]].max(axis=1) - 0.006
        at, normal, outward, e1, e2, d1, d2, det, col, row, pick = (a[top] for a in (at, normal, outward, e1, e2, d1, d2, det, col, row, pick))
    run = comb[row, col]
    s = (run[:, 0] * d2[:, 1] - run[:, 1] * d2[:, 0]) / det
    t = (run[:, 1] * d1[:, 0] - run[:, 0] * d1[:, 1]) / det
    flow = unit(e1 * s[:, None] + e2 * t[:, None])
    # Which end is the root: hair falls away from the crown, or is drawn back from the brow.
    wish = np.array([0, -0.25, -1.0]) + 0 * at if way == "back" else (at - (centre + [0, 0.09, -0.035])) * [1, 1, 1] + [0, -0.03, 0]
    wish = unit(wish - normal * (wish * normal).sum(axis=1, keepdims=True))
    agree = (flow * wish).sum(axis=1, keepdims=True)
    flow = unit(flow * np.sign(agree + 1e-9) * run[:, 2:] * np.abs(agree) + wish * 0.35)
    tree = cKDTree(at)
    for _ in range(2):
        near = tree.query(at, 24)[1]
        flow, normal = unit(flow[near].mean(axis=1)), unit(normal[near].mean(axis=1))

    # Roots spread evenly: take points in a random order and leave out those too close to one taken before.
    roots = []
    area = size.sum() / 2 * len(at) / 24000
    gap = 0.72 * np.sqrt(area / count)
    free = np.ones(len(at), dtype=bool)
    for i in rng.permutation(len(at)):
        if free[i]:
            roots.append(i)
            free[tree.query_ball_point(at[i], gap)] = False
    corners = part["pos"]
    owner = cKDTree(corners)
    pos, nrm, tex, own, faces = [], [], [], [], []
    steps = 4
    for i in roots:
        long, lane, base = length * rng.uniform(0.7, 1.25), int(rng.integers(LANES)), len(pos)
        half = width * rng.uniform(0.75, 1.2) / 2
        up, along = normal[i], unit(flow[i] + 0.12 * rng.normal(size=3))
        if curly:
            # Curls lean over every way, mostly upwards: one that points at the eye is seen edge-on, as nothing.
            lean = rng.normal(size=3) + [0, 0.9, 0]
            along = unit(unit(lean - up * (lean @ up)) + up * rng.uniform(0.25, 0.9))
        spot = at[i] - along * (0 if curly else 0.12 * long) + up * 0.0015
        high, rest = lift * rng.uniform(0.4, 1.3), 1.0
        for k in range(steps + 1):
            f = k / steps
            side = unit(np.cross(along, up)) if not curly else unit(np.cross(along, up))
            for q in (-1, 1):
                pos.append(spot + side * half * q * (1 - 0.35 * f))
                nrm.append(unit(up + side * q * 0.35))
                tex.append(((0.004 + 0.992 * f), (SIDE + (lane + 0.5 + q * 0.47) * BAND / LANES) / (SIDE + BAND)))
                own.append(owner.query(spot)[1])
            if k:
                a = base + k * 2
                faces += [(a - 2, a - 1, a + 1), (a - 2, a + 1, a)]
            spot = spot + along * long * rest / steps
            if curly:
                along = unit(along + 0.3 * rng.normal(size=3))
                continue
            gone, j = tree.query(spot)
            if gone < 0.012:  # lies on the hair below it, a little higher towards its tip
                up, along = normal[j], unit(along * 0.5 + flow[j] * 0.5)
                spot = spot + up * (((at[j] - spot) * up).sum() + 0.0015 + high * (f + 1 / steps))
            else:
                along, rest = unit(along + [0, -0.18, 0]), past
    return sheet, np.array(pos), np.array(nrm), np.array(tex), part["weights"][own], np.array(faces)
