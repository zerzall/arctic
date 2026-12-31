#!/usr/bin/env python3
"""Build the heroine, Tamsin Vale, as a skinned GLB.

Body, face parts, base hair and shoes come from CC0 MakeHuman data. Her face
shape, colouring, clothes and skeleton layout are defined here. She wears the Canopy Dress
(tools/canopy.py, tools/boots.py); `--outfit sport` puts her back in tee, sweatpants and
trainers, `--outfit dress` in the white dress, pearls and boots.

    python3 game/tools/build_heroine.py [--cache DIR] [--out game/assets/heroine.glb]
"""

import argparse
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from arms import Arms
from fine import Neck, in_socket, rounded, sharper, sharper_arms
from boots import make_boots as make_leg_boots, make_leg_socks
from canopy import covered as under_canopy, make_canopy
from glbwrite import Glb
import ears
import features
import hair
from hair import make_hair
import lips
import portrait
from meshops import catmull_clark, hull, icosphere, nearest, ray_to_hull, ribbon, split_by_uv, tube, vertex_normals
from mhdata import Targets, fetch, load_pack
from sweats import BAND, END, TOP, make_sweats
from trainers import Trainers

GAME = Path(__file__).resolve().parents[1]
SCALE = 0.1  # MakeHuman units are decimetres
RNG = np.random.default_rng(7)

# How she looks. Weights are blends of MakeHuman's shape targets.
SHAPE = {
    "macrodetails/universal-female-young-averagemuscle-averageweight": 0.65,
    "macrodetails/universal-female-young-averagemuscle-minweight": 0.35,
    "macrodetails/caucasian-female-young": 1.0,
    "macrodetails/proportions/female-young-averagemuscle-averageweight-idealproportions": 0.65,
    # A runner's frame: shoulders wide at the bone, everything on them slim. In the reference pictures
    # they are about 1.8 times as wide as her hair.
    "torso/torso-scale-horiz-decr": 0.12,
    "torso/torso-vshape-incr": 0.3,
    "torso/torso-muscle-dorsi-decr": 0.2,
    "stomach/stomach-tone-incr": 0.8,
    "stomach/stomach-pregnant-decr": 0.8,
    "neck/neck-scale-horiz-decr": 0.55,
    "neck/neck-scale-vert-incr": 0.2,
    "armslegs/%-upperarm-shoulder-muscle-decr": 1.0,
    # Slim, toned arms: full enough at the back to carry a soft curve down to the elbow (see `toned_arms`).
    "armslegs/%-upperarm-muscle-incr": 0.12,
    "armslegs/%-upperarm-fat-decr": 0.42,
    "armslegs/%-upperarm-scale-horiz-decr": 0.12,
    "armslegs/%-lowerarm-fat-decr": 0.4,
    "armslegs/%-lowerarm-scale-horiz-decr": 0.05,
    "armslegs/l-hand-scale-decr": 0.25,
    "armslegs/r-hand-scale-decr": 0.25,
    # Long, slim legs: narrow at the ankle and the knee, with the soft curve of a runner's calf.
    "armslegs/%-lowerleg-muscle-decr": 0.15,
    "armslegs/%-lowerleg-fat-decr": 0.6,
    "armslegs/%-lowerleg-scale-horiz-decr": 0.25,
    "armslegs/%-lowerleg-scale-depth-decr": 0.1,
    "armslegs/%-upperleg-fat-decr": 0.45,
    "armslegs/%-upperleg-scale-horiz-decr": 0.15,
    "ears/%-ear-wing-decr": 0.7,
}

# Her face: MakeHuman weights solved from landmarks measured in the reference
# pictures, and the skin painted to match them. `%` and `$` stand for both sides.
FACE = Path(__file__).resolve().parent / "face"
LIKENESS = json.loads((FACE / "shape.json").read_text())
SHAPE |= LIKENESS["shape"] | LIKENESS["expression"]
LIDS = "expression/units/caucasian/eye-$-closure"
# What a face can do, as blends of MakeHuman's expression units.
UNIT = "expression/units/caucasian/"
EXPRESSIONS = {
    "open": {UNIT + "mouth-open": 1.0},
    "smile": {UNIT + "mouth-corner-puller": 0.62, UNIT + "mouth-retraction": 0.35, UNIT + "eye-$-slit": 0.16},  # wide rather than curled, and her eyes smile too
    "round": {UNIT + "mouth-pursing": 0.6, UNIT + "mouth-protusion": 0.5},
    "brows": {UNIT + "eyebrows-$-up": 1.0},
}
FACE_UV = (0.636, 0.999, 0.144, 0.823)  # where the head sits in the body's texture layout
SKIN_TONE = (211, 167, 149)  # the skin in the photographs, and Aurelia's; Tamsin's own is portrait.BASE
HOOP = 0.0062  # half as wide as the rings in her ears
# What is painted on her face (portrait.py): the colour of her skin, her brows (the darkest and the palest of their hairs, how strong they are, and the shade `under` them),
# the line along her upper lashes, the fold above it, the cool `band` between them and the `dusk` towards her temples; how long her upper lashes are, how much red lies on her cheekbones.
MAKEUP = {"tone": (1.0, 1.0, 1.0), "brows": (66, 52, 46), "pale": (119, 98, 86), "ink": 0.66, "under": 0.7, "line": 0.62, "crease": 0.62, "band": 0.88, "dusk": 0.72, "blush": 0.04, "lashes": 0.66}


def softened(b, rounds=16, chin=1.0):
    """Her jaw, chin and lower cheeks smoothed over a little, so that no corner shows; lips, nose, ears and neck stay, and so does the chin's depth. `chin`: how much longer it gets (mm)."""
    p = b.pos * 1000 - [0, 1400, 0]
    x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]
    n, f = len(p), b.faces
    pairs = np.unique(np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 3]], f[:, [3, 0]]]), axis=1), axis=0)
    ends, others = np.r_[pairs[:, 0], pairs[:, 1]], np.r_[pairs[:, 1], pairs[:, 0]]
    many = np.maximum(np.bincount(ends, minlength=n), 1)[:, None]
    lips = np.exp(-(np.maximum(np.hypot(x / 27, (y - 56) / 17) - 1, 0) / 0.25) ** 2)
    head = smooth(b.share("head"), 0.35, 0.8) * b.used
    k = 0.5 * smooth(y, 92, 72) * smooth(z, 38, 58) * (1 - lips) * (1 - smooth(y, 58, 66) * smooth(x, 30, 22)) * head * smooth(b.normals[:, 1], -0.97, -0.75)
    q = p.copy()
    for _ in range(rounds):
        near = np.stack([np.bincount(ends, q[others, axis], minlength=n) for axis in range(3)], axis=1) / many
        q += k[:, None] * (near - q)
    move = q - p
    move[:, 2] *= 1 - 0.8 * np.exp(-(x / 16) ** 2) * smooth(z, 95, 115)
    move[:, 1] -= chin * np.exp(-(x / 24) ** 2) * smooth(y, 34, 16) * smooth(z, 60, 84) * head
    return b.pos + move / 1000


def skeleton_spec():
    """(name, parent, MakeHuman bone whose head is the joint, bones merged into it)."""
    face = ["head", "jaw", "eye.", "oculi", "orbicularis", "oris", "levator", "temporalis",
            "tongue", "special", "risorius"]
    spec = [
        ("hips", None, "root", ["root", "pelvis."]),
        ("spine", "hips", "spine05", ["spine05", "spine04"]),
        ("chest", "spine", "spine03", ["spine03", "spine02"]),
        ("upperChest", "chest", "spine01", ["spine01", "breast."]),
        ("neck", "upperChest", "neck01", ["neck0"]),
        ("head", "neck", "head", face),
    ]
    for s in "LR":
        spec += [
            (f"clavicle.{s}", "upperChest", f"clavicle.{s}", [f"clavicle.{s}", f"shoulder01.{s}"]),
            (f"upperArm.{s}", f"clavicle.{s}", f"upperarm01.{s}", [f"upperarm01.{s}", f"upperarm02.{s}"]),
            (f"foreArm.{s}", f"upperArm.{s}", f"lowerarm01.{s}", [f"lowerarm01.{s}", f"lowerarm02.{s}"]),
            (f"hand.{s}", f"foreArm.{s}", f"wrist.{s}",
             [f"wrist.{s}"] + [f"metacarpal{i}.{s}" for i in range(1, 5)]),
        ]
        for f in range(1, 6):
            for seg in range(1, 4):
                parent = f"hand.{s}" if seg == 1 else f"finger{f}-{seg - 1}.{s}"
                spec.append((f"finger{f}-{seg}.{s}", parent, f"finger{f}-{seg}.{s}", [f"finger{f}-{seg}.{s}"]))
        spec += [
            (f"thigh.{s}", "hips", f"upperleg01.{s}", [f"upperleg01.{s}", f"upperleg02.{s}"]),
            (f"shin.{s}", f"thigh.{s}", f"lowerleg01.{s}", [f"lowerleg01.{s}", f"lowerleg02.{s}"]),
            (f"foot.{s}", f"shin.{s}", f"foot.{s}", [f"foot.{s}"]),
            (f"toe.{s}", f"foot.{s}", f"toe2-1.{s}", [f"toe{i}-{j}.{s}" for i in range(1, 6) for j in range(1, 4)]),
        ]
    return spec


EXPRESSIVE = ("lashes", "brows", "teeth", "tongue")  # face parts that move with the skin


def both_sides(name):
    if "%" in name:
        return [name.replace("%", s) for s in "lr"]
    if "$" in name:
        return [name.replace("$", s) for s in ("left", "right")]
    return [name]


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def raised_eyes(positions, floor, ball):
    """How far up each point goes (MakeHuman units): Tamsin's irises lie two millimetres higher between the corners of her eyes than the source head's,
    and her lids are not so far apart, the upper ones a little heavy; the corners, the folds and her brows stay. `ball`: the points of her eyeballs, which move whole."""
    x, y, z = np.abs(positions[:, 0]) * 100, (positions[:, 1] - floor - 14) * 100, positions[:, 2] * 100
    up = np.interp(y, [109.5, 118.6], [2.4, 0.6]) * smooth(y, 99, 108) * smooth(y, 126.5, 118.8) * smooth(np.abs(x - 29), 13.2, 5.5) * smooth(z, 85, 98)
    up[ball] = 1.95
    return up / 100


def fill_cheeks(points):
    """Between cheekbone and ear lies a shallow dent, whose edge stood out like a ridge from in front: it is filled by a millimetre and a half."""
    x, y, z = np.abs(points[:, 0]), points[:, 1], points[:, 2]
    out = points.copy()
    out[:, 0] += np.sign(points[:, 0]) * 0.0016 * smooth(x, 0.045, 0.056) * np.exp(-(((z - 0.08) / 0.0125) ** 2)) * np.exp(-(((y - 1.492) / 0.032) ** 2))
    return out


def toned_arms(b):
    """The muscles of slim, trained arms, a few millimetres each: the triceps' long curve at the back, the biceps in front, the hollow under
    the shoulder's cap, the forearm's swell below the elbow; and a wrist that is not a stick."""
    joint, out = {n: b.joints[i] for i, n in enumerate(b.names)}, b.pos.copy()
    for side in "LR":
        a, e, w = (joint[f"{n}.{side}"] for n in ("upperArm", "foreArm", "hand"))
        own = smooth(b.share(f"upperArm.{side}", f"foreArm.{side}", f"hand.{side}"), 0.35, 0.9)
        for p, q, lumps in (
            # along the bone, how long it is above and below, towards the front, towards the outside, how sharp, how high
            (a, e, ((0.46, 0.2, 0.27, -0.88, 0.45, 1.3, 0.0046), (0.6, 0.2, 0.24, -0.8, -0.6, 1.6, 0.002), (0.56, 0.2, 0.2, 1.0, -0.1, 1.6, 0.0022), (0.3, 0.07, 0.09, -0.2, 1.0, 2.0, -0.0014))),
            (e, w, ((0.2, 0.16, 0.24, 0.6, 0.8, 1.4, 0.0022), (0.26, 0.16, 0.26, -0.5, -0.85, 1.4, 0.0016), (0.6, 0.2, 0.2, 0.0, 0.0, 0.0, -0.0008), (0.9, 0.12, 0.12, 0.0, 0.0, 0.0, 0.0006)))):
            long = np.linalg.norm(q - p)
            ax = (q - p) / long
            front = np.array([0, 0, 1.0]) - ax * ax[2]
            front /= np.linalg.norm(front)
            outer = np.cross(ax, front) * (1 if side == "L" else -1)
            outer *= np.sign(outer[1])  # with the arms held out, the outside of an arm looks up
            along = (b.pos - p) @ ax
            off = b.pos - p - along[:, None] * ax
            size = np.linalg.norm(off, axis=1)
            way = off / np.maximum(size, 1e-6)[:, None]
            t = along / long
            for at, above, below, f, o, sharp, high in lumps:
                bell = np.exp(-(((t - at) / np.where(t < at, above, below)) ** 2))
                if sharp:
                    d = front * f + outer * o
                    bell = bell * np.clip(way @ (d / np.linalg.norm(d)), 0, 1) ** sharp
                near = size < 0.075
                out += (way * (high * bell * own * near)[:, None])
    return out


