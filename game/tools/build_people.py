#!/usr/bin/env python3
"""Build the people of Highbough as skinned GLBs that share Tamsin's skeleton.

Bodies, faces, hair and eyes come from CC0 MakeHuman data. Their clothes are
made here: a shirt and trousers drawn off the body, a sleeveless tunic, a belt
with a buckle, a shoulder cape and soft boots. Colours are chosen in
the game, so one file can dress more than one person.

    python3 game/tools/build_people.py [--cache DIR] [--only NAME]
"""

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

import build_heroine as h
import groom
import hair
from meshops import hull, nearest, ray_to_hull, ribbon, split_by_uv, tube, vertex_normals
from drape_cloth import settle
from mhdata import fetch

OUT = Path(__file__).resolve().parents[1] / "assets" / "people"
COLUMNS = 48
FINE = 96  # columns round a tunic


def frame(sex, races, age, weight=0.0, muscle="average", tall=0.0, extra=None):
    """Blend MakeHuman's whole-body targets. age: 0 is in their twenties, 1 is ninety. weight: -1 to 1."""
    shape = {}
    for race, share in races.items():
        shape[f"macrodetails/{race}-{sex}-young"] = share * (1 - age)
        shape[f"macrodetails/{race}-{sex}-old"] = share * age
    heavy = "maxweight" if weight > 0 else "minweight"
    for years, k in (("young", 1 - age), ("old", age)):
        body = f"macrodetails/universal-{sex}-{years}-{muscle}muscle"
        shape[f"{body}-averageweight"] = k * (1 - abs(weight))
        shape[f"{body}-{heavy}"] = k * abs(weight)
        shape[f"macrodetails/height/{sex}-{years}-averagemuscle-averageweight-{'maxheight' if tall > 0 else 'minheight'}"] = k * abs(tall)
    # At rest everyone looks friendly: a slight smile, the brow open.
    unit = "expression/units/caucasian/"
    shape |= {unit + "mouth-corner-puller": 0.5, "mouth/mouth-angles-up": 0.35, unit + "eyebrows-$-up": 0.3, unit + "eyebrows-$-inner-up": 0.35}
    return {k: v for k, v in (shape | (extra or {})).items() if abs(v) > 1e-4}


# Tamsin's head, for which the bob was drawn, in its own units (decimetres).
BOB = dict(side=0.7178, up=0.9335, deep=1.8124, eye=6.9694, middle=0.4792)

# For faces whose brows slant down to the nose.
OPEN_BROW = {"expression/units/caucasian/eyebrows-$-inner-up": 1.0, "expression/units/caucasian/eyebrows-$-up": 0.5}

# hem: 0 at the knee, 1 at the ankle, below 0 up the thigh.
PEOPLE = {
    "maren": dict(shape=frame("female", {"caucasian": 0.4, "african": 0.6}, 0.6, 0.15, tall=-0.15, extra=OPEN_BROW), skin="middleage_african_female",
                  cut="bun", eyes="brown", hem=0.75, cape=0.16),
    "osk": dict(shape=frame("male", {"caucasian": 0.45, "asian": 0.55}, 0.3, 0.12, "max", 0.12, {"head/head-square": 0.4} | OPEN_BROW), skin="middleage_asian_male",
                cut="swept", eyes="brownlight", iris=(0.72, 0.55, 0.45), hem=-0.35, cape=0, beard=0.42),
    "ilva": dict(shape=frame("female", {"african": 0.85, "caucasian": 0.15}, 0.12, -0.15, tall=0.2, extra={"head/head-oval": 0.5} | OPEN_BROW), skin="young_african_female",
                 cut="round", eyes="brown", hem=0.05, cape=0.115),
    "dorrin": dict(shape=frame("male", {"caucasian": 1.0}, 0.66, 0.45, tall=-0.1, extra={"nose/nose-hump-incr": 0.3}), skin="old_caucasian_male",
                   cut="parted", eyes="grey", hem=0.1, cape=0.15, beard=0.72, whiskers=(150, 142, 132)),
    "sefa": dict(shape=frame("female", {"asian": 0.8, "caucasian": 0.2}, 0.28, 0.1, extra={"head/head-round": 0.4} | OPEN_BROW), skin="middleage_asian_female",
                 cut="bob", eyes="brownlight", iris=(0.72, 0.55, 0.45), hem=0.35, cape=0),
    "teo": dict(shape=frame("male", {"african": 0.55, "caucasian": 0.45}, 0.06, -0.25, tall=0.1, extra=OPEN_BROW), skin="young_african_male",
                cut="crop", eyes="brownlight", hem=-0.5, cape=0.115),
}


YOKE = 0.135  # how far down the chest a tunic's own shoulders reach, for those who wear no cape


def tinted(image, colour, opacity=1.0):
    data = np.asarray(image.convert("RGBA"), dtype=np.float32).copy()
    data[..., :3] = np.array(colour, dtype=np.float32)
    data[..., 3] *= opacity
    return Image.fromarray(data.astype("u1"), "RGBA")


