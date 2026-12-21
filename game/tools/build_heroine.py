#!/usr/bin/env python3
"""Build the heroine, Tamsin Vale, as a skinned GLB.

Body, face parts, base hair and shoes come from CC0 MakeHuman data. Her face
shape, colouring, dress, choker, boots and skeleton layout are defined here.

    python3 game/tools/build_heroine.py [--cache DIR] [--out game/assets/heroine.glb]
"""

import argparse
import io
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from glbwrite import Glb
from meshops import catmull_clark, hull, icosphere, nearest, ray_to_hull, split_by_uv, tube, vertex_normals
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
    # A soft oval face: open eyes, a small straight nose, full lips.
    "head/head-oval": 0.55,
        "head/head-scale-horiz-decr": 0.22,
    "forehead/forehead-scale-vert-decr": 0.3,
    "chin/chin-height-decr": 0.25,
    "chin/chin-width-decr": 0.55,
    "chin/chin-bones-decr": 0.55,
    "chin/chin-prominent-decr": 0.15,
    "cheek/l-cheek-bones-incr": 0.4,
    "cheek/r-cheek-bones-incr": 0.4,
    "eyes/l-eye-scale-incr": 0.5,
    "eyes/r-eye-scale-incr": 0.5,
    "eyes/l-eye-height2-incr": 0.12,
    "eyes/r-eye-height2-incr": 0.12,
    "eyes/l-eye-corner2-up": 0.25,
    "eyes/r-eye-corner2-up": 0.25,
    "eyes/l-eye-bag-decr": 0.7,
    "eyes/r-eye-bag-decr": 0.7,
    "eyebrows/eyebrows-angle-up": 0.3,
    "eyebrows/eyebrows-trans-up": 0.2,
    "eyebrows/eyebrows-trans-backward": 0.3,
    "nose/nose-scale-horiz-decr": 0.5,
    "nose/nose-flaring-decr": 0.6,
    "nose/nose-nostrils-width-decr": 0.5,
    "nose/nose-volume-decr": 0.2,
    "nose/nose-point-width-decr": 0.3,
    "nose/nose-point-up": 0.15,
    "nose/nose-hump-decr": 0.4,
    "mouth/mouth-upperlip-volume-incr": 0.12,
    "mouth/mouth-philtrum-volume-decr": 0.35,
    "mouth/mouth-lowerlip-volume-incr": 0.2,
    "mouth/mouth-trans-up": 0.35,
    "mouth/mouth-cupidsbow-incr": 0.3,
    "mouth/mouth-angles-up": 0.5,
    # Slim shoulders, arms and neck.
    "torso/torso-scale-horiz-decr": 0.35,
    "torso/torso-vshape-decr": 0.35,
    "torso/torso-muscle-dorsi-decr": 0.4,
    "neck/neck-scale-horiz-decr": 0.3,
    "neck/neck-scale-vert-incr": 0.2,
    "armslegs/l-upperarm-shoulder-muscle-decr": 0.7,
    "armslegs/r-upperarm-shoulder-muscle-decr": 0.7,
    "armslegs/l-upperarm-fat-decr": 0.35,
    "armslegs/r-upperarm-fat-decr": 0.35,
    "armslegs/l-hand-scale-decr": 0.25,
    "armslegs/r-hand-scale-decr": 0.25,
    "armslegs/l-lowerleg-muscle-decr": 0.3,
    "armslegs/r-lowerleg-muscle-decr": 0.3,
    # A hint of a smile, open brows and relaxed lids.
    "expression/units/caucasian/mouth-corner-puller": 0.3,
    "expression/units/caucasian/eyebrows-left-inner-up": 0.35,
    "expression/units/caucasian/eyebrows-right-inner-up": 0.35,
    "expression/units/caucasian/eye-left-closure": 0.1,
    "expression/units/caucasian/eye-right-closure": 0.1,
}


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


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