class Body:
    """One person's surface and joints. `fine` smooths the skin once more; `low_brow` is the skull of both heroines, `own_eyes` Tamsin's alone."""

    def __init__(self, assets, shape=SHAPE, fine=True, low_brow=True, own_eyes=False):
        meta, a = load_pack(assets / "base.pack")
        positions = a["positions"].reshape(-1, 3).astype(np.float64).copy()
        targets = Targets(assets / "targets.pack")
        for name, weight in shape.items():
            for one in both_sides(name):
                targets.apply(positions, one, weight)
        moved = {}
        for face, units in ({"blink": {LIDS: 1.15 - shape.get(LIDS, 0)}} | EXPRESSIONS).items():
            moved[face] = positions.copy()
            for name, weight in units.items():
                for one in both_sides(name):
                    targets.apply(moved[face], one, weight)
        # Above the brow the skull is lower than the source head's.
        for p in (positions, *moved.values()) if low_brow else ():
            above = np.clip(p[:, 1] - 7.2, 0, None)
            p[:, 1] -= 0.19 * (above / 0.89) ** 2
        helper = a["regions"] == 255
        if own_eyes:
            up = raised_eyes(positions, positions[~helper, 1].min(), np.unique(load_pack(assets / "proxies/eyes_high-poly.pack")[1]["refs"].astype(np.int64)))
            for p in (positions, *moved.values()):
                p[:, 1] += up
        self.raw_moves = {face: p - positions for face, p in moved.items()}
        self.raw = positions  # MakeHuman units, used to fit hair, eyes and shoes
        quads = a["faceVerts"].reshape(-1, 4).astype(np.int64)
        face_uvs = a["faceUVs"].reshape(-1, 4).astype(np.int64)
        uvs = a["uvs"].reshape(-1, 2).astype(np.float64)
        self.floor = positions[~helper, 1].min()

        spec = skeleton_spec()
        self.names = [s[0] for s in spec]
        self.parents = [self.names.index(s[1]) if s[1] else -1 for s in spec]
        source = {b["name"]: b for b in meta["bones"]}
        metres = self.to_metres(positions)
        self.joints = np.array([metres[meta["joints"][source[s[2]]["head"]]].mean(axis=0) for s in spec])

        owner = np.array([self._owner(bone["name"], spec) for bone in meta["bones"]])
        weights = np.zeros((len(positions), len(spec)))
        rows = np.repeat(np.arange(len(positions)), np.diff(a["wOff"].astype(np.int64)))
        np.add.at(weights, (rows, owner[a["wBone"]]), a["wVal"])
        weights[weights.sum(axis=1) == 0, self.names.index("head")] = 1
        weights /= weights.sum(axis=1, keepdims=True)
        self.base_weights = weights

        lips = np.zeros(len(positions))
        is_lip = np.array([b["name"].startswith("oris") for b in meta["bones"]])
        np.add.at(lips, rows, a["wVal"] * is_lip[a["wBone"]])

        # Smooth the visible surface once: rounder face, ears and shoulders.
        skin_faces = ~helper[quads].any(axis=1)
        if fine:
            points, self.faces, self.face_uvs, self.uvs, (self.weights, self.lips) = catmull_clark(
                metres, quads[skin_faces], face_uvs[skin_faces], uvs, [weights, lips])
            self.moves = {face: catmull_clark(self.to_metres(p), quads[skin_faces], face_uvs[skin_faces], uvs, [])[0] - points
                          for face, p in moved.items()}
        else:
            points, self.faces, self.face_uvs, self.uvs, self.weights, self.lips = (
                metres, quads[skin_faces], face_uvs[skin_faces], uvs, weights, lips)
            self.moves = {face: self.to_metres(p) - points for face, p in moved.items()}
        self.pos = points
        self.original_count = len(metres)
        tris = np.concatenate([self.faces[:, [0, 1, 2]], self.faces[:, [0, 2, 3]]])
        if fine and low_brow:
            self.pos = fill_cheeks(self.pos)
            self.pos = toned_arms(self)
        self.used = np.zeros(len(points), dtype=bool)
        self.used[self.faces] = True
        self.normals = vertex_normals(self.pos, tris)
        if own_eyes:
            self.pos = softened(self)
            self.normals = vertex_normals(self.pos, tris)
        self.quads_before = quads[skin_faces]

    @staticmethod
    def _owner(bone, spec):
        best, size = None, 0
        for index, (_, _, _, sources) in enumerate(spec):
            for prefix in sources:
                exact = bone == prefix
                if (exact or bone.startswith(prefix)) and (len(prefix) + exact) > size:
                    best, size = index, len(prefix) + exact
        if best is None:
            raise ValueError(f"no joint takes the bone {bone}")
        return best

    def to_metres(self, positions):
        out = positions.copy()
        out[:, 1] -= self.floor
        return out * SCALE

    def share(self, *prefixes, weights=None):
        """How strongly each vertex belongs to the joints whose names start so."""
        weights = self.weights if weights is None else weights
        columns = [i for i, n in enumerate(self.names) if n.startswith(prefixes)]
        return weights[:, columns].sum(axis=1)


class Heroine:
    def __init__(self, assets, body=None):
        self.assets = assets
        self.body = body or Body(assets, own_eyes=True)
        self.glb = Glb()
        self.glb.skeleton(self.body.names, self.body.parents, self.body.joints)
        b = self.body
        self.joint = {n: b.joints[i] for i, n in enumerate(b.names)}

    def add(self, name, positions, normals, uvs, weights, tris, material, colours=None, moves=None, along=None):
        """Attach one mesh; keep the four strongest joints per vertex."""
        order = np.argsort(weights, axis=1)[:, ::-1][:, :4]
        top = np.take_along_axis(weights, order, axis=1)
        if weights.shape[1] > 4:  # less the fifth, so that where one joint takes over from another nothing jumps
            top = np.maximum(top - np.sort(weights, axis=1)[:, -5, None], 0)
        top = top / top.sum(axis=1, keepdims=True)
        order[top == 0] = 0
        self.glb.skinned_mesh(name, positions, normals, uvs, tris, order, top, material, colours, moves, along)

    def texture(self, image, fmt="JPEG", name="t"):
        out = io.BytesIO()
        if fmt == "JPEG":
            image.convert("RGB").save(out, "JPEG", quality=91, optimize=True, subsampling=0 if name in ("face", "arm", "neck") else -1)
        else:
            image.save(out, "PNG", optimize=True)
        return self.glb.texture(out.getvalue(), f"image/{fmt.lower()}", name)

    def source(self, filename):
        return Image.open(self.assets / "textures" / filename)

    # -- fitted hair, face parts and shoes -------------------------------------

    def proxy(self, path):
        meta, a = load_pack(self.assets / path)
        refs = a["refs"].reshape(-1, 3).astype(np.int64)
        bary = a["weights"].reshape(-1, 3).astype(np.float64)
        base = self.body.raw
        scale = np.ones(3)
        for axis, entry in enumerate(meta["scale"]):
            if entry:
                scale[axis] = abs(base[int(entry[0]), axis] - base[int(entry[1]), axis]) / entry[2]
        points = (base[refs] * bary[:, :, None]).sum(axis=1) + a["offsets"].reshape(-1, 3) * scale
        moves = {face: (m[refs] * bary[:, :, None]).sum(axis=1) * SCALE for face, m in self.body.raw_moves.items()}
        weights = (self.body.base_weights[refs] * np.clip(bary, 0, None)[:, :, None]).sum(axis=1)
        weights /= weights.sum(axis=1, keepdims=True)
        sizes = a["faceSizes"]
        ends = np.cumsum(sizes)
        return {
            "pos": self.body.to_metres(points),
            "moves": moves,
            "weights": weights,
            "faces": [a["faceVerts"][e - n:e] for n, e in zip(sizes, ends)],
            "face_uvs": [a["faceUVs"][e - n:e] for n, e in zip(sizes, ends)],
            "uvs": a["uvs"].reshape(-1, 2).astype(np.float64),
            "delete": a["deleteVerts"].astype(np.int64),
        }

    def add_proxy(self, name, part, material, inflate=0.0, colour=None):
        faces, face_uvs = part["faces"], part["face_uvs"]
        tris = np.array([(f[0], f[k], f[k + 1]) for f in faces for k in range(1, len(f) - 1)])
        normals = vertex_normals(part["pos"], tris)
        vertex, coords, triangles = split_by_uv(faces, face_uvs, part["uvs"])
        colours = colour(part["pos"])[vertex] if colour else None
        self.add(name, part["pos"][vertex] + normals[vertex] * inflate, normals[vertex],
                 coords, part["weights"][vertex], triangles, material, colours,
                 {face: m[vertex] for face, m in part["moves"].items()} if name in EXPRESSIVE else None)


# -- lashes ------------------------------------------------------------------------

# The upper lid's edge on the fitted lashes, inner corner to outer: against the ball, and at the front of the lid.
LID_BACK = [21, 24, 20, 19, 18, 1, 0, 2, 3, 4, 5, 6, 7]
LID_FRONT = [30, 27, 31, 32, 33, 52, 53, 49, 48, 47, 46, 45, 44]


def upper_lashes(part, much=1.0):
    """New upper lashes in place of the fitted ones: longer, curling up, fanned out towards the temple."""
    faces, face_uvs = part["faces"], part["face_uvs"]
    lower = [k for k, f in enumerate(faces) if part["uvs"][face_uvs[k]][:, 1].max() < 0.4]
    pos, weights, uvs = [part["pos"]], [part["weights"]], [part["uvs"] * [0.5, 0.5]]
    moves = {k: [m] for k, m in part["moves"].items()}
    new_faces, new_uvs = [faces[k] for k in lower], [face_uvs[k] for k in lower]
    count, coords = len(part["pos"]), len(part["uvs"])
    n, m = 30, 7
    for side in (1, -1):
        def pick(i):  # the same point on the other eye
            return i if side > 0 else int(((part["pos"] - part["pos"][i] * [-1, 1, 1]) ** 2).sum(axis=1).argmin())
        back, front = [pick(i) for i in LID_BACK], [pick(i) for i in LID_FRONT]
        root = part["pos"][back] * 0.3 + part["pos"][front] * 0.7
        way = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(root, axis=0), axis=1))])
        s = np.linspace(0, 1, n + 1)
        along = lambda a: np.stack([np.interp(s * way[-1], way, c) for c in a.T], axis=1)
        line, heavy = along(root), along(part["weights"][front])
        for _ in range(3):
            line[1:-1] = line[1:-1] * 0.5 + (line[:-2] + line[2:]) * 0.25
        turn = np.interp(s, [0, 0.3, 0.6, 0.85, 1], [-0.3, 0.12, 0.62, 1.02, 1.25])
        out = np.stack([np.sin(turn) * side, np.zeros(n + 1), np.cos(turn)], axis=1)
        long = np.interp(s, [0, 0.2, 0.55, 0.85, 1], [0.0036, 0.0058, 0.0078, 0.0094, 0.0084])[:, None] * much
        rise = np.interp(s, [0, 0.45, 0.8, 1], [0.56, 0.54, 0.44, 0.34])[:, None]  # those beside her temple lie flatter, so that they draw the line of the lid on
        for j in range(m + 1):
            t = j / m
            pos.append(line + out * long * (0.94 * t - 0.12 * t * t) + np.array([0, 1, 0]) * long * (-0.12 * t + rise * t ** 2))
            weights.append(heavy)
            for k, part_moves in part["moves"].items():
                moves[k].append(along(part_moves[front]) * (1 + 0.45 * t))
            uvs.append(np.stack([s * 0.98 + 0.01, np.full(n + 1, 0.505 + 0.49 * t)], axis=1))
        grid = np.arange(n * m).reshape(m, n) + np.arange(m)[:, None]
        for net, first in ((new_faces, count), (new_uvs, coords)):
            q = np.stack([grid, grid + 1, grid + n + 2, grid + n + 1], axis=-1).reshape(-1, 4) + first
            net += list(q if side > 0 else q[:, ::-1])
        count += (n + 1) * (m + 1)
        coords += (n + 1) * (m + 1)
    return {**part, "pos": np.concatenate(pos), "weights": np.concatenate(weights), "uvs": np.concatenate(uvs),
            "moves": {k: np.concatenate(v) for k, v in moves.items()}, "faces": new_faces, "face_uvs": new_uvs}


def lash_picture(size=1024, line=235, bare=0):
    """The lower lashes in the lower left quarter, few and fine; above them the upper ones, hair by hair, with a dark `line` at the lid that begins `bare` of the way out from her nose."""
    rnd, big, half = np.random.default_rng(23), 3, size // 2
    sheet = Image.new("L", (size * big, half * big))
    pen = ImageDraw.Draw(sheet)
    w, h = size * big, half * big
    hairs = 92
    for i in range(hairs * 2):
        small = i >= hairs
        s = ((i % hairs) + 0.5 + rnd.uniform(-0.4, 0.4)) / hairs
        group = (np.floor(s * hairs / 3.2) + 0.5) * 3.2 / hairs  # they lean together in twos and threes
        long = (rnd.uniform(0.74, 0.99) if not small else rnd.uniform(0.3, 0.62))
        tip = s + (group - s) * 0.5 + rnd.uniform(-0.007, 0.007) + 0.035 * (s - 0.15)
        thick = (4.3 if not small else 3.0) * big * rnd.uniform(0.75, 1.15)
        t = np.linspace(0, 1, 14)
        x = (s + (tip - s) * t ** 1.4 + 0.004 * np.sin(t * np.pi) * rnd.uniform(-1, 1)) * w
        y = h - (0.0 + long * t) * h
        r = thick / 2 * (1 - t) ** 0.7 + 0.5
        pen.polygon(list(zip(x - r, y)) + list(zip(x[::-1] + r[::-1], y[::-1])), fill=255 if not small else 215)
    ink = np.asarray(sheet.resize((size, half), Image.LANCZOS), dtype=np.float32)
    up = 1 - (np.arange(half)[:, None] + 0.5) / half
    thick = 0.05 + 0.1 * smooth((np.arange(size)[None] + 0.5) / size, 0.1, 0.75)
    begins = smooth((np.arange(size)[None] + 0.5) / size, bare * 0.5, bare * 1.6) if bare else 1
    ink = np.maximum(ink * (0.35 + 0.65 * begins), line * begins * (1 - smooth(up, thick, thick * 2.6)))  # the line they grow from, heavier towards the temple
    ends = (np.arange(size)[None] + 0.5) / size
    ink = np.round(ink / 12) * 12 * smooth(ends, 0.0, 0.1) * (1 - smooth(ends, 0.965, 1.0))
    out = np.zeros((size, size, 4), dtype=np.float32)
    out[..., :3] = (44, 32, 26)
    out[:half, :, 3] = ink * 0.96
    # The lower ones, from the rim of the lid down to where the fitted ones ended (both read off their picture).
    rim = np.array([[.399, .139], [.433, .126], [.471, .114], [.519, .114], [.579, .108], [.646, .1], [.721, .103], [.79, .117], [.837, .13], [.874, .143], [.928, .175]])
    tips = np.array([[.394, .122], [.422, .1], [.463, .078], [.513, .058], [.576, .039], [.651, .029], [.731, .029], [.801, .039], [.859, .056], [.917, .078], [.965, .118]])
    fine, scale = Image.new("L", (half * 6, half * 6)), half * 6
    pen, hairs = ImageDraw.Draw(fine), 58
    at = lambda line, s: np.array([np.interp(s, np.linspace(0, 1, len(line)), c) for c in line.T])
    for i in range(hairs * 2):  # one strip for each eye
        other = np.array([-0.039, 0.207]) * (i >= hairs)
        s = np.clip((i % hairs + 0.5 + rnd.uniform(-0.7, 0.7)) / hairs, 0.02, 0.97)
        pair = (np.floor(s * hairs / 3.1) + 0.5) * 3.1 / hairs
        root, tip = at(rim, s), at(tips, np.clip(s + (pair - s) * 0.7 + 0.035 * (s - 0.2) + rnd.uniform(-0.012, 0.012), 0, 1))
        long = rnd.beta(1.6, 1.5) * 0.75 + 0.28
        long *= np.interp(s, [0, 0.25, 0.7, 1], [0.2, 0.34, 0.62, 0.6])
        t = np.linspace(0, 1, 14)[:, None]
        path = other + root + (tip - root) * t * long + np.array([0.022 * (s - 0.12), 0.004]) * t ** 2 * long
        x, y = path[:, 0] * scale, (1 - path[:, 1]) * scale
        r = rnd.uniform(0.5, 0.8) * 3 * (1 - 0.88 * t[:, 0] ** 1.3)
        pen.polygon(list(zip(x - r, y)) + list(zip(x[::-1] + r[::-1], y[::-1])), fill=int(rnd.uniform(90, 190)))
    out[half:, :half, 3] = np.asarray(fine.resize((half, half), Image.LANCZOS), dtype=np.float32) * 0.8
    return Image.fromarray(np.clip(out, 0, 255).astype("u1"), "RGBA")


