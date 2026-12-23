#!/usr/bin/env python3
"""Build the heroine, Tamsin Vale, as a skinned GLB.

Body, face parts, base hair and shoes come from CC0 MakeHuman data. Her face
shape, colouring, clothes and skeleton layout are defined here. `--outfit dress` puts
her back in the white dress, pearls and boots.

    python3 game/tools/build_heroine.py [--cache DIR] [--out game/assets/heroine.glb]
"""

import argparse
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from glbwrite import Glb
from meshops import catmull_clark, hull, icosphere, nearest, ray_to_hull, ribbon, split_by_uv, tube, vertex_normals
from mhdata import Targets, fetch, load_pack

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
    "neck/neck-scale-horiz-decr": 0.3,
    "neck/neck-scale-vert-incr": 0.2,
    "armslegs/%-upperarm-shoulder-muscle-decr": 1.0,
    "armslegs/%-upperarm-muscle-decr": 0.2,
    "armslegs/%-upperarm-fat-decr": 0.8,
    "armslegs/%-upperarm-scale-horiz-decr": 0.3,
    "armslegs/%-upperarm-scale-depth-decr": 0.25,
    "armslegs/%-lowerarm-fat-decr": 0.5,
    "armslegs/%-lowerarm-scale-horiz-decr": 0.2,
    "armslegs/%-lowerarm-scale-depth-decr": 0.15,
    "armslegs/l-hand-scale-decr": 0.25,
    "armslegs/r-hand-scale-decr": 0.25,
    "armslegs/l-lowerleg-muscle-decr": 0.3,
    "armslegs/r-lowerleg-muscle-decr": 0.3,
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
    "smile": {UNIT + "mouth-corner-puller": 1.0},
    "round": {UNIT + "mouth-pursing": 0.6, UNIT + "mouth-protusion": 0.5},
    "brows": {UNIT + "eyebrows-$-up": 1.0},
}
FACE_UV = (0.636, 0.999, 0.144, 0.823)  # where the head sits in the body's texture layout
SKIN_TONE = (211, 167, 149)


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


class Body:
    """One person's surface and joints. `fine` smooths the skin once more; `low_brow` is Tamsin's own."""

    def __init__(self, assets, shape=SHAPE, fine=True, low_brow=True):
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
        self.raw_moves = {face: p - positions for face, p in moved.items()}
        self.raw = positions  # MakeHuman units, used to fit hair, eyes and shoes
        helper = a["regions"] == 255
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
        self.normals = vertex_normals(self.pos, tris)
        self.used = np.zeros(len(points), dtype=bool)
        self.used[self.faces] = True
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
        self.body = body or Body(assets)
        self.glb = Glb()
        self.glb.skeleton(self.body.names, self.body.parents, self.body.joints)
        b = self.body
        self.joint = {n: b.joints[i] for i, n in enumerate(b.names)}

    def add(self, name, positions, normals, uvs, weights, tris, material, colours=None, moves=None):
        """Attach one mesh; keep the four strongest joints per vertex."""
        order = np.argsort(weights, axis=1)[:, ::-1][:, :4]
        top = np.take_along_axis(weights, order, axis=1)
        if weights.shape[1] > 4:  # less the fifth, so that where one joint takes over from another nothing jumps
            top = np.maximum(top - np.sort(weights, axis=1)[:, -5, None], 0)
        top = top / top.sum(axis=1, keepdims=True)
        order[top == 0] = 0
        self.glb.skinned_mesh(name, positions, normals, uvs, tris, order, top, material, colours, moves)

    def texture(self, image, fmt="JPEG", name="t"):
        out = io.BytesIO()
        if fmt == "JPEG":
            image.convert("RGB").save(out, "JPEG", quality=91, optimize=True)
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


def upper_lashes(part):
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
        turn = np.interp(s, [0, 0.35, 0.7, 1], [-0.25, 0.04, 0.5, 1.0])
        out = np.stack([np.sin(turn) * side, np.zeros(n + 1), np.cos(turn)], axis=1)
        long = np.interp(s, [0, 0.2, 0.55, 0.85, 1], [0.0042, 0.0062, 0.0079, 0.0085, 0.0068])[:, None]
        for j in range(m + 1):
            t = j / m
            pos.append(line + out * long * (0.86 * t - 0.2 * t * t) + np.array([0, 1, 0]) * long * (-0.06 * t + 0.66 * t ** 2))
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


