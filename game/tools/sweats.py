"""Tamsin's sweatpants: heavy brushed fleece, close at the waist, easy over the hips and thighs, gathered into ribbed cuffs.

They are knitted on a net of their own: rings round the hips, which part at the crotch into two legs. The cloth hangs
from where the body is widest instead of following it, and its folds are really there. Seams, ribs, pockets and the
label are drawn by the game (js/heroine.js) from `uv`: metres round from the outer side seam, and the height."""
import numpy as np

from meshops import hull, nearest, ray_to_hull, tube, vertex_normals

TOP, BAND, SPLIT, CUFF, END = 0.985, 0.928, 0.728, 0.172, 0.121  # heights: waistband from TOP to BAND, the crotch, ribbed cuffs from CUFF to END
OUTER, INNER = 46, 14  # points round the outside of a leg, from the middle of the front to the middle of the back, and between the legs


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


class Folds:
    """Smooth random hills over a leg; round it they close up."""

    def __init__(self, seed):
        self.knots = np.random.default_rng(seed).random((64, 64))

    def __call__(self, turn, up, many, high):
        """`turn` 0..1 round the leg, `up` in metres; `many` hills round it, `high` hills to a metre."""
        x, y = turn * many, up * high + 20
        i, j = np.floor(x).astype(int), np.floor(y).astype(int)
        f, g = x - i, y - j
        f, g = f * f * (3 - 2 * f), g * g * (3 - 2 * g)
        k = lambda a, b: self.knots[(j + b) % 64, (i + a) % many]
        return (k(0, 0) * (1 - f) + k(1, 0) * f) * (1 - g) + (k(0, 1) * (1 - f) + k(1, 1) * f) * g


def fold(n):
    """A round-backed fold with a narrow valley, out of a smooth hill: 0 in the valley, 1 on top."""
    return 1 - 1.16 * np.exp(-np.sqrt((n * 2 - 1) ** 2 + 0.012) * 3.4)