# -- textures --------------------------------------------------------------------

def noise(size, cells):
    """Soft tileable value noise in 0..1."""
    small = (RNG.random((cells, cells)) * 255).astype("u1")
    wide = np.tile(small, (3, 3))
    image = Image.fromarray(wide).resize((size * 3, size * 3), Image.BICUBIC)
    return np.asarray(image.crop((size, size, size * 2, size * 2)), dtype=np.float32) / 255


def leather(colour, size=512):
    grain = noise(size, 128) * 0.55 + noise(size, 32) * 0.3 + noise(size, 6) * 0.45
    shade = 0.8 + grain * 0.3
    rgb = np.clip(np.array(colour, dtype=np.float32)[None, None, :] * shade[..., None], 0, 255)
    return Image.fromarray(rgb.astype("u1"))


def fabric(colour, size=1024):
    weave = noise(size, 512) * 0.6 + noise(size, 256) * 0.4
    shade = 0.95 + weave * 0.08
    rgb = np.clip(np.array(colour, dtype=np.float32)[None, None, :] * shade[..., None], 0, 255)
    return Image.fromarray(rgb.astype("u1"))


def grey_blue_eyes(image, calm=False):
    data = np.asarray(image.convert("RGBA"), dtype=np.float32).copy()
    rgb = data[..., :3]
    grey = (rgb * np.array([0.3, 0.59, 0.11])).sum(axis=-1, keepdims=True)
    iris = np.clip((rgb.max(axis=-1) - rgb.min(axis=-1) - 25) / 45, 0, 1)[..., None]
    if calm:  # its dark spokes a little softer
        grey = 62 + (grey - 62) * np.where(grey < 62, 0.72, 0.95)
    softer = grey * np.array([1.24, 1.23, 1.25]) if calm else (rgb * 0.02 + grey * 0.98) * np.array([1.24, 1.17, 1.24])
    white = rgb * np.array([0.88, 0.86, 0.85])
    data[..., :3] = softer * iris + white * (1 - iris)
    return Image.fromarray(np.clip(data, 0, 255).astype("u1"), "RGBA")


def her_eyes(image, wide=6.2):
    """Tamsin's irises: a little smaller than the ones that were painted, a muted grey-green with a soft darker rim, as in the pictures of her. `wide`: from the middle to the rim, in millimetres."""
    data = np.asarray(grey_blue_eyes(image, True), dtype=np.float32)
    size, scale, was = len(data), 17.2, 6.9  # dots a millimetre; how wide they were painted
    y, x = np.mgrid[:size, :size].astype(np.float32)
    out = data.copy()
    for cx, cy in ((301, 719), (722, 304.5)):
        r = np.hypot(x - cx, y - cy) / scale
        here = r < 11
        from_ = np.minimum(r, wide * 1.08) * was / wide + np.maximum(r - wide * 1.08, 0)
        from_ += (r - from_) * smooth(r, wide * 1.08, 10.5)
        k = (from_ / np.maximum(r, 1e-6))[here]
        near = read_at(data, cx + (x[here] - cx) * k, cy + (y[here] - cy) * k)
        inner = (1 - smooth(r, wide - 0.35, wide + 0.25))[here][:, None]
        rim = np.exp(-((r - wide + 0.45) / 0.62) ** 2)[here][:, None]
        near[:, :3] *= 1 - 0.16 * rim * inner
        dark = np.clip(64 - near[:, :3], 0, None) * smooth(r, 2.6, 3.4)[here][:, None] * inner  # no black ring, and no black spokes
        near[:, :3] += dark * 0.55
        out[here] = near
    return Image.fromarray(np.clip(out, 0, 255).astype("u1"), "RGBA")


def read_at(picture, x, y):
    """The colours between the dots of a picture."""
    i, j = np.clip(np.floor(y).astype(int), 0, len(picture) - 2), np.clip(np.floor(x).astype(int), 0, picture.shape[1] - 2)
    f, g = (y - i)[:, None], (x - j)[:, None]
    return (picture[i, j] * (1 - g) + picture[i, j + 1] * g) * (1 - f) + (picture[i + 1, j] * (1 - g) + picture[i + 1, j + 1] * g) * f


def paint_mask(body, strength, size, box=None):
    """Rasterise a per-vertex strength into texture space, softly. `box` is a part of that space to fill `size`."""
    mask = Image.new("F", (size, size), 0.0)
    draw = ImageDraw.Draw(mask)
    values = strength[body.faces].mean(axis=1)
    left, right, top, bottom = box or (0, 1, 0, 1)
    for index in np.flatnonzero(values > 0.02):
        points = [((body.uvs[i, 0] - left) / (right - left) * size, (1 - body.uvs[i, 1] - (1 - bottom)) / (bottom - top) * size)
                  for i in body.face_uvs[index]]
        draw.polygon(points, fill=float(values[index]))
    soft = Image.fromarray((np.clip(np.asarray(mask), 0, 1) * 255).astype("u1"))
    return np.asarray(soft.filter(ImageFilter.GaussianBlur(size / 650)), dtype=np.float32)[..., None] / 255


