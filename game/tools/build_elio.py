#!/usr/bin/env python3
"""Build Elio as a skinned GLB on the same skeleton as Tamsin and Aurelia.

A strong young man in his late twenties: a square jaw with stubble, heavy brows, short dark brown hair, hazel eyes. He wears a linen shirt with its
sleeves rolled up, an open vest with an embroidered hem, trousers, a belt and boots. He is modelled with his eyes as
high as theirs, for the game knows that height, and made taller there (js/women.js).

    python3 game/tools/build_elio.py [--cache DIR] [--out game/assets/elio.glb]
"""

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

import build_heroine as h
import build_people as folk
import ears
import groom
import hair
from arms import Arms
from canopy import cut
from meshops import nearest, split_by_uv, tube, vertex_normals
from mhdata import fetch

UNIT = "expression/units/caucasian/"
MALE = "macrodetails/universal-male-young-"
SHAPE = {
    MALE + "maxmuscle-averageweight": 0.72,
    MALE + "averagemuscle-averageweight": 0.28,
    "macrodetails/caucasian-male-young": 1.0,
    "macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions": 0.85,
    # Broad shoulders and chest, a narrow waist, a strong neck.
    "torso/torso-vshape-incr": 0.35,
    "torso/torso-muscle-pectoral-incr": 0.35,
    "torso/torso-muscle-dorsi-incr": 0.35,
    "stomach/stomach-tone-incr": 0.7,
    "neck/neck-scale-horiz-incr": 0.35,
    "neck/neck-scale-depth-incr": 0.25,
    "armslegs/%-upperarm-muscle-incr": 0.35,
    "armslegs/%-lowerarm-muscle-incr": 0.35,
    "ears/%-ear-wing-decr": 0.5,
    # A square jaw and chin, a strong straight nose, deep-set eyes under a low, heavy brow.
    "head/head-square": 0.08,
    "head/head-oval": 0.15,
    "cheek/%-cheek-bones-incr": 0.5,
    "cheek/%-cheek-volume-decr": 0.35,
    "cheek/%-cheek-inner-decr": 0.2,
    "chin/chin-jaw-drop-incr": 0.15,
    "chin/chin-width-incr": 0.1,
    "chin/chin-bones-incr": 0.45,
    "chin/chin-prominent-incr": 0.45,
    "chin/chin-height-incr": 0.2,
    "chin/chin-cleft-incr": 0.35,
    "forehead/forehead-scale-vert-decr": 0.25,
    "forehead/forehead-nubian-decr": 0.3,
    "eyes/%-eye-scale-incr": 0.15,
    "eyes/%-eye-height2-incr": 0.2,
    "eyes/%-eye-push1-in": 0.2,
    "eyes/%-eye-bag-decr": 0.4,
    "eyebrows/eyebrows-trans-down": 0.2,
    "eyebrows/eyebrows-trans-forward": 0.2,
    "nose/nose-scale-vert-decr": 0.1,
    "nose/nose-point-width-decr": 0.35,
    "nose/nose-scale-horiz-decr": 0.25,
    "nose/nose-width1-incr": 0.2,
    "nose/nose-hump-incr": 0.1,
    "mouth/mouth-scale-vert-decr": 0.1,
    "mouth/mouth-upperlip-volume-decr": 0.15,
    "mouth/mouth-lowerlip-volume-decr": 0.1,
    "mouth/mouth-cupidsbow-decr": 0.3,
    UNIT + "eye-$-closure": 0.03,
    UNIT + "mouth-corner-puller": 0.22,
}
EYES = 1.5149
SKIN = np.array([214, 165, 136], dtype=np.float32)  # what his forehead looks like
PICTURE = "skin_young_caucasian_male.jpg"


def hazel(image):
    data = np.asarray(image.convert("RGBA"), dtype=np.float32).copy()
    rgb = data[..., :3]
    iris = np.clip((rgb.max(axis=-1) - rgb.min(axis=-1) - 25) / 45, 0, 1)[..., None]
    grey = (rgb @ np.array([0.4, 0.4, 0.2]))[..., None]
    data[..., :3] = (grey * np.array([1.2, 1.0, 0.62], dtype=np.float32) * 0.85 + rgb * 0.15) * iris + rgb * np.array([0.9, 0.88, 0.86]) * (1 - iris)
    return Image.fromarray(np.clip(data, 0, 255).astype("u1"), "RGBA")


