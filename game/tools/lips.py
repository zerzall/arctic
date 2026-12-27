"""Where Tamsin's lips begin and end, told by how far each spot of her lies from their edge.

The edge is a line drawn on her face as seen from the front, in millimetres (sideways, height above 1.4 m); her right side mirrors her left.
heroine.js draws colour, folds and gloss from that distance, so that the edge stays as fine as the screen however close one looks.
"""
import numpy as np

from ears import curve, reached

UPPER = [(0, 58.7), (1.6, 59.0), (3.6, 60.1), (5.6, 60.8), (7.6, 60.3), (10.4, 58.5), (14, 55.9), (18, 53.2), (21.4, 51.0), (23.4, 50.1)]
LOWER = [(23.4, 50.1), (21.2, 48.3), (18, 45.0), (14, 41.7), (9.5, 39.3), (4.5, 38.2), (0, 38.0)]
SPAN = 8.0  # millimetres from 0 to 1 in what is stored; .5 is the edge itself


def edge():
    half = np.concatenate([curve(UPPER, 8), curve(LOWER, 8)[1:]])
    return np.concatenate([half, (half * [-1, 1])[::-1][1:]])


def inside(pos):
    """How many millimetres within the edge of her lips each point lies; less than 0 is skin."""
    at, out = np.stack([pos[:, 0], pos[:, 1] - 1.4], axis=1) * 1000, np.full(len(pos), -99.0)
    near = np.flatnonzero((np.abs(at[:, 0]) < 40) & (at[:, 1] > 22) & (at[:, 1] < 76) & (pos[:, 2] > 0.06))
    line, p = edge(), at[near]
    a, b = line[:-1], line[1:]
    t = np.clip(((p[:, None] - a) * (b - a)).sum(-1) / np.maximum(((b - a) ** 2).sum(-1), 1e-12), 0, 1)
    far = np.linalg.norm(p[:, None] - a - (b - a) * t[..., None], axis=-1).min(1)
    y, x = p[:, 1:2], p[:, :1]
    over = (a[:, 1] > y) != (b[:, 1] > y)
    across = (b[:, 0] - a[:, 0]) * (y - a[:, 1]) / np.where(np.abs(b[:, 1] - a[:, 1]) < 1e-9, 1e-9, b[:, 1] - a[:, 1]) + a[:, 0]
    out[near] = np.where((over & (x < across)).sum(1) % 2 == 1, far, -far)
    return out


def shade(pos, normals, tris):
    """How much light finds its way between her lips and into their corners, as a colour for each point."""
    d = inside(pos)
    here = np.flatnonzero((d > -7) & (pos[:, 1] < 1.462))
    k = np.clip((d[here] + 7) / 4, 0, 1)[:, None]
    much = np.clip(reached(pos, normals, tris, here, reach=0.009) * 1.12, 0.1, 1)[:, None] ** [0.9, 1.12, 1.12]
    out = np.ones((len(pos), 3))
    out[here] = 1 - (1 - much) * k
    return out