def paint_even(body, strength, size, box=None):
    """As paint_mask, but running evenly from point to point, so that no patches show. Painted at half `size`."""
    half = size // 2
    mask = np.zeros((half, half), dtype=np.float32)
    left, right, top, bottom = box or (0, 1, 0, 1)
    at = np.column_stack([(body.uvs[:, 0] - left) / (right - left), (bottom - body.uvs[:, 1]) / (bottom - top)]) * half - 0.5
    for face, places in zip(body.faces, body.face_uvs):
        if strength[face].max() < 0.004:
            continue
        for k in range(1, len(face) - 1):
            a, b, c = at[places[[0, k, k + 1]]]
            low, high = np.maximum(np.floor(np.minimum(np.minimum(a, b), c)).astype(int), 0), np.minimum(np.ceil(np.maximum(np.maximum(a, b), c)).astype(int) + 1, half)
            whole = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
            if (high <= low).any() or abs(whole) < 1e-6:
                continue
            y, x = np.mgrid[low[1]:high[1], low[0]:high[0]]
            v = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / whole
            w = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / whole
            inside = (v > -0.02) & (w > -0.02) & (v + w < 1.02)
            value = strength[face[0]] * (1 - v - w) + strength[face[k]] * v + strength[face[k + 1]] * w
            mask[low[1]:high[1], low[0]:high[0]][inside] = value[inside]
    soft = Image.fromarray(soften(np.clip(mask, 0, 1), max(1, half // 1000)), "F").resize((size, size), Image.BICUBIC)
    return np.clip(np.asarray(soft, dtype=np.float32), 0, 1)[..., None]


def complexion(hero, fair=None):
    """Body skin: the source photograph, calmed and brought to the tone of her face. `fair`: the colour of clear skin, which keeps no mark
    and no shade of the photograph."""
    size = 2048
    skin = np.asarray(hero.source("skin_young_caucasian_female.jpg").convert("RGB").resize((size, size)),
                      dtype=np.float32)
    tone = np.median(skin[600:900, 500:1000].reshape(-1, 3), axis=0)
    light = skin.mean(axis=-1, keepdims=True) / tone.mean()
    target = np.array(SKIN_TONE, dtype=np.float32)
    even = target * (0.3 + 0.7 * light)
    skin = even * 0.72 + skin * target / tone * 0.28
    if fair:
        broad = np.asarray(Image.fromarray(np.clip(even, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(size / 100)), dtype=np.float32)
        skin = np.array(fair, dtype=np.float32) * (1 + 0.12 * np.clip(broad / target - 1, -0.3, 0.3))
    # The small hairs at the nape of the photograph look like scratches: her neck is smooth.
    b = hero.body
    wide = np.asarray(Image.fromarray(np.clip(skin, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(9)), dtype=np.float32)
    neck = paint_mask(b, smooth(b.share("neck", "head"), 0.1, 0.4) * b.used, size)
    skin = skin + (np.maximum(skin, wide - 1.5) * 0.35 + wide * 0.65 - skin) * neck
    # Behind the lips it is dark, and the skin round the eyeballs is pink.
    head = paint_mask(b, (b.share("head") > 0.9).astype(float), size)
    v, u = 1 - (np.arange(size)[:, None] + 0.5) / size, (np.arange(size)[None] + 0.5) / size
    for place, colour in (((v < 0.14) & (u > 0.74) & (u < 0.94), (56, 20, 19)),
                          ((v > 0.54) & (v < 0.64) & (u < 0.16), (150, 92, 82))):
        k = head * place[..., None]
        skin = skin * (1 - k) + np.array(colour, dtype=np.float32) * k
    return Image.fromarray(np.clip(skin, 0, 255).astype("u1"))


def on_ears(b):
    """1 on her ears and in their hollows, 0 beside them: all that lies within their outline as seen from the side."""
    wide, side, head = np.abs(b.pos[:, 0]), b.pos[:, 1:], b.used & (b.share("head") > 0.5)
    rim = head & (wide > 0.93 * wide[head].max())
    rim &= side[:, 0] < side[rim, 0].min() + 0.054
    around = np.radians(np.arange(0, 360, 6))
    ways = np.stack([np.sin(around), np.cos(around)])
    beyond = (side @ ways - (side[rim] @ ways).max(axis=0)).max(axis=1)
    return (1 - smooth(beyond, 0.0, 0.002)) * head * smooth(wide, 0.04, 0.05)


def ear_light(b):
    """How much light finds its way into the folds of her ears, as a colour for each point of her; what does arrive there has gone through skin and is red."""
    at = b.pos - b.to_metres(np.zeros((1, 3)))
    here = np.flatnonzero(b.used & (b.share("head") > 0.9) & (at[:, 0] > 0.062) & (at[:, 1] > 0.635) & (at[:, 1] < 0.755) & (at[:, 2] > 0.0) & (at[:, 2] < 0.08))
    near = np.zeros(len(b.pos), dtype=bool)
    near[b.used & (b.share("head") > 0.9) & (at[:, 0] > 0.045) & (at[:, 1] > 0.61) & (at[:, 1] < 0.78) & (at[:, 2] > -0.03) & (at[:, 2] < 0.11)] = True
    faces = b.faces[near[b.faces].all(axis=1)]
    tris = b.pos[np.concatenate([faces[:, [0, 1, 2]], faces[:, [0, 2, 3]]])]
    apart = ((b.pos[here][:, None] - tris.mean(axis=1)[None]) ** 2).sum(-1)
    tris = tris[np.argpartition(apart, 640, axis=1)[:, :640]].astype(np.float32)  # for each point the squares round it
    a, e1, e2 = tris[:, :, 0], tris[:, :, 1] - tris[:, :, 0], tris[:, :, 2] - tris[:, :, 0]
    n, start = b.normals[here], b.pos[here] + b.normals[here] * 0.0004
    u = np.cross(n, np.where(np.abs(n[:, 1:2]) < 0.9, [[0.0, 1, 0]], [[1.0, 0, 0]]))
    u /= np.linalg.norm(u, axis=1, keepdims=True)
    v, shut, count, reach = np.cross(n, u), np.zeros(len(here)), 40, 0.02
    for k in range(count):  # rays spread like the light that falls on a dull surface
        r, turn = np.sqrt((k + 0.5) / count), k * 2.39996
        way = u * r * np.cos(turn) + v * r * np.sin(turn) + n * np.sqrt(1 - r * r)
        way = way[:, None].astype(np.float32)
        p = np.cross(way, e2)
        det = (p * e1).sum(-1)
        det = np.where(np.abs(det) < 1e-13, 1e-13, det)
        t = start[:, None].astype(np.float32) - a
        x = (t * p).sum(-1) / det
        q = np.cross(t, e1)
        y, far = (q * way).sum(-1) / det, (q * e2).sum(-1) / det
        far = np.where((x >= 0) & (y >= 0) & (x + y <= 1) & (far > 0), far, reach).min(axis=1)
        shut += 1 - np.clip(far / reach, 0, 1)
    open_ = 1 - shut / count
    side = smooth(at[here, 0], 0.062, 0.068) * smooth(at[here, 1], 0.635, 0.645) * (1 - smooth(at[here, 1], 0.745, 0.755)) * smooth(at[here, 2], 0.0, 0.01) * (1 - smooth(at[here, 2], 0.068, 0.08))
    much = np.ones(len(b.pos))
    much[here] = 1 - (1 - open_) * side
    for sign in (1, -1):  # both alike
        if sign < 0:
            other = np.flatnonzero(b.used & (b.share("head") > 0.9) & (at[:, 0] < -0.06) & (at[:, 1] > 0.63) & (at[:, 1] < 0.76))
            much[other] = much[here][nearest(b.pos[other] * [-1, 1, 1], b.pos[here])]
    ear = smooth(np.abs(at[:, 0]), 0.069, 0.073) * smooth(at[:, 1], 0.64, 0.655) * (1 - smooth(at[:, 1], 0.745, 0.755)) * (at[:, 2] > 0.005) * (at[:, 2] < 0.07)
    much = np.clip(much * 1.08, 0.17, 1)[:, None]
    return much ** np.array([0.52, 1.2, 1.4]) * (1 - ear[:, None] * np.array([0.0, 0.05, 0.05]))


def lasting(picture):
    """A picture's colours as amounts of light."""
    c = np.asarray(picture.convert("RGB"), dtype=np.float32) / 255
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def on_neck(b):
    """Which points lie on her neck or under her chin, and not behind the lips."""
    return ((b.pos[:, 1] < (b.pos[:, 1] * b.lips).sum() / b.lips.sum() - 0.02) | (b.share("head") < 0.9)) & (np.abs(b.pos[:, 0]) < 0.075)


def onto_neck(b, head, rest, face, body):
    """The picture of her face, which on her neck becomes the one of her body little by little, so that no line shows where the two parts meet."""
    seam = np.intersect1d(b.faces[head], b.faces[rest])
    seam = seam[on_neck(b)[seam]]
    away = np.sqrt(((b.pos[:, None] - b.pos[seam][None]) ** 2).sum(-1).min(axis=1))
    much = (away < 0.03) & np.isin(np.arange(len(b.pos)), b.faces[rest])  # a little beyond the seam too
    mine = np.unique(b.faces[head])
    much = much.astype(float)
    much[mine] = 1 - smooth(away[mine], 0.003, 0.026)
    left, right, top, bottom = FACE_UV
    size = face.size[0]
    places = (np.arange(size) + 0.5) / size
    u, v = (np.interp(places, *roomier(span)) for span in CLOSER)
    k = paint_even(b, much, size, FACE_UV)
    skin = np.asarray(body, dtype=np.float32)
    for axis, at, whole in ((1, u, skin.shape[1]), (0, v, skin.shape[0])):
        k = resample(k, at * size - 0.5, axis)
        skin = resample(skin, (left + at * (right - left) if axis else 1 - bottom + at * (bottom - top)) * whole - 0.5, axis)
    face = np.asarray(face, dtype=np.float32)
    return Image.fromarray(np.clip(face + (skin - face) * np.clip(k, 0, 1), 0, 255).astype("u1"))


def one_skin(b, head, rest, face, body):
    """Where the picture of her face ends on her neck the one of her body goes on: colours for the points of her body that bring the two together there.
    `head` and `rest`: the squares that wear each; `face`: its picture and a place in it for every corner of `head`."""
    (picture, coords), found = face, []
    for faces, where, image in ((b.faces[head], coords, picture), (b.faces[rest], b.uvs[b.face_uvs[rest]] * [1, -1] + [0, 1], body)):
        light = lasting(image.filter(ImageFilter.GaussianBlur(image.size[0] / 900)))
        total, times = np.zeros((len(b.pos), 3)), np.zeros(len(b.pos))
        for inwards in (0.15, 0.3, 0.45, 0.6):  # read a little inside each square: past the edge the pictures hold something else
            px = np.clip(((where + (where.mean(axis=1, keepdims=True) - where) * inwards).reshape(-1, 2) * image.size[0]).astype(int), 0, image.size[0] - 1)
            np.add.at(total, faces.ravel(), light[px[:, 1], px[:, 0]])
            np.add.at(times, faces.ravel(), 1)
        found.append((total / np.maximum(times, 1)[:, None], times > 0))
    seam = np.flatnonzero(found[0][1] & found[1][1] & on_neck(b))
    ratio = found[0][0][seam] / np.maximum(found[1][0][seam], 1e-3)
    out, mine = np.ones((len(b.pos), 3)), np.flatnonzero(found[1][1])
    far2 = ((b.pos[mine][:, None] - b.pos[seam][None]) ** 2).sum(-1)
    k = np.exp(-(far2 - far2.min(axis=1, keepdims=True)) / 0.006 ** 2)
    k /= k.sum(axis=1, keepdims=True)
    out[mine] = 1 + (k @ ratio - 1) * (1 - smooth(np.sqrt(far2.min(axis=1)), 0.0, 0.09))[:, None]
    print("neck: the face is", np.median(ratio, axis=0).round(3), ratio.min().round(2), ratio.max().round(2), "of the body")
    return np.clip(out, 0.6, 1.5)


def inner_lips(b):
    """1 on the two rims that face each other across the mouth: up on the lower lip, down on the upper."""
    centre = (b.pos[:, 1] * b.lips).sum() / b.lips.sum()
    return ((b.pos[:, 1] - centre) * b.normals[:, 1] < 0).astype(float)


# Most of her picture would go to the back of her head. What one looks at gets twice the room instead: along the
# picture from her brow to her chin, across it from cheek to cheek. Where that part begins and ends in the evenly spread picture:
CLOSER = ((0.485, 0.80), (0.35, 0.65))


def roomier(span, much=2.05, count=4097):
    """A table: places in her stored picture, and the places in the evenly spread one that belong there."""
    even = np.linspace(0, 1, count)
    inside = smooth(even, span[0] - 0.05, span[0] + 0.01) * (1 - smooth(even, span[1] - 0.01, span[1] + 0.05))
    width = np.trapezoid(inside, even)
    room = (1 - much * width) / (1 - width) * (1 - inside) + much * inside
    stored = np.concatenate([[0], np.cumsum((room[1:] + room[:-1]) / 2)])
    return stored / stored[-1], even


def resample(picture, at, axis):
    """Read `picture` along one axis at the places `at` (in pixels), smoothly."""
    picture = np.moveaxis(picture, axis, 0)
    i, last = np.floor(at).astype(int), len(picture) - 1
    f = (at - i).astype(np.float32).reshape(-1, *[1] * (picture.ndim - 1))
    a, b, c, d = (picture[np.clip(i + k, 0, last)] for k in (-1, 0, 1, 2))
    return np.moveaxis(0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f ** 2 + (3 * b - a - 3 * c + d) * f ** 3), 0, axis)


def soften(a, radius):
    """A soft blur of one layer of numbers."""
    a = np.asarray(a, dtype=np.float64)
    for part in (1.0, 0.7, 0.5):
        r = max(1, int(round(radius * part)))
        for axis in (0, 1):
            run = np.cumsum(np.pad(a, [(r + 1, r) if k == axis else (0, 0) for k in (0, 1)], mode="edge"), axis=axis)
            n = a.shape[axis]
            a = (np.take(run, np.arange(n) + 2 * r + 1, axis) - np.take(run, np.arange(n), axis)) / (2 * r + 1)
    return a.astype(np.float32)


def draw_brows(skin, thick, rng, look):
    """Take the smudge that stands for each brow out of the picture, and set single hairs there: upright beside the nose, lying outwards further on."""
    size = skin.shape[0]
    thick = thick * smooth(np.arange(size)[None] / size, 0.531, 0.524)  # clean below, feathered above
    (u0, u1), (v0, v1) = ((int(t * size) for t in span) for span in ((0.47, 0.57), (0.37, 0.63)))
    part, much = skin[v0:v1, u0:u1].copy(), thick[v0:v1, u0:u1]
    out = np.clip(soften(np.clip(much * 3, 0, 1), size / 340) * 1.6, 0, 1)
    wide = size / 60
    kept = np.maximum(soften(1 - out, wide), 1e-3)
    bare = np.stack([soften(part[..., i] * (1 - out), wide) / kept for i in range(3)], axis=-1)
    part = part + (bare - part) * out[..., None]
    high, across = much.shape[1], much.shape[0]
    fine, unit = 4, size / 4096
    ink = Image.new("L", (high * fine, across * fine), 0)
    draw = ImageDraw.Draw(ink)
    columns = np.arange(high)[None]
    total = np.maximum(much.sum(axis=1), 1e-3)
    middle = (much * columns).sum(axis=1) / total
    reach = np.sqrt((much * (columns - middle[:, None]) ** 2).sum(axis=1) / total) * 1.7 + 1
    rows = (np.arange(across) + v0) / size
    sure = np.repeat(np.maximum(total - 1, 0)[:, None], 3, axis=1).astype(np.float32)
    line = (soften(middle[:, None] * sure, size / 200) / np.maximum(soften(sure, size / 200), 1e-3))[:, 1]
    slope = np.clip(np.degrees(np.arctan(np.gradient(line))), -32, 32)  # how the brow itself runs, rising or falling outwards
    for side in (-1, 1):
        low = np.clip((columns - middle[:, None]) / reach[:, None], 0, 1)
        weight = (np.clip(much - 0.2 * low, 0, 1) ** 1.1 * ((rows - 0.5) * side > 0)[:, None]).ravel()
        for spot in rng.choice(weight.size, 1150, p=weight / weight.sum()):
            y, x = divmod(int(spot), high)
            along = np.clip((abs(rows[y] - 0.5) - 0.014) / 0.085, 0, 1)  # 0 beside the nose, 1 at the tail
            above = np.clip((middle[y] - x) / reach[y], -1, 1)
            # They stand up beside the nose; further out the lower ones climb a little and the upper ones bow down to meet them.
            lies = 90 + side * slope[y] + np.interp(along, [0.1, 0.45, 1], [-30, -20, -8]) + (above + 0.35) * np.interp(along, [0.1, 0.5, 1], [16, 22, 12])
            turn = np.interp(along, [0, 0.07, 0.3], [10 + 14 * above, 30 + 14 * above, lies]) + rng.normal(0, 5)
            long = unit * np.interp(along, [0, 0.25, 1], [30, 46, 38]) * rng.uniform(0.55, 1.15) * (1 - 0.25 * max(above, 0))
            bend, wide_, dark = rng.uniform(2, 18), rng.uniform(0.75, 1.45) * unit, int(rng.uniform(*look["ink"]))
            back = long * 0.3 * smooth(above, -0.5, 0.4)  # along the lower edge every root stands in line
            px, py = x + rng.random() + back * np.cos(np.radians(turn)), y + rng.random() - side * back * np.sin(np.radians(turn))
            for k in range(9):
                a = np.radians(turn + bend * k / 9)
                qx, qy = px - np.cos(a) * long / 9, py + side * np.sin(a) * long / 9
                draw.line([(px * fine, py * fine), (qx * fine, qy * fine)], fill=int(dark * (0.6 if k == 0 else 1)), width=max(1, round(wide_ * fine * (1 - 0.75 * (k / 9) ** 1.5))))
                px, py = qx, qy
    ink = np.asarray(ink.resize((high, across), Image.LANCZOS), dtype=np.float32)[..., None] / 255
    under = np.clip(soften(much, size / 500), 0, 1)[..., None] * 0.3  # the skin beneath, a little darker for all the roots in it
    part = part * (1 - under * np.array([0.62, 0.74, 0.76], dtype=np.float32))
    skin[v0:v1, u0:u1] = part * (1 - ink) + np.array(look["brows"], dtype=np.float32) * ink
    return skin


def living(skin, lips, rng, ears, smooth_=0, pores_=1.0):
    """What makes skin skin from close by: fine pores, a little red and a little pale, and the creases of the lips."""
    size = skin.shape[0]

    def grain(cells):
        return np.asarray(Image.fromarray(rng.random((cells, cells), dtype=np.float32), "F").resize((size, size), Image.BICUBIC), dtype=np.float32) - 0.5

    u = (np.arange(size)[None] + 0.5) / size
    front = (smooth(u, 0.44, 0.5) * (1 - 0.6 * smooth(u, 0.8, 0.86)) * (1 - 0.85 * ears)).astype(np.float32)  # on her ears the picture is drawn out too far
    red = (grain(90) * 0.6 + grain(260) * 0.7 + grain(640) * 0.6)[..., None] * np.array([0.012, 0.05, 0.05], dtype=np.float32)
    pores = np.clip(grain(1500) + 0.55 * grain(2300) - 0.2, 0, 1)[..., None] * np.array([0.13, 0.2, 0.2], dtype=np.float32)
    fine = grain(3000)[..., None] * 0.028
    bare = (1 - np.clip(lips * 1.4, 0, 1)) * (1 - smooth_)
    skin = skin * (1 + front[..., None] * (red * min(1, 0.4 + 0.6 * pores_) - pores * bare * pores_ + fine * min(1, 0.4 + 0.6 * pores_)))
    # The creases run from the inside of the lip outwards, and fan out a little towards the corners.
    v = (np.arange(size)[:, None] + 0.5) / size - 0.5
    middle = float((lips[..., 0] * u).sum() / max(lips.sum(), 1e-6))
    q = v * (1 - 1.5 * np.abs(u - middle)) * size
    lines = np.zeros((size, size), dtype=np.float32)
    for step, much in ((13, 0.5), (7.3, 0.35), (4.1, 0.22)):
        knots = rng.random(4096)
        at = q / step + 2000 + 0.6 * np.sin(u * size / 37 + step)
        i = np.floor(at).astype(int)
        f = at - i
        f = f * f * (3 - 2 * f)
        lines += much * (knots[i % 4096] * (1 - f) + knots[(i + 1) % 4096] * f)
    crease = np.clip((lines / 1.07 - 0.52) * 3.2, -1, 1)[..., None] * lips
    return skin * (1 - crease * np.array([0.075, 0.11, 0.1], dtype=np.float32))


def drawn_features(hero, skin, grey, look, rng):
    """Brows, lids and lips over a face whose photograph had them already."""
    b, size = hero.body, skin.shape[0]
    v, u = np.arange(size)[:, None] / size, np.arange(size)[None] / size
    lower = 0.531 - 0.004 * smooth(np.abs(v - 0.5), 0.045, 0.02)  # above the fold of her lids
    near = smooth(u, 0.496, 0.503) * (1 - smooth(u, lower, lower + 0.004)) * smooth(np.abs(v - 0.5), 0.01, 0.016) * (1 - smooth(np.abs(v - 0.5), 0.09, 0.1))
    around = np.asarray(Image.fromarray(np.clip(grey, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(size / 24)), dtype=np.float32)
    brow = near * smooth(1 - grey / around, 0.05, 0.3)
    brow = brow * (1 - 0.82 * (1 - smooth(np.abs(v - 0.5), 0.016, 0.04)))  # their inner ends begin thin
    skin = draw_brows(skin, brow.astype(np.float32), rng, look)
    # A fine dark line where her upper lashes grow, and a soft shade in the outer half of the lid.
    fitted = hero.proxy("proxies/eyelashes_eyelashes01.pack")["pos"]
    lid = fitted[LID_FRONT]
    fine = np.stack([np.interp(np.linspace(0, 1, 60), np.linspace(0, 1, len(lid)), c) for c in lid.T], axis=1)
    ahead = np.flatnonzero(b.used & (b.share("head") > 0.9) & (np.abs(b.pos[:, 1] - lid[:, 1].mean()) < 0.03) & (b.pos[:, 2] > 0.06))
    fine = fine * [np.sign(fine[:, 0].mean()), 1, 1]
    spot = b.pos[ahead].copy()
    spot[:, 0] = np.abs(spot[:, 0])
    far = np.sqrt(((spot[:, None] - fine[None]) ** 2).sum(-1))
    line, shade = np.zeros(len(b.pos)), np.zeros(len(b.pos))
    outer = smooth(spot[:, 0], fine[:, 0].min() + 0.006, fine[:, 0].max())
    line[ahead] = 1 - smooth(far.min(axis=1), 0.0006, 0.0021)
    shade[ahead] = (1 - smooth(far.min(axis=1), 0.001, 0.0075)) * (0.25 + 0.75 * outer)
    for strength, colour, much in ((shade, (132, 88, 74), look["shade"]), (line, (48, 30, 26), look["line"])):
        k = paint_mask(b, strength, size, FACE_UV) * much
        skin = skin * (1 - k) + np.array(colour, dtype=np.float32) * k
    # Her lips are a muted rose.
    near = paint_mask(b, np.clip(b.lips * 1.3, 0, 1), skin.shape[0], FACE_UV)
    red = (skin[..., 0] / np.maximum(skin[..., 1], 1))
    usual = np.median(red[near[..., 0] < 0.01])
    mouth = near * smooth(red / usual, 1.08, 1.3)[..., None]
    print(f"lips: {usual:.2f} beside, {np.median(red[mouth[..., 0] > 0.5]):.2f} on them, {100 * (mouth > 0.5).mean():.2f}% of the picture")
    return skin * (1 + mouth * np.array(look["lips"], dtype=np.float32)), mouth


def face_skin(hero, look=MAKEUP):
    """The painted face, with hair roots on the scalp so no skin shows through the parting."""
    b, rng = hero.body, np.random.default_rng(41)
    hers, size = "pale" in look, 4096  # Tamsin's is painted place by place
    v, u = np.arange(size)[:, None] / size, np.arange(size)[None] / size
    # The ears in the photograph are not where hers are: theirs is plain skin, and its light and shade comes with the points (ear_light).
    q = b.pos - b.to_metres(np.zeros((1, 3)))
    ears = smooth(np.abs(q[:, 0]), 0.055, 0.064) * smooth(q[:, 1], 0.61, 0.635) * (1 - smooth(q[:, 1], 0.76, 0.785)) * smooth(q[:, 2], -0.03, 0.0) * (1 - smooth(q[:, 2], 0.075, 0.09))
    ears = paint_mask(b, ears * (b.share("head") > 0.5) * b.used, 1024, FACE_UV)[..., 0]
    large = lambda a: np.asarray(Image.fromarray(a.astype(np.float32), "F").resize((size, size), Image.BICUBIC), dtype=np.float32)
    if hers:
        skin, ears = portrait.paint(hero, look, rng, FACE_UV, LID_FRONT), np.clip(large(ears), 0, 1)
    else:
        drawn = Image.open(FACE / "skin.webp").convert("RGB")
        skin = np.asarray(drawn.resize((size, size), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.3)), dtype=np.float32)
        small = np.asarray(drawn.resize((1024, 1024), Image.LANCZOS), dtype=np.float32)
        free = np.maximum(soften(1 - ears, 34), 1e-3)
        plain = np.stack([soften(small[..., i] * (1 - ears), 34) / free for i in range(3)], axis=-1)
        ears = np.clip(large(ears), 0, 1)
        skin = skin + (np.stack([large(plain[..., i]) for i in range(3)], axis=-1) - skin) * ears[..., None]
        skin = np.clip(skin * np.array(look["tone"], dtype=np.float32), 0, 255)
    grey = skin.mean(axis=-1)
    p = b.pos - skull(hero)
    if look["blush"]:
        eye = hero.proxy("proxies/eyes_high-poly.pack")["pos"]
        eye = eye[eye[:, 0] > 0].mean(axis=0)
        far = np.stack([(np.abs(b.pos[:, 0]) - eye[0] - 0.013) / 0.02, (b.pos[:, 1] - eye[1] + 0.034 - 0.35 * (np.abs(b.pos[:, 0]) - eye[0] - 0.013)) / 0.0125], axis=1)
        k = paint_mask(b, np.exp(-(far ** 2).sum(axis=1)) * (b.pos[:, 2] > 0.02) * (b.share("head") > 0.5), 1024, FACE_UV)[..., 0]
        k = np.asarray(Image.fromarray(soften(k, 14), "F").resize((4096, 4096), Image.BICUBIC), dtype=np.float32)[..., None] * look["blush"]
        skin = skin * (1 - k * np.array([0.05, 0.34, 0.32], dtype=np.float32))
    scalp = smooth(p[:, 1] - hairline(np.arctan2(p[:, 0], p[:, 2])), -0.002, 0.007) * (b.share("head") > 0.5) * b.used
    scalp = paint_even(b, scalp * (np.abs(p[:, 0]) < 0.075) * (1 - on_ears(b)), skin.shape[0], FACE_UV) * 0.9
    part = paint_mask(b, smooth(-np.abs(p[:, 0]), -0.006, -0.001) * smooth(p[:, 1], 0.04, 0.08), skin.shape[0], FACE_UV)
    above = p[:, 1] - hairline(np.arctan2(p[:, 0], p[:, 2]))
    temple = paint_even(b, (1 - smooth(above, 0.012, 0.034)) * (b.share("head") > 0.5), skin.shape[0], FACE_UV)  # finer hairs along the hairline
    above_ear = paint_even(b, smooth(np.abs(np.arctan2(p[:, 0], p[:, 2])), 1.0, 1.3) * (b.share("head") > 0.5), skin.shape[0], FACE_UV)
    temple = temple * (1 - 0.9 * above_ear)  # behind the temples it is thick from the start
    ground = np.array(look.get("roots", (36, 27, 24)), dtype=np.float32) * (1 - temple) + np.array([66, 54, 50] if hers else [80, 54, 43], dtype=np.float32) * temple
    scalp = scalp * (1 - 0.85 * temple)  # there the hairs are drawn one by one (heroine.js)
    skin = skin * (1 - scalp) + (ground * (1 - part) + np.array([176, 140, 120], dtype=np.float32) * part) * scalp
    if not hers:
        skin, mouth = drawn_features(hero, skin, grey, look, rng)
    # The rims of the lips, where they meet, are out of sight of any picture.
    rim = paint_mask(b, np.clip(b.lips * smooth(np.abs(b.normals[:, 1]), 0.45, 0.8) * 1.6, 0, 1) * inner_lips(b), skin.shape[0], FACE_UV) * 0.85
    skin = skin * (1 - rim) + np.array([132, 62, 56], dtype=np.float32) * rim
    even = 0
    if hers:  # her lips are drawn as she is seen (lips.py, heroine.js): beneath them lies plain skin
        k = smooth(paint_even(b, np.where(b.used & (b.share("head") > 0.5), np.clip(0.5 + lips.inside(b.pos) / 16, 0, 1), 0), 2048, FACE_UV)[..., 0], 0.5 - 3.6 / 16, 0.5 - 1.6 / 16)
        k = np.asarray(Image.fromarray(k.astype(np.float32), "F").resize((512, 512), Image.BOX), dtype=np.float32)
        low = np.stack([np.asarray(Image.fromarray(skin[..., i].astype(np.float32), "F").resize((512, 512), Image.BOX), dtype=np.float32) for i in range(3)], axis=-1)
        free = np.maximum(soften(1 - k, 16), 1e-3)
        plain = np.stack([large(soften(low[..., i] * (1 - k), 16) / free) for i in range(3)], axis=-1)
        k = np.clip(large(k), 0, 1)[..., None]
        skin, mouth, even = skin + (plain - skin) * k, k * 0, k
    skin = np.clip(living(skin, mouth, rng, ears, even, 0.08 if hers else 1.0), 0, 255)
    # Into the stored picture, where the face has more room; what gets less there is blurred first, so that nothing in it glitters.
    blurred = np.asarray(Image.fromarray(skin.astype("u1")).filter(ImageFilter.GaussianBlur(1.8)), dtype=np.float32)
    outside = 1 - (smooth(u, 0.46, 0.5) * (1 - smooth(u, 0.79, 0.83)) * smooth(v, 0.32, 0.36) * (1 - smooth(v, 0.64, 0.68)))[..., None]
    skin = skin + (blurred - skin) * outside
    places = (np.arange(2048) + 0.5) / 2048
    for axis, span in ((1, CLOSER[0]), (0, CLOSER[1])):
        skin = resample(skin.astype(np.float32), np.interp(places, *roomier(span)) * size - 0.5, axis)
    return Image.fromarray(np.clip(skin, 0, 255).astype("u1"))


# -- the dress ---------------------------------------------------------------------

def dress_profile(joint):
    """Neckline and hem heights. `front` is +1 facing forward, -1 behind."""
    shoulder = joint["upperArm.L"][1]
    knee = joint["shin.L"][1]

    def top(front):
        ahead, side, back = shoulder - 0.04, shoulder - 0.066, shoulder - 0.14
        return np.where(front >= 0, side + (ahead - side) * np.clip(front, 0, 1) ** 0.6,
                        side + (back - side) * np.abs(front) ** 0.8)

    return top, knee + 0.075


def make_dress(hero, material, seam):
    b, joint = hero.body, hero.joint
    top, hem = dress_profile(joint)
    body = b.used & (b.share("hips", "spine", "chest", "upperChest", "thigh") > 0.55)
    cloud, cloud_weights = b.pos[body], b.weights[body]
    columns, rows = 96, 76
    theta = np.linspace(0, 2 * np.pi, columns, endpoint=False)  # 0 faces forward
    direction = np.stack([np.sin(theta), np.cos(theta)], axis=1)  # (x, z)
    tops = top(np.cos(theta))
    levels = hem + (tops[None, :] - hem) * np.linspace(0, 1, rows)[:, None]

    # Convex cross-sections let the cloth bridge the body's hollows.
    heights = np.arange(hem - 0.02, tops.max() + 0.02, 0.008)
    radius = np.zeros((len(heights), columns))
    centre = np.zeros((len(heights), 2))
    for i, h in enumerate(heights):
        band = cloud[np.abs(cloud[:, 1] - h) < 0.011]
        flat = band[:, [0, 2]]
        centre[i] = [0, (flat[:, 1].min() + flat[:, 1].max()) / 2]
        radius[i] = ray_to_hull(hull(flat), centre[i], direction)
    for _ in range(3):
        radius[1:-1] = radius[1:-1] * 0.5 + (radius[:-2] + radius[2:]) * 0.25
        centre[1:-1] = centre[1:-1] * 0.5 + (centre[:-2] + centre[2:]) * 0.25

    grid = np.zeros((rows, columns, 3))
    for c in range(columns):
        r = np.interp(levels[:, c], heights, radius[:, c])
        z = np.interp(levels[:, c], heights, centre[:, 1])
        # A straight skirt: from the hips down the cloth keeps most of its width.
        widest = r[levels[:, c] > joint["thigh.L"][1] - 0.08].max()
        fall = smooth(joint["thigh.L"][1] + 0.02 - levels[:, c], 0, 0.14) * 0.85
        r = np.maximum(r, r + (widest * 0.95 - r) * fall)
        # Let the front and back hang a little straighter than the skin below.
        taut = hull(np.stack([levels[:, c], r], axis=1))
        upper = taut[np.argsort(taut[:, 0])]
        ceiling = np.array([upper[np.abs(upper[:, 0] - y).argmin(), 1] for y in upper[:, 0]])
        keep = []
        for y, v in zip(upper[:, 0], ceiling):
            while len(keep) > 1 and ((keep[-1][0] - keep[-2][0]) * (v - keep[-2][1])
                                     - (keep[-1][1] - keep[-2][1]) * (y - keep[-2][0])) >= 0:
                keep.pop()
            keep.append((y, v))
        keep = np.array(keep)
        straight = 0.3 + 0.65 * (1 - smooth(levels[:, c], joint["thigh.L"][1] - 0.02, joint["thigh.L"][1] + 0.16))
        r = r + (np.interp(levels[:, c], keep[:, 0], keep[:, 1]) - r) * straight
        r = r + 0.016 * smooth(hem + 0.16 - levels[:, c], 0, 0.16)  # ease at the hem, for walking
        grid[:, c, 0] = r * direction[c, 0] + direction[c, 0] * 0.0055
        grid[:, c, 1] = levels[:, c]
        grid[:, c, 2] = r * direction[c, 1] + z + direction[c, 1] * 0.0055

    for _ in range(2):
        grid = grid * 0.6 + (np.roll(grid, 1, axis=1) + np.roll(grid, -1, axis=1)) * 0.2

    points = grid.reshape(-1, 3)
    weights = cloud_weights[nearest(points, cloud)].copy()

    # Below the hips the skirt is shared between both thighs, so it never splits.
    index = {n: i for i, n in enumerate(b.names)}
    hips_y = joint["thigh.L"][1] + 0.03
    loose = 1 - smooth(points[:, 1], hips_y - 0.06, hips_y + 0.05)
    swing = smooth(hips_y - points[:, 1], -0.02, hips_y - hem) * 0.97
    left = smooth(points[:, 0] * np.sign(joint["thigh.L"][0]), -0.05, 0.05)
    skirt = np.zeros_like(weights)
    skirt[:, index["hips"]] = 1 - swing
    skirt[:, index["thigh.L"]] = swing * left
    skirt[:, index["thigh.R"]] = swing * (1 - left)
    weights = weights * (1 - loose[:, None]) + skirt * loose[:, None]

    wrapped = np.concatenate([grid, grid[:, :1]], axis=1)
    uv = np.zeros((rows, columns + 1, 2))
    uv[..., 0] = np.linspace(0, 4, columns + 1)[None, :]
    uv[..., 1] = (tops.max() - wrapped[..., 1]) * 2
    tris = []
    for r in range(rows - 1):
        for c in range(columns):
            a = r * (columns + 1) + c
            d = a + columns + 1
            tris += [(a, a + 1, d + 1), (a, d + 1, d)]
    tris = np.array(tris)
    flat = wrapped.reshape(-1, 3)
    source = np.array([r * columns + c % columns for r in range(rows) for c in range(columns + 1)])
    welded = vertex_normals(points, source[tris])
    hero.add("dress", flat, welded[source], uv.reshape(-1, 2), weights[source], tris, material)

    for row, size in ((rows - 1, 0.0032), (0, 0.003)):
        pos, nrm, tri, src = tube(grid[row], size, closed=True)
        hero.add(f"dress-seam-{row}", pos, nrm, np.zeros((len(pos), 2)),
                 weights.reshape(rows, columns, -1)[row][src], tri, seam)
    return grid


def make_straps(hero, grid, material):
    b, joint = hero.body, hero.joint
    near = b.used & (b.share("chest", "upperChest", "clavicle", "upperArm", "neck") > 0.6)
    for side in (-1, 1):
        x = side * 0.101
        slab = b.pos[near & (np.abs(b.pos[:, 0] - x) < 0.011)]
        pivot = np.array([joint["upperArm.L"][1] - 0.07, joint["upperArm.L"][2] + 0.005])  # (y, z)
        offset = slab[:, [1, 2]] - pivot
        angle = np.arctan2(offset[:, 0], offset[:, 1])  # 0 forward, 90 degrees up
        angle[angle < -np.pi / 2] += 2 * np.pi
        radius = np.linalg.norm(offset, axis=1)
        steps = np.linspace(-0.5, np.pi + 0.55, 46)
        reach = np.array([radius[np.abs(angle - s) < 0.07].max(initial=0) for s in steps])
        good = reach > 0
        reach = np.interp(steps, steps[good], reach[good])
        for _ in range(3):
            reach[1:-1] = reach[1:-1] * 0.5 + (reach[:-2] + reach[2:]) * 0.25
        path = np.stack([np.full(len(steps), x), pivot[0] + np.sin(steps) * (reach + 0.003),
                         pivot[1] + np.cos(steps) * (reach + 0.003)], axis=1)

        # Trim to the part above the neckline, then anchor both ends to it.
        columns = grid.shape[1]
        ring = grid[-1]

        def anchor(front):
            half = [c for c in range(columns) if np.sign(np.cos(2 * np.pi * c / columns)) == front]
            return ring[min(half, key=lambda c: abs(ring[c, 0] - x))]

        a, z = anchor(1), anchor(-1)
        above = [p for p in path if p[1] > (a[1] if p[2] > pivot[1] else z[1]) + 0.012]
        path = np.array([a + [0, -0.004, 0]] + above + [z + [0, -0.004, 0]])
        # Lay it on the skin itself: just off the surface nearest each point.
        for _ in range(2):
            index = np.flatnonzero(near)[nearest(path[1:-1], b.pos[near])]
            lift = ((path[1:-1] - b.pos[index]) * b.normals[index]).sum(axis=1)
            path[1:-1] -= b.normals[index] * (lift - np.clip(lift, 0.0022, 0.0035))[:, None]
            path[1:-1, 0] = path[1:-1, 0] * 0.5 + x * 0.5
        for _ in range(3):
            path[1:-1] = path[1:-1] * 0.5 + (path[:-2] + path[2:]) * 0.25
        up = b.normals[near][nearest(path, b.pos[near])]
        for _ in range(4):
            up[1:-1] = up[1:-1] * 0.5 + (up[:-2] + up[2:]) * 0.25
        pos, nrm, tris, src = ribbon(path + up * 0.0008, up, 0.0036, 0.0009)
        weights = b.weights[near][nearest(path, b.pos[near])]
        hero.add(f"strap{side}", pos, nrm, np.zeros((len(pos), 2)), weights[src], tris, material)


def make_choker(hero, material):
    """Seven rows of pearls wrapped round the neck."""
    b, joint = hero.body, hero.joint
    neck = b.used & (b.share("neck") > 0.35) & (np.abs(b.pos[:, 0]) < 0.07)
    cloud, cloud_weights = b.pos[neck], b.weights[neck]
    ball, faces = icosphere(1)
    base_y = joint["neck"][1] + (joint["head"][1] - joint["neck"][1]) * 0.17
    size = 0.0026
    tilt = 0.24  # the front hangs lower than the nape
    pos, nrm, wgt, tris = [], [], [], []
    for row in range(7):
        y = base_y + row * size * 2.12
        level = cloud[:, 1] + tilt * (cloud[:, 2] - joint["neck"][2])
        band = cloud[np.abs(level - y) < 0.007]
        ring = hull(band[:, [0, 2]])
        closed = np.vstack([ring, ring[:1]])
        length = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(closed, axis=0), axis=1))])
        count = int(length[-1] / (size * 2.12))
        middle = ring.mean(axis=0)
        for k in range(count):
            s = (k + 0.5 * (row % 2)) / count * length[-1]
            p = np.array([np.interp(s, length, closed[:, 0]), np.interp(s, length, closed[:, 1])])
            out = (p - middle) / np.linalg.norm(p - middle)
            p = p + out * size * 0.9
            centre = np.array([p[0], y - tilt * (p[1] - joint["neck"][2]), p[1]])
            owner = cloud_weights[nearest(centre[None], cloud)[0]]
            tris += list(faces + len(pos))
            pos += list(centre + ball * size)
            nrm += list(ball)
            wgt += [owner] * len(ball)
    hero.add("choker", np.array(pos), np.array(nrm), np.zeros((len(pos), 2)), np.array(wgt), np.array(tris), material)