class Cloth:
    """Part of his skin lifted off as cloth: smoothed, held clear of him, and cut along clean lines."""

    def __init__(self, hero, name, chosen, off, fields, material, rounds=8, uv=None, colour=None, inside=0.0):
        b = hero.body
        quads = b.faces[chosen[b.faces].all(axis=1)]
        ends = np.unique(np.sort(np.stack([quads, np.roll(quads, -1, axis=1)], axis=2).reshape(-1, 2), axis=1), axis=0)
        n = len(b.pos)
        count = np.maximum(np.bincount(ends.ravel(), minlength=n), 1)[:, None]
        p = b.pos.copy()
        for _ in range(rounds):
            total = np.stack([np.bincount(ends[:, 0], p[ends[:, 1], k], n) + np.bincount(ends[:, 1], p[ends[:, 0], k], n) for k in range(3)], axis=1)
            p = np.where(count > 0, p * 0.4 + total / count * 0.6, p)
        lift = ((p - b.pos) * b.normals).sum(axis=1)
        p = p + b.normals * (np.maximum(lift, np.broadcast_to(off, n)) - lift)[:, None]
        for _ in range(2):
            total = np.stack([np.bincount(ends[:, 0], p[ends[:, 1], k], n) + np.bincount(ends[:, 1], p[ends[:, 0], k], n) for k in range(3)], axis=1)
            p = p * 0.6 + total / count * 0.4
        nrm = vertex_normals(p, np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]]))
        data = np.hstack([p, nrm, b.weights, *(np.asarray(f)[:, None] for f in fields)])
        polygons = quads.tolist()
        for k in range(len(fields)):
            polygons, data = cut(polygons, data, data.shape[1] - 1 - k)
        t = np.array([(q[0], q[k], q[k + 1]) for q in polygons for k in range(1, len(q) - 1)])
        use, t = np.unique(t, return_inverse=True)
        data, t = data[use], t.reshape(-1, 3)
        self.pos, self.tris, self.weights = data[:, :3], t, data[:, 6:6 + len(b.names)]
        self.nrm = data[:, 3:6] / np.maximum(np.linalg.norm(data[:, 3:6], axis=1, keepdims=True), 1e-9)
        x, y, z = self.pos.T
        flat = np.stack([np.arctan2(x, z) / (2 * np.pi) * 3, y * 2.2], axis=1) if uv is None else uv(self.pos)
        hero.add(name, self.pos, self.nrm, flat, self.weights, t, material, None if colour is None else colour(self.pos))

    def edges(self, few=20):
        """Its open edges, as closed lines of points."""
        nxt, there = {}, set()
        for a, b, c in self.tris:
            for e in ((a, b), (b, c), (c, a)):
                there.add(e)
        for a, b in there:
            if (b, a) not in there:
                nxt[a] = b
        lines = []
        while nxt:
            a = next(iter(nxt))
            line = []
            while a in nxt:
                line.append(a)
                a = nxt.pop(a)
            if len(line) > few:
                lines.append(line)
        return lines

    def piped(self, hero, name, size, material, rounds=6, where=None):
        """A sewn cord along the open edges."""
        for k, line in enumerate(self.edges()):
            path = self.pos[line]
            if where is not None and not where(path):
                continue
            step = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([path, path[:1]]), axis=0), axis=1))]
            want = np.linspace(0, step[-1], max(24, int(step[-1] / 0.008)), endpoint=False)
            path = np.stack([np.interp(want, step, np.r_[c, c[:1]]) for c in path.T], axis=1)
            for _ in range(rounds):
                path = path * 0.5 + (np.roll(path, 1, 0) + np.roll(path, -1, 0)) * 0.25
            pos, nrm, tri, src = tube(path, size, closed=True)
            hero.add(f"{name}-{k}", pos, nrm, np.zeros((len(pos), 2)), self.weights[nearest(path, self.pos)][src], tri, material)


def down_the_arm(b, joint):
    """0 at the shoulder, 1 at the elbow, 2 at the wrist; and 0 for whatever is no arm."""
    out = np.zeros(len(b.pos))
    arm = b.share("upperArm", "foreArm", "hand", "finger") > 0.35
    for side in "LR":
        s, e, w = (joint[f"{k}.{side}"] for k in ("upperArm", "foreArm", "hand"))
        mine = arm & (b.pos[:, 0] * s[0] > 0)
        first = ((b.pos - s) @ (e - s)) / ((e - s) @ (e - s))
        then = ((b.pos - e) @ (w - e)) / ((w - e) @ (w - e))
        out[mine] = np.where(first < 1, first, 1 + np.maximum(then, 0))[mine]
    return out