def lash_picture(fitted, size=1024):
    """The lower lashes as they came, in the lower left quarter; above them the upper ones, hair by hair, with a dark line at the lid."""
    rnd, big, half = np.random.default_rng(23), 3, size // 2
    sheet = Image.new("L", (size * big, half * big))
    pen = ImageDraw.Draw(sheet)
    w, h = size * big, half * big
    hairs = 74
    for i in range(hairs * 2):
        small = i >= hairs
        s = ((i % hairs) + 0.5 + rnd.uniform(-0.4, 0.4)) / hairs
        group = (np.floor(s * hairs / 3.2) + 0.5) * 3.2 / hairs  # they lean together in twos and threes
        long = (rnd.uniform(0.74, 0.99) if not small else rnd.uniform(0.3, 0.62))
        tip = s + (group - s) * 0.62 + rnd.uniform(-0.004, 0.004) + 0.012 * (s - 0.3)
        thick = (5.4 if not small else 3.6) * big * rnd.uniform(0.8, 1.15)
        t = np.linspace(0, 1, 14)
        x = (s + (tip - s) * t ** 1.4 + 0.004 * np.sin(t * np.pi) * rnd.uniform(-1, 1)) * w
        y = h - (0.0 + long * t) * h
        r = thick / 2 * (1 - t) ** 0.7 + 0.5
        pen.polygon(list(zip(x - r, y)) + list(zip(x[::-1] + r[::-1], y[::-1])), fill=255 if not small else 215)
    ink = np.asarray(sheet.resize((size, half), Image.LANCZOS), dtype=np.float32)
    up = 1 - (np.arange(half)[:, None] + 0.5) / half
    ink = np.maximum(ink, 225 * (1 - smooth(up, 0.03, 0.1)))  # the line they grow from
    ends = (np.arange(size)[None] + 0.5) / size
    ink = np.round(ink / 12) * 12 * smooth(ends, 0.0, 0.1) * (1 - smooth(ends, 0.965, 1.0))
    out = np.zeros((size, size, 4), dtype=np.float32)
    out[..., :3] = (44, 32, 26)
    out[:half, :, 3] = ink * 0.96
    old = np.asarray(fitted.convert("RGBA").resize((half, half), Image.LANCZOS), dtype=np.float32)[..., 3]
    old[:int(half * 0.55)] = 0
    out[half:, :half, 3] = old * 0.9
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


def grey_blue_eyes(image):
    data = np.asarray(image.convert("RGBA"), dtype=np.float32).copy()
    rgb = data[..., :3]
    grey = (rgb * np.array([0.3, 0.59, 0.11])).sum(axis=-1, keepdims=True)
    iris = np.clip((rgb.max(axis=-1) - rgb.min(axis=-1) - 25) / 45, 0, 1)[..., None]
    softer = (rgb * 0.02 + grey * 0.98) * np.array([1.26, 1.32, 1.34])
    white = rgb * np.array([0.88, 0.86, 0.85])
    data[..., :3] = softer * iris + white * (1 - iris)
    return Image.fromarray(np.clip(data, 0, 255).astype("u1"), "RGBA")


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


def complexion(hero):
    """Body skin: the source photograph, calmed and brought to the tone of her face."""
    size = 2048
    skin = np.asarray(hero.source("skin_young_caucasian_female.jpg").convert("RGB").resize((size, size)),
                      dtype=np.float32)
    tone = np.median(skin[600:900, 500:1000].reshape(-1, 3), axis=0)
    light = skin.mean(axis=-1, keepdims=True) / tone.mean()
    target = np.array(SKIN_TONE, dtype=np.float32)
    even = target * (0.3 + 0.7 * light)
    skin = even * 0.72 + skin * target / tone * 0.28
    # Behind the lips it is dark, and the skin round the eyeballs is pink.
    b = hero.body
    head = paint_mask(b, (b.share("head") > 0.9).astype(float), size)
    v, u = 1 - (np.arange(size)[:, None] + 0.5) / size, (np.arange(size)[None] + 0.5) / size
    for place, colour in (((v < 0.14) & (u > 0.74) & (u < 0.94), (56, 20, 19)),
                          ((v > 0.54) & (v < 0.64) & (u < 0.16), (150, 92, 82))):
        k = head * place[..., None]
        skin = skin * (1 - k) + np.array(colour, dtype=np.float32) * k
    return Image.fromarray(np.clip(skin, 0, 255).astype("u1"))


def inner_lips(b):
    """1 on the two rims that face each other across the mouth: up on the lower lip, down on the upper."""
    centre = (b.pos[:, 1] * b.lips).sum() / b.lips.sum()
    return ((b.pos[:, 1] - centre) * b.normals[:, 1] < 0).astype(float)