def make_gold(hero, material):
    """Two thin bangles on her right wrist and a small ring in each ear."""
    b, pos, nrm, wgt, tris = hero.body, [], [], [], []

    def ring(path, thick, owner, sides=8):
        """A closed wire through the points of `path`."""
        first, n, middle = len(pos), len(path), path.mean(axis=0)
        t = np.arange(0, n, 0.5)  # twice as many corners, on the curve through those it is measured at
        i, f = t.astype(int), (t % 1)[:, None]
        p, q, u, v = (path[(i + k) % n] for k in (-1, 0, 1, 2))
        path, n = 0.5 * (2 * q + (u - p) * f + (2 * p - 5 * q + 4 * u - v) * f ** 2 + (3 * q - p - 3 * u + v) * f ** 3), 2 * n
        ahead = np.roll(path, -1, axis=0) - np.roll(path, 1, axis=0)
        ahead /= np.linalg.norm(ahead, axis=1, keepdims=True)
        out = path - middle
        out -= ahead * (out * ahead).sum(axis=1, keepdims=True)
        out /= np.linalg.norm(out, axis=1, keepdims=True)
        up = np.cross(ahead, out)
        for i in range(n):
            for k in range(sides):
                a = k / sides * 2 * np.pi
                d = out[i] * np.cos(a) + up[i] * np.sin(a)
                pos.append(path[i] + d * thick), nrm.append(d), wgt.append(owner)
                q, w = first + i * sides, first + (i + 1) % n * sides
                tris.extend([(q + k, w + k, q + (k + 1) % sides), (w + k, w + (k + 1) % sides, q + (k + 1) % sides)])

    wrist, elbow = hero.joint["hand.R"], hero.joint["foreArm.R"]
    along = (elbow - wrist) / np.linalg.norm(elbow - wrist)
    one = np.cross(along, [0, 0, 1.0])
    one /= np.linalg.norm(one)
    two = np.cross(along, one)
    arm = b.used & (b.pos[:, 0] < 0) & (b.share("foreArm", "hand") > 0.5)
    cloud, owners = b.pos[arm] - wrist, b.weights[arm]
    far = cloud @ along
    turn = np.linspace(0, 2 * np.pi, 30, endpoint=False)
    for up, lean, thick in ((0.021, 0.16, 0.00125), (0.029, -0.1, 0.0009)):
        band = np.abs(far - up) < 0.008
        flat = np.stack([cloud[band] @ one, cloud[band] @ two], axis=1)
        middle = (flat.min(axis=0) + flat.max(axis=0)) / 2
        reach = ray_to_hull(hull(flat), middle, np.stack([np.cos(turn), np.sin(turn)], axis=1))
        reach = reach * 0.6 + reach.max() * 0.4 + thick + 0.0012
        a, c = middle[0] + np.cos(turn) * reach, middle[1] + np.sin(turn) * reach
        owner = owners[band].mean(axis=0)
        ring(wrist + along * (up + lean * c[:, None] + 0.6 * lean * a[:, None]) + one * a[:, None] + two * c[:, None], thick, owner / owner.sum())
    formed = ears.moved(b.pos, b.normals)
    for side in (-1, 1):
        ear = formed[b.used & (b.share("head") > 0.9) & (formed[:, 0] * side > formed[b.used & (b.share("head") > 0.9), 0].max() - 0.0029) & (np.abs(formed[:, 2] - ears.MIDDLE[0]) < 0.02)]
        low = ear[ear[:, 1].argmin()]
        lobe = ear[np.linalg.norm(ear[:, 1:] - low[1:] - [0.0036, 0.0], axis=1) < 0.0035]
        owner = np.zeros(len(b.names))
        owner[b.names.index("head")] = 1
        # The wire goes through the lobe from its outer face to its inner one, and the ring hangs from there, turned a little to the front.
        centre = np.array([(lobe[:, 0].min() + lobe[:, 0].max()) / 2, low[1] + 0.0034 - HOOP, low[2]])
        ring(centre + HOOP * np.stack([side * 0.72 * np.cos(turn), np.sin(turn), 0.69 * np.cos(turn)], axis=1), 0.00062, owner)
    hero.add("gold", np.array(pos), np.array(nrm), np.zeros((len(pos), 2)), np.array(wgt), np.array(tris), material)