def dress(hero):
    b, joint, glb = hero.body, hero.joint, hero.glb
    x, y, z = b.pos.T
    cloth = {k: glb.material(k, color=(0.7, 0.7, 0.7, 1), roughness=0.92, double=True) for k in ("shirt", "trousers", "tunic", "belt", "trim")}
    hips, neck, shoulder = joint["thigh.L"][1], joint["neck"], joint["upperArm.L"]
    waist = hips + 0.075
    limb, hand, head = b.share("upperArm", "foreArm", "hand", "finger"), b.share("hand", "finger"), b.share("head")
    down = down_the_arm(b, joint)
    front = h.smooth(z - neck[2], -0.02, 0.05)

    # The shirt: open at the throat, its sleeves rolled up over the elbow, tucked in at the waist.
    base = neck + [0, 0.012, 0]
    round_ = np.sqrt(x ** 2 + (z - base[2]) ** 2 + np.minimum(y - base[1], 0) ** 2) - 0.074
    slit = np.abs(x) + 0.005 - 0.026 * np.clip((y - (base[1] - 0.15)) / 0.12, 0, 1)  # a short opening down the chest
    throat = np.where((z > neck[2]) & (y < base[1] + 0.02), np.where(y > base[1] - 0.15, -0.004 * np.logaddexp(-round_ / 0.004, -slit / 0.004), round_), round_)
    chosen = b.used & (head < 0.5) & (hand < 0.3) & (y > waist - 0.06) & (b.share("thigh") < 0.6)
    airy = 0.0045 + 0.005 * h.smooth(limb, 0.4, 1) + 0.006 * h.smooth(y, shoulder[1] - 0.1, waist) * (limb < 0.4)
    shirt = Cloth(hero, "shirt", chosen, airy, [throat, 1.06 - down, y - (waist - 0.03)], cloth["shirt"])
    shirt.piped(hero, "shirt-edge", 0.0022, cloth["shirt"], 14, lambda p: p[:, 1].min() > waist)
    for side in "LR":
        elbow, wrist = joint[f"foreArm.{side}"], joint[f"hand.{side}"]
        mine = b.used & (b.share("upperArm", "foreArm") > 0.6) & (x * wrist[0] > 0)
        folk.ring_band(hero, f"cuff.{side}", elbow + (wrist - elbow) * 0.03, wrist - elbow, mine, 0.026, 0.0115, cloth["shirt"], lip=0.006)

    # Trousers, easy over the thigh and straight from the knee down over the boots.
    boot, knee, ankle = joint["foot.L"][1] + 0.1, joint["shin.L"], joint["foot.L"]
    low = ankle[1] - 0.012
    leg = b.used & (b.share("thigh", "shin", "hips", "spine", "foot") > 0.55) & (y > low - 0.03) & (y < waist + 0.05) & (limb < 0.2)
    ease = 0.007 + 0.007 * h.smooth(hips - y, 0.08, 0.4)
    round_leg = b.pos - np.stack([np.sign(x) * np.interp(y, [ankle[1], knee[1]], [ankle[0], knee[0]]), y, np.interp(y, [ankle[1], knee[1]], [ankle[2] + 0.012, knee[2]])], axis=1)
    ease = ease + np.where(y < knee[1], np.maximum(np.interp(y, [low, knee[1]], [0.074, 0.072]) - np.linalg.norm(round_leg, axis=1) - ease, 0), 0) * h.smooth(knee[1] - y, 0, 0.08)
    trousers = Cloth(hero, "trousers", leg, ease, [waist + 0.012 - y, y - low], cloth["trousers"], 16,
                     uv=lambda p: np.stack([np.arctan2(np.abs(p[:, 0]) - 0.09, p[:, 2]) * 0.35, p[:, 1] * 2.2], axis=1))
    trousers.piped(hero, "trouser-edge", 0.0025, cloth["trousers"], 8, lambda p: p[:, 1].max() < boot)
    trunk = b.used & (b.share("hips", "spine", "thigh") > 0.6) & (np.abs(y - waist) < 0.08) & (limb < 0.2)
    folk.ring_band(hero, "belt", np.array([0, waist, z[trunk].mean()]), np.array([0, 1.0, 0.0]), trunk, 0.021, 0.0165, cloth["belt"], lip=0.003)
    ring = b.pos[trunk & (np.abs(y - waist) < 0.012)]
    ahead = ring[np.abs(ring[:, 0]) < 0.03, 2].max() + 0.0225
    turn = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    square = lambda a: np.sign(a) * np.abs(a) ** 0.55
    loop = np.stack([0.024 * square(np.cos(turn)), waist + 0.0265 * square(np.sin(turn)), np.full(24, ahead) - 0.004 * np.cos(turn) ** 2], axis=1)
    owner = np.zeros(len(b.names))
    owner[b.names.index("hips")] = 1
    for part, path, thick, closed in (("buckle", loop, 0.0034, True), ("buckle-pin", np.array([[-0.024, waist, ahead + 0.003], [0.026, waist, ahead + 0.003]]), 0.0024, False)):
        pos, nrm, tri, src = tube(path, thick, closed=closed)
        hero.add(part, pos, nrm, np.zeros((len(pos), 2)), np.tile(owner, (len(pos), 1)), tri, cloth["trim"])

    # The vest: open in front, cut out round the arms, its hem over the belt.
    hem = hips - 0.035
    open_ = np.abs(x) - (0.034 + 0.045 * h.smooth(y, hips + 0.2, neck[1] - 0.03) + 0.018 * h.smooth(y, waist + 0.02, hem))
    lapel = np.where(z > neck[2] - 0.01 * 0, open_, 1.0)
    collar = np.sqrt(x ** 2 + (z - base[2]) ** 2 + np.minimum(y - base[1], 0) ** 2) - 0.088
    side = np.zeros(len(b.pos))
    for s in "LR":
        a = joint[f"upperArm.{s}"]
        way = np.array([np.sign(a[0]) * 0.93, -0.36, 0.0])
        over = (b.pos - a) @ way + 0.02
        round_arm = 0.088 - np.linalg.norm((b.pos - a) * [0.5, 1, 1] + [0, 0.012, 0], axis=1)
        side = np.maximum(side, np.where(x * a[0] > 0, np.where(y > a[1], over, np.minimum(over, round_arm)), -1) + 1)
    hole = np.where(down > 0.28, -0.05, 1 - side)
    chosen = b.used & (head < 0.5) & (y > hem - 0.05) & (down < 0.5)
    wide = 0.0125 + 0.009 * h.smooth(y, shoulder[1] - 0.12, waist + 0.03) + 0.012 * h.smooth(y, waist + 0.02, hem) + 0.011 * np.exp(-((y - waist) / 0.06) ** 2)
    vest = Cloth(hero, "vest", chosen, wide, [hole, collar, lapel, y - hem], cloth["tunic"], 12,
                 colour=lambda p: np.column_stack([np.ones((len(p), 3)), np.minimum(np.maximum(p[:, 1] - hem, 0) / 0.2, 6)]))
    vest.piped(hero, "vest-edge", 0.003, cloth["trim"], 5)
    h.make_boots(hero, hero.proxy("proxies/shoes_shoes02.pack"), boot)
    return dict(waist=waist, hem=hem, boot=boot, hidden=b.used & (((down < 0.85) & (limb > 0.5)) | ((limb < 0.5) & (head < 0.2) & (y < neck[1] - 0.005) & (throat > 0.03)) | ((y < waist) & (limb < 0.3))))