class Body:
    def __init__(self, assets):
        meta, a = load_pack(assets / "base.pack")
        positions = a["positions"].reshape(-1, 3).astype(np.float64).copy()
        targets = Targets(assets / "targets.pack")
        for name, weight in SHAPE.items():
            targets.apply(positions, name, weight)
        shut = positions.copy()
        for side in ("left", "right"):
            targets.apply(shut, f"expression/units/caucasian/eye-{side}-closure", 0.92)
        self.raw_shut = shut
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
        points, self.faces, self.face_uvs, self.uvs, (self.weights, self.lips) = catmull_clark(
            metres, quads[skin_faces], face_uvs[skin_faces], uvs, [weights, lips])
        self.pos = points
        self.blink = catmull_clark(self.to_metres(shut), quads[skin_faces], face_uvs[skin_faces], uvs, [])[0] - points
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
    def __init__(self, assets):
        self.assets = assets
        self.body = Body(assets)
        self.glb = Glb()
        self.glb.skeleton(self.body.names, self.body.parents, self.body.joints)
        b = self.body
        self.joint = {n: b.joints[i] for i, n in enumerate(b.names)}

    def add(self, name, positions, normals, uvs, weights, tris, material, colours=None, blink=None):
        """Attach one mesh; keep the four strongest joints per vertex."""
        order = np.argsort(weights, axis=1)[:, ::-1][:, :4]
        top = np.take_along_axis(weights, order, axis=1)
        top = top / top.sum(axis=1, keepdims=True)
        order[top == 0] = 0
        self.glb.skinned_mesh(name, positions, normals, uvs, tris, order, top, material, colours,
                              None if blink is None else ("blink", blink))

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
        blink = ((self.body.raw_shut - base)[refs] * bary[:, :, None]).sum(axis=1) * SCALE
        weights = (self.body.base_weights[refs] * np.clip(bary, 0, None)[:, :, None]).sum(axis=1)
        weights /= weights.sum(axis=1, keepdims=True)
        sizes = a["faceSizes"]
        ends = np.cumsum(sizes)
        return {
            "pos": self.body.to_metres(points),
            "blink": blink,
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
                 part["blink"][vertex] if name == "lashes" else None)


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


def blond(image, size):
    """Re-colour hair: brightness picks a point on a cool ash-blonde ramp."""
    source = image.convert("RGBA").resize((size, size), Image.LANCZOS)
    data = np.asarray(source, dtype=np.float32) / 255
    light = data[..., 0] * 0.3 + data[..., 1] * 0.59 + data[..., 2] * 0.11
    visible = light[data[..., 3] > 0.3]
    low, high = np.percentile(visible, [3, 99])
    t = np.clip((light - low) / max(high - low, 1e-3), 0, 1)
    stops = np.array([0.0, 0.35, 0.7, 1.0])
    ramp = np.array([[138, 112, 86], [188, 163, 130], [220, 199, 165], [244, 232, 208]], dtype=np.float32)
    rgb = np.stack([np.interp(t, stops, ramp[:, i]) for i in range(3)], axis=-1)
    out = np.dstack([rgb, data[..., 3] * 255]).astype("u1")
    return Image.fromarray(out, "RGBA")


def tinted(image, colour, opacity=1.0):
    data = np.asarray(image.convert("RGBA"), dtype=np.float32).copy()
    data[..., :3] = np.array(colour, dtype=np.float32)
    data[..., 3] *= opacity
    return Image.fromarray(data.astype("u1"), "RGBA")


def grey_blue_eyes(image):
    data = np.asarray(image.convert("RGBA"), dtype=np.float32).copy()
    rgb = data[..., :3]
    grey = (rgb * np.array([0.3, 0.59, 0.11])).sum(axis=-1, keepdims=True)
    iris = np.clip((rgb.max(axis=-1) - rgb.min(axis=-1) - 25) / 45, 0, 1)[..., None]
    softer = (rgb * 0.24 + grey * 0.76) * 1.12
    white = rgb * np.array([0.9, 0.885, 0.875])
    data[..., :3] = softer * iris + white * (1 - iris)
    return Image.fromarray(np.clip(data, 0, 255).astype("u1"), "RGBA")


def paint_mask(body, strength, size):
    """Rasterise a per-vertex strength into texture space, softly."""
    mask = Image.new("F", (size, size), 0.0)
    draw = ImageDraw.Draw(mask)
    values = strength[body.faces].mean(axis=1)
    for index in np.flatnonzero(values > 0.02):
        points = [(body.uvs[i, 0] * size, (1 - body.uvs[i, 1]) * size) for i in body.face_uvs[index]]
        draw.polygon(points, fill=float(values[index]))
    soft = Image.fromarray((np.clip(np.asarray(mask), 0, 1) * 255).astype("u1"))
    return np.asarray(soft.filter(ImageFilter.GaussianBlur(size / 650)), dtype=np.float32)[..., None] / 255