def rings(b, joint):
    """The net, still smooth: for her left leg, rows of points from the waist to the ankle. Also returns how much each row belongs to which part."""
    leg = b.used & (b.share("hips", "spine", "chest", "upperChest", "thigh", "shin", "foot") > 0.6)
    cloud = b.pos[leg]
    high = np.concatenate([np.linspace(TOP, BAND, 8), np.linspace(BAND - 0.006, SPLIT, 26)])
    low = np.concatenate([np.linspace(SPLIT - 0.008, CUFF + 0.03, 58), np.linspace(CUFF + 0.024, CUFF + 0.003, 5), np.linspace(CUFF - 0.001, END, 7)])

    # Round the hips.
    phi = np.linspace(0, np.pi, OUTER + 1)
    way = np.stack([np.sin(phi), np.cos(phi)], axis=1)
    around, middle = [], []
    for y in high:
        flat = cloud[np.abs(cloud[:, 1] - y) < 0.013][:, [0, 2]]
        flat = np.concatenate([flat, flat * [-1, 1]])
        middle.append((flat[:, 1].min() + flat[:, 1].max()) / 2)
        around.append(flat)
    middle = np.array(middle)
    for _ in range(10):
        middle[1:-1] = middle[1:-1] * 0.5 + (middle[:-2] + middle[2:]) * 0.25
    reach = np.array([ray_to_hull(hull(f), np.array([0, m]), way) for f, m in zip(around, middle)])
    # Fleece hangs from the widest place above it and does not sink into every hollow.
    for i in range(1, len(high)):
        fall = 0.10 * (high[i - 1] - high[i])
        if high[i] < 0.9:
            reach[i] = np.maximum(reach[i], reach[i - 1] - fall)
    for _ in range(5):
        reach[1:-1] = reach[1:-1] * 0.5 + (reach[:-2] + reach[2:]) * 0.25
        reach[:, 1:-1] = reach[:, 1:-1] * 0.5 + (reach[:, :-2] + reach[:, 2:]) * 0.25
    ease = np.interp(high, [SPLIT, 0.8, 0.88, BAND - 0.015, BAND, TOP], [0.012, 0.0105, 0.0085, 0.0075, 0.0042, 0.0034])
    reach += ease[:, None]
    hips = np.stack([way[:, 0] * reach, np.broadcast_to(high[:, None], reach.shape), middle[:, None] + way[:, 1] * reach], axis=-1)

    # Between the legs it runs from the back to the front, a little lower than she is.
    front, back = hips[-1, 0], hips[-1, -1]
    t = np.linspace(0, 1, INNER + 2)[1:-1]
    under = back[None] * (1 - t[:, None]) + front[None] * t[:, None]
    last = np.concatenate([hips[-1], under])

    # Round each leg.
    a, k, f = joint["thigh.L"], joint["shin.L"], joint["foot.L"]
    centre = np.stack([np.interp(low, [f[1], k[1], a[1]], [f[i], k[i], a[i]]) for i in (0, 2)], axis=1)
    one = cloud[cloud[:, 0] > 0.002]
    turns = np.zeros((len(low), OUTER + 1 + INNER))
    reach = np.zeros_like(turns)
    begin, stop = np.radians(-52), np.radians(218)
    turn = np.concatenate([np.linspace(begin, stop, OUTER + 1), np.linspace(stop, begin + 2 * np.pi, INNER + 2)[1:-1]])
    way = np.stack([np.sin(turn), np.cos(turn)], axis=1)
    shapes = []
    for i, y in enumerate(low):
        flat = one[np.abs(one[:, 1] - y) < 0.013][:, [0, 2]]
        shape = hull(flat)
        c = (shape.min(axis=0) + shape.max(axis=0)) / 2
        shapes.append((shape, c))
    centre = np.array([c for _, c in shapes])
    for _ in range(12):
        centre[1:-1] = centre[1:-1] * 0.5 + (centre[:-2] + centre[2:]) * 0.25
    for i, (shape, _) in enumerate(shapes):
        reach[i] = ray_to_hull(shape, centre[i], way)
    for _ in range(4):
        reach[1:-1] = reach[1:-1] * 0.5 + (reach[:-2] + reach[2:]) * 0.25
    skin = reach.copy()
    # An easy leg: at least as wide as a tube that narrows slowly towards the ankle.
    wide = np.interp(low, [END, CUFF, CUFF + 0.02, 0.24, 0.36, 0.5, 0.62, SPLIT], [0, 0, 0.0435, 0.0585, 0.0665, 0.073, 0.0785, 0.082])
    free = np.interp(low, [END, CUFF, CUFF + 0.02, 0.24, 0.5, SPLIT], [0.0068, 0.0068, 0.0095, 0.011, 0.0105, 0.009])
    reach = np.maximum(reach + free[:, None], wide[:, None])
    loose = low > CUFF
    for i in range(1, len(low)):
        if loose[i] and low[i] > CUFF + 0.05:
            reach[i] = np.maximum(reach[i], reach[i - 1] - 0.10 * (low[i - 1] - low[i]))
    for _ in range(6):
        inner = np.flatnonzero(loose)[1:-1]
        reach[inner] = reach[inner] * 0.5 + (reach[inner - 1] + reach[inner + 1]) * 0.25
        reach[loose] = reach[loose] * 0.5 + (np.roll(reach, 1, axis=1) + np.roll(reach, -1, axis=1))[loose] * 0.25
    reach = np.maximum(reach, skin + 0.0045)
    legs = np.stack([centre[:, :1] + way[None, :, 0] * reach, np.broadcast_to(low[:, None], reach.shape), centre[:, 1:] + way[None, :, 1] * reach], axis=-1)
    # Below the crotch the cloth of the hips goes over into the leg.
    k = smooth(SPLIT - low, -0.004, 0.11)[:, None, None]
    flat = last[None] * [1, 0, 1] + legs * [0, 1, 0]
    legs = flat * (1 - k) + legs * k
    legs[..., 0] = np.maximum(legs[..., 0], 0.0022 * smooth(SPLIT - low, 0.009, 0.02)[:, None])
    return hips, legs


def relax(points, ends, rounds, much=0.6):
    count = np.maximum(np.bincount(ends.ravel(), minlength=len(points)), 1)[:, None]
    for _ in range(rounds):
        total = np.stack([np.bincount(ends[:, 0], points[ends[:, 1], k], len(points)) + np.bincount(ends[:, 1], points[ends[:, 0], k], len(points)) for k in range(points.shape[1])], axis=1)
        points = points * (1 - much) + total / count * much
    return points


