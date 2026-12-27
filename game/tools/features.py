"""Tamsin's nose and lids, sculpted: MakeHuman gives them their size and place, but wings that are thin tents and hollow lids.

Hers, measured in the pictures she was made after: round, full wings with a soft crease behind them, small nostrils whose
rim hides them from in front, a broad, soft tip; and full skin between her brows and the fold of her lids.
All in millimetres: sideways, height above 1.4 m, forwards.
"""
import numpy as np

from ears import beside, curve, facing, relaxed, smooth

TIP = ((0.0, 86.2, 146.0), (9.9, 8.9, 10.4), 0.05)  # the ball her tip lies over: its middle, its size each way, how softly it runs into what is round it
# Each wing swells: as seen from the side (forwards, upwards) its middle, how far it reaches each way, how much it leans, how high it stands.
WING = ((137.4, 79.4), (5.4, 5.0), 14, 1.5)
# The crease round it: how deep, half its width; beside her cheek as seen from in front (sideways, upwards), above it as seen from the side (forwards, upwards).
CREASE = (0.5, 1.7, ((15.6, 72.6), (17.0, 75.6), (17.5, 79.4), (16.8, 83.2), (14.8, 86.2)), ((131.6, 82.0), (134.4, 85.0), (138.4, 86.6), (142.6, 86.8), (147.0, 85.4)))
FOLD = ((16.0, 118.1), (18.3, 120.4), (20.5, 121.7), (23.0, 122.7), (25.4, 123.4), (28.0, 123.7), (32.6, 123.6), (35.0, 123.1), (37.7, 122.2), (40.4, 120.9), (43.0, 119.2), (46.0, 117.0))  # where the fold of her upper lids runs
LID = (0.9, 0.3, (-1.0, 5.5), (127.0, 137.0))  # above it: how much fuller, how deep the fold itself; from where to where this grows (above the fold), and where it ends
UNDER = (0.6, (65.5, 72.5), (88.5, 76.0), (12.5, 25.0), (114.0, 124.0))  # the underside of her nose lies a little higher: how much; between which heights this grows and ends, how far sideways it goes, how far forwards it begins
HANGS = ((0, 183), (11, 181.5), (20, 178), (28, 170), (34, 163), (41, 150), (44, 140), (47, 130), (49, 120), (52, 108), (55, 93), (57.5, 81), (57, 70), (54, 56), (49, 41), (45, 25), (44, 10), (46, -8), (50, -30), (53, -60))  # the edge of her hair where it hangs before her face
RIM = ((7.8, 146.5), (3.6, 5.0), 1.5)  # the rim before each nostril comes down: its middle (sideways, forwards), how far round it, how much


def form(p, n, middle, size, soft):
    """Points that lie within a round form and face outwards go to its surface; those near it follow a little."""
    way = (p - middle) / size
    r = np.maximum(np.linalg.norm(way, axis=1), 1e-6)
    out = (p - middle) * ((1 + soft * np.logaddexp(0, (r - 1) / soft)) / r)[:, None]
    face = way / size
    out_ = (n * face).sum(axis=1) / np.maximum(np.linalg.norm(face, axis=1), 1e-9)
    return out + middle, smooth(out_, -0.05, 0.45)


def lidded(out, pos, normals, tris):
    """Where the points between her brows and the folds of her lids go, and which way her skin faces there."""
    mm = np.column_stack([np.abs(pos[:, 0]), pos[:, 1] - 1.4, pos[:, 2]]) * 1000
    here = np.flatnonzero((mm[:, 0] > 9) & (mm[:, 0] < 58) & (mm[:, 1] > 112) & (mm[:, 1] < 140) & (mm[:, 2] > 98) & (normals[:, 2] > 0.05))
    p, k = mm[here], np.zeros(len(pos))
    much, deep, (lo, hi), (end, gone) = LID
    x, y = p[:, 0], p[:, 1]
    fold = np.interp(x, *np.transpose(FOLD))
    wide = smooth(x, 10, 20) * smooth(x, 54, 38)
    full = smooth(y - fold, lo, hi) * smooth(y, gone, end) * wide
    line = np.exp(-((y - fold) / 0.8) ** 2) * smooth(x, 15, 20) * smooth(x, 44, 36)
    out[here, 2] += (much * full - deep * line) * 0.001
    k[here] = np.maximum(full, line) * 0.8
    return relaxed(out, tris, k, (0.5, -0.2)), k


