#!/usr/bin/env python3
"""Build Aurelia as a skinned GLB on the same skeleton as Tamsin.

She is drawn after her owner's description: 178 cm tall and slender, with long dark brown waves parted in the
middle, brown eyes, a calm face, and an ivory chiffon gown with a train (gown.py). She is modelled in Tamsin's
scale and made taller in the game (js/aurelia.js).

    python3 game/tools/build_aurelia.py [--cache DIR] [--out game/assets/aurelia.glb]
"""

import argparse
from pathlib import Path

import numpy as np
from PIL import Image

import build_heroine as h
import hair
from arms import Arms
from gown import make_gown, neckline
from meshops import split_by_uv, tube
from mhdata import fetch

UNIT = "expression/units/caucasian/"
SHAPE = {
    "macrodetails/universal-female-young-averagemuscle-averageweight": 0.45,
    "macrodetails/universal-female-young-averagemuscle-minweight": 0.55,
    "macrodetails/caucasian-female-young": 0.82,
    "macrodetails/asian-female-young": 0.18,
    "macrodetails/proportions/female-young-averagemuscle-averageweight-idealproportions": 0.45,
    "macrodetails/proportions/female-young-averagemuscle-minweight-idealproportions": 0.45,
    # Sloping shoulders, a narrow waist, long legs and a long neck.
    "torso/torso-scale-horiz-decr": 0.4,
    "torso/torso-muscle-dorsi-decr": 0.5,
    "stomach/stomach-tone-incr": 0.6,
    "stomach/stomach-pregnant-decr": 0.8,
    "hip/hip-scale-horiz-incr": 0.12,
    "neck/neck-scale-horiz-decr": 0.7,
    "neck/neck-scale-depth-decr": 0.3,
    "neck/neck-scale-vert-incr": 0.32,
    "armslegs/%-upperleg-scale-vert-incr": 0.5,
    "armslegs/%-upperarm-shoulder-muscle-decr": 0.9,
    "armslegs/%-upperarm-muscle-decr": 0.3,
    "armslegs/%-upperarm-fat-decr": 0.7,
    "armslegs/%-upperarm-scale-horiz-decr": 0.3,
    "armslegs/%-upperarm-scale-depth-decr": 0.3,
    "armslegs/%-lowerarm-fat-decr": 0.6,
    "armslegs/%-lowerarm-scale-horiz-decr": 0.25,
    "armslegs/%-lowerarm-scale-depth-decr": 0.2,
    "armslegs/l-hand-scale-decr": 0.3,
    "armslegs/r-hand-scale-decr": 0.3,
    "ears/%-ear-wing-decr": 0.6,
    # A soft oval face with high cheekbones, wide almond eyes, a fine straight nose and full lips.
    "head/head-oval": 0.55,
    "head/head-scale-depth-decr": 0.15,
    "forehead/forehead-temple-decr": 0.1,
    "cheek/%-cheek-bones-incr": 0.4,
    "cheek/%-cheek-inner-incr": 0.1,
    "cheek/%-cheek-volume-incr": 0.12,
    "chin/chin-width-decr": 0.4,
    "chin/chin-prominent-incr": 0.2,
    "chin/chin-jaw-drop-decr": 0.15,
    "eyes/%-eye-scale-incr": 0.45,
    "eyes/%-eye-height2-incr": 0.25,
    "eyes/%-eye-height3-incr": 0.2,
    "eyes/%-eye-corner2-up": 0.25,
    "eyes/%-eye-trans-out": 0.1,
    "eyes/%-eye-bag-decr": 0.3,
    "eyebrows/eyebrows-trans-up": 0.2,
    "eyebrows/eyebrows-angle-up": 0.1,
    "nose/nose-scale-horiz-decr": 0.35,
    "nose/nose-scale-vert-decr": 0.15,
    "nose/nose-point-width-decr": 0.35,
    "nose/nose-volume-decr": 0.2,
    "nose/nose-width2-decr": 0.2,
    "nose/nose-hump-decr": 0.2,
    "nose/nose-point-up": 0.12,
    "nose/nose-flaring-decr": 0.2,
    "mouth/mouth-scale-horiz-incr": 0.12,
    "mouth/mouth-scale-vert-incr": 0.2,
    "mouth/mouth-cupidsbow-incr": 0.2,
    "mouth/mouth-lowerlip-volume-incr": 0.35,
    "mouth/mouth-lowerlip-height-incr": 0.25,
    "mouth/mouth-upperlip-volume-incr": 0.4,
    "mouth/mouth-upperlip-height-incr": 0.35,
    "mouth/mouth-angles-up": 0.15,
    # Calm, with the beginning of a smile.
    UNIT + "eye-$-closure": 0.14,
    UNIT + "mouth-corner-puller": 0.16,
    UNIT + "eyebrows-$-extern-up": 0.12,
}
SKIN = (219, 176, 147)
TONE = np.array(SKIN) / np.array(h.SKIN_TONE)
MAKEUP = {"tone": TONE, "brows": (46, 33, 27), "ink": (75, 190), "roots": (80, 55, 42), "line": 0.95, "shade": 0.62, "lips": (-0.1, -0.02, -0.04), "blush": 0.55}
EYES = 1.5149  # how high her eyes are: where Tamsin's are, for the game knows that height


