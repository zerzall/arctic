"""Tamsin's Canopy Dress, for a life in the great trees: a close linen bodice whose front crosses from her left shoulder
to her right waist, short sleeves, a skirt of overlapping leaves over a plain one, a leather belt with a bronze leaf and
a pouch, and slim leggings.

Bodice and leggings are cut out of the surface of her body, lifted off it; skirt and belt are made on nets of their own.
Every mesh carries `_along`, by which the game (js/outfit.js) knows where on the cloth it is; see the notes at each part.
The vertex colours are measures too: red, how open to the light a spot lies (1) or how deep in a fold (0); green, the lighter
of the two greens (skirt) or bronze (belt); the fourth number says which piece it is."""
from copy import copy

import numpy as np
from scipy.interpolate import LinearNDInterpolator
from scipy.spatial import cKDTree

from gown import outline
from meshops import catmull_clark, hull, ray_to_hull, tube, vertex_normals

WAIST = 1.012  # where the skirt is sewn on; metres in the scale she is modelled in
HEM = 0.468  # the tips of the leaves, at the knee
BELT = (1.006, 1.053)  # lower and upper edge of the belt: where she is slimmest
SLEEVE = 0.41  # how far down the upper arm the sleeves reach: short, so that the line of her arms is seen
LEAVES, WIDE = 8, 1.5  # leaves round the skirt, and how much wider each is than its share
OUT = np.array([0.212, 0.170, 0.182])  # how far the hem stands from her middle: to the sides, in front, behind
TAU = 2 * np.pi
TONE = {1.0: 0.0, 0.7: 0.32, 0.35: 0.85}  # which green each piece of the skirt has


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def fold(turn):
    """A round-backed fold with a narrow valley once every whole turn: 1 on top, 0 in the valley."""
    return 1 - (0.5 - 0.5 * np.cos(TAU * turn)) ** 1.8


def net_tris(rows, cols, closed=False, first=0):
    g = first + np.arange(rows * cols).reshape(rows, cols)
    if closed:
        g = np.hstack([g, g[:, :1]])
    a, b, c, d = g[:-1, :-1], g[:-1, 1:], g[1:, 1:], g[1:, :-1]
    return np.concatenate([np.stack([a, b, c], -1).reshape(-1, 3), np.stack([a, c, d], -1).reshape(-1, 3)])


def facing(pos, tris, out):
    """Turns the triangles so that they face the way `out` points."""
    k = np.cross(pos[tris[:, 1]] - pos[tris[:, 0]], pos[tris[:, 2]] - pos[tris[:, 0]])
    return tris if (k * out[tris[:, 0]]).sum() > 0 else tris[:, ::-1]


class Parts:
    """Pieces that become one mesh."""

    def __init__(self):
        self.all, self.count = [[] for _ in range(7)], 0

    def put(self, pos, normals, uv, weights, tris, colour, along):
        n = len(pos)
        for k, a in enumerate((pos, normals, uv, weights, tris + self.count, np.broadcast_to(colour, (n, 4)), np.broadcast_to(along, (n, 4)))):
            self.all[k].append(a)
        self.count += n

    def sew(self, hero, name, material):
        pos, normals, uv, weights, tris, colour, along = (np.concatenate(a) for a in self.all)
        used, tris = np.unique(tris, return_inverse=True)
        hero.add(name, pos[used], normals[used], uv[used], weights[used], tris.reshape(-1, 3), material, np.clip(colour[used], 0, 1), along=np.clip(along[used], -1, 1))
        return pos[used], tris.reshape(-1, 3)


def waist_owner(b, rings=(0.997, 1.062)):
    """What the waist follows, the same all round: skirt, belt and the foot of the bodice move as one."""
    near = b.used & (b.pos[:, 1] > rings[0]) & (b.pos[:, 1] < rings[1]) & (b.share("hips", "spine", "chest", "upperChest") > 0.9)
    w = b.weights[near].mean(axis=0)
    top = np.argsort(w)[-2:]
    out = np.zeros_like(w)
    out[top] = w[top] / w[top].sum()
    hips = np.zeros_like(w)
    hips[b.names.index("hips")] = 1
    return out, hips


# -- where the edges of the bodice run ----------------------------------------------------

def neck_edge(pos, joint):
    """How far outside the round neck; it is shallow, a finger lower in front."""
    base = joint["neck"] + [0, 0.004, 0.004]
    x, y, z = pos[:, 0], np.minimum(pos[:, 1] - base[1], 0), pos[:, 2] - base[2]
    return np.sqrt(x ** 2 + z ** 2 + y ** 2) - 0.080 + 0.013 * smooth(-z, 0.008, 0.045) + 0.009 * np.exp(-(x / 0.032) ** 2) * smooth(-z, 0.02, 0.045) - 0.019 * smooth(z, 0.0, 0.07)


def sleeve_edge(b, joint):
    """How far inside the sleeves, and which way round her arm (1 for whatever is not an arm)."""
    far, turn = np.full(len(b.pos), 1.0), np.zeros(len(b.pos))
    for side in "LR":
        a, e = joint[f"upperArm.{side}"], joint[f"foreArm.{side}"]
        long = np.linalg.norm(e - a)
        way = (e - a) / long
        arm = (b.share("upperArm", "foreArm", "hand", "finger") > 0.5) & (b.pos[:, 0] * a[0] > 0)
        off = b.pos - a
        far[arm] = (SLEEVE * long - off @ way)[arm]
        one = np.cross(way, [0, 0, 1.0])
        one /= np.linalg.norm(one)
        turn[arm] = np.arctan2(off @ np.cross(way, one), off @ one)[arm]
    return far, turn


def crossing(pos):
    """The front's edge, from her left shoulder to her right waist: how far a spot lies on the upper cloth's side of it (metres), and how far along."""
    t = (pos[:, 1] - 0.98) / 0.36
    line = -0.104 + 0.172 * t - 0.03 * np.sin(np.pi * np.clip(t, 0, 1))
    return (pos[:, 0] - line) * 0.9


def cut(polygons, data, field):
    """Trim faces along field = 0, keeping the positive side; `field` is a column of `data`."""
    rows, more, between, out, first = data, [], {}, [], len(data)
    value = list(data[:, field])

    def meet(a, b):
        key = (min(a, b), max(a, b))
        if key not in between:
            t = value[a] / (value[a] - value[b])
            pa, pb = (rows[k] if k < first else more[k - first] for k in (a, b))
            between[key] = first + len(more)
            more.append(pa + (pb - pa) * t)
            value.append(0.0)
        return between[key]

    for poly in polygons:
        if min(value[k] for k in poly) >= 0:
            out.append(poly)
            continue
        kept = []
        for a, b in zip(poly, poly[1:] + poly[:1]):
            if value[a] >= 0:
                kept.append(a)
            if (value[a] >= 0) != (value[b] >= 0):
                kept.append(meet(a, b))
        if len(kept) > 2:
            out.append(kept)
    return out, np.concatenate([rows, np.array(more).reshape(-1, data.shape[1])])