def face_skin(hero):
    """The painted face, with hair roots on the scalp so no skin shows through the parting."""
    b = hero.body
    skin = np.asarray(Image.open(FACE / "skin.webp").convert("RGB"), dtype=np.float32)
    p = b.pos - skull(hero)
    scalp = smooth(p[:, 1] - hairline(np.arctan2(p[:, 0], p[:, 2])), -0.002, 0.003) * (b.share("head") > 0.5) * b.used
    scalp = paint_mask(b, scalp * (np.abs(p[:, 0]) < 0.075), skin.shape[0], FACE_UV) * 0.9
    skin = skin * (1 - scalp) + np.array([92, 72, 54], dtype=np.float32) * scalp
    # Her brows: ash brown and soft, not red.
    size = skin.shape[0]
    v, u = np.arange(size)[:, None] / size, np.arange(size)[None] / size
    near = smooth(u, 0.495, 0.505) * (1 - smooth(u, 0.532, 0.542)) * np.maximum(smooth(v, 0.395, 0.41) * (1 - smooth(v, 0.485, 0.495)), smooth(v, 0.508, 0.518) * (1 - smooth(v, 0.595, 0.605)))
    grey = skin.mean(axis=-1)
    around = np.asarray(Image.fromarray(np.clip(grey, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(size / 24)), dtype=np.float32)
    brow = (near * smooth(1 - grey / around, 0.05, 0.3))[..., None]
    ash = grey[..., None] * np.array([1.16, 0.95, 0.83], dtype=np.float32)
    skin = skin + ((ash * 0.72 + skin * 0.28) * 1.1 - skin) * brow
    # Their inner ends begin thin.
    bare = Image.fromarray(np.clip(skin, 0, 255).astype("u1")).filter(ImageFilter.MaxFilter(23)).filter(ImageFilter.GaussianBlur(size / 60))
    thin = near * (1 - smooth(np.abs(v - 0.5), 0.016, 0.036)) * smooth(np.abs(v - 0.5), 0.004, 0.012) * 0.55
    skin = skin * (1 - thin[..., None]) + np.asarray(bare, dtype=np.float32) * 0.97 * thin[..., None]
    # Her lips are a muted rose.
    near = paint_mask(b, np.clip(b.lips * 1.3, 0, 1), skin.shape[0], FACE_UV)
    red = (skin[..., 0] / np.maximum(skin[..., 1], 1))
    usual = np.median(red[near[..., 0] < 0.01])
    mouth = near * smooth(red / usual, 1.08, 1.3)[..., None]
    print(f"lips: {usual:.2f} beside, {np.median(red[mouth[..., 0] > 0.5]):.2f} on them, {100 * (mouth > 0.5).mean():.2f}% of the picture")
    skin = skin * (1 + mouth * np.array([-0.05, 0.09, 0.09], dtype=np.float32))
    # The rims of the lips, where they meet, are out of sight of any picture.
    rim = paint_mask(b, np.clip(b.lips * smooth(np.abs(b.normals[:, 1]), 0.45, 0.8) * 1.6, 0, 1) * inner_lips(b), skin.shape[0], FACE_UV) * 0.85
    skin = skin * (1 - rim) + np.array([132, 62, 56], dtype=np.float32) * rim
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
    hem = y - (0.792 - 0.012 * np.clip(-z / 0.1, -1, 1))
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


def leg_edges(b, joint):
    """How far inside the leggings: from the ankle, and from the waist."""
    return b.pos[:, 1] - 0.128, 0.955 - b.pos[:, 1]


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
    if collar:  # round the neck the cloth bends more evenly than the skin under it
        k = (1 - smooth(fields[1], 0.03, 0.07))[:, None] * (fields[1] < 0.07)[:, None]
        weights = weights * (1 - k) + relax(weights.copy(), quads, 8, 0.5) * k
    data = np.hstack([points, normals, uv, weights, np.stack(fields, axis=1)])
    polygons = [list(q) for q in quads]
    if collar:
        near = (np.abs(collar(points)[quads]) < 0.034).any(axis=1)
        polygons, data = finer(quads, data, near, 4)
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
    off = 0.0045 + 0.0065 * smooth(limb, 0.3, 0.9) * smooth(-edge, -0.14, 0.0)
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
        reach[:, c] = line + (taut - line) * (0.2 + 0.15 * smooth(-np.cos(theta[c]), 0.2, 1))  # close over a flat stomach, looser down the back
    for _ in range(6):
        reach = reach * 0.5 + (np.roll(reach, 1, axis=1) + np.roll(reach, -1, axis=1)) * 0.25
        reach[1:-1] = reach[1:-1] * 0.5 + (reach[:-2] + reach[2:]) * 0.25
    reach += (0.006 + 0.004 * smooth(1.0 - heights, 0, 0.2))[:, None]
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


def make_leggings(hero, material):
    """Full-length running tights, with a stripe down the outside of each leg."""
    b, joint = hero.body, hero.joint
    ankle, waist = leg_edges(b, joint)
    chosen = b.used & (ankle > -0.06) & (waist > -0.05) & (b.share("hips", "spine", "chest", "thigh", "shin", "foot") > 0.6)
    quads = b.faces[chosen[b.faces].all(axis=1)]
    x, y, z = b.pos.T
    seat = smooth(y, 0.70, 0.78)[:, None]
    smoothed = relax(b.pos.copy(), quads, 5) * (1 - seat) + relax(b.pos.copy(), quads, 26) * seat
    lift = ((smoothed - b.pos) * b.normals).sum(axis=1)
    off = 0.0036 + 0.003 * smooth(0.24 - y, 0, 0.1)
    points = smoothed + b.normals * (np.maximum(lift, off) - lift)[:, None]
    line = np.array([joint["foot.L"], joint["shin.L"], joint["thigh.L"], joint["thigh.L"] + [0.02, 0.2, 0]])
    stripe = z - np.interp(y, line[:, 1], line[:, 2])  # how far in front of the leg's middle; the game keeps the outer side
    sew(hero, "leggings", points, quads, [ankle, waist], np.stack([ankle, stripe], axis=1), material)


def running_shoe(image):
    """The source photograph of a running shoe, made white with grey-blue shading and no maker's marks."""
    rgb = np.asarray(image.convert("RGB").resize((1024, 1024), Image.LANCZOS), dtype=np.float32).copy()
    for u0, v0, u1, v1, du, dv in ((0.40, 0.765, 0.51, 0.85, 0, 0.0), (0.46, 0.38, 0.60, 0.47, 0.0, 0.0)):
        a, b_, c, d = (int(t * 1024) for t in (u0, v0, u1, v1))
        patch = rgb[b_:d, a:c]
        w, h_ = c - a, d - b_
        tx, ty = np.linspace(0, 1, w)[None, :, None], np.linspace(0, 1, h_)[:, None, None]
        across = patch[:, :3].mean(axis=1, keepdims=True) * (1 - tx) + patch[:, -3:].mean(axis=1, keepdims=True) * tx
        down = patch[:3].mean(axis=0, keepdims=True) * (1 - ty) + patch[-3:].mean(axis=0, keepdims=True) * ty
        rgb[b_:d, a:c] = (across + down) / 2 + np.random.default_rng(3).normal(0, 3, (h_, w, 1))
    light = rgb.max(axis=-1, keepdims=True) / 255
    blue = np.clip((rgb[..., 2:] - rgb[..., :1] - 25) / 60, 0, 1)
    sole = np.zeros((1024, 1024, 1), dtype=np.float32)
    sole[:300, 230:] = 1
    white = np.array([232, 232, 230]) * (0.58 + 0.5 * np.clip(light * 1.35, 0, 1) ** 0.7)
    trim = np.array([92, 112, 138]) * (0.55 + 0.6 * light)
    out = white * blue + trim * (1 - blue)
    out = np.where(light < 0.1, np.array([150, 154, 160]), out)
    out[880:, 770:] = np.array([226, 226, 224]) * (0.86 + 0.16 * light[880:, 770:])  # the sock
    return Image.fromarray(np.clip(out, 0, 255).astype("u1"))


def make_trainers(hero, shoes, texture):
    """Running shoes and short socks, on a thick pale sole."""
    b, glb = hero.body, hero.glb
    quads = np.array([list(f) if len(f) == 4 else [*f, f[-1]] for f in shoes["faces"]], dtype=np.int64)
    uvs = np.array([list(f) if len(f) == 4 else [*f, f[-1]] for f in shoes["face_uvs"]], dtype=np.int64)
    keep = shoes["pos"][quads][:, :, 1].max(axis=1) < 0.165
    pos, faces, face_uvs, coords, (weights,) = catmull_clark(shoes["pos"], quads[keep], uvs[keep], shoes["uvs"], [shoes["weights"]])
    used = np.unique(faces)
    pos[:, 1] = np.where(pos[:, 1] < 0.09, np.maximum(pos[:, 1], 0.006), pos[:, 1])
    tris = np.concatenate([faces[:, [0, 1, 2]], faces[:, [0, 2, 3]]])
    normals = vertex_normals(pos, tris)
    vertex, coords, triangles = split_by_uv(faces, face_uvs, coords)
    pos = pos - normals * (0.007 * smooth(pos[:, 1], 0.112, 0.127))[:, None]  # the sock goes up inside the leggings
    hero.add("trainers", pos[vertex], normals[vertex], coords, weights[vertex], triangles, texture)
    foam = glb.material("foam", color=(0.8, 0.8, 0.79, 1), roughness=0.7)
    grip = glb.material("sole", color=(0.1, 0.13, 0.17, 1), roughness=0.85)
    columns = 56
    theta = np.linspace(0, 2 * np.pi, columns, endpoint=False)
    direction = np.stack([np.sin(theta), np.cos(theta)], axis=1)
    for side in "LR":
        mine = used[pos[used, 0] * hero.joint[f"foot.{side}"][0] > 0]
        cloud, own = pos[mine], weights[mine]
        shape = hull(cloud[cloud[:, 1] < 0.034][:, [0, 2]])
        middle = (shape.min(axis=0) + shape.max(axis=0)) / 2
        reach = ray_to_hull(shape, middle, direction)
        ahead = direction[:, 1] * reach / reach.max()
        rings = []
        for h, wide in ((0.0, 0.0), (0.0, -0.004), (0.003, 0.001), (0.007, 0.002), (0.015, 0.0045), (0.024, 0.003), (0.0275, 0.0005), (0.028, -0.006)):
            flat = middle + direction * (reach * (0.02 if h == 0 and wide == 0 else 1) + wide)[:, None]
            heel = 0.35 * smooth(-ahead, 0.0, 0.9)
            spring = 0.007 * smooth(ahead, 0.72, 1.0) * (1 if h < 0.01 else 0.4)
            rings.append(np.stack([flat[:, 0], h * (1 + heel) + spring, flat[:, 1]], axis=1))
        rings = np.array(rings)
        loft(hero, f"foam.{side}", rings[2:], cloud, own, foam)
        loft(hero, f"grip.{side}", rings[:4], cloud, own, grip)


# -- assembly ----------------------------------------------------------------------

def strand_texture(width=1024, height=1024, strips=8, sheet=False):
    """Locks side by side, smooth and solid with soft edges and cut ends; or one wide sheet."""
    v = np.linspace(0, 1, height)[:, None]
    lane = width // strips
    light = np.zeros((height, width), dtype=np.float32)
    alpha = np.zeros((height, width), dtype=np.float32)
    for strip in range(strips):
        u = np.linspace(-1, 1, lane)[None, :]
        wisp = strip >= 6
        # Fine streaks that run the length of the lock and wander a little.
        streaks = np.zeros((height, lane))
        for grain, amount in ((2, 0.2), (7, 0.34), (22, 0.46)):
            knots = RNG.random((5, lane // grain + 4))
            row = np.linspace(0, 3.999, height)
            i, f = row.astype(int), (row % 1)[:, None]
            f = f * f * (3 - 2 * f)
            line = knots[i] * (1 - f) + knots[i + 1] * f
            x = np.linspace(0, knots.shape[1] - 1.001, lane)
            j, g = x.astype(int), x % 1
            streaks += (line[:, j] * (1 - g) + line[:, j + 1] * g) * amount
        light[:, strip * lane:(strip + 1) * lane] = streaks
        # The ends gather into points: a few broad ones, each split into finer ones.
        count = 3 if not sheet else 40
        x = np.linspace(0, count - 1e-6, lane)
        tip = np.abs(x % 1 - 0.5) * 2
        fine = np.abs(x * 3.3 % 1 - 0.5) * 2
        hairs = np.repeat(RNG.random(lane // 2 + 1), 2)[:lane]
        ends = (np.interp(x, np.arange(count + 1), RNG.uniform(0.945 if sheet else 0.92, 1.0, 41 if sheet else 6)[:count + 1]) - (0.04 if sheet else 0.07) * tip ** 1.8
                - (0.014 if sheet else 0.012) * fine - 0.022 * hairs ** 3 - (0.2 * RNG.random() if wisp else 0))[None, :]
        solid = 0.94 if not wisp else 0.3
        gaps = np.repeat(RNG.random(lane // 3 + 1), 3)[None, :lane]
        reach = solid * (1 + (smooth(gaps, 0.4, 0.6) - 0.5) * 0.5 * wisp)
        narrow = 1 - (0.42 if not wisp else 0.5) * smooth(v, 0.68, 1.0) ** 1.4
        across = 1 if sheet else np.clip((reach * narrow - np.abs(u)) * 12 + 0.2, 0, 1)
        alpha[:, strip * lane:(strip + 1) * lane] = across * np.clip((ends - v) / (0.02 if sheet else 0.034), 0, 1)
    ramp = np.array([[190, 163, 143], [213, 188, 167], [229, 206, 186], [240, 221, 204]], dtype=np.float32)
    rgb = np.stack([np.interp(light, [0.2, 0.42, 0.6, 0.85], ramp[:, i]) for i in range(3)], axis=-1)
    if not sheet:
        alpha[:, ::lane] = 0
        alpha[:, lane - 1::lane] = 0
    out = np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype("u1")
    return Image.fromarray(out, "RGBA")


def hairline(az):
    """Height of the hairline above the skull centre, by angle from straight ahead."""
    return np.interp(np.abs(az), [0.0, 0.25, 0.446, 0.6, 0.85, 1.12, 1.4, 1.9, np.pi],
                     [0.0135, 0.009, -0.0095, -0.038, -0.042, -0.045, -0.048, -0.085, -0.1])


# The cut, as five guide strands on one side of the parting: along the face, over
# the temple, over the ear, behind it, and down the back. Root to tip, in the
# source units (decimetres), measured from the reference pictures.
GUIDES = np.array([
    [(.012, 7.62, 1.275), (.19, 7.575, 1.29), (.36, 7.39, 1.30), (.51, 7.08, 1.29), (.585, 6.72, 1.215),
     (.635, 6.32, 1.09), (.585, 5.92, .98), (.485, 5.52, .90)],
    [(.012, 7.93, .93), (.32, 7.88, .98), (.63, 7.60, .96), (.80, 7.18, .91), (.885, 6.72, .84),
     (.93, 6.24, .77), (.89, 5.85, .71), (.80, 5.50, .64)],
    [(.012, 8.06, .52), (.41, 7.97, .50), (.765, 7.68, .42), (.92, 7.16, .33), (.975, 6.63, .27),
     (1.0, 6.13, .22), (.955, 5.79, .17), (.87, 5.47, .12)],
    [(.012, 8.04, .16), (.34, 7.90, .02), (.63, 7.60, -.20), (.77, 7.11, -.36), (.825, 6.61, -.40),
     (.84, 6.12, -.38), (.80, 5.78, -.35), (.72, 5.44, -.32)],
    [(.012, 7.93, -.08), (.10, 7.77, -.31), (.12, 7.46, -.53), (.10, 7.06, -.62), (.08, 6.60, -.64),
     (.06, 6.10, -.59), (.045, 5.78, -.55), (.035, 5.44, -.51)],
])


def bend(knots, t):
    """A smooth curve through `knots` (along axis 0) at `t` in 0..1; carries on straight past the ends."""
    n = len(knots) - 1
    padded = np.concatenate([[2 * knots[0] - knots[1]], knots, [2 * knots[-1] - knots[-2]]])
    x = np.asarray(t, dtype=float) * n
    i = np.clip(np.floor(x).astype(int), 0, n - 1)
    f = (x - i).reshape(-1, *[1] * (knots.ndim - 1))
    held = np.clip(f, 0, 1)
    a, b, c, d = (padded[i + k] for k in range(4))
    curve = 0.5 * (2 * b + (c - a) * held + (2 * a - 5 * b + 4 * c - d) * held ** 2 + (3 * b - a - 3 * c + d) * held ** 3)
    return curve + (f - held) * (c - b)


def make_hair(hero):
    """A centre-parted bob, just clear of the shoulders: a solid shell with loose locks over it."""
    names = hero.body.names
    weights = np.zeros(len(names))
    weights[names.index("head")] = 1
    steps = 26
    s = np.linspace(0, 1, steps + 1)
    axis = np.array([0.0, 0.0, 0.25])

    def strand(f, t):
        """Points of the strand `f` of the way from the face to the back."""
        guide = bend(GUIDES, np.array([f]))[0]
        return bend(guide, t)

    def outward(path):
        out = (path - axis) * [1, 0, 1]
        out /= np.maximum(np.linalg.norm(out, axis=1, keepdims=True), 1e-9)
        crown = smooth(path[:, 1], 7.2, 7.95)[:, None]
        out = out * (1 - crown) + np.array([0, 1, 0]) * crown
        return out / np.linalg.norm(out, axis=1, keepdims=True)

    def metres(points):
        return hero.body.to_metres(points)

    def roots(path, f):
        """Dark at the parting, blonde a few centimetres away; darkest at the front."""
        away = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))])
        reach = 0.66 - 0.08 * smooth(f, 0.0, 0.12) + 0.12 * smooth(f, 0.2, 0.5)
        k = 1 - smooth(away, 0.03, reach)
        return 1 - k[:, None] * np.array([0.8, 0.825, 0.84])

    # -- the shell: one sheet a side, so nothing shows through between the locks
    pos, nrm, uvs, tris, tint = [], [], [], [], []
    columns, row = 44, steps + 1
    for side in (-1, 1):
        base = len(pos)
        for c, f in enumerate(np.linspace(0.02, 1.06, columns)):
            path = strand(f, s * 0.915)
            out = outward(path)
            path = path - out * (0.006 + 0.024 * smooth(s, 0, 0.12) + 0.02 * smooth(s, 0.3, 0.8))[:, None]
            path[:, 0] -= 0.035 * (1 - smooth(s, 0.0, 0.07))  # the two sheets cross under the parting
            shade = roots(path, f) * (1.0 - 0.38 * smooth(s, 0.12, 0.35) - 0.12 * smooth(s, 0.5, 1.0))[:, None]
            for k in range(row):
                pos.append(path[k] * [side, 1, 1])
                nrm.append(out[k] * [side, 1, 1])
                uvs.append((c / (columns - 1), s[k]))
                tint.append(np.append(shade[k], 1))
        for c in range(columns - 1):
            for k in range(steps):
                a, d = base + c * row + k, base + (c + 1) * row + k
                tris += [(a, a + 1, d), (d, a + 1, d + 1)] if side > 0 else [(a, d, a + 1), (d, d + 1, a + 1)]
    pos, tris = metres(np.array(pos)), np.array(tris)
    under = hero.glb.material("hair-under", hero.texture(strand_texture(1024, 512, strips=1, sheet=True), "PNG", "hairU"),
                              alpha="MASK", cutoff=0.4, roughness=0.75, double=True)
    hero.add("hair-under", pos, np.array(nrm), np.array(uvs), np.tile(weights, (len(pos), 1)), tris, under,
             np.array(tint))

    # -- the locks
    pos, nrm, uvs, tris, tint = [], [], [], [], []

    def lock(side, f, lift, width, lane, level, longer=0.0, wave=1.0, turn=0.0, gather=1.0):
        # Layered: the pieces beside her face are the shortest, and towards the tips the locks gather in twos and threes.
        longer = longer * 1.7 + 0.018 - 0.04 * (1 - smooth(f, 0.02, 0.16))
        path = strand(f, s * (1 + longer))
        centre = (np.floor(np.clip(f, 0, 1) * 17 + 0.3 * side) + 0.5 - 0.3 * side) / 17
        path = path + (strand(centre, s * (1 + longer)) - path) * (0.26 * gather * smooth(s, 0.42, 1.0))[:, None]
        out = outward(path)
        across = np.cross(np.gradient(path, axis=0), out)
        across /= np.maximum(np.linalg.norm(across, axis=1, keepdims=True), 1e-9)
        phase = 9 * f + 1.3 * side + RNG.normal(0, 0.07)  # neighbours wave together
        loose = smooth(s, 0.3, 0.9)
        body = 0.006 + lift * (0.5 + 0.5 * smooth(s, 0, 0.18)) + 0.058 * wave * loose * np.sin(s * 6.5 + phase) + 0.035 * loose - 0.09 * smooth(s, 0.84, 1.0)
        path = path + out * body[:, None] + across * ((0.095 * np.sin(s * 6 + phase * 1.7) + turn) * wave * loose)[:, None]
        path[:, 0] -= 0.026 * (1 - smooth(s, 0.0, 0.05))  # the two sides meet over the parting
        half = width * (1.15 - 0.15 * smooth(s, 0, 0.3)) * (1 - 0.62 * smooth(s, 0.76, 1.02) ** 1.2)
        shade = roots(path, f) * level * (1 + 0.09 * np.sin(f * 31 + side) * np.sin(f * 13 + 2 * side)) * (1 - 0.1 * smooth(s, 0.3, 0.75))[:, None]  # broad, soft sections
        start = len(pos)
        mirror = np.array([side, 1, 1])
        for k in range(steps + 1):
            for edge in (-1, 0, 1):
                pos.append((path[k] + across[k] * half[k] * edge + out[k] * (1 - abs(edge)) * half[k] * 0.16) * mirror)
                nrm.append((out[k] + across[k] * edge * 0.2) * mirror)
                uvs.append(((lane + 0.5 + 0.48 * edge) / 8, s[k]))
                tint.append(np.append(shade[k], 1))
        for k in range(steps):
            for a in (start + k * 3, start + k * 3 + 1):
                quad = [(a, a + 3, a + 1), (a + 1, a + 3, a + 4)]
                tris.extend(quad if side > 0 else [(x, z, y) for x, y, z in quad])

    def tone(level):
        return level * (1 + RNG.normal(0, 0.028)) * (1 + np.array([0.008, 0, -0.016]) * RNG.normal(0, 1))

    for count, lift, level, wide in ((40, 0.004, 0.72, 0.085), (44, 0.018, 0.86, 0.075), (40, 0.032, 0.97, 0.062)):
        for side in (-1, 1):
            for i in range(count):
                f = 0.012 + (i + RNG.uniform(0, 1)) / count * 1.03
                lock(side, f, lift + 0.013 * (i * 0.382 % 1), wide * RNG.uniform(0.8, 1.25), RNG.integers(0, 6),
                     tone(level), RNG.normal(-0.004, 0.02), RNG.uniform(0.85, 1.1))
    # Brighter pieces that frame the face, and a few stray hairs.
    for side in (-1, 1):
        for i in range(9):
            lock(side, -0.012 + 0.062 * (i * 0.618 % 1), 0.05 + 0.003 * i, RNG.uniform(0.034, 0.055),
                 RNG.integers(0, 6), tone(1.1), RNG.normal(-0.01, 0.015), 0.9)
        for i in range(26):
            f = RNG.uniform(-0.02, 1.0)
            lock(side, f, 0.052 + 0.001 * i, RNG.uniform(0.02, 0.045), RNG.integers(6, 8), tone(1.05),
                 RNG.normal(0.0, 0.02), RNG.uniform(1.2, 2.2), RNG.normal(0, 0.02))

    nrm = np.array(nrm)
    nrm /= np.linalg.norm(nrm, axis=1, keepdims=True)
    material = hero.glb.material("hair", hero.texture(strand_texture(), "PNG", "hair"),
                                 alpha="MASK", cutoff=0.4, roughness=0.6, double=True)
    hero.add("hair", metres(np.array(pos)), nrm, np.array(uvs), np.tile(weights, (len(pos), 1)), np.array(tris), material,
             np.clip(np.array(tint), 0, 1.3))


def skull(hero):
    """The middle of the head, for placing the hairline."""
    return np.array([0.0, hero.joint["head"][1] + 0.08, hero.joint["head"][2] + 0.012])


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


def build(assets, out, outfit="sport"):
    hero = Heroine(assets)
    b, glb, joint = hero.body, hero.glb, hero.joint
    y = b.pos[:, 1]

    sport = outfit == "sport"
    shoes = hero.proxy(f"proxies/shoes_shoes0{6 if sport else 2}.pack")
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
    hidden |= covered | ((b.share("shin", "foot", "toe") > 0.5) & (y < boot_top - 0.03))
    keep = np.flatnonzero(~hidden[b.faces].all(axis=1))
    left, right, top_v, bottom_v = FACE_UV
    corner = b.uvs[b.face_uvs[keep]]
    on_head = ((corner[..., 0] > left) & (corner[..., 0] < right) & (corner[..., 1] > top_v) & (corner[..., 1] < bottom_v)).all(axis=1)
    on_head &= (y[b.faces[keep]] > joint["neck"][1] - 0.03).all(axis=1)
    # Behind the lips: a part of its own, so that only the head needs moving shapes.
    in_mouth = ~on_head & (b.share("head")[b.faces[keep]] > 0.9).all(axis=1) & (np.abs(b.moves["open"][b.faces[keep]]).max(axis=(1, 2)) > 1e-6)
    plain = hero.texture(complexion(hero), name="body")
    looks = {"body": glb.material("skin", plain, roughness=0.5), "mouth": glb.material("mouth", plain, roughness=0.5),
             "face": glb.material("face", hero.texture(face_skin(hero), name="face"), roughness=0.5)}
    for name, part in (("body", keep[~on_head & ~in_mouth]), ("mouth", keep[in_mouth]), ("face", keep[on_head])):
        vertex, coords, tris = split_by_uv(b.faces[part], b.face_uvs[part], b.uvs)
        if name == "face":
            coords = np.stack([(coords[:, 0] - left) / (right - left),
                               (coords[:, 1] - (1 - bottom_v)) / (bottom_v - top_v)], axis=1)
        hero.add(name, b.pos[vertex], b.normals[vertex], coords, b.weights[vertex], tris, looks[name],
                 moves={face: m[vertex] for face, m in b.moves.items()} if name != "body" else None)

    if sport:
        make_tee(hero, glb.material("tee", color=(0.74, 0.755, 0.78, 1), roughness=0.8, double=True))
        make_leggings(hero, glb.material("leggings", color=(0.03, 0.04, 0.062, 1), roughness=0.62, double=True))
        shoe = glb.material("shoe", hero.texture(running_shoe(hero.source("outfit_shoes06.jpg")), name="shoe"), roughness=0.62, double=True)
        make_trainers(hero, shoes, shoe)
        fabric((0, 0, 0)), leather((0, 0, 0))  # draw as many random numbers as the dress does, so her hair falls the same
    else:
        # White strappy dress and pearls.
        white = glb.material("dress", hero.texture(fabric((238, 229, 212)), name="dress"), roughness=0.66, double=True)
        seam = glb.material("seam", color=(0.8, 0.77, 0.72, 1), roughness=0.6)
        grid = make_dress(hero, white, seam)
        make_straps(hero, grid, white)
        pearl = glb.material("pearl", color=(0.78, 0.66, 0.56, 1), roughness=0.27, metalness=0.2)
        make_choker(hero, pearl)

        make_boots(hero, shoes, boot_top)

    # Face.
    eyes = hero.proxy("proxies/eyes_high-poly.pack")
    eye_mat = glb.material("eyes", hero.texture(grey_blue_eyes(hero.source("eyes_blue.png")), "PNG", "eyes"),
                           roughness=0.1, alpha="MASK", cutoff=0.5)
    hero.add_proxy("eyes", eyes, eye_mat)
    lash_mat = glb.material("lashes", hero.texture(lash_picture(hero.source("eyelashes_eyelashes01.png")), "PNG", "lashes"),
                            alpha="BLEND", roughness=0.8, double=True)
    lashes = hero.proxy("proxies/eyelashes_eyelashes01.pack")
    fitted = len(lashes["pos"])
    lashes = upper_lashes(lashes)
    hero.add_proxy("lashes", lashes, lash_mat, colour=lambda p: np.stack(
        [np.ones(len(p))] * 3 + [np.where(np.arange(len(p)) >= fitted, 1.0, 0.4)], axis=1))

    add_teeth(hero)

    make_hair(hero)

    out.parent.mkdir(parents=True, exist_ok=True)
    glb.save(out)
    height = b.pos[b.used, 1].max()
    print(f"{out}: {out.stat().st_size / 1e6:.1f} MB, height {height:.2f} m, {len(b.names)} joints")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "starbough")
    parser.add_argument("--out", type=Path, default=GAME / "assets" / "heroine.glb")
    parser.add_argument("--outfit", choices=("sport", "dress"), default="sport")
    args = parser.parse_args()
    build(fetch(args.cache), args.out, args.outfit)