def cloth_from_skin(hero, name, chosen, off, material, rounds=6, held=None):
    """Lift part of the skin off as fabric: smoothed, then held clear of the body."""
    b = hero.body
    faces = np.flatnonzero(chosen[b.faces].all(axis=1))
    quads = b.faces[faces]
    points = b.pos.copy()
    count = np.zeros(len(points))
    ends = np.stack([quads, np.roll(quads, -1, axis=1)], axis=2).reshape(-1, 2)
    np.add.at(count, ends.ravel(), 1)
    for _ in range(rounds):
        total = np.zeros_like(points)
        np.add.at(total, ends[:, 0], points[ends[:, 1]])
        np.add.at(total, ends[:, 1], points[ends[:, 0]])
        points = np.where(count[:, None] > 0, points * 0.4 + total / np.maximum(count, 1)[:, None] * 0.6, points)
    lift = ((points - b.pos) * b.normals).sum(axis=1)
    off = np.broadcast_to(off, len(points))
    points = points + b.normals * (np.maximum(lift, off) - lift)[:, None]
    if held is not None:
        points = settle(points, quads, b.pos, b.faces, held, 0.075)
    tris = np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]])
    normals = vertex_normals(points, tris)
    vertex, coords, triangles = split_by_uv(quads, b.face_uvs[faces], b.uvs)
    hero.add(name, points[vertex], normals[vertex], coords * 5, b.weights[vertex], triangles, material)


def rings_round(cloud, heights, theta, reach=0.012):
    """The convex outline of a point cloud at each height, as a closed ring of points."""
    direction = np.stack([np.sin(theta), np.cos(theta)], axis=1)
    out = np.zeros((len(heights), len(theta)))
    middle = np.zeros((len(heights), 2))
    for i, y in enumerate(heights):
        band = cloud[np.abs(cloud[:, 1] - y) < reach][:, [0, 2]]
        middle[i] = [0, (band[:, 1].min() + band[:, 1].max()) / 2]
        out[i] = ray_to_hull(hull(band), middle[i], direction)
    for _ in range(3):
        out[1:-1] = out[1:-1] * 0.5 + (out[:-2] + out[2:]) * 0.25
        middle[1:-1] = middle[1:-1] * 0.5 + (middle[:-2] + middle[2:]) * 0.25
    return out, middle, direction


def garment(hero, name, points, weights, material, shade=None):
    """A wrapped grid of points, rows from the bottom up, both sides visible.

    The game embroiders the band above the hem: vertex alpha is the height above it, 1 being 20 cm.
    """
    rows, columns = points.shape[:2]
    wide = np.concatenate([points, points[:, :1]], axis=1)
    source = np.array([r * columns + c % columns for r in range(rows) for c in range(columns + 1)])
    tris = []
    for r in range(rows - 1):
        for c in range(columns):
            a = r * (columns + 1) + c
            d = a + columns + 1
            tris += [(a, a + 1, d + 1), (a, d + 1, d)]
    tris = np.array(tris)
    normals = vertex_normals(points.reshape(-1, 3), source[tris])
    uv = np.stack([np.tile(np.linspace(0, 3, columns + 1), rows), wide[..., 1].ravel() * 2.2], axis=1)
    colours = None
    if shade is not None:
        tone = shade.reshape(-1)[source]
        colours = np.stack([tone, tone, tone, np.clip((points[..., 1] - points[:1, :, 1]) / 0.2, 0, 1).reshape(-1)[source]], axis=1)
    hero.add(name, wide.reshape(-1, 3), normals[source], uv, weights.reshape(rows * columns, -1)[source], tris, material, colours)


def hem_height(joint, hem_at):
    knee, ankle, hips = joint["shin.L"][1], joint["foot.L"][1], joint["thigh.L"][1]
    return knee + (ankle + 0.06 - knee) * hem_at if hem_at >= 0 else knee + (hips - knee) * -hem_at


def ring_band(hero, name, middle, axis, chosen, half, off, material, lip=0.0045):
    """A band of cloth round a limb or the neck: a cuff or a collar that hides a cut edge."""
    b = hero.body
    axis = axis / np.linalg.norm(axis)
    side = np.cross(axis, [0, 0, 1.0]) if abs(axis[2]) < 0.8 else np.cross(axis, [0, 1.0, 0])
    side /= np.linalg.norm(side)
    up = np.cross(side, axis)
    cloud, owner = b.pos[chosen], b.weights[chosen]
    local = cloud - middle
    along = local @ axis
    theta = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    direction = np.stack([np.cos(theta), np.sin(theta)], axis=1)
    rows = []
    for t, extra in ((-1, 0), (-0.94, lip), (0, lip * 1.15), (0.94, lip), (1, 0)):
        near = np.abs(along - t * half) < 0.016
        flat = np.stack([local[near] @ side, local[near] @ up], axis=1)
        reach = ray_to_hull(hull(flat), flat.mean(axis=0), direction) + off + extra
        ring = flat.mean(axis=0) + direction * reach[:, None]
        rows.append(middle + axis * t * half + ring[:, :1] * side + ring[:, 1:] * up)
    grid = np.array(rows)
    if vertex_facing(grid, middle) < 0:
        grid = grid[::-1]
    points = grid.reshape(-1, 3)
    garment(hero, name, grid, owner[nearest(points, cloud)].reshape(*grid.shape[:2], -1), material)


def vertex_facing(grid, middle):
    """Positive if the wrapped grid's faces look outward."""
    a, b_, d = grid[1, 0], grid[1, 1], grid[2, 1]
    return np.dot(np.cross(b_ - a, d - a), a - middle)