def trim(parts, find, at, across, joints, closed=True, kind=0.5, shade=1.0, lift=0.0012):
    """The turned, stitched edge of the cloth: a narrow binding that goes round the edge and a little way in underneath.
    `find(round, in)` gives surface, normal and joints; `at`: places along the edge; `across`: how wide the band is.
    uv: metres along, and across it 0 (at the edge) to 1. `_along`: (metres from the edge, 0, 0, kind)."""
    steps = [(1.0, 0.0), (0.94, 0.9), (0.5, 1.15), (0.06, 0.9), (0.0, 0.0), (0.06, -0.9), (0.9, -1.0)]
    n, m = len(at), len(steps)
    grid, normal, hold = np.zeros((m, n, 3)), np.zeros((m, n, 3)), np.zeros((m, n, joints))
    for k, (inside, up) in enumerate(steps):
        p, nn, w = find(at, np.full(n, inside * across))
        grid[k], normal[k], hold[k] = p + nn * (up * lift), nn, w
    for _ in range(3):  # one even line
        if closed:
            grid = grid * 0.5 + (np.roll(grid, 1, 1) + np.roll(grid, -1, 1)) * 0.25
        else:
            grid[:, 1:-1] = grid[:, 1:-1] * 0.5 + (grid[:, :-2] + grid[:, 2:]) * 0.25
    pos, out = grid.reshape(-1, 3), normal.copy()
    out[-2:] *= -1
    tris = net_tris(m, n, closed)
    first = net_tris(3, n, closed)
    if (np.cross(pos[first[:, 1]] - pos[first[:, 0]], pos[first[:, 2]] - pos[first[:, 0]]) * normal.reshape(-1, 3)[first[:, 0]]).sum() < 0:
        tris = tris[:, ::-1]
    nrm = vertex_normals(pos, tris)
    step = np.linalg.norm(np.diff(grid[2], axis=0, append=grid[2, :1]), axis=1)
    run = np.concatenate([[0], np.cumsum(step)])
    if closed:  # where the measure begins the points stand twice
        wrap = np.concatenate([np.arange(m * n).reshape(m, n), np.arange(0, m * n, n)[:, None]], axis=1)
        pos, nrm, hold = pos[wrap.ravel()], nrm[wrap.ravel()], hold.reshape(-1, joints)[wrap.ravel()]
        flip = tris[0, 0] != 0 or tris[0, 1] != 1
        tris = net_tris(m, n + 1)
        tris = tris[:, ::-1] if flip else tris
    else:
        run, hold = run[:-1], hold.reshape(-1, joints)
    v = np.array([s[0] for s in steps])
    uv = np.stack([np.tile(run, m), np.repeat(v, len(run))], axis=1)
    along = np.column_stack([np.repeat(v, len(run)) * across, np.zeros(len(uv)), np.zeros(len(uv)), np.full(len(uv), kind)])
    dark = np.repeat([0.85, 0.97, 1, 1, 0.92, 0.5, 0.4], len(run)) * shade
    parts.put(pos, nrm, uv, hold, tris, np.column_stack([dark, 0 * dark, dark, 0 * dark + 1]), along)


def surface(places, pos, normals, weights, period=None):
    """A lookup from two measures on the cloth to the cloth itself."""
    if period:
        places, pos, normals, weights = np.concatenate([places + [k * period, 0] for k in (-1, 0, 1)]), np.tile(pos, (3, 1)), np.tile(normals, (3, 1)), np.tile(weights, (3, 1))
    read = LinearNDInterpolator(places, np.hstack([pos, normals, weights]))

    def find(a, b):
        got = read(np.stack([a, b], axis=1))
        bad = np.isnan(got[:, 0])
        if bad.any():
            got[bad] = np.hstack([pos, normals, weights])[cKDTree(places).query(np.stack([a, b], axis=1)[bad])[1]]
        n = got[:, 3:6]
        return got[:, :3], n / np.linalg.norm(n, axis=1, keepdims=True), got[:, 6:]
    return find


# -- the bodice --------------------------------------------------------------------------

def bodice_folds(b, joint, pos, arm, inside, turn, over):
    """How far the cloth stands out: pleats that fan out of her right waist, soft pulls towards the arms, folds round the sleeves."""
    x, y, z = pos.T
    front = smooth(z, 0.02, 0.07)
    lift = np.zeros(len(pos))
    # the upper cloth is drawn together where it is tied, at her right waist
    px, py = x + 0.106, y - 1.0
    r, way = np.hypot(px, py), np.arctan2(py, px)
    fan = fold(way * 3.1 + 0.30 * np.sin(r * 17) + 0.1)
    lift += 0.0048 * (fan - 0.6) * smooth(r, 0.03, 0.09) * (1 - smooth(r, 0.13, 0.27)) * smooth(over, 0.004, 0.03) * front * (1 - smooth(way, 1.0, 1.35) * 0.5)
    # the cloth beneath it falls straight from the bust
    lift += 0.0014 * (fold(x * 27 + y * 9 + 0.4) - 0.62) * smooth(-over, 0.01, 0.03) * front * (1 - smooth(y, 1.06, 1.13))
    # gathered under the belt behind
    back = 1 - smooth(z, 0.0, 0.04)
    lift += 0.0022 * (fold(x * 24 + 0.12 * np.sin(y * 40) + 0.5) - 0.6) * back * (1 - smooth(y, 1.05, 1.14))
    lift += 0.0011 * (fold(y * 19 - np.abs(x) * 7) - 0.62) * back * smooth(y, 1.06, 1.1) * (1 - smooth(y, 1.15, 1.2)) * smooth(np.abs(x), 0.03, 0.09)
    # from the armholes towards the bust
    for side in (1, -1):
        qx, qy = x * side - 0.142, y - 1.232
        r2, w2 = np.hypot(qx, qy), np.arctan2(-qy, -qx)
        lift += 0.0024 * (fold(w2 * 1.9 + side * 0.17 + 0.5) - 0.6) * np.exp(-((r2 - 0.062) / 0.024) ** 2) * (0.25 + 0.75 * front) * (1 - smooth(arm, 0.3, 0.7))
    # the sleeves: slack hangs in slanting folds under the arm and lifts at the edge
    s = smooth(arm, 0.45, 0.9)
    k = turn / TAU
    lift += s * 0.0017 * (fold(k * 4 + inside * 7 + 0.2 + 0.18 * np.sin(k * TAU + 1)) - 0.62) * smooth(-inside, -0.1, -0.01) * (0.55 + 0.45 * np.cos(turn))
    lift += s * 0.0008 * (fold(k * 6 - inside * 9) - 0.62) * smooth(-inside, -0.07, 0.0)
    return lift


def simpler(b):
    """Her body without its small hills: linen lies over them. Only for measuring."""
    trunk = b.share("hips", "spine", "chest", "upperChest") * (1 - smooth(b.share("neck", "head", "clavicle", "upperArm"), 0.1, 0.5))
    ends = np.unique(np.sort(np.stack([b.faces, np.roll(b.faces, -1, axis=1)], axis=2).reshape(-1, 2), axis=1), axis=0)
    n = len(b.pos)
    count, p = np.maximum(np.bincount(ends.ravel(), minlength=n), 1)[:, None], b.pos.copy()
    tip = np.exp(-((np.abs(b.pos[:, 0]) - 0.076) / 0.042) ** 2 - ((b.pos[:, 1] - 1.165) / 0.045) ** 2) * smooth(b.pos[:, 2], 0.08, 0.11)
    k = (0.65 * np.maximum(0.25 * trunk, tip))[:, None]
    for _ in range(110):
        total = np.stack([np.bincount(ends[:, 0], p[ends[:, 1], j], n) + np.bincount(ends[:, 1], p[ends[:, 0], j], n) for j in range(3)], axis=1)
        p = p + (total / count - p) * k
    out = copy(b)
    out.pos = p
    out.normals = vertex_normals(p, np.concatenate([b.faces[:, [0, 1, 2]], b.faces[:, [0, 2, 3]]]))
    return out