def brown_eyes(image):
    data = np.asarray(image.convert("RGBA"), dtype=np.float32).copy()
    rgb = data[..., :3]
    iris = np.clip((rgb.max(axis=-1) - rgb.min(axis=-1) - 25) / 45, 0, 1)[..., None]
    grey = rgb @ np.array([0.45, 0.4, 0.15])
    brown = grey[..., None] * np.array([1.42, 0.95, 0.62], dtype=np.float32) * 0.85 + rgb * 0.15
    data[..., :3] = brown * iris + rgb * np.array([0.88, 0.86, 0.85]) * (1 - iris)
    return Image.fromarray(np.clip(data, 0, 255).astype("u1"), "RGBA")


def make_studs(hero, material):
    """A small stud in each ear."""
    b, pos, nrm, tris = hero.body, [], [], []
    ball, faces = h.icosphere(2)
    for side in (-1, 1):
        ear = np.flatnonzero(b.used & (b.share("head") > 0.9) & (b.pos[:, 0] * side > 0.068) & (np.abs(b.pos[:, 2] - hero.joint["head"][2]) < 0.06))
        low = b.pos[ear[b.pos[ear, 1].argmin()]]
        lobe = ear[np.linalg.norm(b.pos[ear] - low - [0, 0.0065, 0], axis=1).argsort()[:12]]
        lobe = lobe[(b.normals[lobe, 0] * side).argmax()]
        tris.append(faces + 0 if not pos else faces + sum(map(len, pos)))
        pos.append(b.pos[lobe] + b.normals[lobe] * 0.0011 + ball * 0.0021), nrm.append(ball)
    pos, nrm = np.concatenate(pos), np.concatenate(nrm)
    owner = np.zeros((len(pos), len(b.names)))
    owner[:, b.names.index("head")] = 1
    hero.add("studs", pos, nrm, np.zeros((len(pos), 2)), owner, np.concatenate(tris), material)


def one_skin(b, seams, target, body):
    """Colours for the points of her trunk that bring its picture together with those of her face and her arms where they meet."""
    out, total = np.ones((len(b.pos), 3)), np.zeros(len(b.pos))
    light = h.lasting(body.filter(h.ImageFilter.GaussianBlur(3)))

    def seen(faces, coords, picture):
        px = np.clip((coords.reshape(-1, 2) * picture.shape[0:2][::-1]).astype(int), 0, np.array(picture.shape[1::-1]) - 1)
        got, times = np.zeros((len(b.pos), 3)), np.zeros(len(b.pos))
        np.add.at(got, faces.ravel(), picture[px[:, 1], px[:, 0]])
        np.add.at(times, faces.ravel(), 1)
        return got / np.maximum(times, 1)[:, None], times > 0

    own, mine = seen(b.faces[target], b.uvs[b.face_uvs[target]] * [1, -1] + [0, 1], light)
    here = np.flatnonzero(mine)
    more = np.zeros((len(b.pos), 3))
    for faces, coords, picture, where, wide in seams:
        other, there = seen(b.faces[faces], coords, h.lasting(picture.filter(h.ImageFilter.GaussianBlur(4))))
        seam = np.flatnonzero(mine & there & where)
        ratio = other[seam] / np.maximum(own[seam], 1e-3)
        print("seam of", len(seam), "points:", np.median(ratio, axis=0).round(3))
        far2 = np.concatenate([((part[:, None] - b.pos[seam][None]) ** 2).sum(-1) for part in np.array_split(b.pos[here], 8)])
        k = np.exp(-(far2 - far2.min(axis=1, keepdims=True)) / 0.012 ** 2)
        k /= k.sum(axis=1, keepdims=True)
        near = 1 - h.smooth(np.sqrt(far2.min(axis=1)), 0.0, wide)
        more[here] += (k @ ratio - 1) * near[:, None]
        total[here] += near
    out[here] = 1 + more[here] / np.maximum(total[here], 1)[:, None]
    return np.clip(out, 0.6, 1.6)