def tunic(hero, hem, cape_at, material, trim, belt):
    b, joint = hero.body, hero.joint
    knee, hips = joint["shin.L"][1], joint["thigh.L"][1]
    top = joint["upperArm.L"][1] - 0.035
    body = b.used & (b.share("hips", "spine", "chest", "upperChest", "thigh", "shin") > 0.55)
    cloud, owner = b.pos[body], b.weights[body]
    theta = np.linspace(0, 2 * np.pi, FINE, endpoint=False)
    heights = np.linspace(hem, top, max(34, int((top - hem) / 0.0145)))
    radius, middle, direction = rings_round(cloud, heights, theta)
    waist = joint["spine"][1] + 0.03
    # Below the hips it falls straight and widens a little, in soft folds.
    below = h.smooth(hips + 0.02 - heights, 0, 0.12)[:, None]
    widest = radius[(heights > hips - 0.05) & (heights < hips + 0.12)].max(axis=0)
    drop = np.clip(hips - heights, 0, None)[:, None]
    folds = 1 + 0.045 * np.sin(theta * 9 + 0.7) * h.smooth(hips - heights, 0, 0.3)[:, None]
    radius = np.maximum(radius, radius * (1 - below) + widest * (0.97 + drop * 0.35) * below) * folds
    ease = 0.014 + 0.016 * h.smooth(waist - heights, 0.03, 0.14) + 0.008 * h.smooth(heights - waist, 0.03, 0.14)
    ease = ease - 0.012 * h.smooth(heights, cape_at - 0.05, cape_at + 0.02)  # slimmer where the shoulder cloth lies over it
    radius = radius + ease[:, None]
    for _ in range(2):
        radius = radius * 0.6 + (np.roll(radius, 1, axis=1) + np.roll(radius, -1, axis=1)) * 0.2
    grid = np.stack([radius * direction[:, 0], np.repeat(heights[:, None], FINE, axis=1),
                     radius * direction[:, 1] + middle[:, 1:]], axis=2)
    # The armholes: the top edge dips under each arm and rises to front and back.
    grid[-1, :, 1] += 0.03 * np.cos(theta) ** 2

    # Sewn fast under the belt and at the shoulders; everywhere else it falls as it will.
    up = np.repeat(heights, FINE)
    held = np.maximum(1 - h.smooth(np.abs(up - waist), 0.03, 0.055), h.smooth(up, top - 0.06, top - 0.03))
    ring = np.arange(FINE)
    faces = np.concatenate([np.stack([r * FINE + ring, r * FINE + (ring + 1) % FINE, (r + 1) * FINE + (ring + 1) % FINE, (r + 1) * FINE + ring], axis=1)
                            for r in range(len(heights) - 1)])
    figure = b.used & (b.share("hand", "finger", "foreArm", "upperArm") < 0.5)  # arms hang in its way as the figure is modelled
    grid = settle(grid.reshape(-1, 3), faces, b.pos, b.faces[figure[b.faces].all(axis=1)], held).reshape(grid.shape)
    # Hemmed to one level, whatever the folds took up.
    level = hem + 0.006 * np.sin(2 * theta + 1) - grid[0, :, 1]
    grid[..., 1] += level[None] * (1 - h.smooth(heights - hem, 0.0, 0.2))[:, None]

    points = grid.reshape(-1, 3)
    weights = owner[nearest(points, cloud)].copy()
    index = {n: i for i, n in enumerate(b.names)}
    loose = 1 - h.smooth(points[:, 1], hips - 0.03, hips + 0.08)
    swing = h.smooth(hips + 0.05 - points[:, 1], 0, 0.17) * 0.98
    left = h.smooth(points[:, 0] * np.sign(joint["thigh.L"][0]), -0.07, 0.07)
    skirt = np.zeros_like(weights)
    skirt[:, index["hips"]] = 1 - swing
    bent = h.smooth(knee + 0.05 - points[:, 1], 0, 0.13) * 0.9  # below the knee it hangs from the shins
    for side, share in (("L", left), ("R", 1 - left)):
        skirt[:, index[f"thigh.{side}"]] = swing * share * (1 - bent)
        skirt[:, index[f"shin.{side}"]] = swing * share * bent
    weights = weights * (1 - loose[:, None]) + skirt * loose[:, None]
    grid_weights = weights.reshape(len(heights), FINE, -1)
    shade = np.ones((len(heights), FINE))
    shade *= 1 - 0.14 * (np.sin(theta * 9 + 0.7) < -0.3) * h.smooth(hips - heights, 0, 0.3)[:, None]
    garment(hero, "tunic", grid, grid_weights, material, shade)
    for row, size, mat in ((0, 0.0038, trim),):
        pos, nrm, tri, src = tube(grid[row], size, closed=True)
        hero.add(f"tunic-trim-{row}", pos, nrm, np.zeros((len(pos), 2)), grid_weights[row][src], tri, mat)
    # A wide belt with a loose end.
    row = int(np.abs(heights - waist).argmin())
    band = np.stack([grid[row] + (grid[row] - [0, 0, middle[row, 1]]) * [0.03 + k, 0, 0.03 + k] + [0, y, 0]
                     for y, k in ((-0.034, 0), (-0.03, 0.03), (0.03, 0.03), (0.034, 0))])
    band[..., 1] += heights[row] - grid[row, 0, 1]
    garment(hero, "belt", band, np.repeat(grid_weights[row][None], 4, axis=0), belt)
    at = FINE // 40
    front, out = grid[row, at], direction[at]
    out = np.array([out[0], 0, out[1]])
    reach = np.hypot(grid[:, at, 0], grid[:, at, 2] - middle[:, 1])
    tail, own = [], []
    for t in np.linspace(0, 1, 9):  # it lies on the cloth all the way down
        y = heights[row] - 0.27 * t
        k = min(range(len(heights)), key=lambda i: abs(heights[i] - y))
        clear = max(reach[max(0, k - 2):k + 3].max(), reach[row] * 1.03) + 0.006
        tail.append([out[0] * clear + 0.012 * t, y, middle[k, 1] + out[2] * clear])
        own.append(grid_weights[k, at])
    made = ribbon(tail, np.tile(out, (len(tail), 1)), 0.019, 0.0028)
    hero.add("belt-end", made[0], made[1], np.zeros((len(made[0]), 2)), np.array(own)[made[3]], made[2], belt)
    side = np.array([out[2], 0, -out[0]])
    centre = np.array([out[0], 0, out[2]]) * (reach[row] * 1.03 + 0.011) + [0, heights[row], middle[row, 1]]
    turn = np.linspace(0, 2 * np.pi, 20, endpoint=False)
    square = lambda a: np.sign(a) * np.abs(a) ** 0.55
    loop = np.array([centre + side * 0.03 * square(np.cos(a)) + np.array([0, 1, 0]) * 0.041 * square(np.sin(a)) - out * 0.006 * np.cos(a) ** 2 for a in turn])
    for part, path, thick, closed in (("buckle", loop, 0.0042, True), ("buckle-pin", np.array([centre - side * 0.028, centre + side * 0.03]) + out * 0.003, 0.003, False)):
        pos, nrm, tri, src = tube(path, thick, closed=closed)
        hero.add(part, pos, nrm, np.zeros((len(pos), 2)), np.repeat(grid_weights[row, at][None], len(pos), axis=0), tri, trim)