def make_bodice(hero, material):
    real, joint = hero.body, hero.joint
    b = simpler(real)
    _, joint = hero.body, hero.joint
    inside, turn = sleeve_edge(b, joint)
    neck = neck_edge(b.pos, joint)
    limb = b.share("upperArm", "foreArm", "hand", "finger")
    foot = BELT[0] - 0.012
    chosen = b.used & (inside > -0.05) & (neck > -0.04) & (b.pos[:, 1] > foot - 0.03) & (b.share("head") < 0.5) & (b.share("hand", "finger") < 0.1)
    coarse = b.faces[chosen[b.faces].all(axis=1)]
    n = len(b.pos)

    # Lifted off her: soft over what lies under it, close over the shoulders, a little wider towards the edge of the sleeves.
    ends = np.unique(np.sort(np.stack([coarse, np.roll(coarse, -1, axis=1)], axis=2).reshape(-1, 2), axis=1), axis=0)
    count = np.maximum(np.bincount(ends.ravel(), minlength=n), 1)[:, None]

    def even(p, rounds, much=0.6):
        for _ in range(rounds):
            total = np.stack([np.bincount(ends[:, 0], p[ends[:, 1], k], n) + np.bincount(ends[:, 1], p[ends[:, 0], k], n) for k in range(p.shape[1])], axis=1)
            p = p * (1 - much) + total / count * much
        return p

    calm = even(b.pos.copy(), 14)
    lift = ((calm - b.pos) * b.normals).sum(axis=1)
    off = 0.0040 + 0.0012 * smooth(limb, 0.3, 0.9) * smooth(-inside, -0.05, 0.0) - 0.0008 * smooth(limb, 0.15, 0.6)
    points = calm + b.normals * (np.maximum(lift, off) - lift)[:, None]
    heights, theta = np.arange(0.9, 1.27, 0.008), np.linspace(-np.pi, np.pi, 120, endpoint=False)
    reach, middle = outline(b, heights, theta)
    x, y, z = b.pos.T
    row = np.clip((y - heights[0]) / 0.008, 0, len(heights) - 1.001)
    i, f = row.astype(int), row % 1
    mid = middle[i] * (1 - f) + middle[i + 1] * f
    angle = np.arctan2(x, z - mid)
    col = (angle + np.pi) / TAU * len(theta)
    c, g = np.floor(col).astype(int), col % 1
    at = lambda r: reach[r, c % len(theta)] * (1 - g) + reach[r, (c + 1) % len(theta)] * g
    far = at(i) * (1 - f) + at(i + 1) * f + 0.0042
    hung = np.stack([np.sin(angle) * far, y, mid + np.cos(angle) * far], axis=1)
    k = (smooth(1.24 - y, 0, 0.07) * (1 - smooth(limb, 0.1, 0.5)))[:, None]
    points = even(points * (1 - k) + hung * k, 5, 0.5)

    # What it follows: her body, evenly; at the waist the belt.
    belt, _ = waist_owner(b)
    weights = even(b.weights.copy(), 5, 0.5)
    k = smooth(neck, 0.045, 0.085)[:, None]  # round the neck just as her skin does
    weights = b.weights * (1 - k) + weights * k
    k = (1 - smooth(y, BELT[1] + 0.005, BELT[1] + 0.09))[:, None]
    weights = weights * (1 - k) + belt * k

    # Once finer, and the folds; the fine net is kept only where the cloth bends.
    fine, quads, _, _, (weights, inside_, neck_, limb_) = catmull_clark(points, coarse, np.zeros_like(coarse), np.zeros((1, 2)), [weights, inside, neck, limb])
    inside, neck = inside_, neck_
    base_turn = np.zeros(len(fine))
    for side in "LR":
        a, e = joint[f"upperArm.{side}"], joint[f"foreArm.{side}"]
        way = (e - a) / np.linalg.norm(e - a)
        arm = (limb_ > 0.35) & (fine[:, 0] * a[0] > 0)
        one = np.cross(way, [0, 0, 1.0])
        one /= np.linalg.norm(one)
        base_turn[arm] = np.arctan2((fine - a) @ np.cross(way, one), (fine - a) @ one)[arm]
    neck = neck_edge(fine, joint)
    tris = np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]])
    normals = vertex_normals(fine, tris)
    over = crossing(fine)
    wave = bodice_folds(b, joint, fine, limb_, inside, base_turn, over)
    wave *= smooth(neck, 0.006, 0.03) * smooth(inside, 0.0, 0.02) ** 0.5
    fine = fine + normals * wave[:, None]
    # never inside her
    body = b.used & (b.share("head") < 0.5)
    tree = cKDTree(real.pos[body])
    used = np.unique(quads)
    lines = np.unique(np.sort(np.stack([quads, np.roll(quads, -1, axis=1)], axis=2).reshape(-1, 2), axis=1), axis=0)
    touch = np.maximum(np.bincount(lines.ravel(), minlength=len(fine)), 1)
    for k in range(3):
        near = np.flatnonzero(body)[tree.query(fine[used])[1]]
        lies = ((fine[used] - real.pos[near]) * real.normals[near]).sum(axis=1)
        push = np.zeros_like(fine)
        shown = 1 - smooth(np.minimum(neck[used], inside[used]), 0.045, 0.07)  # deeper inside her skin is left out
        push[used] = real.normals[near] * (np.clip(0.0032 - lies, 0, 0.01) * shown)[:, None]
        for _ in range(3 if k < 2 else 0):  # what has to give way gives way broadly
            total = np.stack([np.bincount(lines[:, 0], push[lines[:, 1], j], len(fine)) + np.bincount(lines[:, 1], push[lines[:, 0], j], len(fine)) for j in range(3)], axis=1)
            push = np.where(np.abs(push) > np.abs(total / touch[:, None]), push, total / touch[:, None])
        fine += push
    normals = vertex_normals(fine, tris)

    near = cKDTree(fine[used])
    _, who = near.query(fine[used], 25)
    deep = ((fine[used][who].mean(axis=1) - fine[used]) * normals[used]).sum(axis=1)
    shade = np.ones(len(fine))
    shade[used] = np.clip(1 - 190 * np.clip(deep - 0.0002, 0, 0.003), 0.55, 1)

    first, lines = n, np.unique(np.sort(np.stack([coarse, np.roll(coarse, -1, axis=1)], axis=2).reshape(-1, 2), axis=1), axis=0)
    look = {tuple(e): first + k for k, e in enumerate(lines.tolist())}
    hub = first + len(lines)
    ring = np.array([[look[min(q[k], q[(k + 1) % 4]), max(q[k], q[(k + 1) % 4])] for k in range(4)] for q in coarse.tolist()])
    corner = fine[coarse]
    flat = np.concatenate([np.abs(((fine[ring] - (corner + np.roll(corner, -1, axis=1)) / 2) * normals[ring]).sum(-1)),
                           np.abs(((fine[hub:hub + len(coarse)] - corner.mean(axis=1)) * normals[hub:hub + len(coarse)]).sum(-1))[:, None]], axis=1).max(axis=1)
    on_front = (fine[coarse][..., 2] > 0.035).all(axis=1) & (limb_[coarse].max(axis=1) < 0.6)
    bends = (flat > np.where(on_front & (fine[coarse][..., 1] < 1.16).all(axis=1), 0.0004, 0.0009)) | (np.abs(neck[coarse]) < 0.018).any(axis=1) | (np.abs(inside[coarse]) < 0.016).any(axis=1) | (on_front & (np.abs(over[coarse]) < 0.024).any(axis=1))
    split = np.zeros(hub + len(coarse), bool)
    split[ring[bends]] = True
    polygons = []
    for q, e, all_, h in zip(coarse.tolist(), ring.tolist(), bends.tolist(), range(hub, hub + len(coarse))):
        if all_:
            polygons += [[q[j], e[j], h, e[j - 1]] for j in range(4)]
        elif split[e].any():
            line = [p for j in range(4) for p in ([q[j], e[j]] if split[e[j]] else [q[j]])]
            polygons += [[line[j], line[(j + 1) % len(line)], h] for j in range(len(line))]
        else:
            polygons.append(q)

    # uv: metres round from the middle of the front, and down from the shoulders; on a sleeve round the arm and down it.
    mid = np.interp(fine[:, 1], heights, middle)
    s = smooth(limb_, 0.5, 0.62)
    uv = np.stack([np.where(limb_ > 0.55, base_turn * 0.05 + 2, np.arctan2(fine[:, 0], np.maximum(fine[:, 2] - mid, -1)) * 0.13), np.where(limb_ > 0.55, 0.2 - inside, 1.36 - fine[:, 1])], axis=1)
    joints = weights.shape[1]
    edge = np.minimum(np.minimum(neck, inside), 1)
    data = np.hstack([fine, normals, uv, weights, shade[:, None], edge[:, None], over[:, None], (neck - 0.0008)[:, None], (inside - 0.0008)[:, None], (fine[:, 1] - foot)[:, None], over[:, None], (over + 0.02)[:, None]])
    at_ = 8 + joints
    for k in (at_ + 3, at_ + 4, at_ + 5):
        polygons, data = cut(polygons, data, k)

    # Where the front crosses, the net is cut open; the upper cloth goes on top and the lower one runs on a thumb's breadth beneath it.
    front = [p for p in polygons if data[p, 2].min() > 0.03 and np.abs(data[p, at_ + 2]).min() < 0.06]
    rest = [p for p in polygons if not (data[p, 2].min() > 0.03 and np.abs(data[p, at_ + 2]).min() < 0.06)]
    data[:, at_ + 7] = data[:, at_ + 2] * -1 + 0.02
    top, up = cut(front, data, at_ + 6)
    low, down = cut(front, data, at_ + 7)
    bump = lambda d, h: h * np.exp(-(np.clip(d, 0, None) / 0.018) ** 2) * (1 - smooth(np.abs(d), 0.035, 0.055))
    up = up.copy(); down = down.copy()
    touched = np.unique(np.concatenate([np.array(p) for p in top]))
    lift = np.zeros(len(up)); lift[touched] = bump(up[touched, at_ + 2], 0.0024)
    up[:, :3] += up[:, 3:6] * lift[:, None]
    touched = np.unique(np.concatenate([np.array(p) for p in low]))
    dip = np.zeros(len(down)); dip[touched] = 0.0006 * np.exp(-(np.clip(-down[touched, at_ + 2], 0, None) / 0.01) ** 2)
    down[:, :3] -= down[:, 3:6] * dip[:, None]
    # shadow under the edge of the upper cloth
    dark = down[:, at_ + 2]
    down[touched, at_] *= (1 - 0.42 * np.exp(-(np.clip(-dark, 0, None) / 0.0055)) * (np.abs(dark) < 0.05))[touched]
    parts = Parts()
    colour = lambda d: np.column_stack([d[:, at_], np.zeros(len(d)), d[:, at_], np.ones(len(d))])
    # `_along`: metres from the nearest edge of neck or sleeve, metres from the crossing (positive on the upper cloth), 1 on a sleeve, 0
    along = lambda d: np.column_stack([d[:, at_ + 1], np.where(d[:, 2] > 0.03, d[:, at_ + 2], np.where(d[:, 0] > 0, 1, -1)), (d[:, 6] > 1).astype(float), np.zeros(len(d))])
    for polys, d in ((rest, data), (top, up), (low, down)):
        # a square is split along the line on which it bends least
        polys = [p[1:] + p[:1] if len(p) == 4 and d[p[1], 3:6] @ d[p[3], 3:6] > d[p[0], 3:6] @ d[p[2], 3:6] else p for p in polys]
        t = np.array([(p[0], p[k], p[k + 1]) for p in polys for k in range(1, len(p) - 1)])
        nn = d[:, 3:6] / np.maximum(np.linalg.norm(d[:, 3:6], axis=1, keepdims=True), 1e-9)
        parts.put(d[:, :3], nn, d[:, 6:8], d[:, 8:at_], t, colour(d), along(d))

    # -- the turned edges
    base = joint["neck"] + [0, 0.004, 0.004]
    k = used[np.abs(neck[used]) < 0.045]
    # round the neck, the front counted with the upper cloth lifted as it lies
    raised = fine + normals * (np.where(fine[:, 2] > 0.03, np.where(over > 0, bump(over, 0.0024), 0), 0))[:, None]
    find = surface(np.stack([np.arctan2(fine[k, 0], fine[k, 2] - base[2]) * 0.09, neck[k]], axis=1), raised[k], normals[k], weights[k], TAU * 0.09)
    trim(parts, find, np.linspace(-np.pi, np.pi, 150, endpoint=False) * 0.09, 0.0060, joints)
    for side in (1, -1):
        k = used[(np.abs(inside[used]) < 0.04) & (limb_[used] > 0.4) & (fine[used, 0] * side > 0)]
        find = surface(np.stack([base_turn[k] * 0.05, inside[k]], axis=1), fine[k], normals[k], weights[k], TAU * 0.05)
        trim(parts, find, np.linspace(-np.pi, np.pi, 90, endpoint=False) * 0.05, 0.0060, joints)
    k = used[(np.abs(over[used]) < 0.05) & (fine[used, 2] > 0.02) & (limb_[used] < 0.6)]
    find = surface(np.stack([fine[k, 1], over[k]], axis=1), fine[k] + normals[k] * 0.0024, normals[k], weights[k])
    line = np.linspace(foot, 1.36, 110)
    p, _, _ = find(line, np.zeros(len(line)))
    line = line[(neck_edge(p, joint) > 0.004) & (p[:, 2] > 0.03)]
    trim(parts, find, line, 0.0062, joints, closed=False, kind=0.25, lift=0.0005)
    return parts.sew(hero, "bodice", material)


