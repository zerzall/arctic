"""Cuts and combs short hair for the townspeople: locks of single hairs that grow out of the scalp, follow the way it is
combed and lie in layers over a dark cap. The picture on straight locks is the one Tamsin's hair is woven from (hair.py);
curls have their own."""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.spatial import cKDTree

LANES = 8  # strips in the picture: five full locks, two thin ones, and one of single hairs


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


class Skull:
    """How far the scalp lies from the middle of the head, every way; the ears are left out."""
    WIDE, HIGH = 192, 96

    def __init__(self, points, eye):
        self.eye, self.up = eye, points[:, 1].max() - eye
        brow = points[np.abs(points[:, 1] - eye - 0.45 * self.up) < 0.12 * self.up]
        self.side = np.abs(brow[:, 0]).max()
        self.centre = np.array([0, eye + 0.12 * self.up, (brow[:, 2].min() + brow[:, 2].max()) / 2])
        ear = (np.abs(points[:, 0]) > 0.95 * self.side) & (points[:, 1] < eye + 0.3 * self.up)
        way = points[~ear] - self.centre
        far = np.linalg.norm(way, axis=1)
        gap, near = cKDTree(way / far[:, None]).query(self._way(*np.meshgrid(np.arange(self.WIDE), np.arange(self.HIGH))), 10)
        w = np.exp(-(gap / 0.09) ** 2) + 1e-9
        radius = (far[near] * w).sum(-1) / w.sum(-1)
        self.map = ndimage.gaussian_filter(radius, 1.6, mode=("nearest", "wrap"))

    def _way(self, column, row):
        turn, down = (column + 0.5) / self.WIDE * 2 * np.pi - np.pi, (row + 0.5) / self.HIGH * np.pi
        return np.stack([np.sin(turn) * np.sin(down), np.cos(down), np.cos(turn) * np.sin(down)], axis=-1)

    def reach(self, way):
        way = unit(way)
        column = (np.arctan2(way[..., 0], way[..., 2]) + np.pi) / (2 * np.pi) * self.WIDE - 0.5
        row = np.arccos(np.clip(way[..., 1], -1, 1)) / np.pi * self.HIGH - 0.5
        wide = np.concatenate([self.map[:, -2:], self.map, self.map[:, :2]], axis=1)
        return ndimage.map_coordinates(wide, [np.clip(row, 0, self.HIGH - 1), column + 2], order=1, mode="nearest")

    def onto(self, points, high=0.0):
        way = unit(points - self.centre)
        return self.centre + way * (self.reach(way) + high)[..., None]

    def normal(self, points):
        way = unit(points - self.centre)
        one = unit(np.cross(way, [0.0, 0.31, 1.0]) + 1e-6)
        two = np.cross(way, one)
        e = 0.09
        a, b, c, d = (self.onto(self.centre + way + e * k) for k in (one, -one, two, -two))
        n = unit(np.cross(a - b, c - d))
        return n * np.sign((n * way).sum(-1, keepdims=True))

    def turn(self, points):
        """The way round the head, in degrees: 0 at the face, 90 at the left ear, 180 at the nape."""
        way = points - self.centre
        return np.degrees(np.arctan2(way[..., 0], way[..., 2]))

    def height(self, points):
        """0 at the eyes, 1 at the crown."""
        return (points[..., 1] - self.eye) / self.up


class Ball:
    """A bun: a flattened ball, wound round `axis`."""

    def __init__(self, centre, axis, wide, deep):
        self.centre, self.axis, self.wide, self.deep = centre, unit(axis), wide, deep

    def onto(self, points, high=0.0):
        way = points - self.centre
        lean = way @ self.axis
        flat = way - lean[..., None] * self.axis
        k = 1 / np.sqrt((np.linalg.norm(flat, axis=-1) / self.wide) ** 2 + (lean / self.deep) ** 2)
        return self.centre + way * (k + high / np.maximum(np.linalg.norm(way, axis=-1), 1e-6))[..., None]

    def normal(self, points):
        way = points - self.centre
        lean = (way @ self.axis)[..., None] * self.axis
        return unit((way - lean) / self.wide ** 2 + lean / self.deep ** 2)


