"""Tamsin's ears, sculpted: MakeHuman gives them a good outline and little within it.

What makes an ear look real is told here as lines drawn on it as seen from the side, in millimetres from its middle
(forwards, upwards), and how far each stands out or lies in: the rolled rim and the furrow beside it, the inner ridge
that forks towards the top with the small hollow between its arms, the deep bowl with the opening behind its flap,
the notch below it, and a round, soft lobe. Both ears are alike, mirrored.
"""
from concurrent.futures import ThreadPoolExecutor

import numpy as np

MIDDLE = np.array([0.04211, 1.50685])  # forwards, upwards: where the lines are measured from
HIGH = 0.93  # how much lower her ears are than the ones they were drawn for
# (how far it stands out, half its width, how far it reaches at either end before it fades, the line itself), all in mm
LINES = {
    "rim": (0.4, 2.0, (7.4, -4), (7.0, 2.6), (4.6, 7.9), (-2.1, 11.6), (-9.2, 9.2), (-13.6, 2.4), (-14.9, -5.6), (-13.2, -13.4), (-9.9, -21.2), (-6.6, -27.0)),
    "furrow": (-1.15, 1.6, (2.6, 4.6), (-2.4, 7.2), (-7.6, 5.6), (-11.0, 0.4), (-12.0, -6.2), (-11.0, -12.8), (-8.4, -18.6), (-5.6, -23.4)),
    "ridge": (0.95, 2.1, (1.6, -23.6), (-2.6, -21.0), (-6.4, -16.4), (-8.2, -10.6), (-8.1, -5.4), (-6.8, -1.0), (-5.2, 2.0)),
    "upper arm": (0.55, 1.9, (-7.2, -2.4), (-5.6, 1.4), (-3.4, 4.2)),
    "lower arm": (1.15, 1.6, (-7.6, -6.4), (-5.0, -4.7), (-1.8, -3.7), (1.4, -2.9), (4.4, -1.6)),
    "hollow": (-1.2, 1.9, (-3.6, 0.0), (-0.8, 1.6), (2.4, 2.6)),
    "foot of the rim": (0.8, 1.5, (-1.6, -11.4), (2.0, -10.4), (5.2, -8.0), (7.2, -4.4)),
    "opening": (-3.4, 2.5, (5.2, -14.6), (4.2, -15.8)),
    "bowl": (-0.9, 3.4, (-3.0, -14.8), (0.6, -18.0)),
    "upper bowl": (-0.8, 1.9, (-4.6, -8.8), (0.8, -7.9), (3.6, -6.7)),
    "flap": (1.3, 2.8, (10.4, -11.0), (9.7, -13.8), (10.2, -16.8)),
    "bump": (1.3, 2.1, (4.2, -23.8), (1.8, -23.6)),
    "notch": (-1.0, 1.5, (7.6, -21.0), (6.6, -23.6), (6.2, -25.2)),
    "lobe": (1.1, 5.6, (3.4, -31.0), (1.6, -30.4)),
}


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def curve(points, n=14):
    """A smooth line through the points."""
    p = np.array(points, dtype=float)
    if len(p) < 3:
        return p[0] + (p[-1] - p[0]) * np.linspace(0, 1, n)[:, None]
    p = np.concatenate([[2 * p[0] - p[1]], p, [2 * p[-1] - p[-2]]])
    t = np.linspace(0, 1, n, endpoint=False)[:, None]
    out = [0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3) for a, b, c, d in zip(p, p[1:], p[2:], p[3:])]
    return np.concatenate(out + [p[-2:-1]])


def beside(at, line):
    """How far each spot is from a line, and how far along it the nearest place lies (0..1)."""
    a, way = line[:-1], np.diff(line, axis=0)
    t = np.clip(((at[:, None] - a) * way).sum(-1) / np.maximum((way ** 2).sum(-1), 1e-12), 0, 1)
    far = np.linalg.norm(at[:, None] - a - way * t[..., None], axis=-1)
    k = far.argmin(1)
    return far[np.arange(len(at)), k], (k + t[np.arange(len(at)), k]) / len(way)