# -- the skirt ---------------------------------------------------------------------------

class Bell:
    """The shape the skirt hangs in: from the waist over the hips, then a cone; folds run down it and open towards the hem."""

    def __init__(self, b):
        self.heights, self.theta = np.arange(0.70, 1.06, 0.008), np.linspace(-np.pi, np.pi, 180, endpoint=False)
        reach, self.middle = outline(b, self.heights, self.theta)
        front, side = np.cos(self.theta), np.sin(self.theta) ** 2
        out = np.where(front >= 0, OUT[1], OUT[2]) * (1 - side) + OUT[0] * side
        self.levels = np.linspace(HEM - 0.03, WAIST + 0.02, 160)[::-1]
        self.reach, self.skin = np.zeros((2, len(self.levels), len(self.theta)))
        for c in range(len(self.theta)):
            body = np.interp(self.levels, self.heights, reach[:, c]) + 0.0045
            hip = np.interp(np.linspace(0.78, WAIST, 40), self.heights, reach[:, c]).max() + 0.006
            t = np.clip((0.80 - self.levels) / (0.80 - HEM), 0, 1.1)
            cone = hip + (out[c] - hip) * (0.78 * t + 0.22 * t ** 2)
            r = np.where(self.levels > 0.80, np.maximum(body, np.interp(self.levels, [0.80, WAIST - 0.01], [hip, body[0]]) * 0.55 + body * 0.45), np.maximum(cone, body * (self.levels > 0.7)))
            for _ in range(14):
                r[1:-1] = r[1:-1] * 0.5 + (r[:-2] + r[2:]) * 0.25
            self.reach[:, c] = r
        for _ in range(5):
            self.reach = self.reach * 0.5 + (np.roll(self.reach, 1, 1) + np.roll(self.reach, -1, 1)) * 0.25
        low = np.interp(0.84, self.heights, self.middle)
        self.mid = np.where(self.levels > 0.84, np.interp(self.levels, self.heights, self.middle), low + 0.004)
        for _ in range(20):
            self.mid[1:-1] = self.mid[1:-1] * 0.5 + (self.mid[:-2] + self.mid[2:]) * 0.25
        # What is under it, seen from the same middle.
        cloud, way = b.pos[b.used & (b.share("hips", "spine", "chest", "thigh", "shin") > 0.55)], np.stack([np.sin(self.theta), np.cos(self.theta)], axis=1)
        for k, (h, m) in enumerate(zip(self.levels, self.mid)):
            self.skin[k] = ray_to_hull(hull(cloud[np.abs(cloud[:, 1] - h) < 0.01][:, [0, 2]]), np.array([0, m]), way)
        self.skin = np.maximum.accumulate(self.skin, axis=0)  # it hangs from the widest place above and does not follow her
        for _ in range(4):
            self.skin = np.maximum(self.skin, (np.roll(self.skin, 3, 1) + np.roll(self.skin, -3, 1)) / 2)

    def wave(self, theta, v):
        """Folds: 1 stands out, -1 falls in."""
        t = theta + 0.13 * np.sin(theta + 0.7) + 0.08 * np.sin(2 * theta + 2.1) + 0.05 * np.sin(5 * theta)
        lean = 0.09 * np.sin(2 * theta + 0.4) * v
        a = np.cos(9 * (t + lean) + 0.6) * (1 + 0.35 * np.sin(4 * t + 1))
        b_ = np.cos(17 * (t - lean * 0.6) + 2.2)
        w = 0.72 * a + (0.12 + 0.2 * smooth(v, 0.4, 1)) * b_
        return w - 0.18 * w ** 2

    def depth(self, theta, v):
        return 0.0240 * smooth(v, 0.08, 1.05) * (0.75 + 0.25 * np.cos(theta) ** 2)

    def __call__(self, theta, v, lift=0.0):
        """The place at `theta` (0 in front) and `v` (0 waist, 1 the tips), `lift` off the shape."""
        theta, v = np.broadcast_arrays(theta, v)
        y = WAIST - v * (WAIST - HEM)
        row = np.clip((self.levels[0] - y) / (self.levels[0] - self.levels[1]), 0, len(self.levels) - 1.001)
        i, f = row.astype(int), row % 1
        col = np.mod(theta + np.pi, TAU) / TAU * len(self.theta)
        c, g = np.floor(col).astype(int) % len(self.theta), col % 1
        d = (c + 1) % len(self.theta)
        r = (self.reach[i, c] * (1 - g) + self.reach[i, d] * g) * (1 - f) + (self.reach[i + 1, c] * (1 - g) + self.reach[i + 1, d] * g) * f
        r = r + self.wave(theta, v) * self.depth(theta, v)
        # gathered into the belt, less over her stomach
        r = r + 0.0018 * (fold(theta * 26 / TAU + 0.2 * np.sin(theta * 5)) - 0.5) * (1 - smooth(v, 0.06, 0.22)) * smooth(v, 0.0, 0.05) * (0.35 + 0.65 * smooth(-np.cos(theta), -0.6, 0.2))
        clear = (self.skin[i, c] * (1 - g) + self.skin[i, d] * g) * (1 - f) + (self.skin[i + 1, c] * (1 - g) + self.skin[i + 1, d] * g) * f + 0.0030 + 0.0050 * smooth(v, 0.02, 0.10)
        r = clear + 0.5 * ((r - clear) + np.sqrt((r - clear) ** 2 + 1e-5)) + lift
        m = self.mid[i] * (1 - f) + self.mid[i + 1] * f
        return np.stack([np.sin(theta) * r, y, m + np.cos(theta) * r], axis=-1)