def freckles(body, density, image, count=420):
    """Dot faint freckles where `density` (per vertex) is high."""
    size = image.size[0]
    weight = density[body.faces].mean(axis=1)
    chosen = RNG.choice(len(body.faces), size=count, p=weight / weight.sum())
    layer = Image.new("RGBA", image.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for index in chosen:
        corners = body.uvs[body.face_uvs[index]]
        mix = RNG.dirichlet([1, 1, 1, 1])
        u, v = mix @ corners
        r = size / 2048 * RNG.uniform(0.6, 1.25)
        x, y = u * size, (1 - v) * size
        draw.ellipse([x - r, y - r, x + r, y + r], fill=(138, 84, 58, int(RNG.uniform(28, 70))))
    layer = layer.filter(ImageFilter.GaussianBlur(size / 2600))
    return Image.alpha_composite(image.convert("RGBA"), layer).convert("RGB")


def complexion(hero):
    """Warm the skin, then add lip colour, a little blush and freckles."""
    b = hero.body
    size = 2048
    skin = np.asarray(hero.source("skin_young_caucasian_female.jpg").convert("RGB").resize((size, size)),
                      dtype=np.float32)
    skin = skin * np.array([1.0, 0.92, 0.86], dtype=np.float32)
    # Calm the source texture's strong reds (knees, elbows, eyelids).
    tone = np.median(skin[600:900, 500:1000].reshape(-1, 3), axis=0)
    light = skin.mean(axis=-1, keepdims=True)
    red = np.clip((skin[..., :1] / np.maximum(light, 1) - tone[0] / tone.mean()) * 7, 0, 1)
    even = tone[None, None, :] * (0.35 + 0.65 * light / tone.mean())
    skin = skin * (1 - red * 0.62) + even * red * 0.62
    # Hair roots on the scalp, so no skin shows through the parting.
    centre, _ = skull(hero)
    p = b.pos - centre
    scalp = smooth(p[:, 1] - hairline(np.arctan2(p[:, 0], p[:, 2])), -0.002, 0.008) * (b.share("head") > 0.5) * b.used
    scalp = paint_mask(b, scalp * (np.abs(p[:, 0]) < 0.075), size) * 0.9
    skin = skin * (1 - scalp) + np.array([104, 80, 58], dtype=np.float32) * scalp
    lips = paint_mask(b, np.clip(b.lips * 2.4 - 1.0, 0, 1), size) * 0.5
    skin = skin * (1 - lips) + np.array([160, 82, 78], dtype=np.float32) * lips
    head = hero.joint["head"]
    front = smooth(b.pos[:, 2], head[2] + 0.02, head[2] + 0.05)

    def spot(x, y, spread):
        centre = np.array([x, head[1] + y, head[2] + 0.085])
        return np.exp(-(((b.pos - centre) / np.array(spread)) ** 2).sum(axis=1)) * front * b.used

    blush = spot(-0.038, 0.01, (0.022, 0.018, 0.05)) + spot(0.038, 0.01, (0.022, 0.018, 0.05))
    blush = paint_mask(b, blush, size) * 0.17
    skin = skin * (1 - blush) + np.array([208, 104, 92], dtype=np.float32) * blush
    image = Image.fromarray(np.clip(skin, 0, 255).astype("u1"))
    dusting = (spot(0, 0.028, (0.02, 0.016, 0.06)) + spot(-0.032, 0.02, (0.02, 0.014, 0.05))
               + spot(0.032, 0.02, (0.02, 0.014, 0.05)))
    return freckles(b, dusting * (1 - np.clip(b.lips * 3, 0, 1)), image)


# -- the dress ---------------------------------------------------------------------

def dress_profile(joint):
    """Neckline and hem heights. `front` is +1 facing forward, -1 behind."""
    shoulder = joint["upperArm.L"][1]
    knee = joint["shin.L"][1]

    def top(front):
        ahead, side, back = shoulder - 0.062, shoulder - 0.084, shoulder - 0.15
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
        x = side * 0.082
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
        path[1:-1] = path[1:-1] * 0.5 + (path[:-2] + path[2:]) * 0.25
        pos, nrm, tris, src = tube(path, 0.0024, sides=6)
        weights = b.weights[near][nearest(path, b.pos[near])]
        hero.add(f"strap{side}", pos, nrm, np.zeros((len(pos), 2)), weights[src], tris, material)


def make_choker(hero, material):
    """Five rows of pearls wrapped round the neck."""
    b, joint = hero.body, hero.joint
    neck = b.used & (b.share("neck") > 0.35) & (np.abs(b.pos[:, 0]) < 0.07)
    cloud, cloud_weights = b.pos[neck], b.weights[neck]
    ball, faces = icosphere(1)
    base_y = joint["neck"][1] + (joint["head"][1] - joint["neck"][1]) * 0.2
    size = 0.0026
    tilt = 0.24  # the front hangs lower than the nape
    pos, nrm, wgt, tris = [], [], [], []
    for row in range(6):
        y = base_y + row * size * 1.95
        level = cloud[:, 1] + tilt * (cloud[:, 2] - joint["neck"][2])
        band = cloud[np.abs(level - y) < 0.007]
        ring = hull(band[:, [0, 2]])
        closed = np.vstack([ring, ring[:1]])
        length = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(closed, axis=0), axis=1))])
        count = int(length[-1] / (size * 1.93))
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