def within(at):
    """1 on the ear as seen from the side, 0 a few millimetres beside it."""
    x, y = at.T
    turn = np.radians(8)  # it leans back a little
    u, v = (x + 2.6) * np.cos(turn) + (y + 11) * np.sin(turn), -(x + 2.6) * np.sin(turn) + (y + 11) * np.cos(turn)
    r = (np.abs(u / 15.5) ** 2.4 + np.abs(v / 30.5) ** 2.4) ** (1 / 2.4)
    return 1 - smooth(r, 0.96, 1.16)


def seen(pos):
    return np.stack([pos[:, 2] - MIDDLE[0], (pos[:, 1] - MIDDLE[1]) / HIGH], axis=1) * 1000


def moved(pos, normals, tris=None):
    """Where the points of her ears go. With `tris` what was drawn there is softened a little, as skin lies over gristle."""
    out = np.array(pos, dtype=float)
    here = np.flatnonzero((np.abs(pos[:, 0]) > 0.058) & (np.abs(pos[:, 1] - MIDDLE[1] + 0.012) < 0.045) & (np.abs(pos[:, 2] - MIDDLE[0]) < 0.03))
    p, side = out[here], np.sign(out[here, 0])
    at, face = seen(p), normals[here, 0] * side
    on = within(at) * smooth(face, -0.3, 0.75)
    lift = np.zeros(len(p))
    for much, wide, *line in LINES.values():
        far, _ = beside(at, curve(line))
        lift += much * np.exp(-(far / wide) ** 2)
    p[:, 0] += side * lift * on * 0.001
    # The lobe hangs round and free: its hind and lower edge goes outwards, within the plane of the ear.
    way = at - [3.0, -30.5]
    far = np.maximum(np.linalg.norm(way, axis=1), 1e-6)
    way = way / far[:, None]
    much = 1.5 * smooth(far, 2.5, 7.5) * smooth(far, 14, 9) * smooth(way @ np.array([-0.62, -0.78]), 0.1, 0.9) * smooth(np.abs(p[:, 0]) * 1000, 64.2, 68.7)
    p[:, 2] += way[:, 0] * much * 0.001
    p[:, 1] += way[:, 1] * much * 0.001 * HIGH
    out[here] = p
    if tris is not None:
        much = np.zeros(len(pos))
        much[here] = on
        out = relaxed(out, tris, much)
    return out


def relaxed(out, tris, much, forth=(0.6, -0.3, 0.6, -0.3, 0.6, -0.3, 0.55, 0.4)):
    """Forth and a little back, so that bumps go and the shape stays; `much`: how far each point takes part."""
    place = np.unique(np.round(out * 1e6).astype(np.int64), axis=0, return_inverse=True)[1].ravel()  # one spot may be several points, where the picture is cut
    near = tris[(much[tris] > 0).any(axis=1)]
    ends = np.unique(np.sort(place[np.concatenate([near[:, [0, 1]], near[:, [1, 2]], near[:, [2, 0]]])], axis=1), axis=0)
    n = place.max() + 1
    count, p, k = np.bincount(place, minlength=n), np.zeros((n, 3)), np.zeros(n)
    np.add.at(p, place, out)
    np.maximum.at(k, place, much)
    p /= count[:, None]
    for much_ in forth:
        total, links = np.zeros((n, 3)), np.maximum(np.bincount(ends.ravel(), minlength=n), 1)
        np.add.at(total, ends[:, 0], p[ends[:, 1]])
        np.add.at(total, ends[:, 1], p[ends[:, 0]])
        p += (total / links[:, None] - p) * (much_ * k * (links > 1))[:, None]
    return np.where(much[:, None] > 0, p[place], out)


def facing(pos, tris, normals, much=None):
    """Which way the skin faces after it has moved: anew on the ears (or as far as `much` says), as before elsewhere."""
    place = np.unique(np.round(pos * 1e6).astype(np.int64), axis=0, return_inverse=True)[1].ravel()
    n, face = np.zeros((place.max() + 1, 3)), np.cross(pos[tris[:, 1]] - pos[tris[:, 0]], pos[tris[:, 2]] - pos[tris[:, 0]])
    for k in range(3):
        np.add.at(n, place[tris[:, k]], face)
    n = n[place]
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
    k = np.where(np.abs(pos[:, 0]) > 0.055, within(seen(pos)), 0) if much is None else much
    k = smooth(k[:, None], 0.0, 0.4)
    n = n * k + normals * (1 - k)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)