def collar(hero, path, out, weights, material, columns=44):
    """A flat band sewn along the neckline, folded over at its upper edge."""
    step = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([path, path[:1]]), axis=0), axis=1))]
    want = np.linspace(0, step[-1], columns, endpoint=False)
    along = lambda a: np.stack([np.interp(want, step, np.r_[c, c[:1]]) for c in a.T], axis=1)
    path, out, weights = along(path), along(out), along(weights)
    for _ in range(4):
        out = out * 0.5 + (np.roll(out, 1, axis=0) + np.roll(out, -1, axis=0)) * 0.25
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    up = np.cross(np.roll(path, -1, axis=0) - np.roll(path, 1, axis=0), out)
    up /= np.linalg.norm(up, axis=1, keepdims=True)
    up *= np.sign(up[:, 1].mean())
    grid = np.array([path + up * a + out * b for a, b in ((-0.0085, 0.0006), (-0.0077, 0.0026), (0, 0.0036), (0.0055, 0.0034), (0.0072, 0.0014), (0.0064, -0.002))])
    if vertex_facing(grid, path.mean(axis=0) - [0, 0.05, 0]) < 0:
        grid = grid[:, ::-1]
        weights = weights[::-1]
    garment(hero, "mantle-collar", grid, np.repeat(weights[None], len(grid), axis=0), material)


def edges_of(tris):
    """The open edges of a surface, each as a closed run of vertices."""
    ends = np.concatenate([tris[:, [0, 1]], tris[:, [1, 2]], tris[:, [2, 0]]])
    _, first, count = np.unique(np.sort(ends, axis=1), axis=0, return_index=True, return_counts=True)
    follow = dict(ends[first[count == 1]].tolist())
    while follow:
        start = at = next(iter(follow))
        run = []
        while at in follow:
            run.append(at)
            at = follow.pop(at)
        if at == start and len(run) > 12:
            yield run