def leaf_edge(s):
    """How far above its tip the leaf's edge runs, of the length of the skirt: a soft point, round shoulders."""
    s = np.abs(s)
    return 0.13 * s / np.sqrt(1 + 0.02 / (s ** 2 + 1e-3)) + 0.12 * s ** 2 + 0.34 * (1 - np.sqrt(np.clip(1 - s ** 2.4, 0, 1)))


def turned(place, theta, v, closed, thick=0.0018, deep=0.005):
    """The hem's thickness: along its edge (`theta`, `v`) the cloth goes round and a little way back underneath. `place(theta, v, lift)`: the cloth itself."""
    wide, tall = 0.115 + 0.105 * v, WAIST - HEM
    flat = np.stack([theta * wide, v * tall], axis=1)
    if closed:
        along = np.stack([np.ones(len(v)), np.gradient(v) * tall / (np.gradient(theta) * wide)], axis=1)
        inward = np.stack([along[:, 1], -along[:, 0]], axis=1)
    else:
        along = np.gradient(flat, axis=0)
        inward = np.stack([along[:, 1], -along[:, 0]], axis=1)
        if ((flat.mean(axis=0) - flat) * inward).sum() < 0:
            inward = -inward
    inward /= np.maximum(np.linalg.norm(inward, axis=1, keepdims=True), 1e-9)
    if not closed:
        for _ in range(3):
            inward[1:-1] = inward[1:-1] * 0.5 + (inward[:-2] + inward[2:]) * 0.25
    at = lambda far, lift: place(theta + inward[:, 0] * far / wide, v + inward[:, 1] * far / tall, lift)
    rows = np.array([at(0.0, -0.0007), at(-0.0005, -0.0011), at(0.0, -thick), at(deep, -thick - 0.0002)])
    return rows, rows[2] - rows[0], rows[2] - at(deep, -thick)