def cords(points, normals, uv):
    """Two round cords that come out of eyelets in the waistband, hang a hand long, and end in a knot."""
    out = []
    front = np.flatnonzero((np.abs(points[:, 0]) < 0.05) & (points[:, 2] > 0.05) & (points[:, 1] > 0.78))
    p, n = points[front], normals[front]
    for side, long, sway in ((1, 0.112, 0.004), (-1, 0.096, 0.007)):
        t = np.concatenate([np.linspace(0, 0.84, 22), np.linspace(0.86, 1, 17)])
        x = side * (0.0135 + sway * np.sin(t * 2.6) + 0.004 * t)
        y = BAND + 0.011 - long * t
        k = np.exp(-((p[None, :, 0] - x[:, None]) ** 2 + (p[None, :, 1] - y[:, None]) ** 2) / 0.006 ** 2)
        k /= k.sum(axis=1, keepdims=True)
        line = np.column_stack([x, y, k @ p[:, 2]]) + k @ n * (0.0026 + 0.0012 * np.sin(np.pi * t))[:, None]
        line[0] -= [0, 0, 0.004]  # out of the eyelet
        knot = (1 + 0.85 * np.exp(-(((t - 0.925) / 0.026) ** 4)) + 0.12 * smooth(t, 0.95, 1)) * np.sqrt(np.clip((1 - t) / 0.012, 0, 1))
        pos, nrm, tris, src = tube(line, 1.0, 11)
        pos = line[src] + nrm * (0.0023 * knot)[src, None]
        out.append((pos, vertex_normals(pos, tris), np.column_stack([np.tile(np.arange(11), len(t)) / 11, 5 + t[src] * long]), tris, line, src))
    return out