def make_boots(hero, shoes, height):
    """Cream ankle boots lofted round the foot and shin, on a flat dark sole."""
    b, glb = hero.body, hero.glb
    upper = glb.material("boot", hero.texture(leather((196, 176, 150)), name="boot"), roughness=0.48, double=True)
    dark = glb.material("sole", color=(0.05, 0.034, 0.024, 1), roughness=0.85)
    leg = b.used & (b.share("shin", "foot", "toe") > 0.5) & (b.pos[:, 1] < height + 0.03)
    columns = 40
    theta = np.linspace(0, 2 * np.pi, columns, endpoint=False)
    direction = np.stack([np.sin(theta), np.cos(theta)], axis=1)
    for side in "LR":
        sign = np.sign(hero.joint[f"foot.{side}"][0])
        skin = leg & (b.pos[:, 0] * sign > 0)
        cloud = b.pos[skin]
        fitted = shoes["pos"][shoes["pos"][:, 0] * sign > 0]
        both = np.vstack([cloud, fitted[fitted[:, 1] < 0.085]])
        levels = np.linspace(0.012, height, 30)
        rings = []
        for h in levels:
            band = both[np.abs(both[:, 1] - h) < 0.009][:, [0, 2]]
            shape = hull(band)
            middle = (shape.min(axis=0) + shape.max(axis=0)) / 2
            reach = ray_to_hull(shape, middle, direction) + 0.004 + 0.004 * smooth(h, height - 0.05, height)
            flat = middle + direction * reach[:, None]
            rings.append(np.stack([flat[:, 0], np.full(columns, h), flat[:, 1]], axis=1))
        rings = np.array(rings)
        for _ in range(3):
            rings[1:-1] = rings[1:-1] * 0.5 + (rings[:-2] + rings[2:]) * 0.25
            rings = rings * 0.7 + (np.roll(rings, 1, axis=1) + np.roll(rings, -1, axis=1)) * 0.15
        loft(hero, f"boot.{side}", rings, cloud, b.weights[skin], upper)
        pos, nrm, tri, src = tube(rings[-1], 0.0034, closed=True)
        owner = b.weights[skin][nearest(rings[-1], cloud)]
        hero.add(f"boot-top.{side}", pos, nrm, np.zeros((len(pos), 2)), owner[src], tri, upper)
        # The sole: the lowest outline, pushed out and extruded.
        base = rings[0]
        middle = base.mean(axis=0)
        out = base + (base - middle) * np.array([0.1, 0, 0.035])
        slab = np.array([out * [1, 0, 1] + [0, y, 0] for y in (0.024, 0.021, 0.004, 0.0)])
        lids = np.array([middle * [1, 0, 1] + [0, y, 0] + (slab[0] * [1, 0, 1] - middle * [1, 0, 1]) * 0.02
                         for y in (0.024, 0.0)])
        loft(hero, f"sole.{side}", np.concatenate([lids[:1], slab, lids[1:]])[::-1], cloud, b.weights[skin], dark)


def loft(hero, name, rings, cloud, cloud_weights, material):
    """Skin a stack of closed rings (bottom to top) as one smooth surface."""
    rows, columns = rings.shape[:2]
    points = rings.reshape(-1, 3)
    tris = []
    for r in range(rows - 1):
        for c in range(columns):
            a, b_ = r * columns + c, r * columns + (c + 1) % columns
            tris += [(a, b_, b_ + columns), (a, b_ + columns, a + columns)]
    tris = np.array(tris)
    uv = np.stack([np.tile(np.abs(np.linspace(-1, 1, columns)), rows), points[:, 1] * 6], axis=1)
    hero.add(name, points, vertex_normals(points, tris), uv, cloud_weights[nearest(points, cloud)], tris, material)


# -- sports clothes ------------------------------------------------------------------

def cut(polygons, data, field):
    """Trim faces cleanly along field = 0, keeping the positive side. `data` holds one row per vertex."""
    rows, extra, between, out = list(data), [], {}, []
    value = list(field)

    def crossing(a, b):
        key = (min(a, b), max(a, b))
        if key not in between:
            t = value[a] / (value[a] - value[b])
            between[key] = len(rows)
            rows.append(rows[a] + (rows[b] - rows[a]) * t)
            value.append(0.0)
        return between[key]

    for poly in polygons:
        kept = []
        for a, b in zip(poly, np.roll(poly, -1)):
            if value[a] >= 0:
                kept.append(a)
            if (value[a] >= 0) != (value[b] >= 0):
                kept.append(crossing(a, b))
        if len(kept) > 2:
            out.append(kept)
    return out, np.array(rows)


def relax(points, quads, rounds, much=0.6):
    ends = np.stack([quads, np.roll(quads, -1, axis=1)], axis=2).reshape(-1, 2)
    count = np.bincount(ends.ravel(), minlength=len(points))[:, None]
    for _ in range(rounds):
        total = np.zeros_like(points)
        np.add.at(total, ends[:, 0], points[ends[:, 1]])
        np.add.at(total, ends[:, 1], points[ends[:, 0]])
        points = np.where(count > 0, points * (1 - much) + total / np.maximum(count, 1) * much, points)
    return points


def tee_edges(b, joint):
    """For each point of the body, how far inside the shirt it lies: from its hem and sleeves, and from its neck."""
    x, y, z = b.pos.T
    hem = y - (0.95 - 0.006 * np.clip(-z / 0.1, -1, 1))
    sleeve = np.full(len(y), 1.0)
    for side in "LR":
        a, e = joint[f"upperArm.{side}"], joint[f"foreArm.{side}"]
        long = np.linalg.norm(e - a)
        arm = (b.share("upperArm", "foreArm", "hand", "finger") > 0.5) & (x * a[0] > 0)
        sleeve[arm] = (0.6 * long - (b.pos - a) @ (e - a) / long)[arm]
    return np.minimum(hem, sleeve), round_neck(b.pos, joint)


def round_neck(pos, joint):
    """A round neck: everything farther than a hand's breadth from the line up through the throat."""
    base = joint["neck"] + [0, 0.004, 0.004]
    return np.sqrt(pos[:, 0] ** 2 + (pos[:, 2] - base[2]) ** 2 + np.minimum(pos[:, 1] - base[1], 0) ** 2) - 0.079


def settle_neck(b, joint):
    """Round the neck of the shirt skin and cloth move as one, and evenly, or the collar would show kinks and her skin come through.
    A point can follow four bones: there it is these four, for the line would jump where a fifth had to be left out."""
    neck = round_neck(b.pos, joint)
    few = b.weights.copy()
    for i, name in enumerate(b.names):
        part, _, side = name.partition(".")
        into = f"clavicle.{side}" if part in ("upperArm", "foreArm") else {"head": "neck", "chest": "upperChest", "spine": "upperChest", "hips": "upperChest"}.get(part)
        if into:
            few[:, b.names.index(into)] += few[:, i]
            few[:, i] = 0
    k = ((1 - smooth(neck, 0.03, 0.07)) * smooth(neck, -0.022, -0.003) * (1 - smooth(b.share("head"), 0.05, 0.3)))[:, None]  # her chin and ears stay with her head
    return b.weights * (1 - k) + relax(few, b.faces, 12, 0.5) * k


def leg_edges(b, joint):
    """How far inside the sweatpants: from the ankle, and from the waist."""
    return b.pos[:, 1] - END, TOP - b.pos[:, 1]


def rounder(quads, data, beside=(), sharp=0.985):
    """Squares whose corners face different ways become four that follow the curve between them (positions in the first three columns, normals in the next).
    Those that share an edge with the polygons `beside` stay as they are."""
    n = data[:, 3:6] / np.maximum(np.linalg.norm(data[:, 3:6], axis=1, keepdims=True), 1e-9)
    turn = (n[quads] * n[np.roll(quads, -1, axis=1)]).sum(axis=2).min(axis=1)
    kept = {(min(p[k], p[k - 1]), max(p[k], p[k - 1])) for p in beside for k in range(len(p))}
    chosen = (turn < sharp) & np.array([not any((min(q[k], q[k - 1]), max(q[k], q[k - 1])) in kept for k in range(4)) for q in quads.tolist()])
    ends = np.sort(np.stack([quads, np.roll(quads, -1, axis=1)], axis=2).reshape(-1, 2), axis=1)
    lines, which = np.unique(ends, axis=0, return_inverse=True)
    which = which.reshape(-1, 4)
    a, b_ = lines.T
    middle = (data[a] + data[b_]) / 2
    way = data[b_, :3] - data[a, :3]
    middle[:, :3] -= ((way * n[a]).sum(axis=1)[:, None] * n[a] - (way * n[b_]).sum(axis=1)[:, None] * n[b_]) / 8
    split = np.zeros(len(lines), bool)
    split[which[chosen]] = True
    hub = data[quads].mean(axis=1)
    hub[:, :3] = middle[which][..., :3].sum(axis=1) / 2 - hub[:, :3]
    first, out, rows = len(data), [], [data, middle]
    for q, e, all_ in zip(quads.tolist(), which.tolist(), chosen.tolist()):
        if not all_ and not split[e].any():
            out.append(q)
    centre = first + len(lines)
    broken = np.flatnonzero(chosen | split[which].any(axis=1))
    rows.append(hub[broken])
    for k, i in enumerate(broken.tolist()):
        q, e, c = quads[i].tolist(), which[i], centre + k
        ring = []
        for j in range(4):
            ring.append(q[j])
            if split[e[j]]:
                ring.append(first + int(e[j]))
        if chosen[i]:
            out += [[q[j], first + int(e[j]), c, first + int(e[j - 1])] for j in range(4)]
        else:
            out += [[ring[j], ring[(j + 1) % len(ring)], c] for j in range(len(ring))]
    return out, np.concatenate(rows)


