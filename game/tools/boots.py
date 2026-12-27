"""Tamsin's boots: soft chestnut leather laced to mid-calf, a turned-down cuff, a sturdy flat sole; and the thin dark
socks she is seen in where boots are left at the door.

The upper is one net of rings that run from the toe over the instep, fan round the heel and go up the leg, so that it
bends where a boot bends. Its columns follow the edges of the opening, where the tongue really lies lower. Everything
drawn on it is worked out in millimetres of leather, once as colour, once as height (a normal picture) and once as
shine. Both boots share one picture; the left one is made, the right one is its mirror image.

    make_boots(hero, shoes)            material 'shoe'; `shoes` is not needed and only there for the old call
    make_leg_socks(hero, material)     material 'sock', on the same pictures if none is given
"""
import io

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from arms import noise3, smooth
from meshops import hull, nearest, ray_to_hull, ribbon, vertex_normals

SIZE = 2048
# Places in the picture (pixels): the upper, the cuff, the edge of the sole, its tread, a strip of lace, the lining, the sock.
UPPER, CUFF, EDGE = (4, 1396), (1412, 1604), (1620, 1748)
TREAD, LACE, LINING, SOCK = (8, 1764, 760, 2040), (776, 1764, 840, 2040), (860, 1764, 1100, 2040), (1120, 1764, 2040, 2040)
CHESTNUT, WORN, DEEP = np.array([84, 51, 36.0]), np.array([136, 92, 65.0]), np.array([34, 21, 16.0])
SUEDE, THREAD, CORD, BRONZE = np.array([112, 86, 66.0]), np.array([178, 142, 98.0]), np.array([54, 35, 24.0]), np.array([176, 126, 72.0])
RUBBER, SOCKS = np.array([44, 36, 31.0]), np.array([52, 46, 42.0])

# The left boot, in metres. Rings, each in the plane through a place on the front line and one on the bottom or back:
# front z, y, x; back z, y, x; its reach on the inner and the outer side; how far from the back it is widest; how square it is above and below that.
TIP, CAP = 0.2085, 0.163
RINGS = np.array([
    [.163, .0450, .1590, .162, .0140, .1665, .1265, .2085, .32, 2.3, 4.0],
    [.145, .0480, .1600, .143, .0140, .1680, .1225, .2130, .32, 2.2, 4.0],
    [.126, .0525, .1610, .120, .0140, .1690, .1215, .2165, .32, 2.1, 4.0],
    [.109, .0585, .1620, .098, .0140, .1690, .1275, .2160, .32, 2.0, 3.8],
    [.095, .0665, .1630, .074, .0140, .1690, .1320, .2130, .33, 2.0, 3.6],
    [.084, .0755, .1635, .050, .0140, .1690, .1315, .2085, .34, 2.0, 3.4],
    [.0765, .0860, .1640, .024, .0140, .1700, .1318, .2060, .35, 2.0, 3.2],
    [.0705, .0975, .1640, -.003, .0140, .1705, .1320, .2035, .36, 2.0, 3.2],
    [.0665, .1090, .1635, -.0192, .0190, .1705, .1325, .2010, .39, 2.0, 2.9],
    [.0640, .1220, .1630, -.0222, .0400, .1700, .1330, .1970, .44, 2.0, 2.4],
    [.0628, .1360, .1625, -.0198, .0680, .1685, .1330, .1945, .47, 2.0, 2.1],
    [.0620, .1510, .1622, -.0180, .0970, .1660, .1322, .1938, .49, 2.05, 2.0],
    [.0622, .1690, .1618, -.0182, .1290, .1635, .1312, .1938, .50, 2.05, 2.0],
    [.0635, .1900, .1610, -.0222, .1640, .1618, .1298, .1945, .50, 2.05, 2.0],
    [.0658, .2130, .1600, -.0276, .1970, .1605, .1272, .1955, .50, 2.05, 2.0],
    [.0685, .2380, .1585, -.0330, .2290, .1588, .1228, .1962, .50, 2.05, 2.0],
    [.0710, .2620, .1565, -.0368, .2580, .1568, .1172, .1972, .50, 2.05, 2.0],
    [.0725, .2860, .1545, -.0385, .2850, .1548, .1125, .1985, .50, 2.05, 2.0]])
# Cut to her leg: a slender foot, close round the ankle, following her calf up to the cuff. (How far up the shaft: width, millimetres off the front, off the back.)
_on = np.arange(len(RINGS))
_wide = np.interp(_on, [0, 3, 6, 9, 11, 14, 17], [0.87, 0.87, 0.88, 0.86, 0.85, 0.89, 0.95])[:, None]
_middle = RINGS[:, 6:8].mean(axis=1, keepdims=True)
RINGS[:, 6:8] = _middle + (RINGS[:, 6:8] - _middle) * _wide
RINGS[:, 0] -= np.interp(_on, [0, 5, 8, 11, 14, 17], [0, 0, 0.002, 0.005, 0.0052, 0.004])
RINGS[:, 3] += np.interp(_on, [0, 7, 10, 12, 14, 17], [0, 0, 0.003, 0.0065, 0.006, 0.003])
THROAT, HOLES, SUNK = 0.1105, 7, 0.0022  # where on the front (z) the opening begins; rows of holes for the lace; how much lower the tongue lies
TURN, DROP = 0.286, 0.2375  # the cuff: the height where the leather turns over, and where its edge hangs


def line(at, x, y):
    """A soft curve through places (x rising)."""
    x, y = np.asarray(x, float), np.asarray(y, float)
    slope = np.gradient(y, x, axis=0)
    i = np.clip(np.searchsorted(x, at, side="right") - 1, 0, len(x) - 2)
    h = x[i + 1] - x[i]
    t = np.clip((at - x[i]) / h, 0, 1)
    if y.ndim > 1:
        h, t = h[..., None], t[..., None]
    return y[i] * (1 + 2 * t) * (1 - t) ** 2 + slope[i] * h * t * (1 - t) ** 2 + y[i + 1] * t * t * (3 - 2 * t) + slope[i + 1] * h * t * t * (t - 1)


def spring(z):
    """The toe turns up a little."""
    return 0.0055 * smooth(z, 0.145, 0.215)


def leaning(p):
    """How strongly shin, foot and toes carry each place: only by where it lies, so that sole and leather stay together."""
    y = p[:, 1]
    toe = smooth(p[:, 2], 0.119, 0.171) * smooth(y, 0.085, 0.06)
    shin = np.interp(y, [0.05, 0.07, 0.09, 0.11, 0.13, 0.15, 0.2, 0.24], [0, 0.2, 0.47, 0.68, 0.8, 0.88, 0.96, 1]) * smooth(p[:, 2], 0.13, 0.09)
    return np.stack([shin, (1 - shin) * (1 - toe), (1 - shin) * toe], axis=1)


def bent(x, width):
    """A narrow valley at x = 0 with soft shoulders."""
    return -np.exp(-np.abs(x) / width) + 0.35 * np.exp(-((np.abs(x) - 2.6 * width) / (1.5 * width)) ** 2)