# -- assembly ----------------------------------------------------------------------

def strand_texture(width=1024, height=1024, strips=8):
    """Eight locks side by side: solid through the middle, feathered at the edges."""
    v = np.linspace(0, 1, height)[:, None]
    lane = width // strips
    light = np.zeros((height, width), dtype=np.float32)
    alpha = np.zeros((height, width), dtype=np.float32)
    for strip in range(strips):
        u = np.linspace(-1, 1, lane)[None, :]
        wisp = strip >= 5
        # Fine streaks that run the length of the lock and wander a little.
        streaks = np.zeros((height, lane))
        for grain, amount in ((3, 0.2), (9, 0.4), (26, 0.4)):
            knots = RNG.random((7, lane // grain + 4))
            row = np.linspace(0, 5.999, height)
            i, f = row.astype(int), (row % 1)[:, None]
            f = f * f * (3 - 2 * f)
            line = knots[i] * (1 - f) + knots[i + 1] * f
            x = np.linspace(0, knots.shape[1] - 1.001, lane)
            j, g = x.astype(int), x % 1
            streaks += (line[:, j] * (1 - g) + line[:, j + 1] * g) * amount
        light[:, strip * lane:(strip + 1) * lane] = streaks
        # Each column is a group of hairs with its own length and its own gap.
        ends = np.repeat(RNG.uniform(0.84 if not wisp else 0.62, 1.0, lane // 3 + 1), 3)[None, :lane]
        solid = 0.72 if not wisp else 0.24
        gaps = np.repeat(RNG.random(lane // 2 + 1), 2)[None, :lane]
        reach = solid + (1 - solid) * gaps ** (0.8 if not wisp else 1.4)
        narrow = 1 - 0.3 * smooth(v, 0.55, 1.0)
        alpha[:, strip * lane:(strip + 1) * lane] = (
            np.clip((reach * narrow - np.abs(u)) * 9 + 0.2, 0, 1) * np.clip((ends - v) / 0.03, 0, 1))
    ramp = np.array([[146, 108, 76], [196, 157, 116], [231, 197, 153], [250, 224, 184]], dtype=np.float32)
    rgb = np.stack([np.interp(light, [0.15, 0.42, 0.62, 0.88], ramp[:, i]) for i in range(3)], axis=-1)
    root = (1 - smooth(v, 0.02, 0.27))[..., None]
    rgb = rgb * (1 - root * np.array([0.42, 0.48, 0.54], dtype=np.float32))
    rgb = rgb * (0.94 + 0.12 * smooth(v, 0.4, 1.0))[..., None]
    alpha[:, ::lane] = 0
    alpha[:, lane - 1::lane] = 0
    out = np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype("u1")
    return Image.fromarray(out, "RGBA")


def hairline(az):
    """Height of the hairline above the skull centre, by angle from straight ahead."""
    return np.interp(np.abs(az), [0.0, 0.5, 0.85, 1.12, 1.4, 1.9, np.pi],
                     [0.018, 0.017, 0.002, -0.03, -0.045, -0.085, -0.1])


def skull(hero):
    """The point the hair is laid around, and the scalp relative to it."""
    centre = np.array([0.0, hero.joint["head"][1] + 0.08, hero.joint["head"][2] + 0.012])
    b = hero.body
    head = b.pos[b.used & (b.share("head") > 0.9)] - centre
    return centre, head


def make_hair(hero):
    """A centre-parted, shoulder-length bob in loose, separate pieces.

    The CC0 blunt cut, lengthened, is the opaque underlayer; several hundred
    locks are then laid from the parting over the skull and left to hang.
    """
    joint = hero.joint
    centre, head = skull(hero)
    part = -0.004
    end = joint["upperArm.L"][1] + 0.036 - centre[1]

    # Two smooth envelopes: the skull itself, and the ring its widest part makes.
    dome = head[(head[:, 1] > -0.04)]
    band = head[(head[:, 1] > -0.075) & (head[:, 1] < 0.02) & (np.abs(np.arctan2(head[:, 0], head[:, 2])) > 0.6)]
    ring = hull(band[:, [0, 2]])
    dome_r = np.linalg.norm(dome, axis=1)
    dome_d = dome / dome_r[:, None]

    def ring_radius(az):
        d = np.stack([np.sin(az), np.cos(az)], axis=-1).reshape(-1, 2)
        return ray_to_hull(ring, np.zeros(2), d)

    def surface(d):
        """Point on the envelope in each unit direction."""
        close = d @ dome_d.T
        cap = np.where(close > 0.93, close * dome_r[None, :], 0).max(axis=1)
        az, up = np.arctan2(d[:, 0], d[:, 2]), np.arcsin(np.clip(d[:, 1], -1, 1))
        around = ring_radius(az) / np.maximum(np.cos(up), 0.3)
        blend = smooth(up, -0.1, 0.5)
        return d * (around * (1 - blend) + np.maximum(cap, 0.055) * blend)[:, None]

    # -- the underlayer, tucked inside the locks
    hair = hero.proxy("proxies/hair_toigo_blunt_bob.pack")
    pos = hair["pos"] - centre
    below = np.clip(-0.035 - pos[:, 1], 0, None)
    pos[:, 1] = np.where(below > 0, -0.035 - below * (-0.035 - end - 0.02) / below.max(), pos[:, 1])
    az = np.arctan2(pos[:, 0], pos[:, 2])
    r = np.hypot(pos[:, 0], pos[:, 2])
    inside = np.minimum(r, ring_radius(az) + 0.003 - 0.012 * smooth(-pos[:, 1], 0.05, 0.2)) / np.maximum(r, 1e-6)
    pos[:, [0, 2]] *= np.where(pos[:, 1] < 0.0, inside, 1.0)[:, None]
    hair["pos"] = centre + pos

    def shade(points):
        p = points - centre
        az = np.abs(np.arctan2(p[:, 0], p[:, 2]))
        tone = np.array([0.42, 0.4, 0.38]) * (1 - 0.45 * smooth(p[:, 1], -0.05, 0.05))[:, None]
        return np.hstack([tone, (az > 1.0).astype(float)[:, None]])

    under = hero.glb.material(
        "hair-under", hero.texture(blond(hero.source("hair_toigo_blunt_bob.png"), 512), "PNG", "hairU"),
        alpha="MASK", cutoff=0.4, roughness=0.75, double=True)
    hero.add_proxy("hair-under", hair, under, colour=shade)

    # -- the locks
    pos, nrm, uvs, tris, tint = [], [], [], [], []
    steps = 26
    s = np.linspace(0, 1, steps + 1)
    turn = 0.4  # share of a lock spent on the skull
    front, back = np.radians(76.5), np.radians(-52)  # where the parting starts and ends, from straight up
    clumps = {side: np.sort(RNG.uniform(0, 1, 30)) for side in (-1, 1)}
    habits = {side: np.stack([RNG.normal(0, 0.6, 30), RNG.normal(0, 0.009, 30), RNG.uniform(0.6, 1.25, 30)], 1)
              for side in (-1, 1)}
    edge_of_face = 0.79

    def lock(side, f, along, lift, width, lane, colour, loose=1.0):
        spot = np.argmin(np.abs(clumps[side] - f))
        phase, longer, curl = habits[side][spot]
        gathered = f + (clumps[side][spot] - f) * 0.7 * smooth(s, 0.4, 1.0)
        az = side * (edge_of_face + (np.pi + 0.04 - edge_of_face) * gathered)
        az = az - side * 0.07 * (1 - f) ** 6 * smooth(s, 0.45, 0.75)  # the front falls in along the cheek
        tilt = front * (1 - along) + back * along
        root = np.array([part + side * 0.006, np.cos(tilt), np.sin(tilt)])
        root /= np.linalg.norm(root)
        fall = -0.44 * (1 - f) ** 2 - 0.12  # the front pieces keep sweeping down to the cheekbone
        q = np.clip(s / turn, 0, 1)[:, None]
        drop = np.stack([np.sin(az) * np.cos(fall), np.full_like(az, np.sin(fall)), np.cos(az) * np.cos(fall)], 1)
        mixed = root * (1 - q) + drop * q
        mixed += np.sin(np.pi * q) * np.array([side * 0.05, 0.16 + 0.1 * along, 0.0])
        path = surface(mixed / np.linalg.norm(mixed, axis=1, keepdims=True))
        # Below the cheekbone it hangs, and turns in a little at the ends.
        hang = s > turn
        h = ((s - turn) / (1 - turn))[hang]
        y0 = path[~hang][-1][1]
        low = end + longer + RNG.normal(0, 0.005)
        ring_r = ring_radius(az[hang]) * (1 - 0.1 * smooth(h, 0.35, 1.0) * (0.4 + 0.6 * f))
        path[hang] = np.stack([np.sin(az[hang]) * ring_r, y0 + (low - y0) * h, np.cos(az[hang]) * ring_r], 1)
        for _ in range(4):
            path[1:-1] = path[1:-1] * 0.5 + (path[:-2] + path[2:]) * 0.25
        out = path * np.array([1, 0.6, 1]) * np.where(path[:, 1:2] > 0, 1, [[1, 0.2, 1]])
        out /= np.linalg.norm(out, axis=1, keepdims=True)
        across = np.cross(np.gradient(path, axis=0), out)
        across /= np.maximum(np.linalg.norm(across, axis=1, keepdims=True), 1e-9)
        # Soft waves shared by neighbouring pieces, stronger towards the ends.
        swing = 0.0052 * curl * loose * smooth(s, 0.35, 0.8)
        beat = path[:, 1] * 66 + 2.2 * f * np.pi + phase + side * 0.7
        crown = smooth(path[:, 1], 0.02, 0.07)
        body = 0.002 + (0.0095 + lift) * smooth(s, 0, 0.2) + crown * (0.008 + 0.004 * smooth(s, 0, 0.12))
        path = path + out * (body + swing * np.sin(beat))[:, None] + across * (swing * np.cos(beat * 0.9))[:, None]
        half = width * (0.7 + 0.3 * smooth(s, 0, 0.25)) * (1 - 0.4 * smooth(s, 0.7, 1))
        base = len(pos)
        for k in range(steps + 1):
            for edge in (-1, 0, 1):
                pos.append(centre + path[k] + across[k] * half[k] * edge + out[k] * (1 - abs(edge)) * 0.0016)
                nrm.append(out[k] + across[k] * edge * 0.18)
                uvs.append(((lane + 0.5 + 0.48 * edge) / 8, s[k]))
                tint.append(colour)
        for k in range(steps):
            for a in (base + k * 3, base + k * 3 + 1):
                tris.extend([(a, a + 3, a + 1), (a + 1, a + 3, a + 4)])

    def tone(level):
        return np.append(level * (1 + RNG.normal(0, 0.05)) * (1 + np.array([0.02, 0, -0.03]) * RNG.normal(0, 1)), 1)

    for count, lift, level, wide in ((95, 0.0, 0.74, 0.0095), (95, 0.0025, 0.88, 0.0085), (60, 0.005, 1.0, 0.0065)):
        for side in (-1, 1):
            for i in range(count):
                f = (i + RNG.uniform(0, 1)) / count
                along = np.clip(f ** 0.8 + RNG.normal(0, 0.025), 0, 1)
                lane = RNG.integers(0, 5) if level < 1 else RNG.integers(2, 8)
                lock(side, f, along, lift + RNG.uniform(0, 0.0015), wide * RNG.uniform(0.85, 1.2), lane, tone(level))
    # Lighter, looser pieces along the edge of the face.
    for side in (-1, 1):
        for i in range(12):
            lock(side, RNG.uniform(-0.03, 0.05), RNG.uniform(0, 0.05), 0.004 + 0.003 * RNG.random(),
                 RNG.uniform(0.003, 0.006), RNG.integers(4, 8), tone(1.08), loose=1.5)

    nrm = np.array(nrm)
    nrm /= np.linalg.norm(nrm, axis=1, keepdims=True)
    weights = np.zeros((len(pos), len(hero.body.names)))
    weights[:, hero.body.names.index("head")] = 1
    material = hero.glb.material("hair", hero.texture(strand_texture(), "PNG", "hair"),
                                 alpha="MASK", cutoff=0.4, roughness=0.72, double=True)
    hero.add("hair", np.array(pos), nrm, np.array(uvs), weights, np.array(tris), material,
             np.clip(np.array(tint), 0, 1))


def build(assets, out):
    hero = Heroine(assets)
    b, glb, joint = hero.body, hero.glb, hero.joint
    y = b.pos[:, 1]

    shoes = hero.proxy("proxies/shoes_shoes02.pack")
    boot_top = joint["foot.L"][1] + 0.105

    # Skin, leaving out what the dress and boots hide for good.
    top, hem = dress_profile(joint)
    front = np.cos(np.arctan2(b.pos[:, 0], b.pos[:, 2] - joint["chest"][2]))
    torso = b.share("hips", "spine", "chest", "upperChest", "thigh") > 0.75
    hidden = torso & (y > hem + 0.035) & (y < top(front) - 0.03)
    covered = np.zeros(b.original_count, dtype=bool)
    covered[shoes["delete"]] = True
    # Carry the shoes' hidden vertices through the subdivision.
    ends = np.stack([b.quads_before, np.roll(b.quads_before, -1, axis=1)], axis=2).reshape(-1, 2)
    edges = np.unique(np.sort(ends, axis=1), axis=0)
    covered = np.concatenate([covered, covered[edges].all(axis=1), covered[b.quads_before].all(axis=1)])
    hidden |= covered | ((b.share("shin", "foot", "toe") > 0.5) & (y < boot_top - 0.03))
    keep = np.flatnonzero(~hidden[b.faces].all(axis=1))
    vertex, coords, tris = split_by_uv(b.faces[keep], b.face_uvs[keep], b.uvs)
    skin = glb.material("skin", hero.texture(complexion(hero), name="skin"), roughness=0.5)
    hero.add("body", b.pos[vertex], b.normals[vertex], coords, b.weights[vertex], tris, skin, blink=b.blink[vertex])

    # White strappy dress and pearls.
    white = glb.material("dress", hero.texture(fabric((238, 229, 212)), name="dress"), roughness=0.66, double=True)
    seam = glb.material("seam", color=(0.62, 0.6, 0.56, 1), roughness=0.6)
    grid = make_dress(hero, white, seam)
    make_straps(hero, grid, seam)
    pearl = glb.material("pearl", color=(0.8, 0.71, 0.6, 1), roughness=0.22, metalness=0.1)
    make_choker(hero, pearl)

    make_boots(hero, shoes, boot_top)

    # Face.
    eyes = hero.proxy("proxies/eyes_high-poly.pack")
    eye_mat = glb.material("eyes", hero.texture(grey_blue_eyes(hero.source("eyes_blue.png")), "PNG", "eyes"),
                           roughness=0.1, alpha="MASK", cutoff=0.5)
    hero.add_proxy("eyes", eyes, eye_mat)
    brow_mat = glb.material(
        "brows", hero.texture(tinted(hero.source("eyebrows_eyebrow001.png"), (112, 84, 60)), "PNG", "brows"),
        alpha="BLEND", roughness=0.8, double=True)
    hero.add_proxy("brows", hero.proxy("proxies/eyebrows_eyebrow001.pack"), brow_mat, inflate=0.0009)
    lash_mat = glb.material(
        "lashes", hero.texture(tinted(hero.source("eyelashes_eyelashes01.png"), (58, 42, 32), 0.85), "PNG", "lashes"),
        alpha="BLEND", roughness=0.8, double=True)
    hero.add_proxy("lashes", hero.proxy("proxies/eyelashes_eyelashes01.pack"), lash_mat)

    make_hair(hero)

    out.parent.mkdir(parents=True, exist_ok=True)
    glb.save(out)
    height = b.pos[b.used, 1].max()
    print(f"{out}: {out.stat().st_size / 1e6:.1f} MB, height {height:.2f} m, {len(b.names)} joints")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "starbough")
    parser.add_argument("--out", type=Path, default=GAME / "assets" / "heroine.glb")
    args = parser.parse_args()
    build(fetch(args.cache), args.out)