# Where the hair begins, all the way round: over the brow, back at the temples, down before the ear, over it, behind it, along the nape.
HAIRLINE = {"man": [(0, 0.60), (18, 0.61), (34, 0.67), (46, 0.52), (56, 0.27), (63, 0.1), (69, -0.1), (77, -0.2), (83, -0.06), (90, 0.13), (104, 0.15), (115, 0.02), (125, -0.36), (138, -0.62), (160, -0.72), (180, -0.74)],
            "worn": [(0, 0.67), (16, 0.69), (32, 0.80), (46, 0.62), (56, 0.32), (63, 0.12), (69, -0.1), (77, -0.2), (83, -0.06), (90, 0.13), (104, 0.15), (115, 0.02), (125, -0.36), (138, -0.62), (160, -0.72), (180, -0.74)],
            "woman": [(0, 0.60), (20, 0.60), (36, 0.55), (48, 0.40), (58, 0.22), (66, 0.06), (73, -0.06), (80, -0.05), (88, 0.05), (104, 0.07), (115, -0.06), (126, -0.34), (142, -0.5), (162, -0.58), (180, -0.6)]}


def swept_back(skull, at, x, y, z):
    """Off the brow, over the crown and down behind; along the sides past the ears."""
    side, behind = smooth(np.abs(x), 0.45, 0.85) * (1 - smooth(y, 0.55, 0.85)), smooth(-z, 0.35, 0.95)
    top = np.stack([0.25 * x, 0 * x, -np.ones_like(x)], axis=-1)
    flank = np.stack([0 * x, -0.45 - 1.6 * (1 - smooth(y, -0.05, 0.35)), -0.1 - 0.9 * smooth(y, -0.05, 0.35)], axis=-1)
    back = np.stack([-0.25 * x, -np.ones_like(x), -0.25 + 0 * x], axis=-1)
    way = top + (flank - top) * side[..., None]
    return way + (back - way) * behind[..., None]


def side_parted(skull, at, x, y, z, part=0.4):
    """Parted high on his left; the top lies over to the right and back, the sides fall."""
    over = np.where(x < part, -1.0, 1.0)
    much = smooth(z, -0.35, 0.2) * (1 - 0.55 * smooth(z, 0.5, 0.95))  # the parting runs out before it reaches the crown
    top = np.stack([over * much + 0.3 * x * (1 - much), 0 * x, -1.0 + 0.4 * much - 0.25 * smooth(z, 0.4, 0.9)], axis=-1)
    flank = np.stack([0 * x, np.full_like(x, -1.0), -0.08 - 0.45 * smooth(y, -0.05, 0.35)], axis=-1)
    back = np.stack([-0.2 * x, -np.ones_like(x), -0.2 + 0 * x], axis=-1)
    way = flank + (top - flank) * smooth(y, 0.35, 0.8)[..., None]
    return way + (back - way) * smooth(-z, 0.35, 0.9)[..., None]


def tousled(skull, at, x, y, z):
    """Up off the brow and over to one side, a little unruly; short and close at the sides and behind."""
    side, behind = smooth(np.abs(x), 0.55, 0.85) * (1 - smooth(y, 0.6, 0.85)), smooth(-z, 0.35, 0.85)
    top = np.stack([0.8 + 0.3 * np.sin(z * 5 + x * 3), 0 * x + 0.3, -0.75 + 0.45 * np.sin(x * 7 + z * 2 + 1)], axis=-1)
    flank = np.stack([0 * x, -np.ones_like(x), -0.75 + 0 * x], axis=-1)
    back = np.stack([0.3 * np.sin(y * 7 + x * 4), -np.ones_like(x), 0 * x - 0.1], axis=-1)
    way = top + (flank - top) * side[..., None]
    return way + (back - way) * behind[..., None]


def gathered(skull, at, x, y, z):
    """All of it drawn back to a knot behind the crown."""
    return skull.knot - at