def finer(quads, data, chosen, n):
    """Each chosen square becomes n by n smaller ones; squares that touch share their points."""
    rows, made, out = list(data), {}, []

    def between(a, b_, t):  # the point t / n of the way from a to b_
        if t in (0, n):
            return b_ if t else a
        key = (a, b_, t) if a < b_ else (b_, a, n - t)
        if key not in made:
            made[key] = len(rows)
            rows.append(rows[key[0]] + (rows[key[1]] - rows[key[0]]) * key[2] / n)
        return made[key]

    for a, b_, c, d in quads[chosen].tolist():
        net = [[between(a, b_, i) for i in range(n + 1)]]
        for j in range(1, n):
            left, right = between(a, d, j), between(b_, c, j)
            row = [left]
            for i in range(1, n):
                row.append(len(rows))
                rows.append((rows[a] * (n - i) + rows[b_] * i) * (n - j) / n ** 2 + (rows[d] * (n - i) + rows[c] * i) * j / n ** 2)
            net.append(row + [right])
        net.append([between(d, c, i) for i in range(n + 1)])
        out += [[net[j][i], net[j][i + 1], net[j + 1][i + 1], net[j + 1][i]] for j in range(n) for i in range(n)]
    split = {k[:2] for k in made}
    for q in quads[~chosen].tolist():  # the squares beside them take up the new points, so that no gap can open
        ends = [(q[i], q[(i + 1) % 4]) for i in range(4)]
        if not any((min(e), max(e)) in split for e in ends):
            out.append(q)
            continue
        rows.append(np.mean([rows[i] for i in q], axis=0))
        middle = len(rows) - 1
        for a, b_ in ends:
            line = [between(a, b_, t) for t in range(n + 1)] if (min(a, b_), max(a, b_)) in split else [a, b_]
            out += [[middle, i, j] for i, j in zip(line, line[1:])]
    return out, np.array(rows)


def rib(hero, data, neck, joints, r=0.0021):
    """The rolled edge of the collar: a thin cord along the rim that was just cut."""
    rim = data[np.abs(data[:, neck]) < 1e-9]
    base = hero.joint["neck"] + [0, 0.004, 0.004]
    round_ = np.arctan2(rim[:, 0] - base[0], rim[:, 2] - base[2])
    order = np.argsort(round_)
    rim, round_ = rim[order], round_[order]
    n, m = 112, 6
    at = np.linspace(-np.pi, np.pi, n, endpoint=False)
    around = lambda c: np.interp(at, np.concatenate([round_ - 2 * np.pi, round_, round_ + 2 * np.pi]), np.tile(c, 3))
    line, normal = (np.stack([around(rim[:, k + i]) for i in range(3)], axis=1) for k in (0, 3))
    for _ in range(5):
        line = line * 0.5 + (np.roll(line, 1, axis=0) + np.roll(line, -1, axis=0)) * 0.25
        normal = normal * 0.5 + (np.roll(normal, 1, axis=0) + np.roll(normal, -1, axis=0)) * 0.25
    along = np.roll(line, -1, axis=0) - np.roll(line, 1, axis=0)
    along /= np.linalg.norm(along, axis=1, keepdims=True)
    normal -= along * (normal * along).sum(axis=1, keepdims=True)
    normal /= np.linalg.norm(normal, axis=1, keepdims=True)
    side = np.cross(along, normal)
    turn = np.arange(m) / m * 2 * np.pi
    out = normal[:, None] * np.cos(turn)[None, :, None] + side[:, None] * np.sin(turn)[None, :, None]
    points = (line - normal * r * 0.35)[:, None] + out * r * np.array([1, 1, 1])
    a = np.arange(n)[:, None] * m + np.arange(m)[None]
    b_ = np.arange(n)[:, None] * m + (np.arange(m)[None] + 1) % m
    c, d = (b_ + m) % (n * m), (a + m) % (n * m)
    tris = np.concatenate([np.stack(k, axis=-1).reshape(-1, 3) for k in ((a, b_, c), (a, c, d))])
    points, out = points.reshape(-1, 3), out.reshape(-1, 3)
    if (np.cross(points[tris[0, 1]] - points[tris[0, 0]], points[tris[0, 2]] - points[tris[0, 0]]) @ out[tris[0, 0]]) < 0:
        tris = tris[:, ::-1]
    uv = np.tile([0.5, 0.006], (n * m, 1))
    return points, out, uv, rim[nearest(points, rim[:, :3]), 8:8 + joints], tris


def sew(hero, name, points, quads, fields, uv, material, collar=None):
    """Trim a lifted surface to its edges and add it. The game draws seams and trim from `uv`, which is in metres.
    `collar`: how far a spot of the cloth lies from the round neck, for an edge truly round."""
    b = hero.body
    tris = np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]])
    normals = vertex_normals(points, tris)
    weights = b.weights
    data = np.hstack([points, normals, uv, weights, np.stack(fields, axis=1)])
    polygons = [list(q) for q in quads]
    if collar:
        near = (np.abs(collar(points)[quads]) < 0.034).any(axis=1)
        polygons, data = finer(quads, data, near, 4)
        whole = np.array([len(p) == 4 for p in polygons])  # her shoulders and sleeves are to be round against the sky
        far = np.array([np.abs(collar(data[p, :3])).min() > 0.03 for p in polygons])
        round_ = whole & far
        others = [p for p, k in zip(polygons, round_) if not k]
        curved, data = rounder(np.array([p for p, k in zip(polygons, round_) if k]), data, others)
        polygons = others + curved
        # Between the points of the coarser net the cloth is flat; let it bend, so that the collar runs in one line.
        pairs = np.array([(p[k], p[(k + 1) % len(p)]) for p in polygons for k in range(len(p))])
        pairs = np.unique(np.sort(pairs, axis=1), axis=0)
        touch = np.maximum(np.bincount(pairs.ravel(), minlength=len(data)), 1)[:, None]
        free = 0.5 * (1 - smooth(np.abs(collar(data[:, :3])), 0.014, 0.027))[:, None]
        # What each point follows is evened out as well, or the line would break when she turns her head or lifts an arm.
        even = np.r_[0:6, 8:8 + len(b.names)]
        for _ in range(36):
            flow = data[:, even]
            total = np.zeros_like(flow)
            np.add.at(total, pairs[:, 0], flow[pairs[:, 1]])
            np.add.at(total, pairs[:, 1], flow[pairs[:, 0]])
            data[:, even] = flow + (total / touch - flow) * free
        data[:, 7] = data[:, -1] = collar(data[:, :3])
    for k in range(len(fields)):
        polygons, data = cut(polygons, data, data[:, data.shape[1] - len(fields) + k])
    tris = np.array([(p[0], p[k], p[k + 1]) for p in polygons for k in range(1, len(p) - 1)])
    used, tris = np.unique(tris, return_inverse=True)
    data, tris = data[used], tris.reshape(-1, 3)
    joints = len(b.names)
    normals = data[:, 3:6] / np.linalg.norm(data[:, 3:6], axis=1, keepdims=True)
    parts = [data[:, :3], normals, data[:, 6:8], data[:, 8:8 + joints], tris]
    if collar:
        more = rib(hero, data, data.shape[1] - 1, joints)
        parts = [np.concatenate([p, q + (len(data) if k == 4 else 0)]) for k, (p, q) in enumerate(zip(parts, more))]
    hero.add(name, *parts, material)


def make_tee(hero, material):
    """A short-sleeved running shirt that hangs from the chest and shoulders."""
    b, joint = hero.body, hero.joint
    edge, neck = tee_edges(b, joint)
    limb = b.share("upperArm", "foreArm", "hand", "finger")
    chosen = b.used & (edge > -0.06) & (neck > -0.035) & (b.share("head") < 0.5)
    quads = b.faces[chosen[b.faces].all(axis=1)]
    x, y, z = b.pos.T

    # Sleeves and shoulders lie close and open a little towards the cuff.
    smoothed = relax(b.pos.copy(), quads, 14)
    lift = ((smoothed - b.pos) * b.normals).sum(axis=1)
    off = 0.0036 + 0.0044 * smooth(limb, 0.3, 0.9) * smooth(-edge, -0.14, 0.0)
    points = smoothed + b.normals * (np.maximum(lift, off) - lift)[:, None]

    # Below the arms it falls round the body in one sweep.
    trunk = b.used & (limb < 0.3) & (b.share("hips", "spine", "chest", "upperChest", "thigh") > 0.6)
    cloud = b.pos[trunk]
    columns = 72
    theta = np.linspace(-np.pi, np.pi, columns, endpoint=False)
    direction = np.stack([np.sin(theta), np.cos(theta)], axis=1)
    heights = np.arange(0.745, 1.26, 0.01)
    reach, middle = np.zeros((len(heights), columns)), np.zeros(len(heights))
    for i, h in enumerate(heights):
        flat = cloud[np.abs(cloud[:, 1] - h) < 0.012][:, [0, 2]]
        middle[i] = (flat[:, 1].min() + flat[:, 1].max()) / 2
    for _ in range(12):
        middle[1:-1] = middle[1:-1] * 0.5 + (middle[:-2] + middle[2:]) * 0.25
    for i, h in enumerate(heights):
        flat = cloud[np.abs(cloud[:, 1] - h) < 0.012][:, [0, 2]]
        reach[i] = ray_to_hull(hull(flat), np.array([0, middle[i]]), direction)
    for c in range(columns):  # it skims the waist rather than following it
        line = np.array([reach[i, c] for i in range(len(heights))])
        taut = np.array([max(line[i], max(((line[p] * (q - i) + line[q] * (i - p)) / (q - p))
                         for p in range(0, i, 3) for q in range(i + 1, len(line), 3))) if 0 < i < len(line) - 1 else line[i]
                         for i in range(len(line))])
        reach[:, c] = line + (taut - line) * (0.1 + 0.12 * smooth(-np.cos(theta[c]), 0.2, 1))  # close over a flat stomach, looser down the back
    for _ in range(6):
        reach = reach * 0.5 + (np.roll(reach, 1, axis=1) + np.roll(reach, -1, axis=1)) * 0.25
        reach[1:-1] = reach[1:-1] * 0.5 + (reach[:-2] + reach[2:]) * 0.25
    reach += (0.0048 + 0.006 * smooth(1.045 - heights, 0, 0.08))[:, None]  # it falls over the band of her sweatpants
    row = np.clip((y - heights[0]) / 0.01, 0, len(heights) - 1.001)
    i, f = row.astype(int), row % 1
    mid = middle[i] * (1 - f) + middle[i + 1] * f
    turn = (np.arctan2(x, z - mid) + np.pi) / (2 * np.pi) * columns
    c, g = np.floor(turn).astype(int), turn % 1
    def at(r):
        return reach[r, c % columns] * (1 - g) + reach[r, (c + 1) % columns] * g
    far = at(i) * (1 - f) + at(i + 1) * f
    angle = turn / columns * 2 * np.pi - np.pi
    hung = np.stack([np.sin(angle) * far, y, mid + np.cos(angle) * far], axis=1)
    k = (smooth(1.235 - y, 0, 0.07) * (1 - smooth(limb, 0.1, 0.5)))[:, None]
    points = relax(points * (1 - k) + hung * k, quads, 5, 0.5)
    near = ((points - b.pos) * b.normals).sum(axis=1)
    points = points + b.normals * np.clip(0.0035 - near, 0, 0.02)[:, None] * (1 - k)
    sew(hero, "tee", points, quads, [edge, neck], np.stack([edge, neck], axis=1), material, lambda at: round_neck(at, joint) - 0.003)


def make_trainers(hero, shoes):
    """Running shoes and short socks, laced up, both in one piece with one picture."""
    pair = Trainers(shoes)
    pos, normals, coords, weights, tris = pair.parts()
    hero.add("trainers", pos, normals, coords, weights, tris,
             hero.glb.material("shoe", hero.texture(pair.picture(), name="shoe"), roughness=0.62, double=True))


def make_socks(hero, material):
    """Short white socks, seen only where she leaves her shoes at the door.

    Knitted in rings drawn tight round the foot, so that the toes do not show: straight across from the toes
    to the instep, then fanning round the heel about the bend of the ankle, then up the leg.
    """
    b, columns, bend = hero.body, 26, 0.118
    theta = np.linspace(0, 2 * np.pi, columns, endpoint=False)
    direction = np.stack([np.cos(theta), np.sin(theta)], axis=1)
    for side in "LR":
        mine = b.used & (b.share("foot", "toe", "shin") > 0.5) & (b.pos[:, 1] < 0.24) & (b.pos[:, 0] * hero.joint[f"foot.{side}"][0] > 0)
        cloud, own = b.pos[mine], b.weights[mine]
        x, y, z = cloud.T
        front = z[np.abs(y - bend) < 0.008].max() + 0.008

        def ring(along, away, place):
            """Outline of the points in the plane where `along` is 0; `away` is how far each lies from the bend."""
            near = np.abs(along) < 0.007
            shape = hull(np.stack([x[near], away[near]], axis=1))
            middle = (shape.min(axis=0) + shape.max(axis=0)) / 2
            flat = middle + direction * (ray_to_hull(shape, middle, direction) + 0.0024)[:, None]
            return np.stack([flat[:, 0], *place(flat[:, 1])], axis=1)

        rings, tip = [], z.max()
        for at in np.linspace(tip - 0.024, front + 0.012, 9):
            rings.append(ring(z - at, bend - y, lambda r, at=at: (bend - r, np.full(columns, at))))
        for a in np.linspace(0, np.pi / 2, 10):
            dy, dz = y - bend, z - front
            behind = np.where(-dy * np.cos(a) - dz * np.sin(a) > 0, dz * np.cos(a) - dy * np.sin(a), 1.0)
            rings.append(ring(behind, -dy * np.cos(a) - dz * np.sin(a), lambda r, a=a: (bend - r * np.cos(a), front - r * np.sin(a))))
        for at in np.linspace(bend + 0.014, 0.176, 4):
            rings.append(ring(y - at, front - z, lambda r, at=at: (np.full(columns, at), front - r)))
        first = rings[0]
        heart = first.mean(axis=0)
        cap = [np.where([True, True, False], heart * [1, 0.93, 1] + (first - heart) * np.sqrt(max(0.0, 1 - t ** 2.4)), 0) + [0, 0, heart[2] + (tip + 0.003 - heart[2]) * t] for t in (0.999, 0.94, 0.78, 0.5)]
        rings = np.array(cap + rings)
        for _ in range(2):
            rings[4:-1] = rings[4:-1] * 0.5 + (rings[3:-2] + rings[5:]) * 0.25
        rings[..., 1] = np.maximum(rings[..., 1], 0.0015)
        loft(hero, f"sock.{side}", rings if vertex_order(rings) else rings[:, ::-1], cloud, own, material)


