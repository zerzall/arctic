"""Aurelia's evening gown: a close bodice on two thin straps, and from the waist a long bell of chiffon with a small train.

The skirt has two layers, a lining that ends a hand above the floor and a sheer one over it that lies on the floor behind her.
Both are modelled as they hang when she stands; what they do when she walks and turns is worked out in the game (js/gown.js).
"""
import numpy as np

from meshops import hull, nearest, ray_to_hull, tube, vertex_normals

WAIST = 0.985  # where the skirt is sewn on, in metres (in the scale she is modelled in, where she is 1.61 m tall)
HEM = np.array([0.37, 0.33, 0.40])  # how far the hem stands out: to the sides, in front, behind
TRAIN = 0.36  # how much of it lies on the floor behind her


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def neckline(x, front, y):
    """How high the bodice reaches: a soft heart in front, low behind. `x`: to her side; `front`: 1 straight ahead, -1 behind; `y`: her shoulder joint."""
    side = np.abs(x)
    ahead = y - 0.052 - 0.03 * np.exp(-(side / 0.042) ** 2) - 0.02 * smooth(side, 0.1, 0.14)
    behind = y - 0.072 - 0.12 * smooth(-front, 0.0, 1.0)
    return np.where(front >= 0, ahead, behind)


def swags(x, y, top):
    """The soft draping on her chest: folds that hang from the straps in shallow bows, one under the other, and thin out towards her waist."""
    side = np.abs(x)
    drop = top - 0.082  # the lowest point of the first bow, below the top edge at the straps
    line = (y - drop - 7.5 * np.minimum(side, 0.1) ** 2) / 0.0165 + 0.35 * np.sin(x * 31 + 1) + 0.25 * np.sin(x * 57)
    ridge = 0.5 + 0.5 * np.cos(2 * np.pi * line)
    much = smooth(line, -5.2, -1.5) * (1 - smooth(side, 0.085, 0.125))
    # Drawn round her waist: slanting pleats, closer and flatter.
    slant = (y - WAIST - 0.5 * x + 0.03 * np.sin(x * 23)) / 0.0145
    wrap = (0.5 + 0.5 * np.cos(2 * np.pi * slant)) * smooth(y, WAIST, WAIST + 0.012) * (1 - smooth(y, WAIST + 0.03, WAIST + 0.085))
    return 0.0052 * ridge ** 1.5 * much + 0.0006 * wrap


def outline(b, heights, theta):
    """How far her body reaches at each height and in each direction, hollows bridged, and the middle of each level."""
    cloud = b.pos[b.used & (b.share("hips", "spine", "chest", "upperChest", "thigh") > 0.55)]
    direction = np.stack([np.sin(theta), np.cos(theta)], axis=1)
    reach, middle = np.zeros((len(heights), len(theta))), np.zeros(len(heights))
    for i, h in enumerate(heights):
        flat = cloud[np.abs(cloud[:, 1] - h) < 0.011][:, [0, 2]]
        middle[i] = (flat[:, 1].min() + flat[:, 1].max()) / 2
    for _ in range(8):
        middle[1:-1] = middle[1:-1] * 0.5 + (middle[:-2] + middle[2:]) * 0.25
    for i, h in enumerate(heights):
        flat = cloud[np.abs(cloud[:, 1] - h) < 0.011][:, [0, 2]]
        reach[i] = ray_to_hull(hull(flat), np.array([0, middle[i]]), direction)
    for _ in range(3):
        reach[1:-1] = reach[1:-1] * 0.5 + (reach[:-2] + reach[2:]) * 0.25
        reach = reach * 0.6 + (np.roll(reach, 1, axis=1) + np.roll(reach, -1, axis=1)) * 0.2
    return reach, middle