def mantle(hero, long, material, trim, border):
    """Cloth over the shoulders and the tops of the arms, lifted off the body so that it moves with both."""
    b, joint = hero.body, hero.joint
    x, y, z = b.pos.T
    shoulder, elbow = joint["upperArm.L"], joint["foreArm.L"]
    limb = b.share("upperArm", "foreArm", "hand", "finger")
    base = joint["neck"] + [0, 0.004, 0.004]
    # One smooth edge: so far down the chest, and so far along each arm.
    tip = shoulder + (elbow - shoulder) * (0.2 + long * 1.4) - base
    reach = np.linalg.norm(tip)
    drop = base[1] - (shoulder[1] - long)
    steep = np.sqrt(max(reach ** 2 - 0.1 ** 2, 1e-4)) / drop
    edge = reach - np.sqrt(x ** 2 + (steep * (y - base[1])) ** 2 + ((z - base[2]) * (1 if border else 0.3)) ** 2)  # a plain one runs level across the chest
    neck = np.sqrt(x ** 2 + (z - base[2]) ** 2 + np.minimum(y - base[1], 0) ** 2) - 0.076
    chosen = b.used & (edge > -0.07) & (neck > -0.03) & (b.share("head") < 0.5) & (y > shoulder[1] - long - 0.12)
    quads = b.faces[chosen[b.faces].all(axis=1)]
    points = h.relax(b.pos.copy(), quads, 26)
    lift = ((points - b.pos) * b.normals).sum(axis=1)
    theta = np.arctan2(x, z)
    lying = h.smooth(-edge, -0.12, 0.0)
    off = 0.012 + 0.006 * lying + (0.004 * np.sin(theta * 9) * lying if border else 0)
    raised = np.maximum(lift, off) - lift
    if not border:  # it spans what it lies on, and shows nothing small beneath it
        ends = np.stack([quads, np.roll(quads, -1, axis=1)], axis=2).reshape(-1, 2)
        for _ in range(4):
            wide = raised.copy()
            np.maximum.at(wide, ends[:, 0], raised[ends[:, 1]])
            np.maximum.at(wide, ends[:, 1], raised[ends[:, 0]])
            raised = wide
        raised = h.relax(raised[:, None], quads, 14)[:, 0]
        flow = h.relax(b.normals.copy(), quads, 20)
        points = points + flow / np.linalg.norm(flow, axis=1, keepdims=True) * raised[:, None]
    else:
        points = points + b.normals * raised[:, None]
    # On the chest and back it lies over the tunic.
    trunk = b.used & (limb < 0.3) & (b.share("spine", "chest", "upperChest") > 0.5)
    heights = np.linspace(shoulder[1] - long - 0.1, shoulder[1] - 0.02, 14)
    round_ = np.linspace(0, 2 * np.pi, COLUMNS, endpoint=False)
    radius, middle, _ = rings_round(b.pos[trunk], heights, round_)
    row = np.clip((y - heights[0]) / (heights[1] - heights[0]), 0, len(heights) - 1.001)
    r, f = row.astype(int), row % 1
    mid = middle[r, 1] * (1 - f) + middle[r + 1, 1] * f
    turn = np.arctan2(points[:, 0], points[:, 2] - mid)
    column = np.round(turn / (2 * np.pi) * COLUMNS).astype(int) % COLUMNS
    clear = radius[r, column] * (1 - f) + radius[r + 1, column] * f + 0.021
    have = np.hypot(points[:, 0], points[:, 2] - mid)
    push = np.clip(clear - have, 0, 0.05) * (1 - h.smooth(limb, 0.05, 0.4)) * h.smooth(shoulder[1] + 0.01 - y, 0, 0.05)
    points[:, 0] += np.sin(turn) * push
    points[:, 2] += np.cos(turn) * push
    points = h.relax(points, quads, 5 if border else 14, 0.5)

    normals = vertex_normals(points, np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]]))
    polygons, data = [list(q) for q in quads], np.hstack([points, normals, b.weights, edge[:, None], neck[:, None]])
    for k in (-2, -1):
        polygons, data = h.cut(polygons, data, data[:, k])
    tris = np.array([(q[0], q[k], q[k + 1]) for q in polygons for k in range(1, len(q) - 1)])
    # Only the cloth itself: a scrap can be left on a throat that juts out.
    links = coo_matrix((np.ones(len(tris) * 2), (np.r_[tris[:, 0], tris[:, 1]], np.r_[tris[:, 1], tris[:, 2]])), shape=(len(data),) * 2)
    piece = connected_components(links, directed=False)[1][tris[:, 0]]
    tris = tris[piece == np.bincount(piece).argmax()]
    used, tris = np.unique(tris, return_inverse=True)
    data, tris = data[used], tris.reshape(-1, 3)
    joints = len(b.names)
    for run in edges_of(tris):
        lower = data[run, -2].mean() < data[run, -1].mean()
        path = data[run, :3]
        for _ in range(3):
            path = path * 0.5 + (np.roll(path, 1, axis=0) + np.roll(path, -1, axis=0)) * 0.25
        if not lower:
            collar(hero, path, data[run, 3:6], data[run, 6:6 + joints], trim)
            continue
        pos, nrm, tri, src = tube(path, 0.0034, closed=True)
        hero.add("mantle-trim", pos, nrm, np.zeros((len(pos), 2)), data[run, 6:6 + joints][src], tri, trim)
    # Weave and embroidery run round the shoulders; the back seam gets its own points.
    around = np.arctan2(data[:, 0], data[:, 2]) / (2 * np.pi) * 3
    seam = np.ptp(around[tris], axis=1) > 1.5
    late = np.unique(tris[seam][around[tris[seam]] < 0])
    twin = {v: len(data) + k for k, v in enumerate(late)}
    tris[seam] = [[twin.get(v, v) for v in t] for t in tris[seam]]
    data, around = np.vstack([data, data[late]]), np.append(around, around[late] + 3)
    up = np.clip(data[:, -2] / 0.2, 0, 1) if border else np.ones(len(data))
    tone = 0.93 + 0.07 * np.sin(around / 3 * 2 * np.pi * 9) if border else np.ones(len(data))
    facing = data[:, 3:6] / np.linalg.norm(data[:, 3:6], axis=1, keepdims=True)
    hero.add("mantle", data[:, :3], facing, np.stack([around, data[:, 1] * 2.2], axis=1), data[:, 6:6 + joints], tris, material,
             np.stack([tone, tone, tone, up], axis=1))


def picture(hero, name, box=None, size=512):
    image = hero.source(name).convert("RGB")
    if box:
        left, right, top, bottom = box
        w, t = image.size
        image = image.crop((int(left * w), int(top * t), int(right * w), int(bottom * t)))
    return image.resize((size, size), Image.LANCZOS)