class Upper:
    """The leather as a surface: rows from the toe to the top, columns from the back seam round the outer side to the front and on round the inner side."""

    ROWS, SIDE, FINE = 62, 21, 4

    def __init__(self):
        t = np.array([1, 0.985, 0.94, 0.86, 0.74, 0.58, 0.4, 0.2])  # the toe closes like the end of an egg
        c = np.maximum(1 - t ** 2.2, 0) ** (1 / 2.1)
        first, end = RINGS[0], np.array([0, 0.0275, 0.162, 0, 0.0215, 0.162, 0.162, 0.162, 0.4, 2.1, 2.6])
        cap = end + (first - end) * c[:, None]
        cap[:, [0, 3]] = (CAP + (TIP - CAP) * t)[:, None]
        cap[:, 8:] = first[8:] + (end[8:] - first[8:]) * t[:, None] ** 3
        keys = np.concatenate([cap, RINGS])
        step = np.linalg.norm(np.diff(keys[:, [0, 1]], axis=0), axis=1) + np.linalg.norm(np.diff(keys[:, [3, 4]], axis=0), axis=1)
        at = np.concatenate([[0], np.cumsum(step)])
        many = np.linspace(0, at[-1], 2000)
        dense = line(many, at, keys)
        long = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(dense[:, [0, 1]], axis=0), axis=1))])  # along the front line
        side = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff((dense[:, :2] + dense[:, 3:5]) / 2, axis=0), axis=1))])
        self.throat = np.interp(-THROAT, -dense[:, 0][long < 0.14], long[long < 0.14])
        # Rows lie closer where it bends and at the tip.
        dear = 1 + 0.75 * smooth(dense[:, 1], 0.06, 0.09) * smooth(dense[:, 1], 0.19, 0.16) + 1.2 * smooth(side, 0.03, 0.0) + 0.35 * smooth(dense[:, 0], 0.115, 0.13) * smooth(dense[:, 0], 0.17, 0.155)
        pace = np.concatenate([[0], np.cumsum(np.diff(side) * (dear[1:] + dear[:-1]) / 2)])
        spot = np.interp(np.linspace(0, pace[-1], (self.ROWS - 1) * self.FINE + 1), pace, many)
        self.key = line(spot, at, keys)
        self.key[0] = keys[0]
        self.front, self.side = np.interp(spot, many, long), np.interp(spot, many, side)  # metres along the front line, and along the side
        self.v = self.side / self.side[-1]
        self.points()

    def gap(self, front):
        """Half the width of the opening over the tongue."""
        return np.interp(front - self.throat, [0, 0.012, 0.06, 0.2], [0.0058, 0.0072, 0.0092, 0.0125])

    def points(self):
        turn = np.linspace(0, np.pi, 241)
        k = self.key[:, None, :]
        ends = np.sign(np.cos(turn))[None]
        n = np.where(ends > 0, k[..., 9], k[..., 10])
        up, out = ends * np.abs(np.cos(turn)) ** (2 / n), np.abs(np.sin(turn)) ** (2 / n)
        m = k[..., 8]
        far = np.where(up > 0, m + (1 - m) * up, m * (1 + up))  # 1 on the front line, 0 at the back
        z, y = k[..., 3] + (k[..., 0] - k[..., 3]) * far, k[..., 4] + (k[..., 1] - k[..., 4]) * far
        middle, widest = k[..., 5] + (k[..., 2] - k[..., 5]) * far, k[..., 5] + (k[..., 2] - k[..., 5]) * m
        # Columns: a fixed way from the front line near the opening, then evenly to the back.
        rows, F, S = len(self.key), self.FINE, self.SIDE
        gap = self.gap(self.front)
        net, way, self.half = [], [], []
        for reach in (k[..., 7] - widest, widest - k[..., 6]):  # outer, inner
            x = middle + (1 if len(net) == 0 else -1) * reach * out
            ring = np.stack([x, y, z], axis=-1)
            s = np.concatenate([np.zeros((rows, 1)), np.cumsum(np.linalg.norm(np.diff(ring, axis=1), axis=2), axis=1)], axis=1)
            half = s[:, -1]
            near = np.stack([gap * 0, gap * 0.55, gap - 0.0003, gap + 0.0003, gap + 0.004, gap + 0.0095, gap + 0.0165, gap + 0.026], axis=1)
            near = near * np.minimum(1, half / 0.1)[:, None]
            rest = near[:, -1:] + (half[:, None] - near[:, -1:]) * np.linspace(0, 1, S - near.shape[1] + 1)[None, 1:]
            coarse = np.concatenate([near, rest], axis=1)
            fine = np.stack([np.interp(np.linspace(0, S - 1, (S - 1) * F + 1), np.arange(S), c) for c in coarse])
            net.append(np.stack([np.stack([np.interp(f, a, r[:, j]) for j in range(3)], axis=1) for f, a, r in zip(fine, s, ring)]))
            way.append(fine)
            self.half.append(half)
        self.base = np.concatenate([net[0][:, ::-1], net[1][:, 1:]], axis=1)
        self.way = np.concatenate([way[0][:, ::-1], -way[1][:, 1:]], axis=1)  # metres from the front line, outer side positive
        self.seam = np.concatenate([(self.half[0][:, None] - way[0])[:, ::-1], (self.half[1][:, None] - way[1])[:, 1:]], axis=1)  # metres from the back seam
        typical = np.linspace(0, 1, (S - 1) * F + 1)
        typical = np.interp(typical * (S - 1), np.arange(S), np.concatenate([[0, 5.2, 9.2, 9.9, 13.6, 19, 26, 35.5], np.linspace(35.5, 155, S - 7)[1:]]))
        self.u = np.concatenate([0.5 - typical[::-1] / 155 * 0.4985, 0.5 + typical[1:] / 155 * 0.4985])
        self.base[..., 1] += spring(self.base[..., 2])
        self.flat = self.normals(self.base)
        self.base += self.flat * self.folds()[..., None]
        self.flat = self.normals(self.base)
        # The tongue lies lower than the leather beside it, a little rounded, and stands up out of the top.
        g, off = gap[:, None], np.abs(self.way)
        self.open = smooth(self.front, self.throat - 0.001, self.throat + 0.002)[:, None] * (off <= g)
        self.pos = self.base - self.flat * (SUNK * self.open * (0.62 + 0.38 * np.minimum(off / g, 1) ** 2))[..., None]
        tall = smooth(self.key[:, 1], 0.262, 0.286)[:, None] * self.open * np.sqrt(np.maximum(1 - (off / g) ** 4, 0))
        self.pos += tall[..., None] * np.array([0, 0.011, 0.003])
        self.pos[..., 1] -= 0.0045 * smooth(self.key[:, 1], 0.272, 0.286)[:, None] * (1 - self.open)  # hidden in the fold of the cuff

    def folds(self):
        """The soft leather sinks a little on itself where the ankle bends: real folds, their sharp valleys are drawn."""
        P, s, l = self.base * 1000, self.way * 1000, self.front[:, None] * 1000 - self.throat * 1000
        y = P[..., 1]
        side = smooth(np.abs(s), 14, 34) * smooth(self.seam * 1000, 14, 40)
        wander = 5 * noise3(np.stack([P[..., 0] / 26, P[..., 1] / 60, P[..., 2] / 26], axis=-1), 4)
        self.wave = (l + wander + 0.05 * np.abs(s)) / 17.5
        self.much = side * smooth(l, 20, 44) * smooth(l, 118, 88) * (0.6 + 0.4 * np.sign(s) * np.sin(l / 23))
        back = smooth(self.seam * 1000, 46, 14) * smooth(y, 84, 104) * smooth(y, 176, 146)
        self.heel = (y + 4 * noise3(P / 22, 9)) / 15.5
        self.pull = back
        slack = 0.0018 * smooth(y, 150, 190) * noise3(np.stack([P[..., 0] / 34, y / 62, P[..., 2] / 34], axis=-1), 12) * smooth(y, 262, 235)
        return 0.0012 * np.cos(self.wave * 2 * np.pi) * self.much + 0.0011 * np.cos(self.heel * 2 * np.pi) * back + slack

    @staticmethod
    def normals(p):
        n = np.cross(np.gradient(p, axis=0), np.gradient(p, axis=1))
        n[0] = n[1].mean(axis=0)
        n[:, 0] = n[:, -1] = n[:, 0] + n[:, -1]
        return n / np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-12)

    def on(self, s, front):
        """Place, outward normal and place in the picture (pixels) for `s` metres beside the front line and `front` metres along it."""
        s, front = np.broadcast_arrays(np.asarray(s, float), np.asarray(front, float))
        r = np.interp(front, self.front, np.arange(len(self.front)))
        out = np.zeros((len(s), 8))
        for one, (s_, r_) in enumerate(zip(s, r)):
            i = min(int(r_), len(self.front) - 2)
            for row, share in ((i, 1 - (r_ - i)), (i + 1, r_ - i)):
                a = self.way[row, ::-1]
                data = np.column_stack([self.base[row], self.flat[row], self.u * SIZE, np.full(len(a), UPPER[0] + self.v[row] * (UPPER[1] - UPPER[0]))])[::-1]
                out[one] += share * np.array([np.interp(s_, a, data[:, j]) for j in range(8)])
        n = out[:, 3:6] / np.linalg.norm(out[:, 3:6], axis=1, keepdims=True)
        return out[:, :3], n, out[:, 6:]

    def mesh(self):
        F = self.FINE
        p, h = self.pos[::F, ::F], self.pos.shape
        rows, columns = p.shape[:2]
        grid = np.arange(rows * columns).reshape(rows, columns)
        a, b, c, d = grid[:-1, :-1].ravel(), grid[:-1, 1:].ravel(), grid[1:, 1:].ravel(), grid[1:, :-1].ravel()
        tris = np.concatenate([np.stack([a, c, b], axis=1), np.stack([a, d, c], axis=1)])
        points = p.reshape(-1, 3)
        n = vertex_normals(points, tris).reshape(rows, columns, 3)
        n[:, 0] = n[:, -1] = n[:, 0] + n[:, -1]
        n[0] = n[0].sum(axis=0)
        n = n.reshape(-1, 3)
        n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
        low = points[:, 1] - spring(points[:, 2])
        area = np.linalg.norm(np.cross(points[tris[:, 1]] - points[tris[:, 0]], points[tris[:, 2]] - points[tris[:, 0]]), axis=1)
        tris = tris[(low[tris].max(axis=1) > 0.0172) & (area > 1e-10)]  # the rest lies hidden in the sole
        uv = np.stack(np.broadcast_arrays(self.u[None, ::F], (UPPER[0] + self.v[::F, None] * (UPPER[1] - UPPER[0])) / SIZE), axis=-1).reshape(-1, 2)
        return tidy(points, n, uv, tris)