def vertex_order(rings):
    """Whether the faces of a stack of rings look outwards."""
    a, b_, d = rings[8, 0], rings[8, 1], rings[9, 1]
    return np.dot(np.cross(b_ - a, d - a), a - rings[8].mean(axis=0)) > 0


# -- assembly ----------------------------------------------------------------------

def hairline(az):
    """Height of the hairline above the skull centre, by angle from straight ahead."""
    return np.interp(np.abs(az), [0.0, 0.25, 0.446, 0.6, 0.85, 1.12, 1.4, 1.9, np.pi],
                     [0.021, 0.018, 0.007, -0.02, -0.032, -0.036, -0.042, -0.085, -0.1])


def skull(hero):
    """The middle of the head, for placing the hairline."""
    return np.array([0.0, hero.joint["head"][1] + 0.08, hero.joint["head"][2] + 0.012])


def tucked(pos, normals, tris, more, wide=0.003, deep=0.0004):
    """The mesh with a narrow strip along its open edges that runs on just under the next one, so that no light shows between the two. For bare shoulders."""
    same = np.unique(np.round(pos, 5), axis=0, return_inverse=True)[1].ravel()
    edges = np.concatenate([tris[:, [0, 1]], tris[:, [1, 2]], tris[:, [2, 0]]]).astype(np.int64)
    inner = pos[np.concatenate([tris[:, 2], tris[:, 0], tris[:, 1]])]
    ends = np.sort(same[edges], axis=1)
    _, at, times = np.unique(ends[:, 0] * len(pos) + ends[:, 1], return_inverse=True, return_counts=True)
    open_ = (times[at.ravel()] == 1) & (ends[:, 0] != ends[:, 1])
    edges, inner = edges[open_], inner[open_]
    along = pos[edges[:, 1]] - pos[edges[:, 0]]
    along /= np.linalg.norm(along, axis=1, keepdims=True)
    out = pos[edges].mean(axis=1) - inner
    out -= (out * along).sum(axis=1, keepdims=True) * along
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    away = np.zeros_like(pos)
    for k in (0, 1):  # corners that meet at one place move together
        np.add.at(away, same[edges[:, k]], out)
    rim = np.unique(edges)
    new = np.full(len(pos), -1, dtype=np.int64)
    new[rim] = len(pos) + np.arange(len(rim))
    go = away[same[rim]]
    go /= np.maximum(np.linalg.norm(go, axis=1, keepdims=True), 1e-6)
    a, b = edges.T
    strip = np.concatenate([np.column_stack([a, new[a], b]), np.column_stack([b, new[a], new[b]])])
    print(f"tucked: {len(edges)} open edges")
    return (np.concatenate([pos, pos[rim] + go * wide - normals[rim] * deep]), np.concatenate([normals, normals[rim]]),
            np.concatenate([tris, strip.astype(tris.dtype)]), [np.concatenate([m, m[rim]]) for m in more])


def add_teeth(hero):
    """Teeth and tongue, for speaking. Only the front half: nobody looks farther in."""
    teeth = hero.proxy("proxies/teeth_teeth_base.pack")
    front = np.quantile(teeth["pos"][:, 2], 0.45)
    keep = [i for i, f in enumerate(teeth["faces"]) if teeth["pos"][f, 2].min() > front]
    teeth["faces"], teeth["face_uvs"] = ([teeth[k][i] for i in keep] for k in ("faces", "face_uvs"))
    for name, part, image in (("teeth", teeth, "teeth_teeth_base.png"), ("tongue", hero.proxy("proxies/tongue_tongue01.pack"), "tongue_tongue01.jpg")):
        picture = hero.source(image).convert("RGB")
        picture.thumbnail((256, 256), Image.LANCZOS)
        hero.add_proxy(name, part, hero.glb.material(name, hero.texture(picture, name=name), roughness=0.35))


def build(assets, out, outfit="canopy", other=None):
    """`other`: another woman with a face as finely made as hers, who brings her own way to stand, clothes and hair (build_liv.py)."""
    hero = Heroine(assets)
    if other:
        other.stand(hero)
    b, glb, joint = hero.body, hero.glb, hero.joint
    y = b.pos[:, 1]

    sport, canopy = outfit == "sport", outfit == "canopy"
    shoes = hero.proxy(f"proxies/shoes_shoes0{6 if sport or canopy else 2}.pack")
    boot_top = joint["foot.L"][1] + 0.105

    # Skin, leaving out what the clothes hide for good.
    top, hem = dress_profile(joint)
    front = np.cos(np.arctan2(b.pos[:, 0], b.pos[:, 2] - joint["chest"][2]))
    torso = b.share("hips", "spine", "chest", "upperChest", "thigh") > 0.75
    hidden = torso & (y > hem + 0.035) & (y < top(front) - 0.05)
    covered = np.zeros(b.original_count, dtype=bool)
    covered[shoes["delete"]] = True
    # Carry the shoes' hidden vertices through the subdivision.
    ends = np.stack([b.quads_before, np.roll(b.quads_before, -1, axis=1)], axis=2).reshape(-1, 2)
    edges = np.unique(np.sort(ends, axis=1), axis=0)
    covered = np.concatenate([covered, covered[edges].all(axis=1), covered[b.quads_before].all(axis=1)])
    if sport:
        edge, collar = tee_edges(b, joint)
        ankle, waist = leg_edges(b, joint)
        trunk = b.share("head", "hand", "finger", "foreArm") < 0.5
        hidden = (trunk & (np.minimum(edge, collar) > 0.05)) | (trunk & (np.minimum(ankle, waist) > 0.02))
        boot_top = 0.17
    elif canopy:
        hidden, boot_top = under_canopy(b, joint), 0.17
    if other:
        hidden = other.hidden(hero)
    else:
        hidden |= covered | ((b.share("shin", "foot", "toe") > 0.5) & (y < boot_top - 0.03))
    keep = np.flatnonzero(~hidden[b.faces].all(axis=1))
    left, right, top_v, bottom_v = FACE_UV
    corner = b.uvs[b.face_uvs[keep]]
    on_head = ((corner[..., 0] > left) & (corner[..., 0] < right) & (corner[..., 1] > top_v) & (corner[..., 1] < bottom_v)).all(axis=1)
    on_head &= (y[b.faces[keep]] > joint["neck"][1] - 0.03).all(axis=1)
    # Behind the lips: a part of its own, so that only the head needs moving shapes.
    in_mouth = ~on_head & (b.share("head")[b.faces[keep]] > 0.9).all(axis=1) & (np.abs(b.moves["open"][b.faces[keep]]).max(axis=(1, 2)) > 1e-6)
    arms = Arms(b, keep[~on_head & ~in_mouth])
    eyes = hero.proxy("proxies/eyes_high-poly.pack")
    arms.rest = arms.rest[~in_socket(b, arms.rest, eyes["pos"])]
    follows = settle_neck(b, joint) if sport or canopy else b.weights
    vertex, coords, tris, extra = arms.corners()
    pos, normals, tris, (coords, weights, extra) = rounded(b.pos[vertex], b.normals[vertex], tris, [coords, follows[vertex], extra], 0.00012)
    if other:
        pos, normals, tris, (coords, weights, extra) = tucked(pos, normals, tris, [coords, weights, extra])
    hero.add("arms", pos, normals, coords, weights, tris,
             glb.material("arm", hero.texture(sharper_arms(arms, arms.picture(portrait.BASE), 0.25), name="arm"), roughness=0.5), along=extra)
    whole = complexion(hero, portrait.BASE)
    body_picture, face_picture = whole.resize((1024, 1024), Image.LANCZOS), face_skin(hero)
    face_picture = onto_neck(b, keep[on_head], arms.rest, face_picture, body_picture)
    throat = Neck(b, arms.rest, joint)
    in_face = lambda at: np.stack([np.interp((at[..., 0] - left) / (right - left), *roomier(CLOSER[0])[::-1]),
                                   np.interp(1 - (at[..., 1] - (1 - bottom_v)) / (bottom_v - top_v), *roomier(CLOSER[1])[::-1])], axis=-1)
    tints = {"body": one_skin(b, keep[on_head], arms.rest, (face_picture, in_face(corner[on_head] * [1, -1] + [0, 1]) * [1, -1] + [0, 1]), body_picture)}
    face_picture = sharper(b, keep[on_head], in_face(corner[on_head] * [1, -1] + [0, 1]) * [1, -1] + [0, 1], face_picture, b.pos[np.intersect1d(b.faces[keep[on_head]], b.faces[arms.rest]), 1].min())
    looks = {"body": glb.material("skin", hero.texture(throat.picture(whole), name="neck"), roughness=0.5),
             "mouth": glb.material("mouth", hero.texture(body_picture.resize((256, 256), Image.LANCZOS), name="body"), roughness=0.5),
             "face": glb.material("face", hero.texture(face_picture, name="face"), roughness=0.5)}
    for name, part in (("body", arms.rest), ("mouth", keep[in_mouth]), ("face", keep[on_head])):
        vertex, coords, tris = throat.corners() if name == "body" else split_by_uv(b.faces[part], b.face_uvs[part], b.uvs)
        if name == "face":
            coords = in_face(coords) * [1, -1] + [0, 1]
        pos, normals, tris, (coords, weights, tint, *moved) = rounded(b.pos[vertex], b.normals[vertex], tris, [
            coords, follows[vertex], tints[name][vertex] if name in tints else np.ones((len(vertex), 3)), *(m[vertex] for m in b.moves.values())], 1.0 if name == "mouth" else 0.00008, np.isin(vertex, b.faces[keep[in_mouth]]), above=joint["neck"][1] - 0.075,  # farther down lies cloth
            finer=(lambda *at: ears.finer(*at) | features.finer(*at)) if name == "face" else None)
        if name == "face":  # her nose, her lids and her ears take their shape
            tris = tris.astype(np.int64)
            pos, normals = features.moved(pos, normals, tris)
            pos = ears.moved(pos, normals, tris)
            normals = ears.facing(pos, tris, normals)
            tint = ears.shade(pos, normals, tris, tint)
            # Into her nostrils hardly any light finds its way, and what does is red.
            near = np.exp(-((np.abs(pos[:, 0]) - 0.009) / 0.0105) ** 4 - ((pos[:, 1] - 1.479) / 0.0105) ** 4) * (pos[:, 2] > 0.1)
            inside = np.flatnonzero(near > 0.02)
            open_ = np.array([0.2, 0.115, 0.105]) + smooth(ears.reached(pos, normals, tris, inside, reach=0.012), 0.52, 0.86)[:, None] ** [0.85, 1.0, 1.02] * [0.8, 0.885, 0.895]
            at = np.column_stack([np.abs(pos[inside, 0]), pos[inside, 1] - 1.4, pos[inside, 2]]) * 1000  # the openings themselves are dark, whichever way they are seen
            hole = smooth(at[:, 2], 145.5, 142.0) * smooth(at[:, 0], 5.8, 8.8) * smooth(at[:, 0], 13.2, 10.6) * smooth(at[:, 1], 73.6, 77.2) * smooth(at[:, 1], 84.0, 81.0)
            open_ = np.minimum(open_, 1 - hole[:, None] * [0.79, 0.87, 0.88])
            tint[inside] *= 1 - (1 - open_) * near[inside, None]
            tint *= lips.shade(pos, normals, tris)
        if name in ("face", "body"):
            tint = tint * features.framed(pos)
        hero.add(name, pos, normals, coords, weights, tris, looks[name],
                 np.column_stack([tint, np.clip(0.5 + lips.inside(pos) / lips.SPAN, 0, 1) if name == "face" else np.ones(len(pos))]) if name in ("face", "body") else None,
                 moves=dict(zip(b.moves, moved)) if name != "body" else None)

    b.weights = follows
    if other:
        other.dress(hero)
    elif sport:
        make_tee(hero, glb.material("tee", color=(0.74, 0.755, 0.78, 1), roughness=0.8, double=True))
        make_sweats(hero, glb.material("sweats", color=(0.31, 0.316, 0.33, 1), roughness=0.92, double=True))
        make_trainers(hero, shoes)
        make_socks(hero, glb.material("sock", color=(0.72, 0.72, 0.71, 1), roughness=0.95))
    elif canopy:
        make_canopy(hero)
        make_leg_boots(hero, shoes)
        make_leg_socks(hero)
    else:
        # White strappy dress and pearls.
        white = glb.material("dress", hero.texture(fabric((238, 229, 212)), name="dress"), roughness=0.66, double=True)
        seam = glb.material("seam", color=(0.8, 0.77, 0.72, 1), roughness=0.6)
        grid = make_dress(hero, white, seam)
        make_straps(hero, grid, white)
        pearl = glb.material("pearl", color=(0.78, 0.66, 0.56, 1), roughness=0.27, metalness=0.2)
        make_choker(hero, pearl)

        make_boots(hero, shoes, boot_top)

    if not other:
        make_gold(hero, glb.material("gold", color=(0.86, 0.62, 0.3, 1), roughness=0.28, metalness=0.9))

    # Face.
    eye_mat = glb.material("eyes", hero.texture(her_eyes(hero.source("eyes_blue.png")), "PNG", "eyes"),
                           roughness=0.1, alpha="MASK", cutoff=0.5)
    hero.add_proxy("eyes", eyes, eye_mat)
    lash_mat = glb.material("lashes", hero.texture(lash_picture(line=120, bare=0.36), "PNG", "lashes"),
                            alpha="BLEND", roughness=0.8, double=True)
    lashes = hero.proxy("proxies/eyelashes_eyelashes01.pack")
    fitted = len(lashes["pos"])
    lashes = upper_lashes(lashes, MAKEUP["lashes"])
    hero.add_proxy("lashes", lashes, lash_mat, colour=lambda p: np.stack(
        [np.ones(len(p))] * 3 + [np.where(np.arange(len(p)) >= fitted, 1.0, 0.72)], axis=1))

    add_teeth(hero)

    hair.WAVE, hair.CROWN, hair.HOLD, hair.BROW = 1.55, 0.04, 0.2, 0.62  # soft waves, and a little air at the roots
    hair.GUIDES[0], hair.TUCKED[0], hair.LOOSE, hair.HAIRLINE, hair.CLOSE, hair.ROOTS, hair.EVEN = hair.CURTAIN, hair.SWEPT, 0.2, 0.21, 0.62, 0.007, True  # it frames her face on both sides; her left ear shows behind it
    if other:
        other.hair()
    make_hair(hero)

    out.parent.mkdir(parents=True, exist_ok=True)
    glb.save(out)
    height = b.pos[b.used, 1].max()
    print(f"{out}: {out.stat().st_size / 1e6:.1f} MB, height {height:.2f} m, {len(b.names)} joints")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "starbough")
    parser.add_argument("--out", type=Path, default=GAME / "assets" / "heroine.glb")
    parser.add_argument("--outfit", choices=("canopy", "sport", "dress"), default="canopy")
    args = parser.parse_args()
    build(fetch(args.cache), args.out, args.outfit)