def hollows(b, chosen, reach=0.05, rays=96):
    """How shut in each chosen point of the body is: 0 in the open, 1 in a deep fold."""
    from mathutils.bvhtree import BVHTree
    tree = BVHTree.FromPolygons(b.pos.tolist(), b.faces[b.used[b.faces].all(axis=1)].tolist())
    turn, high = np.arange(rays) * 2.399963, np.sqrt((np.arange(rays) + 0.5) / rays)
    ball = np.stack([np.cos(turn) * high, np.sin(turn) * high, np.sqrt(1 - high ** 2)], axis=1)
    out = np.zeros(len(b.pos))
    for i in np.flatnonzero(chosen):
        n = b.normals[i]
        a = np.cross(n, [0, 1, 0] if abs(n[1]) < 0.9 else [1, 0, 0])
        a /= np.linalg.norm(a)
        start = b.pos[i] + n * 0.0015
        for d in ball @ np.stack([a, np.cross(n, a), n]):
            hit = tree.ray_cast(start.tolist(), d.tolist(), reach)[3]
            if hit is not None:
                out[i] += 1 - hit / reach
    return out / rays


def shaded(b, image, shut, box=None):
    """Lay the soft shade of eye sockets, nostrils, lips and ears into the picture of the skin, warm as shade on skin is."""
    size = image.size[0]
    k = np.asarray(h.paint_mask(b, np.clip(shut * 1.9, 0, 1), size, box), dtype=np.float32).reshape(size, size)
    k = np.asarray(Image.fromarray((np.clip(k, 0, 1) * 255).astype("u1")).filter(ImageFilter.GaussianBlur(size * 0.004)), dtype=np.float32)[..., None] / 255
    data = np.asarray(image.filter(ImageFilter.UnsharpMask(size * 0.004, 70, 0)), dtype=np.float32)
    return Image.fromarray(np.clip(data * (1 - k * np.array([0.42, 0.56, 0.6], dtype=np.float32)), 0, 255).astype("u1"))


def bearded(hero, face, strength, size, colour, beside=lambda lips: 1 - np.clip(lips * 2.4, 0, 1), over_lip=0):
    """Shade the jaw and lip for a short beard."""
    b, joint = hero.body, hero.joint
    p = b.pos - joint["head"]
    jaw = b.share("head") > 0.6
    chin = b.pos[jaw & (b.pos[:, 2] > joint["head"][2] + 0.05), 1].min()
    mouth = (b.pos[:, 1] * b.lips).sum() / b.lips.sum()
    low = h.smooth(mouth + 0.018 - b.pos[:, 1], 0, 0.012) * h.smooth(b.pos[:, 1], chin - 0.03, chin - 0.005)
    side = h.smooth(mouth + 0.05 - b.pos[:, 1], 0, 0.02) * h.smooth(np.abs(p[:, 0]), 0.045, 0.06) * h.smooth(b.pos[:, 1], chin - 0.02, chin + 0.01) * h.smooth(p[:, 2], -0.01, 0.02)
    if over_lip:
        low = np.maximum(low, h.smooth(mouth + 0.029 - b.pos[:, 1], 0, 0.006) * h.smooth(b.pos[:, 1], mouth - 0.01, mouth) * h.smooth(0.036 - np.abs(p[:, 0]), 0, 0.012) * over_lip)
    mask = np.clip(np.maximum(low, side) * jaw * beside(b.lips), 0, 1)
    k = np.asarray(h.paint_mask(b, mask * b.used, size, h.FACE_UV), dtype=np.float32).reshape(size, size)
    flat = Image.fromarray((np.clip(k, 0, 1) * 255).astype("u1")).filter(ImageFilter.GaussianBlur(size * 0.022))
    k = h.smooth(np.asarray(flat, dtype=np.float32) / 255, 0.12, 0.95)  # it thins out towards its edges
    # Single hairs, each lying its own way, over a faint shade of what grows below the skin.
    rng, hairs = np.random.default_rng(5), Image.new("L", (size * 3, size * 3), 0)
    pen = ImageDraw.Draw(hairs)
    for y, x in rng.random((190000, 2)) * size:
        if rng.random() < k[int(y), int(x)] ** 1.3:
            a, long = rng.normal(0, 0.5), rng.uniform(4, 9)
            pen.line((x * 3, y * 3, x * 3 + np.cos(a) * long, y * 3 + np.sin(a) * long), fill=int(rng.uniform(60, 255)), width=1)
    hairs = np.asarray(hairs.resize((size, size), Image.LANCZOS), dtype=np.float32)[..., None] / 255
    shade = (k * strength * 0.6 * (0.75 + 0.5 * h.noise(size, 60)))[..., None]
    data, colour = np.asarray(face, dtype=np.float32), np.array(colour, dtype=np.float32)
    data = data * (1 - shade) + (data * 0.45 + colour * 0.35) * shade
    hairs = np.clip(hairs * (0.6 + strength), 0, 1)
    return Image.fromarray(np.clip(data * (1 - hairs) + colour * hairs, 0, 255).astype("u1"))