def folds(theta, down, own, many):
    """How the cloth stands out (1) and falls in (-1) round the skirt: broad folds that split towards the hem. `down`: 0 at the waist, 1 at the floor."""
    rng = np.random.default_rng(own)
    warp = sum(a * np.sin(k * theta + p) for k, a, p in zip((1, 2, 3, 5), (0.16, 0.12, 0.09, 0.05), rng.uniform(0, 6.28, 4)))
    turn = theta + warp
    phase = rng.uniform(0, 6.28, 4)
    lean = 0.25 * np.sin(2 * theta + phase[0]) * down
    first = np.cos(many * (turn + lean * 0.12) + phase[1])
    second = np.cos((many * 2 + 1) * (turn - lean * 0.08) + phase[2])
    broad = np.cos((many // 3) * turn + phase[3])
    split = smooth(down, 0.25, 0.85)
    own_size = 1 + 0.38 * np.sin(4 * turn + phase[1] * 2) * np.sin(7 * turn + phase[2])  # no two folds are as deep
    wave = (first * (0.72 - 0.2 * split) + second * (0.14 + 0.3 * split)) * own_size + broad * 0.32
    return wave - 0.22 * wave ** 2  # rounder outside than in


class Skirt:
    """One layer: columns of cloth from the waist down to the floor and, behind her, along it."""

    def __init__(self, reach, middle, heights, theta, rows, hem, ease, deep, own, many, train, wide):
        n = len(theta)
        front, side = np.cos(theta), np.abs(np.sin(theta))
        # The bell: it leaves her at the hips and widens in one sweep.
        out = np.where(front >= 0, HEM[0] + (HEM[1] - HEM[0]) * front ** 2, HEM[0] + (HEM[2] - HEM[0]) * front ** 2) * wide
        tail = train * smooth(-front, 0.25, 1.0) ** 1.2
        self.points, self.nets = np.zeros((rows, n, 3)), None
        self.down, self.length = np.zeros((rows, n)), np.zeros((rows, n))
        fall = np.linspace(0, 1, 240)
        for c in range(n):
            y = WAIST + (hem - WAIST) * fall
            body = np.interp(y, heights, reach[:, c])
            free = (WAIST - y) / WAIST
            widest = np.interp(np.linspace(0.8, WAIST, 40), heights, reach[:, c])
            hip = widest.max()
            waist = body[0]
            # Over the hips it lies close, below them it is a cone that opens a little faster towards the floor.
            cone = hip * 0.93 + (out[c] - hip * 0.93) * np.clip((free - 0.1) / 0.9, 0, 1) ** 1.18
            k = smooth(free, 0.03, 0.2)
            r = np.maximum(body, 0) * (1 - k) + np.maximum(cone, body * (free < 0.2)) * k
            r = np.maximum(r, waist)
            for _ in range(10):
                r[1:-1] = r[1:-1] * 0.5 + (r[:-2] + r[2:]) * 0.25
            line = np.column_stack([r + ease + 0.004, y])
            if tail[c] > 0.004:  # round the corner and on along the floor
                bend = min(0.09, tail[c] * 0.6)
                turn = np.linspace(0, np.pi / 2, 14)[1:]
                keep = line[line[:, 1] > hem + bend]
                corner = np.column_stack([keep[-1, 0] + bend * (1 - np.cos(turn)) * 1.25, hem + bend * (1 - np.sin(turn))])
                on = np.linspace(0, tail[c], 30)[1:]
                line = np.concatenate([keep, corner, np.column_stack([corner[-1, 0] + on, np.full(len(on), hem)])])
            far = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1))])
            at = np.linspace(0, 1, rows) ** 0.92 * far[-1]
            rr, yy = np.interp(at, far, line[:, 0]), np.interp(at, far, line[:, 1])
            mid = np.interp(yy, heights, middle)
            mid = mid + (middle[np.abs(heights - WAIST).argmin()] - mid) * smooth(WAIST - yy, 0.1, 0.4)
            self.points[:, c] = np.column_stack([np.sin(theta[c]) * rr, yy, mid + np.cos(theta[c]) * rr])
            self.down[:, c] = np.clip((WAIST - yy) / WAIST, 0, 1)
            self.length[:, c] = at
        wave = folds(theta[None], self.down, own, many)
        much = deep * smooth(self.down, 0.04, 0.95) ** 0.85
        lying = smooth(self.length - (WAIST - hem), -0.05, 0.12)  # on the floor the folds stand up instead of out
        away = np.stack([np.sin(theta), np.zeros(n), np.cos(theta)], axis=1)[None]
        self.points += away * (wave * much * (1 - lying))[..., None]
        self.points[..., 1] += (0.5 + 0.5 * wave) * much * lying * 0.8
        self.shade = 1 - 0.3 * smooth(-wave, -0.1, 1.0) * smooth(self.down, 0.06, 0.4)
        self.wave = wave

    def add(self, hero, name, theta, material, alpha):
        b, rows, n = hero.body, *self.points.shape[:2]
        points = self.points.reshape(-1, 3)
        owner = np.zeros(len(b.names))
        owner[b.names.index("hips")] = 1
        grid = np.arange(rows * n).reshape(rows, n)
        p, q = grid[:-1], np.roll(grid, -1, axis=1)[:-1]
        r, s = np.roll(grid, -1, axis=1)[1:], grid[1:]
        tris = np.concatenate([np.stack([p, s, r], -1).reshape(-1, 3), np.stack([p, r, q], -1).reshape(-1, 3)])
        normals = vertex_normals(points, tris)
        uv = np.stack([np.broadcast_to(theta[None] / (2 * np.pi), (rows, n)), self.length], axis=-1).reshape(-1, 2)
        # The seam of the measure lies behind her, where a column stands twice.
        wide = np.concatenate([grid, grid[:, :1]], axis=1)
        net = np.arange(rows * (n + 1)).reshape(rows, n + 1)
        p, q, r, s = net[:-1, :-1], net[:-1, 1:], net[1:, 1:], net[1:, :-1]
        tris = np.concatenate([np.stack([p, s, r], -1).reshape(-1, 3), np.stack([p, r, q], -1).reshape(-1, 3)])
        flat = wide.ravel()
        uv = uv[flat]
        uv[net[:, -1], 0] += 1
        shade = self.shade.reshape(-1)[flat]
        colour = np.column_stack([shade, shade, shade, (alpha if np.ndim(alpha) else np.full(rows * n, alpha)).reshape(-1)[flat]])
        hero.add(name, points[flat], normals[flat], uv, np.repeat(owner[None], len(flat), axis=0), tris, material, colour)