def tidy(points, normals, uv, tris):
    used, tris = np.unique(tris, return_inverse=True)
    return points[used], normals[used], uv[used], tris.reshape(-1, 3)


def sheet(rows, uv, inside=False, ring=False):
    """Rows of points as a surface; laid out like the upper it faces the leg, `inside` turns it round."""
    r, c = rows.shape[:2]
    grid = np.arange(r * c).reshape(r, c)
    a, b, c_, d = grid[:-1, :-1].ravel(), grid[:-1, 1:].ravel(), grid[1:, 1:].ravel(), grid[1:, :-1].ravel()
    tris = np.concatenate([np.stack([a, b, c_], axis=1), np.stack([a, c_, d], axis=1)])
    if inside:
        tris = tris[:, ::-1]
    points = rows.reshape(-1, 3)
    n = vertex_normals(points, tris).reshape(r, c, 3)
    if ring:
        n[:, 0] = n[:, -1] = n[:, 0] + n[:, -1]
    n /= np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-12)
    return points, n.reshape(-1, 3), uv.reshape(-1, 2), tris


class Boots:
    def __init__(self):
        self.up = Upper()
        first, last = self.up.throat + 0.0055, np.interp(DROP - 0.014, self.up.key[:, 1][self.up.front > self.up.throat], self.up.front[self.up.front > self.up.throat])
        self.holes = np.linspace(first, last, HOLES)
        self.laces()

    def high(self, y):
        """Metres along the front line where it is `y` high."""
        on = self.up.front > self.up.throat
        return np.interp(y, self.up.key[on, 1], self.up.front[on])

    # -- shape ---------------------------------------------------------------------

    def parts(self):
        """All of the left boot: places, normals, places in the picture, triangles."""
        return [self.up.mesh(), *self.cuff(), *self.sole(), *self.cords]

    def cuff(self):
        """The top turns over and hangs down outside, open in front; within, the lining goes down into the dark."""
        up = self.up
        top, low = self.high(TURN - 0.001), self.high(DROP)
        profile = np.array([[0.022, -0.0034], [0.006, -0.0032], [0.0, -0.002], [-0.0032, 0.0010], [-0.0022, 0.0046], [0.004, 0.0062], [0.016, 0.0066], [0.030, 0.0072], [0.043, 0.0080], [0.0478, 0.0079], [0.0492, 0.0064], [0.0475, 0.0048], [0.036, 0.0028]])
        turns = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(profile, axis=0), axis=1))])
        turns /= turns[-1]
        out = []
        half = [np.interp(top, up.front, h) for h in up.half]
        columns = 41
        t = np.linspace(-1, 1, columns)
        t = np.sign(t) * (1 - (1 - np.abs(t)) ** 1.45)  # closer together at its two ends
        rows = []
        for down, off in profile:
            edge = np.abs(t)
            corner = 0.013 * (1 - np.sqrt(1 - np.clip((edge - 0.9) / 0.1, 0, 1) ** 2.4)) + 0.0016 * np.sin(t * 7 + 0.6) + 0.0012 * np.sin(t * 13)
            hang = np.clip(down / 0.049, 0, 1)
            at = top - np.maximum(down, 0) + corner * hang
            row = []
            for t_, at_, e in zip(t, at, edge):
                start = np.interp(at_, up.front, up.gap(up.front)) + 0.0020 + 0.004 * hang
                h = np.interp(at_, up.front, up.half[0 if t_ <= 0 else 1])
                row.append((np.sign(t_ + 1e-9) * -1) * (h - (h - start) * abs(t_)))
            # Seen from the front: from its outer end round the back to its inner end.
            p, n, _ = up.on(np.array(row), at)
            thin = np.where(np.arange(columns) % (columns - 1) == 0, 0.12, 1.0)
            swell = 1 + 0.16 * hang * np.sin(t * 5 + 1.0)
            lift = off * swell * thin if off > 0 else off * np.ones(columns)
            p = p + n * [1, 0.15, 1] * lift[:, None] + np.array([0, 1, 0]) * max(-down, 0)
            rows.append(p)
        rows = np.array(rows)[:, ::-1]  # as the columns of the upper: outer side first, but beginning at the front
        width = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(rows[7], axis=0), axis=1))])
        u = np.broadcast_to((0.004 + 0.992 * width / width[-1])[None], rows.shape[:2])
        v = np.broadcast_to(((CUFF[0] + 3 + turns * (CUFF[1] - CUFF[0] - 6)) / SIZE)[:, None], rows.shape[:2])
        piece = sheet(rows, np.stack([u, v], axis=-1))
        self.cuff_wide, self.cuff_long = width[-1] * 1000, np.linalg.norm(np.diff(profile, axis=0), axis=1).sum() * 1000
        a, b = rows[7, 20], piece[1].reshape(*rows.shape)[7, 20]
        if np.dot(b, a - rows[7].mean(axis=0)) < 0:
            piece = sheet(rows, np.stack([u, v], axis=-1), inside=True)
        out.append(piece)
        # The lining, all round.
        F = up.FINE * 2
        x0, y0, x1, y1 = LINING
        deep = [(top + 0.0004, 0.0012, 0), (top - 0.004, 0.0014, 0.05), (self.high(0.262), 0.0016, 0.2), (self.high(0.246), 0.0040, 0.33), (self.high(0.2), 0.0042, 0.62), (self.high(0.15), 0.005, 0.85), (self.high(0.115), 0.006, 0.96)]
        rows = []
        for at, off, _ in deep:
            r = np.interp(at, up.front, np.arange(len(up.front)))
            i = min(int(r), len(up.front) - 2)
            mix = lambda a, i=i, r=r: (a[i] * (1 - r + i) + a[i + 1] * (r - i))[::F]
            source = up.pos if at > top else up.base
            rows.append(mix(source) - mix(up.flat) * np.maximum(off, 0.0036 * mix(up.open))[:, None])
        rows.append(rows[-1] * 0.03 + rows[-1].mean(axis=0) * 0.97)
        rows = np.array(rows)
        u = np.broadcast_to(np.linspace(x0 + 6, x1 - 6, rows.shape[1])[None] / SIZE, rows.shape[:2])
        v = np.broadcast_to((y0 + 6 + np.array([d[2] for d in deep] + [1.0]) * (y1 - y0 - 12))[:, None] / SIZE, rows.shape[:2])
        out.append(sheet(rows, np.stack([u, v], axis=-1), inside=True, ring=True))
        return out

    def outline(self):
        """The shape of the foot from above, a hand's breadth of points a side, tip and heel on their middle line."""
        z = self.up.base[..., 2].ravel()
        low = (self.up.base[..., 1] - spring(self.up.base[..., 2])).ravel() < 0.031
        x, z = self.up.base[..., 0].ravel()[low], z[low]
        middle = np.array([0.1685, 0.09])
        turn = np.linspace(0, 2 * np.pi, 721)[:-1]  # from the toe, over the outer side
        way = np.stack([np.sin(turn), np.cos(turn)], axis=1)
        far, at = np.hypot(x - middle[0], z - middle[1]), np.arctan2(x - middle[0], z - middle[1])
        reach = np.array([far[np.cos(at - t) > 0.9992].max() for t in turn])  # it follows the leather in at the waist, too
        for _ in range(40):
            reach = reach * 0.5 + (np.roll(reach, 1) + np.roll(reach, -1)) * 0.25
        return middle + way * reach[:, None]

    def sole(self):
        path = self.outline()
        n = np.roll(path, -1, axis=0) - np.roll(path, 1, axis=0)
        n = np.stack([-n[:, 1], n[:, 0]], axis=1) / np.linalg.norm(n, axis=1, keepdims=True)
        way = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(np.vstack([path, path[:1]]), axis=0), axis=1))])
        self.round = way[-1] * 1000
        many = 64
        at = np.interp(np.linspace(0, way[-1], many + 1), way, np.arange(len(way)))
        take = lambda a: np.stack([np.interp(at, np.arange(len(way)), np.append(a[:, j], a[0, j])) for j in (0, 1)], axis=1)
        path, n = take(path), take(n)
        # Height and how far out: the ledge that is sewn to the leather, the leather midsole, a groove, the dark outsole.
        profile = np.array([[0.0150, -0.0200], [0.0176, -0.0085], [0.0192, -0.0012], [0.0190, 0.0032], [0.0180, 0.0040], [0.0128, 0.0040], [0.0118, 0.0030], [0.0108, 0.0042], [0.0024, 0.0036], [0.0, 0.0018], [0.0, -0.004]])
        way_ = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(profile, axis=0), axis=1))])
        self.edge = way_ * 1000
        place = lambda y, off: np.stack([(path + n * off)[:, 0], y + spring((path + n * off)[:, 1]) * (1 - 0.15 * (y < 0.01)), (path + n * off)[:, 1]], axis=1)
        rows = np.array([place(y, off) for y, off in profile])
        u = np.broadcast_to((0.004 + 0.992 * np.linspace(0, 1, many + 1))[None], rows.shape[:2])
        v = np.broadcast_to(((EDGE[0] + 3 + way_ / way_[-1] * (EDGE[1] - EDGE[0] - 6)) / SIZE)[:, None], rows.shape[:2])
        wall = sheet(rows, np.stack([u, v], axis=-1), ring=True)
        if np.dot(wall[1].reshape(*rows.shape)[5, 16], [1, 0, 0]) < 0:
            wall = sheet(rows, np.stack([u, v], axis=-1), inside=True, ring=True)
        # Below: strips from side to side, so that it bends across the toes.
        edge = rows[-1]
        half = many // 2
        a, b = edge[:half + 1], edge[many - np.arange(half + 1)]
        rows = np.stack([a, (a + b) / 2, b])
        x0, y0, x1, y1 = TREAD
        self.tread = (0.2085 + 0.03, 0.1)
        u = (x0 + 4 + (rows[..., 2] + 0.03) / self.tread[0] * (x1 - x0 - 8)) / SIZE
        v = (y0 + 4 + (rows[..., 0] - 0.119) / self.tread[1] * (y1 - y0 - 8)) / SIZE
        under = sheet(rows, np.stack([u, v], axis=-1))
        if under[1][len(under[1]) // 2, 1] > 0:
            under = sheet(rows, np.stack([u, v], axis=-1), inside=True)
        used = tidy(*under[:3], under[3][np.linalg.norm(np.cross(under[0][under[3][:, 1]] - under[0][under[3][:, 0]], under[0][under[3][:, 2]] - under[0][under[3][:, 0]]), axis=1) > 1e-10])
        return wall, used

    def laces(self):
        """Crossed from the toe up, tied under the cuff in a bow whose loops hang down on the leather."""
        self.cords, self.drawn = [], []
        gap = lambda k: self.up.gap(self.holes[k]) + 0.0062
        hole = lambda k, side: (side * gap(k), self.holes[k])
        x0, y0, x1, y1 = LACE

        def cord(knots, thick=0.00125, steps=10, sides=5, seen=True):
            """Through (metres beside the front line, along it, millimetres above the leather)."""
            knots = np.array([[*a, b / 1000] for a, b in knots])
            far = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(knots, axis=0), axis=1))])
            way = line(np.linspace(0, far[-1], steps), far, knots)
            p, n, spot = self.up.on(way[:, 0], way[:, 1])
            path = p + n * way[:, 2:]
            pos, nrm, tris, src = ribbon(path, n, thick * 1.25, thick * 0.8, sides)
            along = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))])[src] / 0.05
            turn = np.tile(np.abs((np.linspace(0, 2, sides, endpoint=False) + 0.5) % 2 - 1), len(path))
            uv = np.stack([x0 + 4 + turn * (x1 - x0 - 8), y0 + 6 + np.abs((along + 1) % 2 - 1) * (y1 - y0 - 12)], axis=1) / SIZE
            self.cords.append((pos, nrm, uv, tris))
            if seen:
                self.drawn.append((spot, way[:, 2] * 1000))

        cord([(hole(0, -1), -0.6), ((-0.6 * gap(0), self.holes[0]), 1.3), ((0.6 * gap(0), self.holes[0]), 1.3), (hole(0, 1), -0.6)], steps=8)
        for k in range(HOLES - 1):
            for side, over in ((1, 1.0 if k % 2 else 3.0), (-1, 3.0 if k % 2 else 1.0)):
                (s0, f0), (s1, f1) = hole(k, -side), hole(k + 1, side)
                part = lambda t: (s0 + (s1 - s0) * t, f0 + (f1 - f0) * t)
                cord([(part(0), -0.6), (part(0.14), 1.2), (part(0.5), over), (part(0.86), 1.2), (part(1), -0.6)], steps=9)
        f = (self.holes[-1] + self.holes[-2]) / 2 + 0.006
        g = gap(HOLES - 1)
        for side in (-1, 1):
            cord([(hole(HOLES - 1, side), -0.6), ((side * g * 0.55, self.holes[-1] - 0.003), 2.4), ((0, f), 4.2)], steps=6)
            s = side
            cord([((0, f), 5.2), ((s * 0.010, f + 0.0035), 8.0), ((s * 0.023, f - 0.001), 7.2), ((s * 0.035, f - 0.015), 3.6), ((s * 0.0385, f - 0.030 - 0.003 * s), 1.6),
                  ((s * 0.031, f - 0.034 - 0.003 * s), 1.5), ((s * 0.021, f - 0.022), 2.4), ((s * 0.009, f - 0.007), 4.2), ((0, f), 4.4)], thick=0.00115, steps=22)
            cord([((0, f), 4.6), ((s * 0.007, f - 0.009), 5.0), ((s * 0.0145, f - 0.024), 2.6), ((s * 0.0175 + 0.002, f - 0.042), 1.7), ((s * 0.023, f - 0.060 - 0.006 * s), 1.4)], thick=0.00115, steps=12)
        cord([((-0.0008, f + 0.0052), 2.0), ((-0.0006, f + 0.0026), 6.6), ((0.0006, f - 0.0026), 6.8), ((0.0008, f - 0.0055), 2.4)], thick=0.0024, steps=7, sides=6)

    # -- pictures ------------------------------------------------------------------

    def pictures(self):
        """Colour, the way the surface faces, and (shade, roughness, metal)."""
        colour, height = np.full((SIZE, SIZE, 3), 90.0, np.float32), np.zeros((SIZE, SIZE), np.float32)
        steep = np.ones((SIZE, SIZE), np.float32)  # pixels to a millimetre, the finer way
        orm = np.zeros((SIZE, SIZE, 3), np.float32) + np.array([1, 0.6, 0], np.float32)

        def put(box, c, h, fine, rough, metal=0.0, shade=1.0):
            colour[box], height[box], steep[box] = np.clip(c, 0, 255), h, fine
            orm[box] = np.stack(np.broadcast_arrays(shade, rough, metal), axis=-1)

        put(*self.draw_upper())
        for piece in (self.draw_cuff, self.draw_edge, self.draw_tread, self.draw_lace, self.draw_lining, self.draw_sock):
            put(*piece())
        dy, dx = np.gradient(height)
        for y in (*UPPER, *CUFF, *EDGE):  # no cliffs between the pieces
            dy[y - 1:y + 1] = 0
        n = np.stack([-dx * steep, dy * steep, np.ones_like(dx)], axis=-1)
        n[..., :2] *= np.minimum(1, 1.6 / np.maximum(np.hypot(n[..., 0], n[..., 1]), 1e-6))[..., None]
        n /= np.linalg.norm(n, axis=-1, keepdims=True)
        as_picture = lambda a: Image.fromarray(np.clip(np.round(a), 0, 255).astype("u1"))
        half = (SIZE // 2, SIZE // 2)
        return as_picture(colour), as_picture(n * 127.5 + 127.5).resize(half, Image.BOX), as_picture(orm * 255).resize(half, Image.BOX)

    def draw_upper(self):
        up, tall = self.up, UPPER[1] - UPPER[0] + 8
        row = np.interp((np.arange(tall) - 4 + 0.5) / (UPPER[1] - UPPER[0]), up.v, np.arange(len(up.v)))
        col = np.interp((np.arange(SIZE) + 0.5) / SIZE, up.u, np.arange(len(up.u)))
        i, j = np.minimum(row.astype(int), len(up.v) - 2), np.minimum(col.astype(int), len(up.u) - 2)
        f, g = (row - i)[:, None].astype(np.float32), (col - j)[None].astype(np.float32)

        def lay(a):
            a = a.astype(np.float32)
            if a.ndim == 3:
                return np.stack([lay(a[..., k]) for k in range(a.shape[2])], axis=-1)
            return (a[i][:, j] * (1 - g) + a[i][:, j + 1] * g) * (1 - f) + (a[i + 1][:, j] * (1 - g) + a[i + 1][:, j + 1] * g) * f

        P = lay(up.base) * 1000
        X, Y, Z = P[..., 0], P[..., 1], P[..., 2]
        Y = Y - spring(Z / 1000) * 1000
        s, hb = lay(up.way) * 1000, lay(up.seam) * 1000
        l = (np.interp(row, np.arange(len(up.front)), up.front) - up.throat)[:, None] * 1000
        gap = up.gap(l / 1000 + up.throat) * 1000
        off, outer = np.abs(s), s > 0
        wave, much, heel, pull = lay(up.wave), lay(up.much), lay(up.heel), lay(up.pull)
        fine3 = lambda size, seed: noise3(P / size, seed).astype(np.float32) - 0.5

        # The leather: pebbled, a little cloudy.
        grain = fine3(1.1, 1) * 0.6 + fine3(0.55, 2) * 0.4
        cloud, patch = fine3(24, 5) * 0.65 + fine3(9, 6) * 0.35, fine3(3.6, 7)
        h = 0.10 * grain + 0.05 * patch
        tone, wear = np.ones_like(X), np.zeros_like(X)  # how dark, and how far rubbed to a paler colour
        shade = np.ones_like(X)
        rough = 0.50 + 0.10 * cloud - 0.16 * grain
        metal, thread = np.zeros_like(X), np.zeros_like(X)

        # It has creased: over the toes, round the ankle, above the heel.
        for k, (z0, lean, deep, ends) in enumerate(((150.5, 0.05, 0.5, 36), (144.5, 0.02, 0.75, 52), (138.0, -0.02, 0.8, 58), (131.0, -0.05, 0.55, 44), (125.5, -0.08, 0.35, 30))):
            d = Z - z0 - s * lean + 0.0021 * s * s * (k - 1.6) / 3 - 7 * fine3(np.array([15, 1e3, 1e3]), 20 + k) - 1.5 * fine3(3.5, 30 + k)
            on = smooth(np.abs(s + 9 * np.sin(k * 2.1)), ends, ends * 0.45) * (Y > 26) * (l < 0)
            valley = bent(d, 1.25 + 0.3 * deep) * on
            h += 0.62 * deep * valley
            tone += 0.34 * deep * np.minimum(valley, 0)
            wear += 0.7 * deep * np.maximum(valley, 0) * 2
        for phase, on, period, seed in ((wave, much, 17.5, 0), (heel, pull, 15.5, 50)):
            for shift, deep in ((0.5, 1.0), (0.18, 0.42)):  # the sharp valleys of the folds, and finer ones between
                d = ((phase + shift - 0.5 + 0.10 * fine3(5, 40 + seed)) % 1 - 0.5) * period
                valley = bent(d, 1.4) * np.clip(on, 0, 1) * smooth(fine3(17, 42 + seed), -0.34, 0.0)
                h += 0.7 * deep * valley
                tone += 0.32 * deep * np.minimum(valley, 0)
                wear += 0.9 * deep * np.maximum(valley, 0)
        net_ = np.abs(fine3(np.array([5.5, 2.6, 5.5]), 60) + 0.6 * fine3(np.array([2.6, 1.3, 2.6]), 61))
        fret = smooth(net_, 0.055, 0.0) * smooth(fine3(26, 62), -0.12, 0.2) * smooth(Y, 60, 80)  # hair-fine cracks of age
        h -= 0.10 * fret
        tone -= 0.10 * fret

        def sewn(d, along, on=1.0):
            """One row of stitches along d = 0."""
            nonlocal h, tone, thread, wear
            x = (along / 2.9) % 1 - 0.5
            stitch = smooth(np.abs(d), 0.62, 0.3) * smooth(np.abs(x), 0.44, 0.3) * on
            trench = np.exp(-(d / 0.85) ** 2) * on
            h = h - 0.30 * trench + 0.42 * stitch * (1 - 0.35 * (x * 2) ** 2)
            tone = tone - 0.24 * trench
            thread = np.maximum(thread, stitch)

        def piece(d, along, thick=0.75, rows=(2.0, 4.1), on=1.0):
            """A piece of leather sewn on; d is how far inside its edge a spot lies."""
            nonlocal h, tone, wear, shade
            h = h + thick * smooth(d, -0.35, 0.3) * on
            under = np.exp(-(np.minimum(d, 0) / 1.3) ** 2) * (d < 0.0) * on
            tone = tone - 0.34 * under
            shade = shade - 0.25 * under
            wear = wear + 0.55 * np.exp(-((d - 0.5) / 0.45) ** 2) * on
            for at in rows:
                sewn(d - at, along, on)

        piece(Z - 164.5 + 0.0034 * s * s, s * 1.06, on=(l < 0) * 1.0)  # toe cap
        hem = np.interp(Y, [14, 24, 38, 50, 58, 66], [80, 84, 92, 103, 113, 126])
        quarter = np.where(Y > 66, 30, (hem - Z) * 0.86)
        quarter = np.where(l > 0, np.maximum(quarter, 9), quarter)
        piece(quarter, Y * 0.78 + Z * 0.62, on=(off > gap) * 1.0)
        counter = np.interp(Z, [-26, -8, 14, 34, 50, 62], [79, 71, 55, 38, 23, 8]) - Y
        piece(counter * 0.85, Z * 1.15, on=(hb < 110) * 1.0)
        piece(np.where(counter > 2, -9, np.minimum(8.5 - hb, 30)), Y, rows=(1.7,))  # the strip up the back
        # Beside the opening: a stronger strip with the holes.
        lace = off - gap
        strip = 13.8 - np.hypot(np.maximum(lace, 0), np.maximum(-l, 0) * 1.25)  # it closes round the lower end
        piece(strip, np.where(l > 0, l, -off), rows=(1.8,), on=((lace > 0) | (l < 0)) * 1.0)
        sewn(lace - 1.9, l, on=smooth(l, 0, 3))
        # The tongue: thinner leather, padded, in the shadow of the rest.
        tongue = smooth(lace, 0.25, -0.25) * smooth(l, -0.6, 0.6)
        h = h * (1 - 0.6 * tongue) - 0.5 * tongue * (0.5 + 0.5 * np.cos(l / 21 * 2 * np.pi)) * smooth(off, 9, 4) * 0.6
        dim = tongue * (0.30 + 0.45 * np.exp(-np.maximum(-lace, 0) / 2.4) + 0.4 * np.exp(-np.maximum(l, 0) / 4))
        tone -= 0.5 * dim
        shade -= 0.6 * dim
        wear += 0.6 * np.exp(-((lace - 0.5) / 0.5) ** 2) * (l > 0)
        # Holes, each in a small bronze ring.
        ring = np.zeros_like(X)
        for k, at in enumerate(self.holes):
            d = np.hypot(lace - 6.2, l - (at - up.throat) * 1000)
            near = d < 9
            rim = smooth(d, 3.5, 3.2) * smooth(d, 1.7, 1.95) * near
            hole = smooth(d, 1.95, 1.7) * near
            h = h * (1 - rim) + rim * (h * 0.2 + 0.75 * np.sqrt(np.maximum(1 - ((d - 2.6) / 0.95) ** 2, 0)) + 0.5) - 1.1 * hole
            tone -= 0.5 * np.exp(-((d - 3.7) / 0.7) ** 2) * near
            ring, shade = np.maximum(ring, rim), shade * (1 - 0.85 * hole)
            tone *= 1 - 0.9 * hole
            thread *= 1 - np.clip(rim + hole, 0, 1)
        metal = ring
        # Under the laces, under the cuff and where it meets the sole there is less light, and dust.
        mask = Image.new("L", (SIZE, tall), 0)
        draw = ImageDraw.Draw(mask)
        for spot, high in self.drawn:
            spots = [(x, y - UPPER[0] + 4) for x, y in spot]
            for a, b, up_ in zip(spots, spots[1:], np.maximum(high[1:], high[:-1])):
                draw.line([a, b], fill=int(np.clip(235 - 26 * up_, 60, 235)), width=17)
        under = np.asarray(mask.filter(ImageFilter.GaussianBlur(5.5)), dtype=np.float32) / 255
        tone -= 0.46 * under * (1 - 0.3 * tongue)
        shade -= 0.45 * under
        y_front = np.interp(row, np.arange(len(up.front)), up.key[:, 1])[:, None] * 1000
        roof = smooth(y_front, DROP * 1000 - 9, DROP * 1000 + 1) * smooth(lace, 1, 6)
        tone -= 0.5 * roof
        shade -= 0.55 * roof
        foot = smooth(Y, 27, 18.5)
        tone -= 0.42 * foot
        shade -= 0.4 * foot
        h *= smooth(row, 2, 26)[:, None]  # where the net closes at the tip nothing is drawn
        # Rubbed pale and smooth at the toe, the heel, the bones of the ankle; scratches.
        rub = smooth(Z, 172, 200) * smooth(Y, 20, 30) * 0.55 + smooth(Z, 4, -18) * smooth(Y, 24, 34) * smooth(Y, 74, 50) * 0.5
        rub += 0.35 * np.exp(-(((Y - 88) / 14) ** 2 + ((Z - 26) / 15) ** 2)) * (hb < 100)
        wear += rub * (0.6 + 1.3 * cloud) + 0.35 * np.maximum(cloud, 0) + 0.28 * smooth(patch, 0.08, 0.3) * (rub + 0.25)
        rng = np.random.default_rng(11)
        marks = Image.new("L", (SIZE, tall), 0)
        draw = ImageDraw.Draw(marks)
        for _ in range(170):
            x, y = rng.uniform(0, SIZE), tall * rng.beta(1.0, 2.0)
            a, long = rng.uniform(-0.7, 0.7) + (np.pi / 2 if rng.random() < 0.35 else 0), rng.uniform(12, 60)
            draw.line([(x, y), (x + np.cos(a) * long, y + np.sin(a) * long + rng.uniform(-4, 4))], fill=int(rng.uniform(50, 180)), width=int(rng.integers(1, 3)))
        marks = np.asarray(marks.filter(ImageFilter.GaussianBlur(0.8)), dtype=np.float32) / 255 * (1 - tongue)
        wear += 0.55 * marks
        h -= 0.08 * marks
        dust = foot * 0.5 + smooth(Y, 46, 20) * 0.22 * (0.6 + 1.4 * cloud)

        wear = np.clip(wear, 0, 1)[..., None]
        tone = np.clip(tone * (1 + 0.32 * cloud + 0.10 * patch + 0.10 * grain), 0.12, 1.2)[..., None]
        c = (CHESTNUT + (WORN - CHESTNUT) * 0.62 * wear)
        c = DEEP + (c - DEEP) * tone
        c = np.where(tone < 0.45, c * (0.55 + tone), c)
        c = c + (np.array([128, 108, 84.0]) - c) * np.clip(dust, 0, 1)[..., None] * 0.30
        c = c + (THREAD * (0.62 + 0.38 * np.clip(tone, 0, 1)) - c) * (thread * 0.92)[..., None]
        c = c + (BRONZE * (0.9 + 0.5 * patch[..., None]) - c) * ring[..., None]
        rough = rough - 0.10 * wear[..., 0] + 0.16 * dust + 0.12 * tongue + 0.1 * (1 - np.clip(tone[..., 0], 0, 1))
        rough = rough + (0.8 - rough) * thread
        rough = rough + (0.36 - rough) * ring
        # How fine the picture is here: the steeper of its two directions, for the game's way of reading it.
        a, b = np.gradient(up.base * 1000, axis=1), np.gradient(up.base * 1000, axis=0)
        a /= np.gradient(up.u * SIZE)[None, :, None]
        b /= np.maximum(np.gradient(up.v * (UPPER[1] - UPPER[0])), 1e-3)[:, None, None]
        E_, F_, G_ = (a * a).sum(-1), (a * b).sum(-1), (b * b).sum(-1)
        fine = np.sqrt(np.maximum(E_, G_) / np.maximum(E_ * G_ - F_ * F_, 1e-9))
        fine = np.minimum(fine, 12)
        return (slice(UPPER[0] - 4, UPPER[1] + 4), slice(None)), c, h, lay(fine), np.clip(rough, 0.2, 1), metal, np.clip(shade, 0.12, 1)

    def flat(self, box, wide, long):
        """Millimetres over a rectangle of the picture, and how fine it is."""
        x0, y0, x1, y1 = box
        u, v = np.meshgrid((np.arange(x1 - x0) + 0.5) / (x1 - x0) * wide, (np.arange(y1 - y0) + 0.5) / (y1 - y0) * long)
        return (slice(y0, y1), slice(x0, x1)), u, v, max((x1 - x0) / wide, (y1 - y0) / long), np.stack([u, v, u * 0], axis=-1)

    def draw_cuff(self):
        box, u, v, fine, p = self.flat((0, CUFF[0] - 2, SIZE, CUFF[1] + 2), self.cuff_wide, self.cuff_long)
        noise = lambda size, seed: noise3(p / size, seed) - 0.5
        nap, cloud = noise(0.5, 3) * 0.6 + noise(1.3, 4) * 0.4, noise(13, 5) * 0.6 + noise(5, 6) * 0.4
        fold, edge = 27.0, 78.0  # millimetres from the inner end: where it turns over, and its hanging edge
        h, tone = 0.12 * nap + 0.10 * cloud, 1 + 0.16 * nap + 0.34 * cloud
        rim = np.minimum(edge - v, np.minimum(u, self.cuff_wide - u) - 0.5)
        x = (np.where(edge - v < np.minimum(u, self.cuff_wide - u), u, v) / 3.1) % 1 - 0.5
        on = v > fold + 4
        for at in (4.2,):
            d = rim - at
            stitch = smooth(np.abs(d), 0.7, 0.35) * smooth(np.abs(x), 0.44, 0.3) * on
            trench = np.exp(-(d / 1.0) ** 2) * on
            h, tone = h - 0.35 * trench + 0.45 * stitch, tone - 0.25 * trench
        dirt = np.exp(-((v - fold - 3) / 7) ** 2)
        tone -= 0.18 * dirt + 0.35 * smooth(v, edge + 0.5, edge + 4) + 0.3 * smooth(v, 20, 4)
        worn = np.exp(-(np.maximum(rim, 0) / 1.4) ** 2) * on
        for k in range(16):  # soft dents down its length
            at, wide = (k + 0.3 + 0.5 * np.sin(k * 5.1)) / 16 * self.cuff_wide, 2.6 + 1.2 * np.sin(k * 2.3)
            valley = bent(u - at - 4 * np.sin(v / 17 + k) - 2.5 * noise(9, 20 + k), wide) * smooth(v, fold + 4, fold + 22) * (0.5 + 0.5 * np.sin(k * 1.7))
            h, tone = h + 0.45 * valley, tone + 0.10 * valley
        c = SUEDE * np.clip(tone, 0.2, 1.25)[..., None]
        c = c + (np.array([148, 117, 90.0]) - c) * (0.45 * worn)[..., None]
        c = c + (THREAD * 0.92 - c) * (stitch * 0.9)[..., None]
        shade = np.clip(1 - 0.5 * smooth(v, 14, 0) - 0.55 * smooth(v, edge + 0.5, edge + 5), 0.2, 1)
        return box, c, h, fine, np.clip(0.88 + 0.1 * nap - 0.12 * worn, 0, 1), 0.0, shade

    def draw_edge(self):
        box, u, v, fine, p = self.flat((0, EDGE[0] - 2, SIZE, EDGE[1] + 2), self.round, self.edge[-1])
        noise = lambda size, seed: noise3(p / size, seed) - 0.5
        ledge, wall, groove, under = self.edge[3], self.edge[5], self.edge[7], self.edge[8]
        rough = 0.62 + 0.38 * smooth(v, self.edge[3] - 3.4, self.edge[3] - 6.0)
        c = np.zeros((*u.shape, 3)) + np.array([104, 70, 47.0])
        leather = 1 + 0.4 * noise(np.array([9, 1.2, 1]), 1) + 0.25 * noise(0.8, 2)
        h = 0.10 * noise(0.9, 3)
        # The seam that holds the sole.
        d, x = v - (ledge - 2.0), (u / 4.2) % 1 - 0.5
        stitch = smooth(np.abs(d), 0.95, 0.5) * smooth(np.abs(x), 0.43, 0.28)
        h += 0.6 * stitch - 0.35 * np.exp(-(d / 1.2) ** 2)
        leather -= 0.3 * np.exp(-(d / 1.3) ** 2) + 0.65 * smooth(v, ledge - 3.4, ledge - 7.0)
        layers = np.abs(((v - ledge - 1.2) / 2.3) % 1 - 0.5) * 2
        side = smooth(v, ledge + 0.6, ledge + 1.2) * (v < wall)
        leather -= side * (0.18 + 0.32 * smooth(layers, 0.75, 1.0))
        h -= 0.22 * side * smooth(layers, 0.75, 1.0)
        c = c * np.clip(leather, 0.15, 1.2)[..., None]
        c = c + (THREAD * 0.9 - c) * (stitch * 0.85)[..., None]
        dark = smooth(v, wall + 0.1, wall + 0.6)
        rubber = RUBBER * (1 + 0.35 * noise(3, 4) + 0.2 * noise(0.8, 5))[..., None]
        c = c + (rubber - c) * dark[..., None]
        rough += 0.24 * dark
        c *= (1 - 0.6 * np.exp(-((v - (wall + groove) / 2) / 0.9) ** 2))[..., None]
        cut = smooth(np.abs((u / 9.5) % 1 - 0.5), 0.36, 0.42) * smooth(v, groove + 2.6, groove + 3.2)  # the ends of the tread
        h -= 1.1 * cut
        c *= (1 - 0.6 * cut)[..., None]
        dust = np.clip(smooth(v, groove, under) * (0.45 + 0.9 * noise(7, 6)), 0, 1)
        c = c + (np.array([112, 96, 78.0]) - c) * (0.45 * dust)[..., None]
        for k, (at, long) in enumerate(((0.04, 14), (0.93, 9), (0.31, 7), (0.52, 16), (0.7, 6))):  # knocks
            nick = smooth(np.hypot((u - at * self.round) / long, (v - ledge - 3 - k % 3) / 1.1), 1, 0.4) * side
            c = c + (np.array([160, 118, 82.0]) - c) * (0.5 * nick)[..., None]
        return box, c, h, fine, np.clip(rough + 0.1 * noise(2, 7), 0, 1), 0.0, np.clip(1 - 0.75 * smooth(v, ledge - 3.2, ledge - 6.5) - 0.3 * cut, 0.15, 1)

    def draw_tread(self):
        x0, y0, x1, y1 = TREAD
        box, u, v, fine, p = self.flat((x0 - 4, y0 - 4, x1 + 4, y1), self.tread[0] * 1000, self.tread[1] * 1000)
        noise = lambda size, seed: noise3(p / size, seed) - 0.5
        z, x = u - 30, v - 50
        bar = np.abs(((z + np.abs(x) * 0.45) / 11) % 1 - 0.5) * 2
        cut = smooth(bar, 0.66, 0.78)
        cut = np.maximum(cut, smooth(np.abs(x + 4 * np.sin(z / 38)), 1.9, 1.3))
        waist = smooth(z, 38, 43) * smooth(z, 72, 67)
        cut = cut * (1 - waist)
        c = RUBBER * (1 + 0.3 * noise(6, 1) + 0.2 * noise(1, 2) - 0.45 * cut)[..., None]
        worn = np.clip(0.5 + 1.2 * noise(16, 3), 0, 1) * (1 - cut)
        c = c + (np.array([96, 82, 68.0]) - c) * (0.35 * worn + 0.3 * cut * (noise(4, 4) + 0.5))[..., None]
        return box, c, -1.2 * cut + 0.1 * noise(1, 5), fine, 0.9 - 0.1 * worn, 0.0, 1 - 0.5 * cut

    def draw_lace(self):
        x0, y0, x1, y1 = LACE
        box, u, v, fine, p = self.flat((x0 - 4, y0, x1 + 4, y1), 4.4, 50)
        a = np.abs(u / 4.4 - 0.5) * 2
        plait = np.maximum(np.abs(((v / 2.1 + a * 1.3) % 1) - 0.5), np.abs(((v / 2.1 - a * 1.3 + 0.5) % 1) - 0.5)) * 2
        h = -0.26 * smooth(plait, 0.6, 1.0)
        c = CORD * (1.18 - 0.5 * smooth(plait, 0.55, 1.0) + 0.5 * (noise3(p / 0.5, 2) - 0.5))[..., None]
        return box, c, h, fine, 0.74, 0.0, 1.0

    def draw_lining(self):
        x0, y0, x1, y1 = LINING
        box, u, v, fine, p = self.flat((x0 - 4, y0, x1 + 4, y1), 300, 180)
        deep = np.clip(1 - v / 120, 0.03, 1) ** 1.6
        c = SUEDE * 0.8 * (deep * (1 + 0.3 * (noise3(p / 4, 1) - 0.5)))[..., None] + np.array([5, 3, 2])
        return box, c, 0 * u, fine, 0.95, 0.0, np.clip(deep, 0.1, 1)

    def draw_sock(self):
        """Fine dark wool, knitted: 9 stitches to the centimetre. The places repeat it."""
        x0, y0, x1, y1 = SOCK
        box, u, v, fine, p = self.flat((x0 - 4, y0, x1 + 4, y1), 304.0, 91.2)
        a, b = u / 1.6, v / 1.6
        leg = np.abs(a % 1 - 0.5) * 2
        loop = smooth(np.abs((b + 0.55 * leg) % 1 - 0.5), 0.2, 0.5)
        fuzz = noise3(p / 0.7, 1) - 0.5
        rib = smooth(v, 26.5, 25.5) * (0.5 + 0.5 * np.cos(u / 3.2 * 2 * np.pi))  # the band at the top
        h = -0.3 * loop - 0.25 * smooth(leg, 0.7, 1.0) + 0.1 * fuzz + 0.4 * rib
        c = SOCKS * (1.08 - 0.32 * loop - 0.22 * smooth(leg, 0.75, 1) + 0.35 * fuzz + 0.18 * rib + 0.25 * (noise3(p / 14, 2) - 0.5))[..., None]
        return box, c, h, fine, 0.95, 0.0, 1 - 0.3 * loop


def look(hero, name, pictures, **more):
    """A material on the three pictures; their numbers in the file are kept, so that boots and socks share them."""
    glb = hero.glb
    if not hasattr(hero, "leather"):
        colour, facing, shine = pictures
        hero.leather = []
        for image, called, quality, fine in ((colour, "shoe", 88, 2), (facing, "shoe-normal", 86, 0), (shine, "shoe-shine", 84, 2)):
            out = io.BytesIO()
            image.save(out, "JPEG", quality=quality, optimize=True, subsampling=fine)
            hero.leather.append(glb.texture(out.getvalue(), "image/jpeg", called))
    colour, facing, shine = hero.leather
    made = glb.material(name, colour, facing, roughness=1.0, metalness=1.0, **more)
    glb.doc["materials"][made]["pbrMetallicRoughness"]["metallicRoughnessTexture"] = {"index": shine}
    glb.doc["materials"][made]["occlusionTexture"] = {"index": shine}
    return made


def weights(hero, side, points):
    out = np.zeros((len(points), len(hero.body.names)))
    out[:, [hero.body.names.index(f"{n}.{side}") for n in ("shin", "foot", "toe")]] = leaning(points)
    return out


def make_boots(hero, shoes=None):
    boots = Boots()
    parts = boots.parts()
    first = np.cumsum([0] + [len(p[0]) for p in parts])
    pos, normals, coords = (np.concatenate([p[k] for p in parts]) for k in range(3))
    tris = np.concatenate([p[3] + n for p, n in zip(parts, first)])
    material = look(hero, "shoe", boots.pictures())
    mirror = np.array([-1, 1, 1])
    hero.add("boots", np.concatenate([pos, pos * mirror]), np.concatenate([normals, normals * mirror]), np.concatenate([coords, coords]),
             np.concatenate([weights(hero, "L", pos), weights(hero, "R", pos)]), np.concatenate([tris, tris[:, ::-1] + len(pos)]), material)
    return boots


SOCK_TOP = 0.206  # leggings end below this and stay within 3 mm of the skin above the ankle


def make_leg_socks(hero, material=None):
    """Thin dark socks, drawn over the ends of the leggings; seen only where she leaves her boots at the door."""
    if material is None:
        if not hasattr(hero, "leather"):
            look(hero, "sock", Boots().pictures())
            hero.glb.doc["materials"].pop()
        material = look(hero, "sock", None)
    b, columns, bend = hero.body, 26, 0.118
    theta = np.linspace(0, 2 * np.pi, columns + 1)
    direction = np.stack([np.cos(theta), np.sin(theta)], axis=1)
    mine = b.used & (b.share("foot", "toe", "shin") > 0.5) & (b.pos[:, 1] < 0.26) & (b.pos[:, 0] > 0)
    x, y, z = b.pos[mine].T
    front = z[np.abs(y - bend) < 0.008].max() + 0.008

    def ring(along, away, place, loose=0.0022):
        near = np.abs(along) < (0.007 if loose < 0.0065 else 0.012)
        shape = hull(np.stack([x[near], away[near]], axis=1))
        middle = (shape.min(axis=0) + shape.max(axis=0)) / 2
        flat = middle + direction * (ray_to_hull(shape, middle, direction) + loose)[:, None]
        return np.stack([flat[:, 0], *place(flat[:, 1])], axis=1)

    rings, tip = [], z.max()
    for at in np.linspace(tip - 0.024, front + 0.012, 9):
        rings.append(ring(z - at, bend - y, lambda r: (bend - r, np.full(columns + 1, at))))
    for a in np.linspace(0, np.pi / 2, 11):
        dy, dz = y - bend, z - front
        behind = np.where(-dy * np.cos(a) - dz * np.sin(a) > 0, dz * np.cos(a) - dy * np.sin(a), 1.0)
        rings.append(ring(behind, -dy * np.cos(a) - dz * np.sin(a), lambda r: (bend - r * np.cos(a), front - r * np.sin(a)), 0.0026 + 0.0040 * np.sin(a)))
    for at in (0.134, 0.152, 0.17, 0.188, SOCK_TOP - 0.003, SOCK_TOP):
        rings.append(ring(y - at, front - z, lambda r: (np.full(columns + 1, at), front - r), 0.0066 + 0.0004 * (at > 0.18)))
    heart = rings[0].mean(axis=0)
    cap = [np.where([True, True, False], heart * [1, 0.93, 1] + (rings[0] - heart) * np.sqrt(max(0.0, 1 - t ** 2.4)), 0) + [0, 0, heart[2] + (tip + 0.003 - heart[2]) * t] for t in (1.0, 0.94, 0.78, 0.5)]
    rings = np.array(cap + rings)
    for _ in range(2):
        rings[4:-2] = rings[4:-2] * 0.5 + (rings[3:-3] + rings[5:-1]) * 0.25
    rings[..., 1] = np.maximum(rings[..., 1], 0.0015)
    middle = rings[-1].mean(axis=0)  # the band turns in at its top
    rings = np.concatenate([rings, middle + (rings[-1:] - middle) * [0.965, 1, 0.965], middle + (rings[-1:] - middle) * [0.93, 1, 0.93] - [0, 0.004, 0]])
    down = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(rings, axis=0), axis=2).mean(axis=1))])[::-1] * 1000
    x0, y0, x1, y1 = SOCK
    down = np.where(down < 88, down, 30 + np.abs((down - 88 + 58) % 116 - 58))  # below the band the knitting goes to and fro
    uv = np.stack(np.broadcast_arrays((x0 + 2 + np.linspace(0, 1, columns + 1) * (x1 - x0 - 4))[None], (y0 + 1 + down * (y1 - y0 - 2) / 91.2)[:, None]), axis=-1) / SIZE
    a, b_, d = rings[8, 0], rings[8, 1], rings[9, 1]
    looks_out = np.dot(np.cross(b_ - a, d - a), a - rings[8].mean(axis=0)) > 0
    pos, normals, coords, tris = sheet(rings, uv, inside=not looks_out, ring=True)
    area = np.linalg.norm(np.cross(pos[tris[:, 1]] - pos[tris[:, 0]], pos[tris[:, 2]] - pos[tris[:, 0]]), axis=1)
    tris = tris[area > 1e-11]
    cloud = b.pos[mine]
    left = b.weights[mine][nearest(pos, cloud)]
    names = b.names
    swap = [names.index(n[:-1] + "R") if n.endswith(".L") else names.index(n[:-1] + "L") if n.endswith(".R") else i for i, n in enumerate(names)]
    mirror = np.array([-1, 1, 1])
    hero.add("socks", np.concatenate([pos, pos * mirror]), np.concatenate([normals, normals * mirror]), np.concatenate([coords, coords]),
             np.concatenate([left, left[:, swap]]), np.concatenate([tris, tris[:, ::-1] + len(pos)]), material)