def make_skirt(hero, material):
    """uv: once round her from behind, 0 at the waist to 1 at the tips. Colours: red open, green the tone (0 deep moss, 1 lighter), fourth 1 and 0.7 the leaves, by turns, 0.35 the skirt beneath.
    `_along`: (metres to the nearest edge, across the leaf -1 to 1, metres along its edge from the tip, number of the leaf / 16; -0.5 beneath)."""
    b = hero.body
    bell, parts = Bell(b), Parts()
    belt, hips = waist_owner(b)
    hold = lambda y: hips + (belt - hips) * smooth(y, WAIST - 0.075, WAIST - 0.01)[..., None]
    pitch = TAU / LEAVES
    half = pitch * WIDE / 2
    rng = np.random.default_rng(5)
    size = 1 + rng.uniform(-0.03, 0.012, LEAVES)
    centre = (np.arange(LEAVES) + 0.62) * pitch + rng.uniform(-0.05, 0.05, LEAVES)

    # Every leaf's outline, laid flat round her, for the shadows they cast on each other.
    reach = lambda v: 0.115 + 0.105 * np.clip(v, 0, 1)
    rims = []
    for k in range(LEAVES):
        s = np.sin(np.linspace(-np.pi / 2, np.pi / 2, 240))
        rims.append(np.column_stack([s, size[k] - leaf_edge(s)]))

    def shadow(theta, v, own=None):
        """Light left where the leaves above lie close over a spot."""
        left = np.ones(theta.shape)
        for k in range(LEAVES):
            if own is not None and k != (own - 1) % LEAVES:
                continue
            off = np.mod(theta - centre[k] + np.pi, TAU) - np.pi
            s = off / half
            r = reach(v)
            tree = cKDTree(np.column_stack([rims[k][:, 0] * half * 0.2, rims[k][:, 1] * (WAIST - HEM)]))
            d = tree.query(np.column_stack([(s * half * 0.2).ravel(), (v * (WAIST - HEM)).ravel()]))[0].reshape(theta.shape)
            under = (np.abs(s) < 1) & (v < size[k] - leaf_edge(np.clip(s, -1, 1)))
            beside = (np.abs(s) < 1.3) if own is None else (s > 0) & (s < 1.6)
            far = np.where(under, -d, d)  # in one soft slope across the edge, or the net would show in it
            left = np.where(under | beside, np.minimum(left, 0.5 + 0.5 * smooth(far, -0.034, 0.026)), left)
        return left

    def add(place, theta, v, cols, rows, shade, tag, along, closed):
        points = place(theta, v, 0.0)
        flat = points.reshape(-1, 3)
        tris = net_tris(rows, cols)
        out = np.stack([np.sin(theta), np.zeros(theta.shape), np.cos(theta)], -1).reshape(-1, 3)
        tris = facing(flat, tris, out)
        nrm = vertex_normals(flat, tris)
        if closed:
            g = np.arange(rows * cols).reshape(rows, cols)
            total = nrm[g[:, 0]] + nrm[g[:, -1]]
            total /= np.linalg.norm(total, axis=1, keepdims=True)
            nrm[g[:, 0]] = nrm[g[:, -1]] = total
        uv = np.stack([theta / TAU + 0.5, v], -1).reshape(-1, 2)
        s = shade.reshape(-1)
        parts.put(flat, nrm, uv, hold(flat[:, 1]), tris, np.column_stack([s, np.full(len(s), TONE[tag]), s, np.full(len(s), tag)]), along.reshape(-1, 4))
        g = np.arange(rows * cols).reshape(rows, cols)
        rim = g[-1] if closed else np.concatenate([g[:-1, 0], g[-1], g[-2::-1, -1]])
        m = len(rim)
        strip, inner, edge = turned(place, theta.ravel()[rim], v.ravel()[rim], closed)
        inner /= np.linalg.norm(inner, axis=1, keepdims=True)
        edge /= np.maximum(np.linalg.norm(edge, axis=1, keepdims=True), 1e-9)
        ns = np.stack([edge * 0.5 - inner * 0.8, edge, edge * 0.4 + inner, inner])
        ns /= np.linalg.norm(ns, axis=-1, keepdims=True)
        t = facing(strip.reshape(-1, 3), net_tris(4, m), ns.reshape(-1, 3))
        dim = np.repeat([1, 0.95, 0.6, 0.5], m) * np.tile(np.maximum(s[rim], 0.55), 4)
        parts.put(strip.reshape(-1, 3), ns.reshape(-1, 3), np.tile(uv[rim], (4, 1)), hold(strip[..., 1].ravel()), t,
                  np.column_stack([dim, np.full(4 * m, TONE[tag]), dim, np.full(4 * m, tag)]), np.tile(along.reshape(-1, 4)[rim], (4, 1)))

    # The leaves.
    cols, rows = 27, 24
    q = np.linspace(-1, 1, cols)
    s = np.sin(q * np.pi / 2) * 0.55 + q * 0.45
    for k in range(LEAVES):
        end = size[k] - leaf_edge(s)
        t = np.linspace(0, 1, rows)[:, None] ** 0.95
        v = t * end[None]
        ss = np.broadcast_to(s, v.shape)
        theta = centre[k] + ss * half
        # Its left edge lies under the one before, its right edge over the next; it cups a little, and its tip turns out.
        def place(theta, v, lift, c=centre[k]):
            ss = (theta - c) / half
            ramp = 0.0012 + (0.0052 + 0.0045 * smooth(v, 0.3, 0.75)) * (ss + 1) * 0.75
            rib_ = 0.0013 * np.exp(-(ss / 0.045) ** 2) * smooth(v, 0.1, 0.3)
            lip = 0.010 * smooth(v, 0.72, 1.02) ** 2 - 0.0045 * smooth(-ss, 0.55, 1) * smooth(v, 0.3, 0.6)
            return bell(theta, v, ramp * (0.3 + 0.7 * smooth(v, 0.01, 0.07)) + rib_ + lip + lift)
        edge = np.column_stack([s * half * reach(end), WAIST - end * (WAIST - HEM)])
        run = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(edge, axis=0), axis=1))])
        run -= np.interp(0, s, run)
        dense = np.linspace(-1, 1, 400)
        rim = np.column_stack([dense * half * 0.2, (size[k] - leaf_edge(dense)) * (WAIST - HEM)])
        away = cKDTree(rim).query(np.column_stack([(ss * half * 0.2).ravel(), (v * (WAIST - HEM)).ravel()]))[0].reshape(v.shape)
        along = np.stack([away, ss, np.broadcast_to(run, v.shape), np.full(v.shape, k / 16)], -1)
        w = bell.wave(theta, v)
        shade = (1 - 0.30 * smooth(-w, 0.05, 1.0) * smooth(v, 0.12, 0.5)) * shadow(theta, v, k) * (0.72 + 0.28 * smooth(v, 0.02, 0.09))
        add(place, theta, v, cols, rows, shade, 1.0 if k % 2 == 0 else 0.7, along, False)

    # The skirt beneath: only what can be seen of it.
    cols, rows = 145, 15
    theta = np.linspace(-np.pi, np.pi, cols)
    end = 0.905 + 0.022 * np.cos((theta - centre[0]) * LEAVES + np.pi)
    v = 0.3 + np.linspace(0, 1, rows)[:, None] * (end[None] - 0.3)
    theta = np.broadcast_to(theta, v.shape)
    beneath = lambda theta, v, lift: bell(theta, v, lift - 0.003 - 0.003 * smooth(v, 0.45, 0.7))
    w = bell.wave(theta, v)
    shade = (1 - 0.3 * smooth(-w, 0.05, 1.0)) * shadow(theta, v)
    along = np.stack([(end[None] - v) * (WAIST - HEM), np.zeros(v.shape), theta * 0.2, np.full(v.shape, -0.5)], -1)
    add(beneath, theta, v, cols, rows, shade, 0.35, along, True)
    return parts.sew(hero, "skirt", material)


# -- belt, clasp and pouch ----------------------------------------------------------------

LEATHER, BRONZE = np.array([1.0, 0, 1]), np.array([1.0, 1, 1])  # what the vertex colours say


def tinted(open_, stuff):
    return np.column_stack([open_, np.full(len(open_), stuff[1]), open_])


