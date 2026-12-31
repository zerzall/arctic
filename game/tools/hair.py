"""Tamsin's hair: long, parted in the middle, loose on her right and tucked behind her left ear; it falls over her
shoulders, part of it in front and the rest down her back.
A soft sheet lies against her head; over it lie locks in layers, each a narrow strip with a picture of single hairs."""
import numpy as np
from PIL import Image

RNG = np.random.default_rng(11)
STEPS = 46
ROWS = 80  # crosswise rows of a finished lock: between the steps it runs on in a smooth bend
LANES = 8  # strips in the picture: five full locks, two thin ones, and one of single hairs


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def wander(rows, count, knots, amount):
    """Slow random curves, one per column."""
    k = RNG.normal(0, amount, (knots + 1, count))
    x = np.linspace(0, knots - 1e-6, rows)
    i, f = x.astype(int), (x % 1)[:, None]
    f = f * f * (3 - 2 * f)
    return k[i] * (1 - f) + k[i + 1] * f


ROOTS = 0.0  # how unevenly the hairs of a lock begin at the parting, in lengths of the lock


def strand_picture(width=2048, height=2048, ragged=1.0):
    """Hairs side by side. They lie close in the middle of a lock and come apart at its edges and its end; `ragged`: how early the first of them end."""
    lane = width // LANES
    light, alpha = np.full((height, width), 0.5, np.float32), np.zeros((height, width), np.float32)
    v, x = np.linspace(0, 1, height)[:, None], np.arange(lane) + 0.5
    for strip in range(LANES):
        count, spread = (270, 0.98) if strip < 5 else (60, 0.95) if strip < 7 else (9, 0.8)
        # Close in the middle, thinner and finer towards the edges, so that a lock ends in single hairs and not in a line.
        at = np.sort(np.concatenate([RNG.uniform(-0.7, 0.7, count - count // 3), RNG.uniform(-1, 1, count // 3)])) * spread if strip < 5 else np.sort(RNG.uniform(-1, 1, count)) * spread
        order = RNG.permutation(count)
        far = np.abs(at)
        # Hairs that belong together share their light and their end.
        bands = 8 if strip < 5 else 3
        group = np.floor((at + 1) * bands).astype(int)
        tone = 0.5 + RNG.normal(0, 0.1, count) + RNG.normal(0, 0.075, group.max() + 1)[group]
        # Cut soft: fewer and fewer hairs reach the end, so that a lock thins out and never stops in a row of points.
        end = 0.99 - np.abs(RNG.normal(0, 0.05, count)) * ragged - RNG.uniform(0, 0.016, group.max() + 1)[group] - 0.025 * far ** 2 * (strip < 5)
        end -= (RNG.random(count) < 0.16) * RNG.uniform(0, 0.1, count) + (strip >= 5) * RNG.uniform(0, 0.16, count)
        start = np.abs(RNG.normal(0, 0.05, count)) if ragged > 1 else np.abs(np.random.default_rng(strip).normal(0, ROOTS, count)) - 0.012 if ROOTS else np.full(count, -1.0)  # short hair shows its roots too
        thick = RNG.uniform(1.2, 2.5, count) if strip < 7 else RNG.uniform(1.0, 1.6, count)
        thick *= 1 - 0.45 * smooth(far, 0.6, 0.95) * (strip < 5)
        drift = np.cumsum(wander(height, count, 7, 0.0016 if strip < 5 else 0.006), axis=0) / 24 * (1 + 2.5 * smooth(far, 0.6, 0.95)) + wander(height, 1, 4, 0.012) * (strip >= 5)
        pull = (group + 0.5) / bands - 1  # towards the end each group draws together
        path = at + drift + (pull - at) * (0.13 if strip < 5 else 0.2) * smooth(v, 0.55, 1.0)
        middle = (path * 0.5 + 0.5) * lane
        c, a = np.full((height, lane), 0.36, np.float32), np.zeros((height, lane), np.float32)
        for h in order:
            taper = 1 - 0.6 * smooth(v[:, 0], end[h] - 0.13, end[h])
            d = np.abs(x[None] - middle[:, h, None])
            on = np.clip(thick[h] * taper[:, None] + 0.5 - d, 0, 1) * np.clip((end[h] - v) / 0.012, 0, 1) * np.clip((v - start[h]) / 0.012, 0, 1)
            body = tone[h] * (1.1 - 0.28 * np.clip(d / (thick[h] + 0.5), 0, 1) ** 2)
            c, a = c * (1 - on) + body * on, np.maximum(a, on)
        light[:, strip * lane:(strip + 1) * lane], alpha[:, strip * lane:(strip + 1) * lane] = c, a
    alpha[:, ::lane] = 0
    alpha[:, lane - 1::lane] = 0
    # What lies between two hairs takes their colour, so that no dark seam shows round them from afar.
    for _ in range(3):
        side = [np.roll(light, k, axis=1) for k in (-1, 1)]
        w = [np.roll(alpha, k, axis=1) for k in (-1, 1)]
        total = w[0] + w[1] + 1e-3
        light = np.where(alpha > 0.5, light, (side[0] * w[0] + side[1] * w[1] + 0.5e-3) / total)
    ramp = np.array([[178, 151, 128], [208, 182, 158], [226, 203, 180], [243, 226, 208]], np.float32)
    rgb = np.stack([np.interp(light, [0.2, 0.42, 0.58, 0.85], ramp[:, i]) for i in range(3)], axis=-1)
    return Image.fromarray(np.dstack([np.clip(rgb, 0, 255), alpha * 255]).astype("u1"), "RGBA")


def sheet_picture(width=512, height=512):
    """The sheet beneath: fine even streaks, and an edge of short and long ends."""
    v = np.linspace(0, 1, height)[:, None]
    light = np.zeros((height, width), np.float32)
    for grain, amount in ((2, 0.3), (5, 0.4), (17, 0.3)):
        k = RNG.random((4, width // grain + 2))
        row, col = np.linspace(0, 2.999, height), np.linspace(0, k.shape[1] - 1.001, width)
        i, f, j, g = row.astype(int), (row % 1)[:, None], col.astype(int), col % 1
        line = k[i] * (1 - f) + k[i + 1] * f
        light += (line[:, j] * (1 - g) + line[:, j + 1] * g) * amount
    ends = 0.985 - np.repeat(RNG.random(width // 6 + 1), 6)[:width] * 0.05 - np.repeat(RNG.random(width // 2), 2) * 0.03
    ramp = np.array([[190, 163, 140], [214, 189, 166], [230, 208, 186]], np.float32)
    rgb = np.stack([np.interp(light, [0.25, 0.5, 0.75], ramp[:, i]) for i in range(3)], axis=-1)
    return Image.fromarray(np.dstack([rgb, np.clip((ends[None] - v) / 0.014, 0, 1) * 255]).astype("u1"), "RGBA")


# The cut, as five guide strands on one side of the parting: along the face, over the temple, over the ear,
# behind it, and down the back. Root to tip, in the source units (decimetres), measured from the reference pictures.
GUIDES = np.array([
    [(.004, 7.67, 1.19), (.25, 7.60, 1.255), (.455, 7.39, 1.275), (.575, 7.07, 1.25), (.625, 6.70, 1.18),
     (.655, 6.30, 1.10), (.65, 5.92, 1.02), (.63, 5.55, .97), (.60, 5.19, .95), (.555, 4.83, 1.01), (.50, 4.47, 1.06)],
    [(.002, 7.84, .93), (.29, 7.785, 1.01), (.545, 7.53, 1.02), (.70, 7.17, .96), (.785, 6.72, .88),
     (.835, 6.24, .80), (.84, 5.85, .76), (.82, 5.49, .74), (.79, 5.13, .77), (.745, 4.78, .90), (.69, 4.43, 1.0)],
    [(.0, 7.90, .52), (.37, 7.845, .53), (.65, 7.57, .47), (.79, 7.16, .37), (.85, 6.63, .30),
     (.885, 6.13, .20), (.88, 5.79, .06), (.85, 5.46, -.16), (.80, 5.14, -.42), (.74, 4.79, -.68), (.67, 4.44, -.80)],
    [(.0, 7.86, .12), (.32, 7.83, .02), (.56, 7.565, -.20), (.69, 7.11, -.36), (.745, 6.61, -.40),
     (.765, 6.12, -.39), (.75, 5.78, -.42), (.71, 5.42, -.51), (.66, 5.08, -.66), (.61, 4.72, -.75), (.56, 4.36, -.81)],
    [(.0, 7.76, -.12), (.035, 7.75, -.31), (.04, 7.46, -.53), (.035, 7.06, -.62), (.025, 6.60, -.64),
     (.01, 6.10, -.60), (-.01, 5.78, -.58), (-.03, 5.42, -.59), (-.05, 5.07, -.63), (-.06, 4.72, -.68), (-.07, 4.36, -.74)],
])
# Tamsin's own first strand on either side: it hangs like a curtain, in an arch from the parting over her temple and the outer end of her brow,
# past the corner of her eye and down over the edge of her cheek, and lies close about her jaw. And what is tucked behind her ear once the first of it falls free.
CURTAIN = np.array([(.004, 7.65, 1.21), (.245, 7.565, 1.265), (.398, 7.335, 1.255), (.495, 7.01, 1.205), (.585, 6.64, 1.145),
                    (.532, 6.25, 1.085), (.455, 5.87, 1.0), (.445, 5.51, .965), (.47, 5.17, .965), (.495, 4.82, 1.02), (.49, 4.47, 1.06)])
SWEPT = np.array([(.002, 7.82, 1.0), (.31, 7.71, 1.06), (.555, 7.41, .89), (.685, 7.135, .61), (.765, 7.07, .33),
                  (.775, 6.80, .10), (.765, 6.27, .05), (.80, 5.78, .18), (.80, 5.36, .44), (.74, 4.95, .70), (.67, 4.58, .87)])
# On her left (+x) the front of it is swept back over the temple and lies behind the ear; a little comes forward again below.
TUCKED = np.array([
    [(.004, 7.67, 1.19), (.31, 7.575, 1.235), (.575, 7.31, 1.08), (.72, 7.15, .76), (.785, 7.15, .39),
     (.775, 6.83, .09), (.765, 6.27, .05), (.80, 5.78, .18), (.80, 5.36, .44), (.74, 4.95, .70), (.67, 4.58, .87)],
    [(.002, 7.84, .93), (.31, 7.78, 1.00), (.58, 7.56, .93), (.75, 7.35, .65), (.805, 7.13, .24),
     (.79, 6.62, .00), (.80, 6.07, -.05), (.84, 5.66, .04), (.87, 5.28, .24), (.85, 4.93, .48), (.80, 4.57, .68)],
    [(.0, 7.90, .52), (.37, 7.845, .53), (.65, 7.57, .41), (.785, 7.20, .20), (.82, 6.74, -.01),
     (.815, 6.24, -.10), (.815, 5.86, -.18), (.79, 5.50, -.36), (.745, 5.16, -.58), (.69, 4.80, -.74), (.63, 4.44, -.82)],
    GUIDES[3], GUIDES[4],
])
WAVE = 1.0  # how much the locks wind
CROWN = 0.0  # how far it stands off her head, more than Tamsin's does
MANY = 1.0  # how many locks
BROW = 0.3  # how light the short hairs along her brow are where they grow
CLOTH = 0.0  # how much thicker than Tamsin's shirt it is what they lie on
LONG = 1.375  # how much longer than the bob it was first cut as; what happens near the head is told in lengths of that bob
HOLD = 0.0  # how much what falls in front keeps together and winds as one, with the sheet beneath it: 0 every lock for itself
FIT = None  # for another head than Tamsin's: how much larger it is, each way, and where it lies (metres)
FEW = False  # for the townspeople: everything on one picture, and fewer of the finest hairs
LOOSE = 0.0  # on her left, how much of it falls free before her ear instead of lying behind it (0..1 from the parting's front to its end)
CLOSE = 0.0  # how much closer to her skin the hair lies that begins right at her brow
EVEN = False  # whether the light runs on from one lock over the next: each point of a lock then knows by itself how far round her head it is
HAIRLINE = 0.0  # where the short hairs along her brow end, in lengths of the bob: 0 as far as the strand beside her face goes
PART = {1: (0.33, 0.12), -1: (0.375, 0.1)}  # at each shoulder it divides, before and behind: where, and how wide the gap is


def lengthen(guides, more):
    """The same cut, grown out by `more` knots, each a tenth of Tamsin's length: it falls on from where it ended."""
    x, y, z = guides[:, -1].T
    deep = np.where(z < 0, -0.84, z + 0.12)
    grown = [np.column_stack([x * (1 - 0.035 * k), y - 0.365 * k, z + (deep - z) * smooth(k, 0, 3)]) for k in range(1, more + 1)]
    return np.concatenate([guides, np.stack(grown, axis=1)], axis=1)


def trimmed(guides, share):
    """The same cut, shorter: only the first `share` of its length."""
    return bend(guides.transpose(1, 0, 2), np.linspace(0, share, guides.shape[1])).transpose(1, 0, 2)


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


def falls_free(f, side):
    """Whether this strand falls before her ear on the side where the rest lies behind it."""
    return side > 0 and LOOSE > 0 and f < LOOSE


def strand(f, t, side=-1, swept=False):
    """Points of the strand `f` of the way from the face to the back; side: 1 her left, -1 her right. `swept`: `f` counts from where the hair behind her ear begins."""
    if swept or side > 0 and LOOSE > 0 and not falls_free(f, side):
        f = f if swept else (f - LOOSE) / (1 - LOOSE)
    elif falls_free(f, side):
        side = -1
    guides, (at, gap) = TUCKED if side > 0 else GUIDES, PART[side]
    low = at + (1 if f > at else -1) * max(abs(f - at), gap)
    bob = np.asarray(t) * LONG / 1.375
    k = smooth(bob, 0.52, 0.72)[:, None]
    path = bend(bend(guides, np.array([f]))[0], t) * (1 - k) + bend(bend(guides, np.array([low]))[0], t) * k
    if f < at:  # what falls in front draws together, and ends in a soft point
        path = path + (bend(bend(guides, np.array([at * 0.42 - gap * 0.5]))[0], t) - path) * ((0.6 + 0.2 * HOLD) * smooth(bob, 0.62, 1.05))[:, None]
    return path


AXIS = np.array([0.0, 0.0, 0.25])


def outward(path):
    out = (path - AXIS) * [1, 0, 1]
    out /= np.maximum(np.linalg.norm(out, axis=1, keepdims=True), 1e-9)
    crown = smooth(path[:, 1], 7.0, 8.05)[:, None]
    out = out * (1 - crown) + np.array([0, 1, 0]) * crown
    return out / np.linalg.norm(out, axis=1, keepdims=True)


def placed(body, pos):
    """From the units the cut is measured in to metres on this body."""
    return body.to_metres(pos) if FIT is None else pos * FIT[0] + FIT[1]


def measured(body, pos):
    return (pos - body.to_metres(np.zeros((1, 3)))) * 10 if FIT is None else (pos - FIT[1]) / FIT[0]


def finer(a, rows):
    """The same course in more steps, smoothly bent between those it is given in."""
    at = np.linspace(0, len(a) - 1, rows + 1)
    i = np.minimum(at.astype(int), len(a) - 2)
    f = (at - i).reshape(-1, *[1] * (a.ndim - 1))
    b = np.concatenate([[2 * a[0] - a[1]], a, [2 * a[-1] - a[-2]]])
    p, q, u, v = b[i], b[i + 1], b[i + 2], b[i + 3]
    return 0.5 * (2 * q + (u - p) * f + (2 * p - 5 * q + 4 * u - v) * f ** 2 + (3 * q - p - 3 * u + v) * f ** 3)


class Strips:
    """Collects strips of hair into one mesh."""

    def __init__(self):
        self.pos, self.nrm, self.uv, self.tint, self.along, self.fall, self.tris = [], [], [], [], [], [], []
        self.over = []  # how far a strip counts as nearer to the eye, so that two that touch never swap places along their way: 1 not at all, 0.5 the most
        self.count = 0

    def add(self, pos, nrm, uv, tint, along, tris, over=0.0, fall=0.0):
        for into, what in zip((self.pos, self.nrm, self.uv, self.tint, self.along), (pos, nrm, uv, tint, along)):
            into.append(np.asarray(what, dtype=float))
        self.fall.append(np.broadcast_to(np.clip(fall, 0, 1), len(pos)))  # from her face (0) round to the middle of her back (1)
        self.tris.append(np.asarray(tris) + self.count)
        self.count += len(pos)
        self.over.append(np.full(len(pos), 1 - 0.5 * min(max(over, 0), 1)))

    def onto(self, hero, name, weights, material):
        unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=1, keepdims=True), 1e-9)
        tint, pos = np.concatenate(self.tint), np.concatenate(self.pos)
        # What lies on the shoulders stays with them when she turns her head.
        rests = 0.85 * smooth(-pos[:, 1], -5.8, -4.95)[:, None]
        hero.add(name, placed(hero.body, pos), unit(np.concatenate(self.nrm)), np.concatenate(self.uv),
                 weights[0] * (1 - rests) + weights[1] * rests, np.concatenate(self.tris), material,
                 tint, along=np.column_stack([unit(np.concatenate(self.along)) * np.concatenate(self.over)[:, None], np.concatenate(self.fall)]))


def make_hair(hero):
    names, body = hero.body.names, hero.body
    weights = np.zeros((2, len(names)))
    weights[0, names.index("head")] = weights[1, names.index("upperChest")] = 1
    fine = np.linspace(0, 1, 2001)  # closer together over the crown and past the ear, where they bend most
    bob = fine * LONG / 1.375
    dense = np.cumsum(1 + 2.6 * np.exp(-(bob / 0.09) ** 2) + 1.7 * np.exp(-((bob - 0.27) / 0.1) ** 2) + 0.5 * np.exp(-((bob - 0.6) / 0.12) ** 2))
    s = np.interp(np.linspace(0, 1, STEPS + 1), (dense - dense[0]) / (dense[-1] - dense[0]), fine)
    mine = body.used & (body.share("head") > 0.9)
    skin, skin_n = measured(body, body.pos[mine]), body.normals[mine]
    away = np.abs(skin[:, 0]) < 0.72  # without the ears
    skin, skin_n = skin[away], skin_n[away]
    r = s * LONG
    below = body.used & (body.share("head") < 0.5)
    trunk = measured(body, body.pos[below])
    reached = (trunk[:, 1] > 4.0 - 4 * max(LONG - 1.375, 0)) & (np.abs(trunk[:, 0]) < 1.5)
    trunk, trunk_n = trunk[reached], body.normals[below][reached]

    def clear(path, room):
        """Lie on her shirt, not in it."""
        for round_ in range(4):
            near = ((path[:, None] - trunk[None]) ** 2).sum(-1).argmin(1)
            gap = ((path - trunk[near]) * trunk_n[near]).sum(1)
            push = trunk_n[near] * (np.clip(room + CLOTH - gap, 0, 0.6) * smooth(-path[:, 1], -6.0, -5.7))[:, None]
            for _ in range(8 - 2 * round_):
                push[1:-1] = (push[:-2] + 2 * push[1:-1] + push[2:]) / 4
                push[-1] = (push[-1] + push[-2]) / 2
            path = path + push
        for _ in range(12):  # where it meets the shoulder it lies over it in a bow
            even = path.copy()
            even[1:-1] = (path[:-2] + 2 * path[1:-1] + path[2:]) / 4
            path = path + (even - path) * smooth(r, 0.36, 0.5)[:, None]
        return path

    def settle(path, lift, f=1.0):
        """Grow out of the scalp, and from there on lie clear of it: the less, the nearer to her face (`f`)."""
        near = ((path[:, None] - skin[None]) ** 2).sum(-1).argmin(1)
        gap = ((path - skin[near]) * skin_n[near]).sum(1)
        want = 0.062 + 0.018 * smooth(r, 0.0, 0.11) + (lift + CROWN) * smooth(r, 0.0, 0.24)  # no deep furrow at the parting
        want *= 1 - CLOSE * (1 - smooth(f, 0.0, 0.17))
        onto = skin_n[near] * ((want - gap) * np.where(want > gap, 1 - smooth(r, 0.35, 0.5), 1 - smooth(r, 0.03, 0.2)))[:, None]
        for _ in range(4):  # evenly, for the points of the skin beneath jump from one to the next
            onto[1:-1] = (onto[:-2] + 2 * onto[1:-1] + onto[2:]) / 4
        path = path + onto
        # Her skull is level on top; the hair stands up over it, highest in the middle, so that the crown is round.
        x, y, z = path.T
        path[:, 1] += (0.07 if FEW else 0.18) * np.exp(-(x / 0.43) ** 2) * smooth(y, 7.3, 7.75) * smooth(z, -0.8, -0.1) * (1 - 0.8 * smooth(z, 0.5, 1.25))
        return path

    def roots(path, f):
        """Darker at the parting than a few centimetres away; least so beside the face."""
        far = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))])
        reach = 0.68 - 0.16 * (1 - smooth(f, 0.0, 0.1))
        k = (1 - smooth(far, 0.0, reach)) * (0.86 + 0.14 * smooth(f, 0, 0.12))
        return 1 - k[:, None] * np.array([0.42, 0.42, 0.41])

    def broad(f, side):
        """Wide sections, a little lighter and darker, that run through all the layers."""
        return 1 + 0.05 * np.sin(f * 23 + 2 * side) + 0.045 * np.sin(f * 51 + side) + 0.03 * np.sin(f * 97 + 3 * side)

    def beside_her(f, side):
        """How much this strand belongs to what frames her face: it keeps close about her jaw, and winds only below it."""
        return (1 - smooth(f, 0.1, 0.24)) * (side < 0 or falls_free(f, side)) if CLOSE else 0.0

    def about_jaw(far):
        return smooth(far, 0.42, 0.64) * (1 - smooth(far, 0.9, 1.25))

    def drawn(f, t, side):
        """Where it runs there: close behind the first of it."""
        return strand(min(f, 0) + max(f, 0) * 0.4, t, side)

    def winding(path, way, far, much=1.0, near=0.0):
        """The one long wave that all of the hair in front of a shoulder shares."""
        out, down = outward(path), np.gradient(path, axis=0)
        across = np.cross(down, out)
        across /= np.maximum(np.linalg.norm(across, axis=1, keepdims=True), 1e-9)
        phase, loose = 0.5 + 1.3 * way, smooth(far, 0.3 + 0.42 * near, 0.9 + 0.35 * near) * much
        return out * (0.105 * WAVE * loose * np.sin(far * (10 - 1.6 * (WAVE - 1)) + phase))[:, None] + across * (0.15 * WAVE * loose * np.sin(far * (9 - 1.6 * (WAVE - 1)) + phase * 1.7))[:, None]

    # -- the sheet beneath: one a side
    sheet, columns, row = Strips(), 44, STEPS + 1
    for side in (-1, 1):
        mirror, pos, nrm, uv, tint, along, tris = np.array([side, 1, 1]), [], [], [], [], [], []
        for c, f in enumerate(np.linspace(-0.035, 1.06, columns)):
            edge = 1 - smooth(f, 0.0, 0.09)  # beside her face it lies close under the locks, so that no skin shows between them
            first = f - LOOSE if side > 0 and LOOSE > 0 and not falls_free(f, side) else 1  # the first of what lies behind her ear
            edge = max(edge, 1 - smooth(first, 0.0, 0.09))
            ends = 0.905 - 0.1 * (f < PART[side][0]) * (1 - 0.9 * HOLD)
            path, near = strand(f, s * ends, side), beside_her(f, side)
            if near:
                path = path + (drawn(f, s * ends, side) - path) * (near * about_jaw(r * ends))[:, None]
            path = settle(path, -0.045 + (0 if CLOSE else 0.07) * edge, max(min(f, first), 0))
            if HOLD and f < PART[side][0]:
                path = path + winding(path, side, r * ends, HOLD, near)
            path = clear(path, 0.13)
            out = outward(path)
            path[0, 0] = 0.0  # the two sides meet; what shows of her scalp there is drawn on it (heroine.js)
            path = path - out * ((1 - edge) * 0.05 * smooth(r, 0.1, 0.4) * (1 - smooth(r, 0.7, 0.9)))[:, None]
            shade = roots(path, f) * (0.86 - 0.14 * smooth(r, 0.12, 0.4))[:, None] * broad(f, side)
            # How close its hairs lie: it thins out towards its end, and beside the gap over each shoulder (heroine.js lets single hairs go).
            close = (1 - 0.8 * smooth(s, 0.78, 1.0)) * (1 - (1 - smooth(abs(f - PART[side][0]), 0.0, 0.075)) * smooth(s * LONG / 1.375, 0.52 - 0.24 * HOLD, 0.72 - 0.26 * HOLD))
            begins = smooth(f, -0.05, -0.01)
            bare = (1 - begins * smooth(first, -0.02, 0.03)) * (1 - smooth(r, 0.3, 0.42))
            if CLOSE:  # close to her skin the locks themselves make the edge; the sheet comes up behind them only down by her jaw
                front = np.interp(r, [0.36, 0.8], [0.05, -0.02])
                bare = 1 - smooth(f - front, -0.045, 0.03) * (1 - (1 - smooth(first, -0.02, 0.03)) * (1 - smooth(r, 0.3, 0.42)))
            pos.append(path * mirror), nrm.append(out * mirror), tint.append(np.column_stack([shade, (1 - bare) * close])), along.append(np.gradient(path, axis=0) * mirror)
            uv.append(np.column_stack([np.full(row, c / (columns - 1)), s]))
        spread = np.linspace(-0.035, 1.06, columns)
        for c in range(columns - 1):
            for k in range(STEPS):
                if s[k] * LONG / 1.375 > 0.72 - 0.26 * HOLD and (spread[c] > PART[side][0]) != (spread[c + 1] > PART[side][0]):
                    continue  # it comes apart over the shoulder
                if s[k] * LONG / 1.375 > 0.1 and falls_free(spread[c], side) != falls_free(spread[c + 1], side):
                    continue  # and on her left before the ear
                a, d = c * row + k, (c + 1) * row + k
                tris += [(a, d, a + 1), (d, d + 1, a + 1)] if side < 0 else [(a, a + 1, d), (d, a + 1, d + 1)]
        sheet.add(*(np.concatenate(v) for v in (pos, nrm, uv, tint, along)), tris, 0.0, np.repeat(spread, row))
    locks = Strips()
    if FEW:
        across, down = np.concatenate(sheet.uv).T
        locks.add(np.concatenate(sheet.pos), np.concatenate(sheet.nrm), np.column_stack([(1.06 + 0.88 * np.abs(across * 14 % 2 - 1)) / LANES, 0.12 + 0.8 * down]), np.concatenate(sheet.tint) * [0.8, 0.8, 0.8, 1], np.concatenate(sheet.along),
                  np.concatenate(sheet.tris), 0.0, np.concatenate(sheet.fall))
    else:
        sheet.onto(hero, "hair-under", weights, hero.glb.material("hair-under", hero.texture(sheet_picture(), "PNG", "hairU"),
                                                                 alpha="MASK", cutoff=0.4, roughness=0.75, double=True))

    # -- the locks
    # Hair falls in bunches: each has its own bend, its own length, and turns in or out at the end as it likes.
    own = np.random.default_rng(23)
    bunches = {(side, k): (own.normal(0, 0.8), own.uniform(0.6, 1.5), own.normal(0, 0.017), own.uniform(-0.062, 0.03)) for side in (-1, 1) for k in range(-1, 17)}

    foremost = []

    def lock(over, side, f, lift, width, lane, level, longer=0.0, wave=1.0, turn=0.0, gather=1.0, swept=True, flat_=False):
        # Layered: the pieces beside her face are the shortest; towards the ends the locks gather in twos and threes.
        if lane < 5:
            least = width / 1.2 - 0.03  # none stands out past the edge beside her face
            if CLOSE and f < least:  # nor do they all end in one line there, or the same gaps would show through all of them
                foremost.append(f)
                least += 0.013 * (len(foremost) * 0.618 % 1)
            f = max(f, least)
        bunch, way = int(np.floor(np.clip(f, 0, 1) * 15 + 0.3 * side)), side if swept else -1
        sway, much, length, flick = bunches[side, bunch]
        longer = longer + length + 0.022 - 0.012 * (1 - smooth(f, 0.02, 0.16))
        t = s * (1 + longer)
        path = strand(f, t, way)
        centre = (bunch + 0.5 - 0.3 * side) / 15
        if falls_free(f, way) != falls_free(centre, way):  # it keeps to its own side of her ear
            centre = LOOSE - 0.01 if falls_free(f, way) else LOOSE + 0.01
        path = path + (strand(centre, t, way) - path) * (0.17 * gather * smooth(r, 0.4, 1.2))[:, None]
        near = beside_her(f, way)
        if near:
            path = path + (drawn(f, t, way) - path) * (near * about_jaw(r))[:, None]
        path[:, 0] += RNG.normal(0, 0.012) * (1 - smooth(r, 0, 0.06))
        path = settle(path, lift, f if side < 0 or falls_free(f, side) else f - LOOSE)
        out, down = outward(path), np.gradient(path, axis=0)
        across = np.cross(down, out)
        across /= np.maximum(np.linalg.norm(across, axis=1, keepdims=True), 1e-9)
        phase, loose = 5 * f + 1.3 * side + sway + RNG.normal(0, 0.12), smooth(r, 0.3 + 0.42 * near, 0.9 + 0.35 * near)
        if HOLD and f < PART[way][0]:
            path, much = path + winding(path, way, r, HOLD, near), much * (1 - 0.8 * HOLD)
        off = lift * smooth(r, 0.3, 0.6) + 0.105 * WAVE * much * wave * loose * np.sin(r * (10 - 1.6 * (WAVE - 1)) + phase) + 0.035 * loose + flick * smooth(s, 0.8, 1.0)
        path = path + out * off[:, None] + across * ((0.15 * WAVE * much * np.sin(r * (9 - 1.6 * (WAVE - 1)) + phase * 1.7) + turn) * wave * loose)[:, None]
        path = clear(path, 0.15 + 1.6 * lift)
        rows, down_, far = STEPS, s, r
        if not FEW:
            rows = max(ROWS, STEPS)
            path, out, across, down_ = (finer(a, rows) for a in (path, out, across, s))
            far = down_ * LONG
        half = width * (0.9 + 0.1 * smooth(down_, 0, 0.25)) * (1 - 0.12 * smooth(down_, 0.75, 1.0))
        shade = roots(path, f) * level * broad(f, side)
        edge = np.array([-1.0, 1.0] if flat_ or lane > 4 else [-1.0, 0.0, 1.0])[None, :, None]  # what lies deep down or is thin needs no ridge
        n = edge.shape[1]
        pos = path[:, None] + (across * half[:, None])[:, None] * edge + (out * half[:, None])[:, None] * (1 - np.abs(edge)) * 0.2
        nrm = out[:, None] + across[:, None] * edge * 0.12
        mirror, flat = np.array([side, 1, 1]), lambda a: np.broadcast_to(a, (rows + 1, n, 3)).reshape(-1, 3)
        uv = np.stack([np.broadcast_to((lane + 0.5 + 0.49 * edge[..., 0] * RNG.choice([-1, 1])) / LANES, (rows + 1, n)),
                       np.broadcast_to(down_[:, None], (rows + 1, n))], axis=-1).reshape(-1, 2)
        tris = [t for k in range(rows) for a in range(k * n, k * n + n - 1) for t in ((a, a + 1, a + n), (a + 1, a + n + 1, a + n))]
        tris = tris if side > 0 else [(x, z, y) for x, y, z in tris]
        # Thin pieces are drawn only softly (heroine.js), and come in once they are clear of the parting.
        full = np.full(rows + 1, 1.0) if lane < 5 else 0.49 * smooth(far, 0.12, 0.34)
        colour = np.repeat(np.column_stack([np.clip(shade, 0, 1.3), full]), n, axis=0)
        round_ = np.broadcast_to(f - edge[..., 0] * half[:, None] / 2, (rows + 1, n)).reshape(-1) if EVEN else f
        locks.add(flat(pos) * mirror, flat(nrm) * mirror, uv, colour, flat(np.gradient(path, axis=0)[:, None]) * mirror, tris, over, round_)

    def tone(level):
        return level * (1 + RNG.normal(0, 0.03)) * (1 + np.array([0.01, 0, -0.022]) * RNG.normal(0, 1))

    for layer, (count, lift, level, wide, last) in enumerate(((34, 0.0, 0.88, 0.105, 0.985), (44, 0.022, 0.95, 0.085, 1.005), (56, 0.044, 1.0, 0.07, 1.03))):  # the lower ones stop short of the middle of the back, or they would come out on top there
        count = round(count * MANY)
        for side in (-1, 1):
            for i in range(count):
                f = 0.01 + (i + RNG.uniform(0, 1)) / count * last
                lock(0.06 + (layer + i * 0.382 % 1) * 0.19, side, f, lift + 0.012 * (i * 0.382 % 1), wide * RNG.uniform(0.8, 1.25), RNG.integers(0, 5),
                     tone(level), RNG.normal(-0.004, 0.018), RNG.uniform(0.85, 1.15), flat_=not (layer or FEW))
        for side in (-1, 1):  # and down the middle of her back, where the two sides meet
            for i in range(3):
                lock(0.05 + layer * 0.19, side, 0.955 + 0.045 * i, lift + 0.004 * i, wide * 1.15, RNG.integers(0, 5), tone(level), RNG.normal(-0.002, 0.01), 0.5, 0.0, 0.0)
    for side in (-1, 1):
        for i in range(10):  # brighter pieces that frame the face
            lock(0.64 + 0.01 * i, side, 0.0 + 0.07 * (i * 0.618 % 1), 0.046 + 0.003 * i, RNG.uniform(0.045, 0.07),
                 RNG.integers(0, 6), tone(1.08), RNG.normal(-0.006, 0.012), 0.9)
        for i in range(34 // (1 + 2 * FEW)):  # thin pieces over the rest
            lock(0.75 + 0.003 * i, side, RNG.uniform(0.07 if side < 0 or LOOSE else 0.2, 1.0), 0.06 + 0.0008 * i, RNG.uniform(0.04, 0.075), RNG.integers(5, 7), tone(1.04),
                 RNG.normal(0.0, 0.016), RNG.uniform(1.0, 1.7), RNG.normal(0, 0.02))
        for i in range(22 // (1 + 2 * FEW)):  # and single hairs that stand off
            lock(0.87 + 0.005 * i, side, RNG.uniform(0.2 if side < 0 else 0.24, 1.0), 0.068 + 0.0022 * i, RNG.uniform(0.05, 0.1), 7, tone(1.08),
                 RNG.normal(0.004, 0.03), RNG.uniform(0.8, 1.5), RNG.normal(0, 0.07), 0.3)
    # -- the hairline: short fine hairs that come out of her brow and temples and lie back over the rest, so that it does not begin in an edge
    def at(path, t):
        return np.column_stack([np.interp(t, r, path[:, k]) for k in range(3)])

    fine, many = np.random.default_rng(57), 5 if FEW else 9
    u = np.linspace(0, 1, many)
    for side in (-1, 1):
        mirror, brow = np.array([side, 1, 1]), settle(strand(-0.03, s, side), 0.0, 0.0)
        above = 0.05 if not CLOSE else -0.015  # they go in under the locks
        insides = [(p, roots(p, f)) for f, p in ((f, settle(strand(f, s, side), above, f)) for f in (0.03, 0.055, 0.08))]
        short = 56 if FEW else 170
        behind = short // 2 if side > 0 and LOOSE > 0 else 0  # and along what is swept back over her temple
        if behind:
            ear = settle(strand(-0.03, s, side, True), 0.0, 0.0), [(p, roots(p, f)) for f, p in ((f, settle(strand(f, s, side, True), above, f)) for f in (0.03, 0.055, 0.08))]
        for i in range(short + behind):
            start, (inside, dark) = 0.004 + (HAIRLINE or 0.36) * ((i + fine.uniform(0, 1)) / short), insides[i % 3]
            if i >= short:
                start, brow, (inside, dark) = 0.16 + 0.2 * ((i - short + fine.uniform(0, 1)) / behind), ear[0], ear[1][i % 3]
            root, ahead = at(brow, [start])[0], at(brow, [start + 0.02])[0]
            back = at(inside, [start])[0] - root
            back, down = back / np.linalg.norm(back), (ahead - root) / np.linalg.norm(ahead - root)
            here = root - back * ((0.1 if FEW else 0.03) * fine.uniform(0, 1) ** 1.8 - 0.012)
            free = here + np.outer(u, back * 0.24 + down * fine.uniform(0.12, 0.34))
            joined = at(inside, start + 0.012 + u * fine.uniform(0.1, 0.17))
            path = free + (joined - free) * smooth(u, 0.1, 0.9)[:, None]
            near = ((path[:, None] - skin[None]) ** 2).sum(-1).argmin(1)
            gap = ((path - skin[near]) * skin_n[near]).sum(1)
            onto = skin_n[near] * ((0.012 + 0.11 * smooth(u, 0.05, 0.6) - gap) * (1 - smooth(u, 0.45, 0.85)))[:, None]
            for _ in range(3):
                onto[1:-1] = (onto[:-2] + 2 * onto[1:-1] + onto[2:]) / 4
            path = path + onto
            out, run = outward(path), np.gradient(path, axis=0)
            across = np.cross(run, out)
            across /= np.maximum(np.linalg.norm(across, axis=1, keepdims=True), 1e-9)
            half, lane, edge = fine.uniform(0.026, 0.048) * (0.9 + 0.4 * u), (i % 5, 7, 5, 7, 6)[i % 5], np.array([-1.0, 0.0, 1.0])[None, :, None]
            pos = path[:, None] + across[:, None] * edge * half[:, None, None]
            flat = lambda a: np.broadcast_to(a, (many, 3, 3)).reshape(-1, 3)
            run_ = 0.4 * u if FEW else 0.07 * u + 0.12 * (i * 0.618 % 1)  # a short piece of a long picture, or the hairs would run together
            uv = np.stack([np.broadcast_to((lane + 0.5 + 0.49 * edge[..., 0]) / LANES, (many, 3)), np.broadcast_to((0.08 + run_)[:, None], (many, 3))], axis=-1).reshape(-1, 2)
            tris = [(a, a + 1, a + 3) for k in range(many - 1) for a in (k * 3, k * 3 + 1)] + [(a + 1, a + 4, a + 3) for k in range(many - 1) for a in (k * 3, k * 3 + 1)]
            tris = tris if side > 0 else [(x, z, y) for x, y, z in tris]
            shade = at(dark, start + 0.15 * u) * (BROW + (0.65 - BROW) * u)[:, None]
            colour = np.repeat(np.column_stack([shade, (0.3 if i % 5 == 0 else 0.49) * fine.uniform(0.7, 1) * smooth(u, -0.02, 0.45) * (1 - (smooth(u, 0.35, 0.8) if CLOSE else smooth(u, 0.6, 1.0)))]), 3, axis=0)
            locks.add(flat(pos) * mirror, flat(out[:, None]) * mirror, uv, colour, flat(run[:, None]) * mirror, tris, 0.99, 0.02)
    locks.onto(hero, "hair", weights, hero.glb.material("hair", hero.texture(strand_picture(1024, 1024) if FEW else strand_picture(), "PNG", "bob" if FEW else "hair"),
                                                        alpha="MASK", cutoff=0.4 if FEW else 0.5, roughness=0.6, double=True))