def build(assets, name, spec):
    h.RNG = np.random.default_rng(len(name) * 7 + 3)
    plain, fine = (h.Body(assets, spec["shape"], fine=k, low_brow=False) for k in (False, True))
    hero = h.Heroine(assets, plain)
    b, glb, joint = hero.body, hero.glb, hero.joint
    cloth = {k: glb.material(k, color=(0.7, 0.7, 0.7, 1), roughness=0.92, double=True) for k in ("shirt", "trousers", "tunic", "cape", "belt", "trim")}

    boots = hero.proxy("proxies/shoes_shoes02.pack")
    boot_top = joint["foot.L"][1] + 0.12
    y = b.pos[:, 1]
    wrist = b.share("hand", "finger")
    arm = b.share("clavicle", "upperArm", "foreArm")
    trunk = b.share("spine", "chest", "upperChest", "hips")
    leg = b.share("thigh", "shin", "hips")
    # The shirt ends in a plane round the foot of the neck that comes down a little in front.
    neck, tilt = joint["neck"], 0.32
    collar, lie = neck[1] + 0.012, lambda body: body.pos[:, 1] + tilt * (body.pos[:, 2] - neck[2])
    hem = hem_height(joint, spec["hem"])
    trousers = b.used & (leg > 0.5) & (y > boot_top - 0.13) & (y < min(hem + 0.2, joint["spine"][1] + 0.05))
    hidden = (b.used & (arm + trunk > 0.62) & (wrist < 0.12) & (lie(b) < collar - 0.03)) | (leg + b.share("foot", "toe") > 0.6)

    keep = np.flatnonzero(~hidden[b.faces].all(axis=1))
    left, right, top_v, bottom_v = h.FACE_UV
    corner = b.uvs[b.face_uvs[keep]]
    on_head = ((corner[..., 0] > left) & (corner[..., 0] < right) & (corner[..., 1] > top_v) & (corner[..., 1] < bottom_v)).all(axis=1)
    on_head &= (y[b.faces[keep]] > joint["neck"][1] - 0.03).all(axis=1)
    skin_file = f"skin_{spec['skin']}.jpg"
    size = 896
    face = picture(hero, skin_file, (left, right, 1 - bottom_v, 1 - top_v), size)
    shut = hollows(b, b.used & (b.share("head", "neck", "hand", "finger") > 0.3))
    face = shaded(b, face, shut, h.FACE_UV)
    if spec.get("beard"):
        face = bearded(hero, face, spec["beard"], size, spec.get("whiskers", (58, 48, 42)))
    in_mouth = ~on_head & (b.share("head")[b.faces[keep]] > 0.9).all(axis=1) & (np.abs(b.moves["open"][b.faces[keep]]).max(axis=(1, 2)) > 1e-6)
    looks = {"body": glb.material("skin", hero.texture(shaded(b, picture(hero, skin_file, None, 768), shut), name="body"), roughness=0.55),
             "mouth": glb.material("mouth", color=(0.06, 0.012, 0.012, 1), roughness=0.6),
             "face": glb.material("face", hero.texture(face, name="face"), roughness=0.55)}
    for part_name, part in (("body", keep[~on_head & ~in_mouth]), ("mouth", keep[in_mouth]), ("face", keep[on_head])):
        vertex, coords, tris = split_by_uv(b.faces[part], b.face_uvs[part], b.uvs)
        if part_name == "face":
            coords = np.stack([(coords[:, 0] - left) / (right - left), (coords[:, 1] - (1 - bottom_v)) / (bottom_v - top_v)], axis=1)
        hero.add(part_name, b.pos[vertex], b.normals[vertex], coords, b.weights[vertex], tris, looks[part_name],
                 moves={face_: m[vertex] for face_, m in b.moves.items()} if part_name != "body" else None)

    loose = 0.009 + 0.013 * h.smooth(joint["thigh.L"][1] - y, 0.1, 0.4) * h.smooth(y, boot_top - 0.02, boot_top + 0.16)
    cloth_from_skin(hero, "trousers", trousers, loose, cloth["trousers"], 10)
    hero.body = b = fine  # clothes are fitted to the smoother surface
    y, wrist, arm = b.pos[:, 1], b.share("hand", "finger"), b.share("clavicle", "upperArm", "foreArm")
    trunk = b.share("spine", "chest", "upperChest", "hips")
    shirt = b.used & (arm + trunk + b.share("neck") > 0.55) & (wrist < 0.35) & (lie(b) < collar) & (y > joint["hips"][1] - 0.02)
    shirt &= ~((arm < 0.08) & (y < joint["upperArm.L"][1] - 0.03))  # never seen under the tunic, so it cannot show through
    loose = b.share("upperArm", "foreArm")
    # Sewn to the cuff and held at the shoulder.
    along = np.zeros(len(b.pos))
    for side in "LR":
        shoulder, elbow, hand = (joint[f"{k}.{side}"] for k in ("upperArm", "foreArm", "hand"))
        mine = b.pos[:, 0] * hand[0] > 0
        reach = hand - shoulder
        along[mine] = ((b.pos[mine] - shoulder) @ reach) / (reach @ reach)
    held = np.maximum(1 - h.smooth(along, 0.1, 0.25), h.smooth(along, 0.8, 0.85))
    held = np.maximum(held, 1 - h.smooth(loose, 0.55, 0.85))  # and close under the arm, inside the tunic
    sleeve = 0.004 + 0.011 * h.smooth(loose, 0.4, 1.0) * (1 - h.smooth(along, 0.78, 0.85))
    cloth_from_skin(hero, "shirt", shirt, sleeve, cloth["shirt"], held=held)
    tunic(hero, hem, joint["upperArm.L"][1] - (spec["cape"] or YOKE), cloth["tunic"], cloth["trim"], cloth["belt"])
    for side in "LR":
        elbow, hand = joint[f"foreArm.{side}"], joint[f"hand.{side}"]
        ring_band(hero, f"cuff.{side}", hand + (elbow - hand) * 0.17, hand - elbow, fine.used & (fine.share("foreArm", "hand") > 0.6) & (fine.pos[:, 0] * hand[0] > 0), 0.034, 0.0075, cloth["trim"])
    ring_band(hero, "neckband", neck + [0, 0.011, 0], np.array([0, 1.0, tilt]), fine.used & (fine.share("neck", "chest", "upperChest", "clavicle") > 0.6) & (np.abs(fine.pos[:, 0]) < 0.075), 0.0175, 0.0032, cloth["shirt"], lip=0.0022)
    mantle(hero, spec["cape"] or YOKE, cloth["cape" if spec["cape"] else "tunic"], cloth["trim"], bool(spec["cape"]))
    h.make_boots(hero, boots, boot_top)
    hero.body = plain

    eyes = hero.proxy("proxies/eyes_low-poly.pack")
    iris = hero.source(f"eyes_{spec['eyes']}.png").convert("RGBA")
    iris.thumbnail((256, 256), Image.LANCZOS)
    if spec.get("iris"):  # a deeper colour that still shows the iris; the darkest pictures look like holes
        data = np.asarray(iris, dtype=np.float32) / 255
        k = h.smooth(np.ptp(data[..., :3], axis=-1) / np.maximum(data[..., :3].max(axis=-1), 0.01), 0.15, 0.35)[..., None]
        data = np.dstack([data[..., :3] * (1 - k + k * np.array(spec["iris"])), data[..., 3]])
        iris = Image.fromarray((np.clip(data, 0, 1) * 255).astype("u1"), "RGBA")
    elif spec["eyes"] == "grey":
        iris = h.grey_blue_eyes(iris)
    hero.add_proxy("eyes", eyes, glb.material("eyes", hero.texture(iris, "PNG", "eyes"), roughness=0.15, alpha="MASK", cutoff=0.5))
    for part, pack, sheet in (("lashes", "proxies/eyelashes_eyelashes01.pack", "eyelashes_eyelashes01.png"), ("brows", "proxies/eyebrows_eyebrow008.pack", "eyebrows_eyebrow008.png")):
        image = tinted(hero.source(sheet), (54, 42, 36) if part == "lashes" else (255, 255, 255), 0.95)
        image.thumbnail((256, 256), Image.LANCZOS)
        hero.add_proxy(part, hero.proxy(pack), glb.material(part, hero.texture(image, "PNG", part), alpha="BLEND", roughness=0.9, double=True))
    h.add_teeth(hero)
    if spec["cut"] == "bob":  # Tamsin's own hair, cut to the chin and fitted to another head
        mine = b.used & (b.share("head") > 0.9)
        skull = groom.Skull(b.pos[mine], eyes["pos"][:, 1].mean())
        deep = b.pos[mine][np.abs(b.pos[mine][:, 1] - skull.eye - 0.45 * skull.up) < 0.12 * skull.up][:, 2]
        size = np.array([skull.side / BOB["side"], skull.up / BOB["up"], (deep.max() - deep.min()) / BOB["deep"]])
        hair.FIT = size, np.array([0, skull.eye - BOB["eye"] * size[1], (deep.max() + deep.min()) / 2 - BOB["middle"] * size[2]])
        hair.RNG, hair.FEW, hair.STEPS, hair.MANY, hair.WAVE = np.random.default_rng(31), True, 15, 0.5, 0.6
        short = hair.GUIDES[:, :7] * np.array([1, 1, 1, 1.03, 1.02, 0.97, 0.86])[None, :, None] ** [1, 0, 0]  # full at the ears, and in again under the chin
        short[:, 6] += (short[:, 5] - short[:, 6]) * [0, 0.35, 0]
        hair.GUIDES, hair.TUCKED, hair.LONG, hair.CROWN = short, short, 1.375 * 0.57, 0.045
        hair.make_hair(hero)
    else:  # hair of single strands, cut and combed to the head
        mine = b.used & (b.share("head") > 0.9)
        skull = groom.Skull(b.pos[mine], eyes["pos"][:, 1].mean())
        pos, nrm, tex, tint, along, tris = groom.groom(skull, spec["cut"], np.random.default_rng(len(name) + 11))
        weights = np.zeros((len(pos), len(b.names)))
        weights[:, b.names.index("head")] = 1
        hair.RNG = np.random.default_rng(5)
        curly = "tuft" in groom.STYLES[spec["cut"]]
        woven = groom.curl_picture(np.random.default_rng(5)) if curly else hair.strand_picture(1024, 1024, 4.5)
        look = glb.material("hair", hero.texture(woven, "PNG", "curls" if curly else "strands"), alpha="MASK", cutoff=0.4, roughness=0.6, double=True)
        hero.add("hair", pos, nrm, tex, weights, tris, look, tint, along=along)
    OUT.mkdir(parents=True, exist_ok=True)
    glb.save(OUT / f"{name}.glb")
    print(f"{name}: {(OUT / f'{name}.glb').stat().st_size / 1e6:.2f} MB, {b.pos[b.used, 1].max():.2f} m tall")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "starbough")
    parser.add_argument("--only", choices=PEOPLE)
    args = parser.parse_args()
    assets = fetch(args.cache)
    for person, spec in PEOPLE.items():
        if args.only in (None, person):
            build(assets, person, spec)