def make_belt(hero, material, cloth):
    """Colours: red open, green 1 where it is bronze; the fourth number is 1 for leather, 0.5 for its edges, 0 for bronze.
    uv: metres along and across. `_along`: (across the strap -1 to 1, 0, 0, 0 belt | 0.25 its end | 0.5 clasp | 0.75 pouch)."""
    b = hero.body
    parts = Parts()
    owner, hips = waist_owner(b)
    # It lies on the bodice: the furthest of the cloth in every direction.
    heights = np.linspace(BELT[0], BELT[1], 7)
    n = 128
    theta = np.linspace(-np.pi, np.pi, n, endpoint=False)
    grid = np.arange(0.97, 1.1, 0.008)
    around, mid = outline(b, grid, theta)
    reach = np.array([[np.interp(h, grid, around[:, c]) for c in range(n)] for h in heights]) + 0.0068
    middle = np.interp(heights, grid, mid)
    tall = (heights - heights[0]) / (heights[-1] - heights[0]) * 2 - 1
    dip = -0.004 * np.cos(theta) + 0.0012 * np.sin(3 * theta + 1)  # a little lower in front

    def on(turn, side, lift):
        """A place on the belt: which way from her, `side` -1 (lower edge) to 1, and how far off it."""
        r = np.stack([np.interp(turn, np.append(theta, np.pi), np.append(row, row[0])) for row in reach])
        k = np.clip((side + 1) / 2 * (len(heights) - 1), 0, len(heights) - 1.001)
        i, f = k.astype(int), k % 1
        c = np.arange(len(turn))
        rr = r[i, c] * (1 - f) + r[i + 1, c] * f + lift
        y = (BELT[0] + BELT[1]) / 2 + side * (BELT[1] - BELT[0]) / 2 + np.interp(turn, theta, dip)
        m = middle[i] * (1 - f) + middle[i + 1] * f
        return np.stack([np.sin(turn) * rr, y, m + np.cos(turn) * rr], axis=1)

    def strap(turns, half, lift, thick, piece, taper=None, closed=False):
        """A band of leather with round edges; `half`: its width as a share of the belt's."""
        round_ = [(-1, -0.4), (-1, 0.45), (-0.975, 0.86), (-0.93, 1.0), (-0.84, 1.0), (-0.79, 0.86), (-0.4, 0.95), (0, 1.0), (0.4, 0.95), (0.79, 0.86), (0.84, 1.0), (0.93, 1.0), (0.975, 0.86), (1, 0.45), (1, -0.4)]
        w = np.ones(len(turns)) if taper is None else taper
        rows = np.array([on(turns, s * half * w, lift + thick * u) for s, u in round_])
        m = len(round_)
        flat = rows.reshape(-1, 3)
        t = net_tris(m, len(turns), closed)
        out = np.tile(np.stack([np.sin(turns), 0 * turns, np.cos(turns)], 1), (m, 1))
        t = facing(flat, t, out)
        nn = vertex_normals(flat, t)
        metres = np.tile(turns * 0.125, m)
        s = np.repeat([r[0] for r in round_], len(turns))
        dark = np.repeat([0.45, 0.7, 0.95, 1.05, 1.0, 0.72, 0.92, 1, 0.92, 0.72, 1.0, 1.05, 0.95, 0.7, 0.45], len(turns))
        col = np.column_stack([tinted(dark, LEATHER), np.where(np.abs(s) > 0.8, 0.5, 1)])
        parts.put(flat, nn, np.stack([metres, s * half * 0.026], 1), np.tile(owner, (len(flat), 1)), t, col, np.stack([s, 0 * s, 0 * s, np.full(len(s), piece)], 1))

    strap(theta, 1.0, 0.0, 0.0034, 0.0, closed=True)
    # Its end comes through the clasp and lies on it, to her left.
    turns = np.linspace(0.05, 0.62, 34)
    tip = np.sqrt(np.clip(1 - (1 - np.clip((0.62 - turns) / 0.17, 0, 1)) ** 2, 0, 1)) * 0.94 + 0.06
    strap(turns, 0.80, 0.0040, 0.0027, 0.25, taper=np.minimum(tip, 1))

    # The clasp: a leaf of bronze, its veins raised.
    nu, nv = 33, 21
    p, q = np.meshgrid(np.linspace(0.006, 0.994, nu), np.linspace(-1, 1, nv))
    wide = np.sin(np.pi * p ** 0.82) ** 0.8 * 0.0215 * (1 - 0.15 * p)
    long = 0.068
    bow = 0.004 * np.sin(np.pi * p)
    px, py = (p - 0.47) * long, q * wide + bow - 0.002
    vein = np.abs(np.mod((p * 7.5 - np.abs(q) * 1.7), 1) - 0.5) * 2
    dome = 0.0085 * (1 - q ** 2 * 0.80) ** 0.6 * np.sin(np.pi * np.clip(p, 0.02, 0.98)) ** 0.32
    dome += -0.0016 * np.exp(-(q / 0.07) ** 2) + 0.0011 * (smooth(vein, 0.55, 0.95) - 0.4) * (1 - np.abs(q)) * smooth(np.abs(q), 0.05, 0.2)
    dome += 0.0012 * smooth(np.abs(q), 0.82, 0.95) * (1 - smooth(np.abs(q), 0.95, 1))
    a = np.radians(16)
    cx, cy = px * np.cos(a) - py * np.sin(a), px * np.sin(a) + py * np.cos(a)
    turn0 = 0.0
    spot = on(turn0 + cx.ravel() / 0.118, cy.ravel() / 0.026, 0.0) + 0
    spot[:, 1] = (BELT[0] + BELT[1]) / 2 + dip[n // 2] + cy.ravel()
    out = np.stack([np.sin(turn0 + cx.ravel() / 0.118), 0 * cx.ravel(), np.cos(turn0 + cx.ravel() / 0.118)], 1)
    flat = spot + out * (0.0058 + dome.ravel() - 0.004 * (np.abs(q.ravel()) > 0.99))[:, None]
    t = facing(flat, net_tris(nv, nu), out)
    nn = vertex_normals(flat, t)
    s = 1 - 0.45 * np.exp(-(q.ravel() / 0.06) ** 2) - 0.3 * smooth(np.abs(q.ravel()), 0.95, 1)
    parts.put(flat, nn, np.stack([p.ravel() * long, q.ravel() * 0.02], 1), np.tile(owner, (len(flat), 1)), t, np.column_stack([tinted(s, BRONZE), np.zeros(len(s))]), np.stack([q.ravel(), p.ravel(), 0 * s, 0 * s + 0.5], 1))

    pouch(parts, on, owner, hips)
    return parts.sew(hero, "belt", material)


def pouch(parts, on, owner, hips):
    """One little pouch of soft leather, on two loops, with a flap and a bronze button."""
    turn = np.radians(66)
    top = on(np.array([turn]), np.array([-1.0]), 0.0)[0]
    out = np.array([np.sin(turn), 0, np.cos(turn)])
    out = out + [0, 0.10, 0]  # it lies on the slope of her hip
    out /= np.linalg.norm(out)
    side = np.cross([0, 1, 0], out)
    side /= np.linalg.norm(side)
    up = np.cross(out, side)
    centre = top + up * -0.032 + out * 0.0265
    place = lambda x, y, z: centre + np.multiply.outer(x, side) + np.multiply.outer(y, up) + np.multiply.outer(z, out)
    hold = owner * 0.5 + hips * 0.5

    def put(flat, t, outward, colour, dark, kind, uv, held=hold, along=(0, 0, 0, 0.75)):
        t = facing(flat, t, outward)
        nn = vertex_normals(flat, t)
        parts.put(flat, nn, uv, np.broadcast_to(held, (len(flat), len(hold))).copy(), t, np.column_stack([tinted(dark, colour), np.full(len(flat), kind)]), np.broadcast_to(along, (len(flat), 4)).copy())

    # The bag: a rounded box, fuller below.
    power = lambda a, e: np.sign(a) * np.abs(a) ** e
    n, m = 40, 22
    a, h = np.meshgrid(np.linspace(0, TAU, n, endpoint=False), np.linspace(-np.pi / 2 + 0.01, np.pi / 2 - 0.01, m))
    y = power(np.sin(h), 0.55) * 0.037
    full = power(np.cos(h), 0.42) * (1 + 0.10 * smooth(-y, -0.01, 0.03) - 0.10 * smooth(y, 0, 0.037))
    x, z = power(np.cos(a), 0.55) * 0.033 * full, power(np.sin(a), 0.7) * 0.0165 * full
    z = z + 0.0011 * np.sin(x * 210 + 1) * smooth(-y, -0.005, 0.02) * (z > 0)
    flat = place(x.ravel(), y.ravel(), z.ravel())
    put(flat, net_tris(m, n, True), flat - centre, LEATHER, 1 - 0.35 * smooth(-y.ravel(), 0.02, 0.037), 1, np.stack([(a.ravel() - np.pi) * 0.02, y.ravel()], 1))
    # The flap, rounded to a soft point, from the back over the top.
    s, w = np.meshgrid(np.linspace(-1, 1, 25), np.linspace(0, 1, 19))
    low = 0.046 - 0.020 * np.abs(s) ** 2.2  # how far it comes down in front
    far = w * (0.018 + low)
    bend = np.clip(far / 0.018, 0, 1) * np.pi / 2
    x = s * 0.0348 * (1 - 0.06 * smooth(w, 0.5, 1))
    zz = -0.004 + np.sin(bend) * 0.0235 * (1 - 0.18 * np.abs(s) ** 4)
    yy = 0.0315 + np.cos(bend) * 0.0085 - np.clip(far - 0.018, 0, None) - 0.003 * np.abs(s) ** 4
    zz = zz - 0.0012 * smooth(w, 0.75, 1)
    thick = np.concatenate([place(x.ravel(), yy.ravel(), zz.ravel())])
    put(thick, net_tris(19, 25), np.tile(out, (len(thick), 1)) + up * 0.3, LEATHER, (1.12 - 0.3 * (smooth(np.maximum(np.abs(s), w), 0.84, 0.87) * (1 - smooth(np.maximum(np.abs(s), w), 0.9, 0.93)))).ravel(), 0.5, np.stack([x.ravel(), yy.ravel()], 1))
    g = np.arange(19 * 25).reshape(19, 25)
    rim = np.concatenate([g[:, 0], g[-1, 1:-1], g[::-1, -1]])
    line = thick[rim] - np.tile(out * 0.0012, (len(rim), 1))
    pos, nn, t, src = tube(line, 0.0013, 6)
    parts.put(pos, nn, np.stack([src * 0.004, 0 * src], 1), np.tile(hold, (len(pos), 1)), t, np.array([0.8, 0, 0.8, 0.5]), np.array([0, 0, 0, 0.75]))
    # The button.
    r, a = np.meshgrid(np.linspace(0.04, 1, 6), np.linspace(0, TAU, 16, endpoint=False), indexing="ij")
    x, y, z = r * np.cos(a) * 0.0058, r * np.sin(a) * 0.0058 + 0.0005, 0.0225 + 0.0032 * np.sqrt(np.clip(1 - r ** 2, 0, 1))
    flat = place(x.ravel(), y.ravel(), z.ravel())
    put(flat, net_tris(6, 16, True), np.tile(out, (len(flat), 1)), BRONZE, np.ones(len(flat)), 0, np.stack([x.ravel(), y.ravel()], 1),
        along=np.stack([0.01 + x.ravel() * 0.1, 0.0121 + y.ravel() * 0.1, 0 * x.ravel(), 0 * x.ravel() + 0.75], 1))  # never flat, or the shader of the clasp divides by nothing; far from its veins
    # Two loops, over the belt and down behind the flap.
    for k in (-1, 1):
        turns = turn + (k * 0.0195 + np.linspace(-0.0052, 0.0052, 5)) / 0.125
        rows = []
        for h, lift in ((0.9, 0.0), (1.02, 0.0036), (0.93, 0.0066), (0.4, 0.0062), (-0.4, 0.0062), (-0.93, 0.0068), (-1.02, 0.0062)):
            rows.append(on(turns, np.full(5, h), lift + np.array([-0.0011, 0, 0.0003, 0, -0.0011])))
        for y in (0.034, 0.018):
            rows.append(place(k * 0.0195 + np.linspace(-0.0052, 0.0052, 5), np.full(5, y), 0.0115 + np.array([-0.0018, 0, 0.0003, 0, -0.0018])))
        flat = np.array(rows).reshape(-1, 3)
        put(flat, net_tris(len(rows), 5), np.tile(out, (len(flat), 1)), LEATHER, np.full(len(flat), 0.86), 1, np.stack([np.tile(np.linspace(0, 0.01, 5), len(rows)), np.repeat(np.arange(len(rows)) * 0.01, 5)], 1),
            held=np.array([owner] * 35 + [hold] * 10))  # on the belt they move with the belt


# -- leggings ----------------------------------------------------------------------------

def make_leggings(hero, material, top=0.955, end=0.121):
    """Slim and close, from under the skirt down to the ankle. uv: metres round the leg, and the height."""
    b = hero.body
    y = b.pos[:, 1]
    legs = b.used & (b.share("hips", "spine", "chest", "thigh", "shin", "foot") > 0.6) & (y > end - 0.03) & (y < top + 0.03)
    quads = b.faces[legs[b.faces].all(axis=1)]
    ends = np.unique(np.sort(np.stack([quads, np.roll(quads, -1, axis=1)], axis=2).reshape(-1, 2), axis=1), axis=0)
    count = np.maximum(np.bincount(ends.ravel(), minlength=len(y)), 1)[:, None]
    p = b.pos.copy()
    for _ in range(4):
        total = np.stack([np.bincount(ends[:, 0], p[ends[:, 1], k], len(y)) + np.bincount(ends[:, 1], p[ends[:, 0], k], len(y)) for k in range(3)], axis=1)
        p = p * 0.5 + total / count * 0.5
    off = ((p - b.pos) * b.normals).sum(axis=1)
    p = p + b.normals * (np.clip(off, 0.0020, 0.0028 + 0.0012 * smooth(y, 0.30, 0.36)) - off)[:, None]
    normals = vertex_normals(p, np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]]))
    knee, hip = hero.joint["shin.L"], hero.joint["thigh.L"]
    ankle = hero.joint["foot.L"]
    x = np.interp(y, [ankle[1], knee[1], hip[1]], [ankle[0], knee[0], hip[0]])
    z = np.interp(y, [ankle[1], knee[1], hip[1]], [ankle[2], knee[2], hip[2]])
    turn = np.arctan2(np.abs(p[:, 0]) - x, p[:, 2] - z)
    # a few small pulls behind the knee
    lift = 0.0011 * (fold((y - 0.468) * 34 + 0.25 * np.cos(turn * 2) + 0.5) - 0.62) * np.exp(-((y - 0.468) / 0.042) ** 2) * smooth(-np.cos(turn), -0.1, 0.7)
    p = p + normals * np.clip(lift, -0.0009, 1)[:, None]
    normals = vertex_normals(p, np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]]))
    data = np.hstack([p, normals, np.stack([turn * 0.06, y], 1), b.weights, (y - end)[:, None], (top - y)[:, None]])
    polygons = quads.tolist()
    for k in (-2, -1):
        polygons, data = cut(polygons, data, data.shape[1] + k)
    t = np.array([(q[0], q[k], q[k + 1]) for q in polygons for k in range(1, len(q) - 1)])
    # where the measure round the leg begins again, a triangle takes the points it needs twice
    uv = data[:, 6:8]
    wide = np.ptp(uv[t][..., 0], axis=1) > 0.19
    parts = Parts()
    shade = 1 - 0.35 * np.exp(-(data[:, 0] / 0.035) ** 2) * smooth(data[:, 1], 0.55, 0.75)
    nn = data[:, 3:6] / np.maximum(np.linalg.norm(data[:, 3:6], axis=1, keepdims=True), 1e-9)
    col, zero = np.column_stack([shade] * 3 + [np.ones(len(shade))]), np.zeros((len(data), 4))
    parts.put(data[:, :3], nn, uv, data[:, 8:-2], t[~wide], col, zero)
    if wide.any():
        more = uv.copy()
        more[more[:, 0] < 0, 0] += TAU * 0.06
        parts.put(data[:, :3], nn, more, data[:, 8:-2], t[wide], col, zero)
    return parts.sew(hero, "leggings", material)


def covered(b, joint):
    """Skin that nothing can bring to light."""
    inside, _ = sleeve_edge(b, joint)
    trunk = b.share("head", "hand", "finger", "foreArm") < 0.5
    y = b.pos[:, 1]
    above = trunk & (y > 0.96) & (inside > 0.03) & (neck_edge(b.pos, joint) > 0.02)
    legs = (b.share("hips", "spine", "chest", "thigh", "shin", "foot") > 0.5) & (y > 0.14) & (y < 0.935)
    waist = (b.share("hips", "spine", "chest", "upperChest") > 0.6) & (y > 0.9) & (y < 1.1)
    return above | legs | waist


def make_canopy(hero):
    glb = hero.glb
    linen = make_bodice(hero, glb.material("dress", color=(0.078, 0.112, 0.042, 1), roughness=0.86, double=True))
    make_leggings(hero, glb.material("leggings", color=(0.036, 0.021, 0.014, 1), roughness=0.8))
    make_skirt(hero, glb.material("skirt", color=(0.078, 0.112, 0.042, 1), roughness=0.86, double=True))
    make_belt(hero, glb.material("belt", color=(0.15, 0.056, 0.022, 1), roughness=0.55, double=True), linen)