def build(assets, out):
    h.RNG = np.random.default_rng(7)
    h.SCALE = 0.1
    b = h.Body(assets, SHAPE)
    hero = h.Heroine(assets, b)
    eye = hero.proxy("proxies/eyes_high-poly.pack")["pos"]
    h.SCALE = 0.1 * EYES / eye[:, 1].mean()
    b = h.Body(assets, SHAPE)
    hero = h.Heroine(assets, b)
    glb, joint, y = hero.glb, hero.joint, b.pos[:, 1]
    shoulder = joint["upperArm.L"][1]

    # Skin, leaving out what the gown hides for good: her feet show now and then.
    front = np.cos(np.arctan2(b.pos[:, 0], b.pos[:, 2] - joint["chest"][2]))
    torso = b.share("hips", "spine", "chest", "upperChest", "thigh", "shin") > 0.7
    hidden = torso & (y < neckline(b.pos[:, 0], front, shoulder) - 0.045 - 0.095 * h.smooth(-front, -0.35, 0.1)) & (y > 0.2)  # behind and at her sides the gown's edge dips lower than it is told here
    keep = np.flatnonzero(~hidden[b.faces].any(axis=1))
    left, right, top_v, bottom_v = h.FACE_UV
    corner = b.uvs[b.face_uvs[keep]]
    on_head = ((corner[..., 0] > left) & (corner[..., 0] < right) & (corner[..., 1] > top_v) & (corner[..., 1] < bottom_v)).all(axis=1)
    on_head &= (y[b.faces[keep]] > joint["neck"][1] - 0.03).all(axis=1)
    in_mouth = ~on_head & (b.share("head")[b.faces[keep]] > 0.9).all(axis=1) & (np.abs(b.moves["open"][b.faces[keep]]).max(axis=(1, 2)) > 1e-6)
    arms = Arms(b, keep[~on_head & ~in_mouth])
    vertex, coords, tris, extra = arms.corners()
    arm_picture = Image.fromarray(np.clip(np.asarray(arms.picture(), dtype=np.float32) * TONE, 0, 255).astype("u1"))
    hero.add("arms", b.pos[vertex], b.normals[vertex], coords, b.weights[vertex], tris,
             glb.material("arm", hero.texture(arm_picture, name="arm"), roughness=0.5), along=extra)
    h.SKIN_TONE = SKIN
    body_picture, face_picture = h.complexion(hero).resize((1024, 1024), Image.LANCZOS), h.face_skin(hero, MAKEUP)
    plain = hero.texture(body_picture, name="body")
    in_face = lambda at: np.stack([np.interp((at[..., 0] - left) / (right - left), *h.roomier(h.CLOSER[0])[::-1]),
                                   np.interp(1 - (at[..., 1] - (1 - bottom_v)) / (bottom_v - top_v), *h.roomier(h.CLOSER[1])[::-1])], axis=-1)
    trunk = b.share("head") < 0.9
    tint = one_skin(b, [(keep[on_head], in_face(corner[on_head]), face_picture, trunk & (np.abs(b.pos[:, 0]) < 0.075), 0.09),
                        (arms.faces, arms.at / np.array(arm_picture.size), arm_picture, trunk, 0.07)], arms.rest, body_picture)
    tints = {"face": h.ear_light(b), "body": tint}
    looks = {"body": glb.material("skin", plain, roughness=0.5), "mouth": glb.material("mouth", plain, roughness=0.5),
             "face": glb.material("face", hero.texture(face_picture, name="face"), roughness=0.5)}
    for name, part in (("body", arms.rest), ("mouth", keep[in_mouth]), ("face", keep[on_head])):
        vertex, coords, tris = split_by_uv(b.faces[part], b.face_uvs[part], b.uvs)
        if name == "face":
            coords = in_face(coords) * [1, -1] + [0, 1]
        hero.add(name, b.pos[vertex], b.normals[vertex], coords, b.weights[vertex], tris, looks[name],
                 np.column_stack([tints[name][vertex], np.ones(len(vertex))]) if name in tints else None,
                 moves={face: m[vertex] for face, m in b.moves.items()} if name != "body" else None)

    ivory = glb.material("gown", color=(0.74, 0.7, 0.625, 1), roughness=0.75, double=True)
    grid = make_gown(hero, ivory, glb.material("skirt", color=(0.74, 0.7, 0.625, 1), roughness=0.75, double=True), glb.material("veil", color=(0.8, 0.76, 0.68, 1), roughness=0.7, double=True, alpha="BLEND"))
    h.make_straps(hero, grid, glb.material("strap", color=(0.74, 0.7, 0.625, 1), roughness=0.6, double=True))
    make_studs(hero, glb.material("stud", color=(0.9, 0.88, 0.84, 1), roughness=0.18, metalness=0.6))

    eyes = hero.proxy("proxies/eyes_high-poly.pack")
    hero.add_proxy("eyes", eyes, glb.material("eyes", hero.texture(brown_eyes(hero.source("eyes_brown.png")), "PNG", "eyes"),
                                              roughness=0.1, alpha="MASK", cutoff=0.5))
    lash = glb.material("lashes", hero.texture(h.lash_picture(), "PNG", "lashes"), alpha="BLEND", roughness=0.8, double=True)
    lashes = hero.proxy("proxies/eyelashes_eyelashes01.pack")
    fitted = len(lashes["pos"])
    lashes = h.upper_lashes(lashes)
    hero.add_proxy("lashes", lashes, lash, colour=lambda p: np.stack([np.ones(len(p))] * 3 + [np.where(np.arange(len(p)) >= fitted, 1.0, 0.72)], axis=1))
    h.add_teeth(hero)

    # Long loose waves to the middle of her back, full at the crown, the same on both sides.
    hair.RNG = np.random.default_rng(29)
    more = 5
    hair.LONG, hair.WAVE, hair.CROWN, hair.MANY, hair.STEPS = 1.375 * (1 + more / 10), 2.1, 0.05, 0.8, 84
    hair.CLOTH, hair.BROW, hair.HOLD = 0.13, 0.56, 0.85
    hair.GUIDES = hair.TUCKED = hair.lengthen(hair.GUIDES, more)
    hair.PART = {1: (0.28, 0.16), -1: (0.3, 0.15)}
    hair.make_hair(hero)

    out.parent.mkdir(parents=True, exist_ok=True)
    glb.save(out)
    lids = lashes["pos"][h.LID_FRONT]
    mouth = b.pos[b.used & (b.lips > 0.5) & (b.pos[:, 2] > 0.1)]
    print(f"{out}: {out.stat().st_size / 1e6:.1f} MB, height {b.pos[b.used, 1].max():.3f} m; eyes at {np.abs(eyes['pos'][:, 0]).mean():.4f} {eyes['pos'][:, 1].mean():.4f} {eyes['pos'][:, 2].max():.4f}, "
          f"lids {lids[:, 1].max():.4f}, lips {mouth.min(axis=0).round(4)} {mouth.max(axis=0).round(4)}, hips {joint['hips'].round(3)}, shoulder {joint['upperArm.L'].round(3)}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "starbough")
    parser.add_argument("--out", type=Path, default=h.GAME / "assets" / "aurelia.glb")
    args = parser.parse_args()
    build(fetch(args.cache), args.out)