def skin_pictures(hero, keep_face):
    """His face at four times the photograph's fineness, with pores, a shadow of beard and brows; and the rest of his skin."""
    b, left, right, top_v, bottom_v = hero.body, *h.FACE_UV
    photo = hero.source(PICTURE).convert("RGB")
    whole = np.asarray(photo, dtype=np.float32)
    w = photo.size[0]
    calm = whole[int(w * 0.5):int(w * 0.54), int(w * 0.79):int(w * 0.815)].reshape(-1, 3)
    brow = np.median(whole[int(w * (1 - bottom_v) + 0.48 * w * 0.679):int(w * (1 - bottom_v) + 0.52 * w * 0.679), int(w * (left + 0.36 * 0.363)):int(w * (left + 0.42 * 0.363))].reshape(-1, 3), axis=0)
    del calm
    tone = SKIN / brow
    size = 2048
    box = (int(left * w), int((1 - bottom_v) * w), int(right * w), int((1 - top_v) * w))
    face = photo.crop(box).resize((size, size), Image.BICUBIC).filter(ImageFilter.UnsharpMask(6, 60, 0))
    face = Image.fromarray(np.clip(np.asarray(face, dtype=np.float32) * tone, 0, 255).astype("u1"))
    lips = np.asarray(h.paint_mask(b, b.lips * b.used, size, h.FACE_UV), dtype=np.float32).reshape(size, size)
    lips = np.asarray(Image.fromarray((np.clip(lips, 0, 1) * 255).astype("u1")).filter(ImageFilter.GaussianBlur(9)), dtype=np.float32)[..., None] / 255
    data = np.asarray(face, dtype=np.float32)
    grey = data @ np.array([0.3, 0.59, 0.11], dtype=np.float32)
    pale = grey[..., None] / grey.mean() * SKIN * np.array([0.82, 0.72, 0.7]) * 0.98
    data = data * (1 - 0.75 * lips) + np.minimum(pale, 235) * 0.75 * lips  # a man's lips are hardly redder than his skin
    even = data @ np.array([0.3, 0.59, 0.11]) / (SKIN @ np.array([0.3, 0.59, 0.11]))
    data = np.where(lips > 0.05, data, data * 0.65 + even[..., None] * SKIN * 0.35)  # and his cheeks and lids are not flushed
    face = Image.fromarray(np.clip(data, 0, 255).astype("u1"))
    face = folk.bearded(hero, face, 0.9, size, (30, 26, 25), lambda lips: h.smooth(np.hypot(b.pos[:, 0] / 0.027, (b.pos[:, 1] - 1.447) / 0.0105), 0.85, 1.3), 1)
    rng = np.random.default_rng(3)
    face = np.asarray(face, dtype=np.float32)
    grain = lambda cells: np.asarray(Image.fromarray(rng.random((cells, cells), dtype=np.float32), "F").resize((size, size), Image.BICUBIC)) - 0.5
    pores = np.clip(grain(1100) + 0.5 * grain(1700) - 0.2, 0, 1)[..., None] * np.array([0.12, 0.18, 0.18], dtype=np.float32)
    red = (grain(70) * 0.6 + grain(200) * 0.6)[..., None] * np.array([0.01, 0.05, 0.05], dtype=np.float32)
    face = Image.fromarray(np.clip(face * (1 - pores + red), 0, 255).astype("u1"))
    body = Image.fromarray(np.clip(whole * tone, 0, 255).astype("u1")).resize((1024, 1024), Image.LANCZOS)
    return face, body