def make_sweats(hero, material):
    b, joint = hero.body, hero.joint
    hips, legs = rings(b, joint)
    n, m, rows, below = OUTER + 1, OUTER + 1 + INNER, len(hips), len(legs)
    # One leg, as a list of points: first the hips, then the leg.
    index_h = np.arange(rows * n).reshape(rows, n)
    index_l = rows * n + np.arange(below * m).reshape(below, m)
    quads = [np.stack([g[:-1, :-1], g[1:, :-1], g[1:, 1:], g[:-1, 1:]], axis=-1).reshape(-1, 4) for g in (index_h, np.hstack([index_l, index_l[:, :1]]))]
    joined = np.stack([index_h[-1, :-1], index_l[0, :n - 1], index_l[0, 1:n], index_h[-1, 1:]], axis=-1)
    quads = np.concatenate([*quads, joined])
    points = np.concatenate([hips.reshape(-1, 3), legs.reshape(-1, 3)])
    strip = np.concatenate([[index_l[0, n - 1]], index_l[0, n:], [index_l[0, 0]]])

    sides = []
    for side in (1, -1):
        sides.append(points * [side, 1, 1])
    count = len(points)
    everything = np.concatenate(sides)
    q = np.concatenate([quads, quads[:, ::-1] + count])
    # Along the middle of the front, between the legs and up the middle of the back the two halves are one cloth.
    same = np.arange(len(everything))
    for col in (0, n - 1):
        same[index_h[:, col] + count] = index_h[:, col]
    same[strip + count] = strip
    everything[strip, 0] = 0
    q = same[q]
    tris = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
    tris = tris[(tris[:, 0] != tris[:, 1]) & (tris[:, 1] != tris[:, 2]) & (tris[:, 0] != tris[:, 2])]

    ends = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]])
    ends = np.unique(np.sort(ends[ends[:, 0] != ends[:, 1]], axis=1), axis=0)

    # Which way round: outwards.
    normals = vertex_normals(everything, tris)
    probe = index_h[10, n // 2]
    if normals[probe][0] < 0:
        tris = tris[:, ::-1]
        normals = -normals

    even = relax(everything, ends, 22, 0.5)  # where the hips part into the legs, nothing may show how it was knitted
    k = np.exp(-((everything[:, 1] - SPLIT + 0.01) / 0.05) ** 2)[:, None] * (np.abs(everything[:, :1]) > 0.03)
    everything = relax(everything * (1 - k) + even * k, ends, 3, 0.4)
    # Before the crotch it falls back between the thighs, or it would stand out in front when a leg swings back.
    everything[:, 2] -= 0.024 * np.exp(-(everything[:, 0] / 0.042) ** 2) * np.exp(-((everything[:, 1] - 0.742) / 0.052) ** 2) * smooth(everything[:, 2], 0.015, 0.06)
    x, y, z = everything.T
    left = np.arange(len(everything)) < count
    part = np.concatenate([np.repeat(np.arange(rows + below), [n] * rows + [m] * below)] * 2)
    column = np.concatenate([np.concatenate([np.tile(np.arange(n), rows), np.tile(np.arange(m), below)])] * 2)
    # Round from the side seam, in metres: forward is positive.
    round_ = np.zeros(len(everything))
    seam = OUTER // 2
    for start in (0, count):
        for grid, width in ((index_h, n), (index_l, m)):
            p = everything[grid + start]
            step = np.linalg.norm(np.diff(p, axis=1), axis=-1)
            total = np.concatenate([np.zeros((len(p), 1)), np.cumsum(step, axis=1)], axis=1)
            round_[grid + start] = total[:, seam:seam + 1] - total
    turn = np.where(part < rows, column / (n - 1) * 0.77, column / m)

    # -- folds
    lift = np.zeros(len(everything))
    for who, start in ((3, 0), (8, count)):
        k = slice(start, start + count)
        f, t, h = Folds(who), turn[k], y[k]
        behind = np.exp(-((t - 0.385 - 0.14) / 0.13) ** 2)  # the back of the leg
        ahead = np.exp(-((t - 0.19) / 0.12) ** 2)
        free = smooth(h, CUFF + 0.004, CUFF + 0.05) * (1 - smooth(h, 0.8, BAND - 0.01))
        # long soft ones down the leg
        lift[k] += 0.0105 * (fold(f(t + 0.05 * np.sin(h * 9), h, 5, 2.6)) - 0.72) * free
        lift[k] += 0.0026 * (fold(f(t + 0.3, h, 9, 3)) - 0.72) * free
        # the cloth stacks up over the cuff
        stack = smooth(h, CUFF + 0.002, CUFF + 0.028) * (1 - smooth(h, CUFF + 0.09, CUFF + 0.2))
        slant = h + 0.02 * np.sin(2 * np.pi * (t + 0.1 * who)) + 0.01 * np.sin(4 * np.pi * t + who)
        lift[k] += 0.0105 * (fold(f(t, slant, 4, 26)) - 0.6) * stack
        lift[k] += 0.0025 * smooth(h, CUFF, CUFF + 0.03) * (1 - smooth(h, CUFF + 0.04, CUFF + 0.12))
        # behind the knee, and a little before it
        knee = np.exp(-((h - 0.462) / 0.062) ** 2)
        lift[k] += 0.0075 * (fold(f(t + 0.7, h + 0.03 * np.cos((t - 0.5) * 9), 3, 30)) - 0.62) * knee * behind
        lift[k] += 0.0016 * (fold(f(t + 0.4, h - 0.16 * np.abs(t - 0.19), 4, 21)) - 0.62) * np.exp(-((h - 0.52) / 0.07) ** 2) * ahead
        # from the crotch out over the thighs
        inner = np.exp(-(np.abs(x[k]) / 0.085) ** 2)
        lift[k] += 0.003 * (fold(f(t, h - 0.5 * np.abs(x[k]), 3, 17)) - 0.62) * inner * smooth(h, 0.6, 0.68) * (1 - smooth(h, 0.79, 0.86))
        # gathered under the waistband
        lift[k] += 0.0016 * (np.abs(np.sin(round_[k] * 150 + 3 * f(t, h, 7, 3))) - 0.6) * smooth(h, BAND - 0.075, BAND - 0.006) * (1 - smooth(h, BAND - 0.004, BAND + 0.001))
    lift = relax(lift[:, None], ends, 1, 0.5)[:, 0]
    everything = everything + normals * lift[:, None]
    everything[:, 0] = np.where(left, np.maximum(everything[:, 0], np.where(part < rows, everything[:, 0], 0.0012)), np.minimum(everything[:, 0], np.where(part < rows, everything[:, 0], -0.0012)))
    everything = everything[same]

    # Never inside her.
    body = b.used & (b.share("hips", "spine", "chest", "thigh", "shin", "foot") > 0.5)
    cloud, out = b.pos[body], b.normals[body]
    for _ in range(2):
        near = nearest(everything, cloud)
        off = ((everything - cloud[near]) * out[near]).sum(axis=1)
        everything = everything + out[near] * (np.clip(0.0032 - off, 0, 0.02) * smooth(everything[:, 1], CUFF + 0.005, CUFF + 0.03))[:, None]
    normals = vertex_normals(everything, tris)

    # What lies deep between folds gets less light.
    calm = relax(everything, ends, 9, 0.7)
    deep = ((calm - everything) * normals).sum(axis=1)
    deep = relax(deep[:, None], ends, 1, 0.5)[:, 0]
    crotch = np.exp(-(np.abs(x) / 0.03) ** 2) * np.exp(-((y - SPLIT + 0.02) / 0.06) ** 2)
    shade = np.clip(1 - 95 * np.clip(deep, 0, 0.006) + 26 * np.clip(-deep, 0, 0.004), 0.45, 1.06) * (1 - 0.12 * crotch)

    # It moves with whatever of her lies nearest, evenly.
    own = b.weights[body]
    weights = np.zeros((len(everything), own.shape[1]))
    for side in (True, False):
        mine = left == side
        lies = (cloud[:, 0] * (1 if side else -1)) > -0.006
        weights[mine] = own[lies][nearest(everything[mine], cloud[lies])]
    weights = relax(weights[same], ends, 14, 0.6)[same]
    # Loose cloth between hips and thighs is carried by all of them together: it does not bunch where the legs part.
    broad = relax(weights, ends, 200, 0.6)[same]
    k = (smooth(everything[:, 1], 0.56, 0.68) * (1 - smooth(everything[:, 1], 0.84, 0.92)))[:, None]
    weights = weights * (1 - k) + broad * k
    weights /= weights.sum(axis=1, keepdims=True)

    uv = np.column_stack([round_, y])
    # Round a leg the measure starts again where it began: there the points stand twice.
    last, first_ = index_l[:, m - 1], index_l[:, 0]
    twin = {}
    for start in (0, count):
        end = np.linalg.norm(everything[same[last + start]] - everything[same[first_ + start]], axis=1)
        for a, z_, step in zip(same[first_ + start], same[last + start], end):
            twin[int(a), start] = (int(z_), uv[z_] - [step, 0])
    extra, where = [], {}
    is_last = np.zeros(len(everything), dtype=bool)
    is_last[same[np.concatenate([last, last + count])]] = True
    is_first = np.zeros(len(everything), dtype=bool)
    is_first[same[np.concatenate([first_, first_ + count])]] = True
    tris = tris.copy()
    for t in np.flatnonzero(is_last[tris].any(axis=1) & is_first[tris].any(axis=1)):
        start = 0 if x[tris[t]].mean() > 0 else count
        for c in range(3):
            a = int(tris[t, c])
            if is_first[a] and (a, start) in twin:
                if (a, start) not in where:
                    where[a, start] = len(everything) + len(extra)
                    extra.append((a, twin[a, start][1]))
                tris[t, c] = where[a, start]
    old = np.concatenate([np.arange(len(everything)), [e[0] for e in extra]]).astype(int)
    uv = np.concatenate([uv, [e[1] for e in extra]])
    everything, normals, weights, shade = everything[old], normals[old], weights[old], shade[old]
    keep, tris = np.unique(tris, return_inverse=True)
    parts = [[everything[keep], normals[keep], uv[keep], weights[keep], shade[keep], tris.reshape(-1, 3)]]
    for pos, nrm, coords, more, line, src in cords(everything[keep], normals[keep], uv[keep]):
        hold = parts[0][3][nearest(line, parts[0][0])]  # every ring of the cord moves as one, and like the rings beside it
        near = np.exp(-((np.arange(len(line))[:, None] - np.arange(len(line))[None]) / 3) ** 2)
        parts.append([pos, nrm, coords, (near @ hold / near.sum(axis=1, keepdims=True))[src], np.ones(len(pos)), more])
    first = np.cumsum([0] + [len(p[0]) for p in parts])
    pos, normals, uv, weights, shade = (np.concatenate([p[k] for p in parts]) for k in range(5))
    tris = np.concatenate([p[5] + n for p, n in zip(parts, first)])
    shade = np.clip(shade, 0, 1)
    hero.add("sweats", pos, normals, uv, weights, tris, material, np.column_stack([shade, shade, shade, np.ones(len(shade))]))
    return pos, normals, uv, shade, tris