def moved(pos, normals, tris):
    """Where the points of her nose and lids go, and which way her skin faces there."""
    out = np.array(pos, dtype=float)
    mm = np.column_stack([np.abs(pos[:, 0]), pos[:, 1] - 1.4, pos[:, 2]]) * 1000
    here = np.flatnonzero((mm[:, 0] < 26) & (mm[:, 1] > 62) & (mm[:, 1] < 122) & (mm[:, 2] > 116))
    p, side = mm[here], np.where(pos[here, 0] < 0, -1.0, 1.0)
    n = normals[here] * np.column_stack([side, np.ones_like(side), np.ones_like(side)])
    to, k = form(p, n, *(np.array(v) for v in TIP))
    q = p + (to - p) * k[:, None]
    # The wings.
    (mz, my), (wz, wy), lean, high = WING
    a = np.radians(lean)
    u, v = (p[:, 2] - mz) * np.cos(a) + (p[:, 1] - my) * np.sin(a), (p[:, 1] - my) * np.cos(a) - (p[:, 2] - mz) * np.sin(a)
    wing = np.exp(-np.abs(u / wz) ** 2.4 - np.abs(v / wy) ** 2.4) * smooth(n[:, 0], -0.1, 0.35) * smooth(p[:, 0], 6.5, 10.5) * (1 - smooth(p[:, 0], 16.0, 18.5))
    q += wing[:, None] * high * np.array([0.97, 0.0, -0.1])
    # The crease round them.
    deep, wide, cheek, above = CREASE
    far, along = beside(p[:, :2], curve(cheek))
    k = np.exp(-(far / np.where(p[:, 0] > np.interp(p[:, 1], *np.transpose(cheek)[::-1]), wide * 1.9, wide)) ** 2) * smooth(along, 0.0, 0.25) * smooth(along, 1.0, 0.75) * (1 - smooth(p[:, 2], 134.5, 138.5)) * smooth(n[:, 2], -0.4, 0.2)
    q -= (deep * k)[:, None] * np.array([0.25, 0.0, 1.0])
    far, along = beside(p[:, [2, 1]], curve(above))
    k = np.exp(-(far / np.where(p[:, 1] > np.interp(p[:, 2], *np.transpose(above)), wide * 1.8, wide)) ** 2) * smooth(along, 0.0, 0.3) * smooth(along, 1.0, 0.5) * smooth(n[:, 0], 0.1, 0.5) * smooth(p[:, 0], 8, 10.5)
    q -= n * (0.75 * deep * k)[:, None]
    (mx, mz), (wx, wz), much = RIM
    k = np.exp(-((p[:, 0] - mx) / wx) ** 2 - ((p[:, 2] - mz) / wz) ** 2) * (1 - smooth(p[:, 1], 79.5, 87.5)) * smooth(p[:, 1], 75, 78.5) * smooth(np.maximum(n[:, 2], np.maximum(n[:, 0], -n[:, 1])), 0.0, 0.5)
    q[:, 1] -= much * k
    # Where each wing ends on her lip it is round, not a point.
    k = smooth(p[:, 1], 77.5, 74.0) * smooth(p[:, 1], 69.5, 72.0) * smooth(p[:, 2], 130.5, 132.5) * smooth(p[:, 2], 141.0, 137.5) * smooth(np.maximum(n[:, 0], -n[:, 1]), 0.0, 0.4)
    q[:, 1] += k * (1.3 * np.exp(-((p[:, 0] - 14.4) / 1.5) ** 2) - 0.9 * np.exp(-((p[:, 0] - 10.6) / 1.9) ** 2))
    q[:, 0] = np.where(p[:, 0] < 1e-3, 0, np.maximum(q[:, 0], 0)) * side
    out[here] = q * 0.001 + [0, 1.4, 0]
    # Skin lies softly over all of it.
    k = np.zeros(len(pos))
    k[here] = smooth(p[:, 0], 23, 19) * smooth(p[:, 1], 66, 71) * smooth(p[:, 1], 106, 96) * smooth(p[:, 2], 120, 126)
    out, lid = lidded(relaxed(out, tris, k * 0.9, (0.6, -0.3, 0.6, -0.3, 0.6, -0.2)), pos, normals, tris)
    much, (low, grown), (gone, whole), (near, far), (begins, all_) = UNDER
    mm = np.column_stack([np.abs(out[:, 0]), out[:, 1] - 1.4, out[:, 2]]) * 1000
    up = smooth(mm[:, 1], low, grown) * smooth(mm[:, 1], gone, whole) * smooth(mm[:, 0], far, near) * smooth(mm[:, 2], begins, all_)
    out[:, 1] += much * up * 0.001
    k = np.maximum(k, smooth(up, 0.0, 0.05) * smooth(mm[:, 0], far, near))
    return out, facing(out, tris, normals, np.maximum(k, lid))


def framed(pos):
    """The light her hair leaves her skin: less and less towards its edge, for there it comes from one side only."""
    mm = np.column_stack([np.abs(pos[:, 0]), pos[:, 1] - 1.4, pos[:, 2]]) * 1000
    here = np.flatnonzero((mm[:, 1] > -70) & (mm[:, 1] < 200) & (mm[:, 2] > 40) & (mm[:, 0] > 5))
    p, out = mm[here], np.ones((len(pos), 3))
    line = curve(HANGS, 8)
    far = np.concatenate([beside(p[k:k + 4000, :2], line)[0] for k in range(0, len(p), 4000)])
    under = p[:, 0] > np.interp(p[:, 1], *np.transpose(HANGS[::-1])[::-1])
    k = np.where(under, 1.0 + 0.6 * smooth(far, 0.5, 4.5) * smooth(p[:, 1], 25, 45) * smooth(p[:, 1], 165, 150), np.exp(-far / 9.0))  # beneath it hardly any
    k = k * smooth(p[:, 2], 45, 78) * smooth(p[:, 1], -70, -35) * (0.45 + 0.55 * smooth(p[:, 1], 176, 145))
    out[here] = 1 - k[:, None] * [0.4, 0.46, 0.48]
    return out


def finer(middle, way, long):
    """Which sides are split so that these forms find enough points."""
    x, y, z = np.abs(middle[:, 0]) * 1000, (middle[:, 1] - 1.4) * 1000, middle[:, 2] * 1000
    return (long > 0.0014) & (x < 19.5) & (y > 69) & (y < 94) & (z > 125)