STYLES = {
    # way it is combed, hairline, longest at the top and shortest at the nape (metres), how high it stands at the top, sides and nape, how loosely the locks lie
    "swept": dict(comb=swept_back, line="man", long=(0.068, 0.046, 0.03), high=(0.017, 0.0075, 0.004), loose=0.16, wide=0.0068),
    "parted": dict(comb=side_parted, line="worn", long=(0.064, 0.042, 0.028), high=(0.0165, 0.0085, 0.004), loose=0.2, wide=0.0062),
    "bun": dict(comb=gathered, line="woman", long=(0.085, 0.085, 0.075), high=(0.0085, 0.006, 0.005), loose=0.05, wide=0.0066),
    "tousled": dict(comb=tousled, line="worn", long=(0.05, 0.016, 0.013), high=(0.0125, 0.0036, 0.003), rise=(0.3, 1.0), quiff=1.1, loose=0.24, wide=0.0042),
    "crop": dict(line="man", high=(0.0125, 0.0055, 0.003), tuft=0.0085, count=1000),
    "round": dict(line="woman", high=(0.041, 0.038, 0.024), tuft=0.0125, count=1200),
}


def curl_picture(rng, width=1024, height=512):
    """Tight coils, seen from close by: four tufts side by side, open at their edges."""
    big, tufts = 2, 4
    light, clear = Image.new("L", (width * big, height * big), 128), Image.new("L", (width * big, height * big), 0)
    paint, cut, lane = ImageDraw.Draw(light), ImageDraw.Draw(clear), width * big / tufts
    for tuft in range(tufts):
        for k in range(150):
            # Each hair winds round a line that runs outwards from the root.
            lean, start, end = rng.normal(0, 0.16), rng.uniform(0.0, 0.1), rng.uniform(0.5, 0.98) if k % 3 else rng.uniform(0.3, 0.6)
            t = np.linspace(start, end, 90)
            wide, turns, phase, off = rng.uniform(0.035, 0.07), rng.uniform(5, 8), rng.uniform(0, 6.28), rng.normal(0, 0.15)
            a = phase + turns * 2 * np.pi * t
            x = 0.5 + off * (0.7 + 0.45 * t) + lean * t + wide * np.cos(a)
            y = t + wide * 0.55 * np.sin(a)
            inside = (x > 0.03) & (x < 0.97) & (y > 0) & (y < 0.985)
            depth, tone = 0.5 + 0.5 * np.sin(a), rng.uniform(0.9, 1.08)
            for i in np.flatnonzero(inside[:-1] & inside[1:]):
                line = [((tuft + x[j]) * lane, y[j] * height * big) for j in (i, i + 1)]
                paint.line(line, fill=int(np.clip((138 + 92 * depth[i]) * tone, 0, 255)), width=4)
                cut.line(line, fill=255, width=4)
    light, clear = (np.asarray(p.resize((width, height), Image.LANCZOS), np.float32) for p in (light, clear))
    return Image.fromarray(np.dstack([light, light, light, clear]).clip(0, 255).astype("u1"), "RGBA")