def make_gown(hero, material, under, sheer):
    b, joint = hero.body, hero.joint
    shoulder = joint["upperArm.L"][1]
    heights = np.arange(0.8, shoulder + 0.02, 0.008)
    columns = 216
    theta = np.linspace(-np.pi, np.pi, columns, endpoint=False)  # 0 is straight ahead
    reach, middle = outline(b, heights, theta)

    # -- the bodice
    level = np.abs(heights - (shoulder - 0.07)).argmin()
    tops, rows = neckline(np.sin(theta) * reach[level], np.cos(theta), shoulder), 66
    for _ in range(6):
        tops = tops * 0.5 + (np.roll(tops, 1) + np.roll(tops, -1)) * 0.25
    grid = np.zeros((rows, columns, 3))
    for c in range(columns):
        y = np.linspace(WAIST - 0.004, tops[c], rows)
        r = np.interp(y, heights, reach[:, c])
        close = 0.0035 + 0.0015 * smooth(tops[c] - y, 0, 0.03) + (swags(np.sin(theta[c]) * r, y, shoulder - 0.052) * smooth(tops[c] - y, 0.001, 0.008) if np.cos(theta[c]) > 0 else 0)
        # At the waist it is a little tighter, and at the upper edge it lies on her skin.
        grid[:, c] = np.column_stack([np.sin(theta[c]) * (r + close), y, np.interp(y, heights, middle) + np.cos(theta[c]) * (r + close)])
    for _ in range(2):
        grid = grid * 0.6 + (np.roll(grid, 1, axis=1) + np.roll(grid, -1, axis=1)) * 0.2
    cloud = b.used & (b.share("hips", "spine", "chest", "upperChest") > 0.6)
    points = grid.reshape(-1, 3)
    weights = b.weights[cloud][nearest(points, b.pos[cloud])].reshape(rows, columns, -1)
    for _ in range(6):
        weights = weights * 0.5 + (np.roll(weights, 1, axis=1) + np.roll(weights, -1, axis=1)) * 0.25
        weights[1:-1] = weights[1:-1] * 0.5 + (weights[:-2] + weights[2:]) * 0.25
    owner = np.zeros(len(b.names))
    owner[b.names.index("hips")] = 1
    k = (1 - smooth(grid[..., 1], WAIST, WAIST + 0.07))[..., None]  # at the seam it moves with the skirt
    weights = weights * (1 - k) + owner * k
    wide = np.concatenate([grid, grid[:, :1]], axis=1).reshape(-1, 3)
    net = np.arange(rows * (columns + 1)).reshape(rows, columns + 1)
    p, q, r, s = net[:-1, :-1], net[:-1, 1:], net[1:, 1:], net[1:, :-1]
    tris = np.concatenate([np.stack([p, q, r], -1).reshape(-1, 3), np.stack([p, r, s], -1).reshape(-1, 3)])
    same = np.array([i * columns + j % columns for i in range(rows) for j in range(columns + 1)])
    normals = vertex_normals(points, same[tris])[same]
    uv = np.stack([np.tile(np.linspace(-0.5, 0.5, columns + 1), rows), -(wide[:, 1] - WAIST)], axis=1)
    hero.add("bodice", wide, normals, uv, weights.reshape(rows * columns, -1)[same], tris, material, np.ones((len(wide), 4)))
    pos, nrm, tri, src = tube(grid[-1], 0.0016, closed=True)
    hero.add("bodice-edge", pos, nrm, np.tile([0.0, -5.0], (len(pos), 1)), weights[-1][src], tri, material, np.ones((len(pos), 4)))

    # -- the skirt
    lining = Skirt(reach, middle, heights, theta, 58, 0.05, 0.0, 0.026, 8, 13, 0.0, 0.945)
    lining.add(hero, "skirt", theta, under, 1.0)
    veil = Skirt(reach, middle, heights, theta, 84, 0.006, 0.004, 0.029, 8, 13, TRAIN, 1.0)
    # Sheer at the hem; higher up it lies on the lining and the two are one.
    veil.add(hero, "veil", theta, sheer, 0.34 + 0.3 * smooth(-veil.wave, 0.0, 1.0) * smooth(veil.down, 0.1, 0.5))
    # make_straps() counts its columns from straight ahead.
    return np.roll(grid, -columns // 2, axis=1)