def finer(middle, way, long):
    """Which sides are split so that these lines find enough points."""
    at = seen(middle)
    return (long > 0.0015) & (np.abs(middle[:, 0]) > 0.0585) & (within(at) > 0.2) & (way[:, 0] * np.sign(middle[:, 0]) > -0.5)


def reached(pos, normals, tris, here, count=48, reach=0.017, close=1400, chunk=250):
    """How much light finds its way to the points `here`, 0..1: rays spread like the light that falls on a dull surface."""
    at = pos[here]
    box = ((pos > at.min(0) - reach) & (pos < at.max(0) + reach)).all(1)
    tri = pos[tris[box[tris].any(1)]].astype(np.float32)
    middle, out = tri.mean(1), np.zeros(len(here))

    def some(lo):
        p, n = at[lo:lo + chunk].astype(np.float32), normals[here[lo:lo + chunk]].astype(np.float32)
        far = ((p[:, None] - middle[None]) ** 2).sum(-1)
        t = tri[np.argpartition(far, min(close, len(tri) - 1), axis=1)[:, :close]]
        a, e1, e2 = t[:, :, 0], t[:, :, 1] - t[:, :, 0], t[:, :, 2] - t[:, :, 0]
        u = np.cross(n, np.where(np.abs(n[:, 1:2]) < 0.9, [[0.0, 1, 0]], [[1.0, 0, 0]]))
        u /= np.linalg.norm(u, axis=1, keepdims=True)
        v, begin = np.cross(n, u), (p + n * 0.00035)[:, None] - a
        q = np.cross(begin, e1)
        front = (e2 * q).sum(-1)
        for k in range(count):
            r, turn = np.sqrt((k + 0.5) / count), k * 2.39996
            way = (u * r * np.cos(turn) + v * r * np.sin(turn) + n * np.sqrt(1 - r * r))[:, None].astype(np.float32)
            h = np.cross(way, e2)
            det = (h * e1).sum(-1)
            det = np.where(np.abs(det) < 1e-13, 1e-13, det)
            x, y, far = (begin * h).sum(-1) / det, (q * way).sum(-1) / det, front / det
            hit = np.where((x >= 0) & (y >= 0) & (x + y <= 1) & (far > 0), far, reach).min(1)
            out[lo:lo + chunk] += np.clip(hit / reach, 0, 1)

    with ThreadPoolExecutor(4) as pool:
        list(pool.map(some, range(0, len(here), chunk)))
    return out / count


def shade(pos, normals, tris, tint, **how):
    """The colours of her ears and the skin right beside them: dark and warm in the folds, for light that gets there has gone through skin; the rim and the lobe a little rosy."""
    out, at = np.array(tint, dtype=float), seen(pos)
    x, y = at.T
    r = (np.abs((x + 3) / 25) ** 2.4 + np.abs((y + 11) / 39) ** 2.4) ** (1 / 2.4)  # farther out than the ear itself: it throws shade on her head
    k = (1 - smooth(r, 0.78, 1.0)) * smooth(np.abs(pos[:, 0]) * 1000, 52, 58)
    left = np.flatnonzero((k > 0) & (pos[:, 0] > 0))
    much = np.ones(len(pos))
    much[left] = reached(pos, normals, tris, left, **how)
    right = np.flatnonzero((k > 0) & (pos[:, 0] < 0))
    for lo in range(0, len(right), 500):  # both alike
        some = right[lo:lo + 500]
        much[some] = much[left[((pos[some, None] * [-1, 1, 1] - pos[None, left]) ** 2).sum(-1).argmin(1)]]
    much = 1 - (1 - np.clip(much * 1.06, 0.05, 1)) * (0.5 + 0.5 * within(at))  # beside the ear it is only a breath of shade
    much = much[:, None] ** np.array([0.66, 1.06, 1.16])
    edge = np.exp(-(beside(at, curve(LINES["rim"][2:]))[0] / 2.6) ** 2) + np.exp(-(np.linalg.norm(at - [2.4, -32.5], axis=1) / 6.5) ** 2)
    much *= 1 - (np.clip(edge, 0, 1) * within(at))[:, None] * [0.0, 0.085, 0.075]
    return out * (1 - k[:, None]) + much * k[:, None]