def build(assets, out):
    h.RNG = np.random.default_rng(7)
    h.SCALE = 0.1
    b = h.Body(assets, SHAPE, low_brow=False)
    eye = h.Heroine(assets, b).proxy("proxies/eyes_high-poly.pack")["pos"]
    h.SCALE = 0.1 * EYES / eye[:, 1].mean()
    b = h.Body(assets, SHAPE, low_brow=False)
    hero = h.Heroine(assets, b)
    glb, joint, y = hero.glb, hero.joint, b.pos[:, 1]

    worn = dress(hero)
    keep = np.flatnonzero(~worn["hidden"][b.faces].any(axis=1))
    left, right, top_v, bottom_v = h.FACE_UV
    corner = b.uvs[b.face_uvs[keep]]
    on_head = ((corner[..., 0] > left) & (corner[..., 0] < right) & (corner[..., 1] > top_v) & (corner[..., 1] < bottom_v)).all(axis=1)
    on_head &= (y[b.faces[keep]] > joint["neck"][1] - 0.03).all(axis=1)
    in_mouth = ~on_head & (b.share("head")[b.faces[keep]] > 0.9).all(axis=1) & (np.abs(b.moves["open"][b.faces[keep]]).max(axis=(1, 2)) > 1e-6)
    arms = Arms(b, keep[~on_head & ~in_mouth])
    vertex, coords, tris, extra = arms.corners()
    arm = np.asarray(arms.picture(), dtype=np.float32) * SKIN / np.array(h.SKIN_TONE)
    hero.add("arms", b.pos[vertex], b.normals[vertex], coords, b.weights[vertex], tris,
             glb.material("arm", hero.texture(Image.fromarray(np.clip(arm, 0, 255).astype("u1")), name="arm"), roughness=0.55), along=extra)
    face_picture, body_picture = skin_pictures(hero, keep[on_head])
    looks = {"body": glb.material("skin", hero.texture(body_picture, name="body"), roughness=0.5),
             "mouth": glb.material("mouth", color=(0.06, 0.012, 0.012, 1), roughness=0.6),
             "face": glb.material("face", hero.texture(face_picture, name="face"), roughness=0.5)}
    # Less light finds its way into ears, nostrils and the corners of the eyes.
    head = np.flatnonzero(b.used & (b.share("head", "neck") > 0.5))
    tris_all = np.concatenate([b.faces[:, [0, 1, 2]], b.faces[:, [0, 2, 3]]])
    light = np.ones((len(b.pos), 3))
    light[head] = (0.25 + 0.75 * h.smooth(ears.reached(b.pos, b.normals, tris_all, head, reach=0.014), 0.25, 0.85))[:, None] ** np.array([0.8, 1.15, 1.2])
    for name, part in (("body", arms.rest), ("mouth", keep[in_mouth]), ("face", keep[on_head])):
        vertex, coords, tris = split_by_uv(b.faces[part], b.face_uvs[part], b.uvs)
        if name == "face":
            coords = np.stack([(coords[:, 0] - left) / (right - left), (coords[:, 1] - (1 - bottom_v)) / (bottom_v - top_v)], axis=1)
        hero.add(name, b.pos[vertex], b.normals[vertex], coords, b.weights[vertex], tris, looks[name],
                 np.column_stack([light[vertex], np.ones(len(vertex))]) if name != "mouth" else None,
                 moves={k: m[vertex] for k, m in b.moves.items()} if name != "body" else None)

    eyes = hero.proxy("proxies/eyes_high-poly.pack")
    hero.add_proxy("eyes", eyes, glb.material("eyes", hero.texture(hazel(hero.source("eyes_brownlight.png")), "PNG", "eyes"), roughness=0.1, alpha="MASK", cutoff=0.5))
    lashes = hero.proxy("proxies/eyelashes_eyelashes01.pack")
    hero.add_proxy("lashes", h.upper_lashes(lashes, 0.42), glb.material("lashes", hero.texture(h.lash_picture(), "PNG", "lashes"), alpha="BLEND", roughness=0.8, double=True),
                   colour=lambda p: np.column_stack([np.ones((len(p), 3)), np.full(len(p), 0.72)]))
    brows = folk.tinted(hero.source("eyebrows_eyebrow012.png"), (255, 255, 255), 0.95)
    brows.thumbnail((512, 512), Image.LANCZOS)
    hero.add_proxy("brows", hero.proxy("proxies/eyebrows_eyebrow012.pack"), inflate=0.0014, material=glb.material("brows", hero.texture(brows, "PNG", "brows"), alpha="BLEND", roughness=0.9, double=True))
    h.add_teeth(hero)

    mine = b.used & (b.share("head") > 0.9)
    skull = groom.Skull(b.pos[mine], eyes["pos"][:, 1].mean())
    pos, nrm, tex, tint, along, tris = groom.groom(skull, "tousled", np.random.default_rng(17), count=900, steps=8)
    weights = np.zeros((len(pos), len(b.names)))
    weights[:, b.names.index("head")] = 1
    hair.RNG = np.random.default_rng(5)
    hero.add("hair", pos, nrm, tex, weights, tris, glb.material("hair-short", hero.texture(hair.strand_picture(1024, 1024, 4.5), "PNG", "locks"), alpha="MASK", cutoff=0.4, roughness=0.6, double=True), tint, along=along)

    out.parent.mkdir(parents=True, exist_ok=True)
    glb.save(out)
    mouth = b.pos[b.used & (b.lips > 0.5) & (b.pos[:, 2] > 0.1)]
    print(f"{out}: {out.stat().st_size / 1e6:.1f} MB, height {b.pos[b.used, 1].max():.3f} m; eyes at {np.abs(eyes['pos'][:, 0]).mean():.4f} {eyes['pos'][:, 1].mean():.4f} {eyes['pos'][:, 2].max():.4f}, "
          f"lips {mouth.min(axis=0).round(4)} {mouth.max(axis=0).round(4)}, waist {worn['waist']:.3f}, hem {worn['hem']:.3f}, shoulder {joint['upperArm.L'].round(3)}, neck {joint['neck'].round(3)}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "starbough")
    parser.add_argument("--out", type=Path, default=h.GAME / "assets" / "elio.glb")
    args = parser.parse_args()
    build(fetch(args.cache), args.out)