def groom(skull, style, rng, count=230, steps=5):
    """Return (positions, normals, uvs, colours, ways the hairs run, triangles)."""
    cut = STYLES[style]
    line_at, line_y = zip(*HAIRLINE[cut["line"]])

    def place(p):
        way = (p - skull.centre) / [skull.side, 1, skull.side * 1.3]
        return way[..., 0], skull.height(p), way[..., 2]

    def inside(p):
        """How far above the hairline a point lies, in parts of the height of the skull; it wavers a little."""
        turn = skull.turn(p)
        wave = 0.018 * np.sin(turn * 0.31) + 0.012 * np.sin(turn * 0.83 + 1) + 0.008 * np.sin(turn * 2.1)
        return skull.height(p) - np.interp(np.abs(turn), line_at, line_y) - wave

    def between(p, values):
        """A length that changes from the top over the sides to the nape."""
        top, flank, nape = values
        y = skull.height(p)
        return nape + (flank - nape) * smooth(y, -0.6, 0.1) + (top - flank) * smooth(y, *cut.get("rise", (0.35, 0.85))) * (1 + cut.get("quiff", 0) * smooth(p[..., 2] - skull.centre[2], 0.02, 0.09))

    out = [[] for _ in range(6)]
    total = 0

    def add(pos, nrm, uv, tint, along, tris):
        nonlocal total
        for into, what in zip(out, (pos, nrm, uv, tint, along, np.asarray(tris) + total)):
            into.append(what)
        total += len(pos)

    def scatter(many, near=0.0, far=9.0):
        """Points on the scalp, evenly spread, no nearer to the hairline than `near`."""
        i = np.arange(20000) + 0.5
        y, turn = 1 - 2 * i / len(i), i * np.pi * (3 - 5 ** 0.5)
        way = np.column_stack([np.sqrt(1 - y * y) * np.sin(turn), y, np.sqrt(1 - y * y) * np.cos(turn)]) + rng.normal(0, 0.03, (len(i), 3))
        p = skull.onto(skull.centre + way)
        above = inside(p)
        p = p[(above > near) & (above < far)]
        # Take them in a random order and leave out those too close to one taken before.
        gap, tree, free, kept = 0.8 * skull.side * 2 * np.sqrt(len(p) / 20000 * np.pi / many), cKDTree(p), np.ones(len(p), dtype=bool), []
        for k in rng.permutation(len(p)):
            if free[k]:
                kept.append(k)
                free[tree.query_ball_point(p[k], gap)] = False
        return p[kept]

    # The cap: what one sees between the locks is hair in the shade, not skin.
    wide, high = 48, 15
    turn = np.linspace(-np.pi, np.pi, wide + 1)
    edge = np.interp(np.abs(np.degrees(turn)), line_at, line_y)
    ring = []
    for a, low in zip(turn, edge):
        t = np.linspace(0.02, np.pi * 0.86, 240)  # down from the crown until the hairline is met
        line = skull.onto(skull.centre + np.column_stack([np.sin(a) * np.sin(t), np.cos(t), np.cos(a) * np.sin(t)]))
        stop = np.argmax(skull.height(line) < low + 0.02) or len(t) - 1
        ring.append(line[np.linspace(0, stop, high + 1).astype(int)])
    ring = np.array(ring)
    down = np.linspace(0, 1, high + 1)
    curly = "tuft" in cut
    lift = 0.0012 + (0.66 * between(ring, cut["high"]) * (0.3 + 0.7 * smooth(inside(ring), -0.02, 0.3)) * (1 - smooth(down, 0.8, 1.0) ** 2) if curly else 0.35 * between(ring, cut["high"]) * (1 - smooth(down, 0.55, 1.0)))
    cap = skull.onto(ring, lift)
    lane = np.abs(np.linspace(0, 12, wide + 1) % 2 - 1)
    uv = np.stack(np.broadcast_arrays(((1 + 0.06 + 0.88 * lane) / LANES)[:, None], (0.1 + 0.5 * down)[None]), axis=-1)
    if curly:  # solid, in the middle of a tuft
        uv = np.stack(np.broadcast_arrays((0.125 + 0.045 * (-1.0) ** np.arange(wide + 1))[:, None], (0.27 + 0.11 * (-1.0) ** np.arange(high + 1))[None]), axis=-1)
    shade = (0.5 - 0.12 * smooth(down, 0.6, 1))[None, :, None] * np.ones((wide + 1, high + 1, 3))
    tris = [t for c in range(wide) for k in range(high) for a, d in [(c * (high + 1) + k, (c + 1) * (high + 1) + k)] for t in ((a, a + 1, d), (d, a + 1, d + 1))]
    along = unit(np.gradient(cap, axis=1))
    add(cap.reshape(-1, 3), skull.normal(cap).reshape(-1, 3), uv.reshape(-1, 2), np.concatenate([shade, np.ones((wide + 1, high + 1, 1))], axis=-1).reshape(-1, 4), along.reshape(-1, 3), tris)

    if curly:
        # Tufts all over it, each leaning its own way; those nearest the hairline are the smallest.
        def tufts(p, lift, size, out, tone):
            n, up = len(p), skull.normal(p)
            tall = between(p, cut["high"]) * (0.45 + 0.55 * smooth(inside(p), -0.02, 0.28))
            lean = rng.normal(size=(n, 3)) + [0, 0.35, 0]
            run = unit(lean - up * (lean * up).sum(-1, keepdims=True))
            run = unit(run + up * out[:, None])
            across, long = unit(np.cross(run, up)), size * rng.uniform(0.8, 1.25, n) * (0.55 + 0.45 * smooth(inside(p), -0.02, 0.2))
            s, side = np.linspace(0, 1, 3), np.array([-0.5, 0.5])
            base = skull.onto(p, tall * lift) - run * (long * 0.45)[:, None]
            arch = (1 - (2 * s - 1) ** 2) * 0.16
            pos = base[:, None, None] + run[:, None, None] * (long[:, None] * s)[:, :, None, None] + across[:, None, None] * (long[:, None] * 0.95 * side)[:, None, :, None] + up[:, None, None] * (long[:, None] * arch)[:, :, None, None]
            nrm = unit(up[:, None, None] + across[:, None, None] * (side * 0.9)[None, None, :, None] + run[:, None, None] * ((s - 0.5) * 0.9)[None, :, None, None])
            nrm = np.broadcast_to(nrm, pos.shape)
            at = np.stack(np.broadcast_arrays(((rng.integers(0, 4, n)[:, None, None] + 0.5 + 0.94 * side * rng.choice([-1, 1], n)[:, None, None]) / 4), s[None, :, None]), axis=-1)
            tint = np.broadcast_to(np.concatenate([np.repeat(tone[:, None], 3, axis=1), np.ones((n, 1))], axis=1)[:, None, None], (n, 3, 2, 4))
            way = np.broadcast_to(run[:, None, None], pos.shape)
            strip = np.array([t for k in range(2) for a in (k * 2,) for t in ((a, a + 1, a + 3), (a, a + 3, a + 2))])
            add(pos.reshape(-1, 3), nrm.reshape(-1, 3), at.reshape(-1, 2), tint.reshape(-1, 4), way.reshape(-1, 3), (strip[None] + np.arange(n)[:, None, None] * 6).reshape(-1, 3))
        many = cut["count"]
        for share, lo, hi, dark, stand in ((0.45, 0.62, 0.82, 0.72, 0.25), (0.55, 0.82, 1.0, 1.0, 0.45)):
            p = scatter(many * share, -0.01)
            tufts(p, rng.uniform(lo, hi, len(p)), cut["tuft"], rng.uniform(0, stand * 2, len(p)), dark * rng.normal(1, 0.06, len(p)))
        p = scatter(many * 0.35, 0.1)  # and some that stand up from it
        tufts(p, rng.uniform(0.98, 1.08, len(p)), cut["tuft"] * 0.9, rng.uniform(0.8, 2.0, len(p)), rng.normal(1.05, 0.08, len(p)))
        p = scatter(many * 0.4, -0.025, 0.05)  # a soft edge along the hairline
        tufts(p, rng.uniform(0.05, 0.4, len(p)), cut["tuft"] * 0.62, rng.uniform(0, 0.3, len(p)), 0.85 * rng.normal(1, 0.08, len(p)))
        return tuple(np.concatenate(v) for v in out)

    def locks(roots, layer, lanes, wide, long, tone, first=0.0, loose=1.0, steps=steps, on=skull, comb=None, stand=None, reach=None):
        n = len(roots)
        head = on is skull
        reach = (between(roots, cut["long"]) if head else reach) * long
        whim = rng.normal(0, cut["loose"] * loose, n)
        path, p, d = [on.onto(roots, 0.0006)], roots, None
        for k in range(1, steps + 1):
            s, up = k / steps, on.normal(p)
            wish = cut["comb"](skull, p, *place(p)) if head else comb(p)
            wish = unit(wish - up * (wish * up).sum(-1, keepdims=True))
            wish = unit(wish + np.cross(up, wish) * (whim * (0.4 + 0.6 * s))[:, None])
            d = wish if d is None else unit(d * 0.45 + wish * 0.55)
            p = on.onto(p + d * (reach / steps)[:, None])
            path.append(on.onto(p, 0.0012 + (between(p, cut["high"]) if head else stand) * layer * smooth(s, -0.1, 0.55) * (1 - 0.5 * smooth(s, 0.5, 1.0))))
        path = np.stack(path, axis=1)
        turn, y = np.abs(skull.turn(path)), skull.height(path)  # none lies across an ear
        free = ~((turn > 84) & (turn < 114) & (y < 0.08) & (y > -0.45)).any(axis=1) if head else np.ones(n, dtype=bool)
        path, layer, lanes, tone, n = path[free], layer[free], lanes[free], tone[free], int(free.sum())
        run = unit(np.gradient(path, axis=1))
        nrm = unit(on.normal(path))
        across = unit(np.cross(run, nrm))
        nrm = unit(np.cross(across, run))
        nrm *= np.sign((nrm * (path - on.centre)).sum(-1, keepdims=True))
        s = np.linspace(0, 1, steps + 1)
        root = 0.4 + 0.35 * smooth(inside(path[:, 0]), 0.02, 0.25)[:, None] if head else 0.7
        edge = 0.48 + 0.22 * smooth(inside(path[:, 0]), 0.02, 0.2)[:, None] if head else 0.7
        half = (wide * rng.uniform(0.8, 1.25, n))[:, None] * (root + (1 - root) * smooth(s, 0, 0.35)[None]) * (1 - 0.45 * smooth(s, 0.45, 1))[None]
        ply = np.array([-1.0, 0.0, 1.0])
        pos = path[:, :, None] + across[:, :, None] * (half[:, :, None] * ply)[..., None] + nrm[:, :, None] * (half[:, :, None] * (1 - np.abs(ply)) * 0.22)[..., None]
        side = unit(nrm[:, :, None] + across[:, :, None] * (ply * 0.28)[:, None])
        at = np.stack(np.broadcast_arrays(((lanes[:, None, None] + 0.5 + 0.48 * ply * rng.choice([-1, 1], n)[:, None, None]) / LANES), (first + (0.995 - first) * s)[None, :, None]), axis=-1)
        dark = tone[:, None] * (edge + (1 - edge) * smooth(s, 0.0, 0.4)[None]) * (0.8 + 0.2 * np.clip(layer, 0, 1))[:, None]
        tint = np.repeat(np.concatenate([np.repeat(dark[..., None], 3, axis=-1), np.ones(dark.shape + (1,))], axis=-1)[:, :, None], 3, axis=2)
        way = np.repeat(run[:, :, None], 3, axis=2)
        strip = np.array([t for k in range(steps) for a in (k * 3, k * 3 + 1) for t in ((a, a + 1, a + 3), (a + 1, a + 4, a + 3))])
        tris = (strip[None] + np.arange(n)[:, None, None] * (steps + 1) * 3).reshape(-1, 3)
        # Outward faces only matter to the shadow; both sides are drawn.
        add(pos.reshape(-1, 3), side.reshape(-1, 3), at.reshape(-1, 2), tint.reshape(-1, 4), way.reshape(-1, 3), tris)

    if style == "bun":
        behind = skull.onto(skull.centre + np.array([[0, 0.42 * skull.up, -skull.side * 1.2]]))[0]
        skull.knot = behind + unit(behind - skull.centre) * 0.004
        axis = unit(behind - skull.centre)
        ball = Ball(behind + axis * 0.023, axis, 0.036, 0.028)
    for share, lo, hi, first in ((0.42, 0.25, 0.55, 0.0), (0.58, 0.6, 1.0, 0.0)):
        p = scatter(count * share, 0.03)
        locks(p, rng.uniform(lo, hi, len(p)), rng.integers(0, 5, len(p)), cut["wide"], rng.uniform(0.75, 1.2, len(p)), rng.normal(1, 0.045, len(p)), first=first)
    # Thin pieces over the rest, and single hairs that stand off.
    p = scatter(count * 0.22, 0.05)
    locks(p, rng.uniform(0.95, 1.18, len(p)), rng.integers(5, 7, len(p)), cut["wide"] * 0.9, rng.uniform(0.9, 1.3, len(p)), rng.normal(1.05, 0.08, len(p)), loose=1.5)
    if style == "bun":  # wound round and round, tucked in at the middle
        for lap, (much, lift) in enumerate(((70, 0.4), (70, 1.0))):
            way = unit(rng.normal(size=(much, 3)))
            way -= axis * np.minimum((way @ axis) + 0.35, 0)[:, None]
            slope = rng.normal(0.12, 0.1, (much, 1))
            locks(ball.onto(ball.centre + way * 0.03), np.full(much, lift), rng.integers(0, 6, much), 0.0075, np.ones(much), (0.82 + 0.18 * lap) * rng.normal(1, 0.05, much), on=ball, loose=0.5,
                  comb=lambda p: np.cross(axis, p - ball.centre) + axis * slope * 0.03, stand=0.0035, reach=0.075, steps=6)
    # Along the hairline short fine hairs begin one by one, so that it is no edge.
    p = scatter(count * 0.8, -0.05, 0.11)
    locks(p, rng.uniform(0.15, 0.5, len(p)), rng.integers(5, 7, len(p)), cut["wide"] * 0.8, rng.uniform(0.35, 0.6, len(p)), rng.normal(0.92, 0.08, len(p)), first=0.3, loose=1.6, steps=3)
    return tuple(np.concatenate(v) for v in out)
