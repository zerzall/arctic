"""Tamsin's trainers: a white knitted upper with a navy heel, real laces tied in a bow, a sculpted pale sole.

The last comes from MakeHuman's running shoe. Everything on it is drawn here, in the shoe's own measure, into one
picture that both shoes share: the upper in the middle, the edge of the sole along the top, its tread below that,
and a strip of lace in the corner.
"""
import numpy as np
from PIL import Image, ImageFilter

from arms import noise3, smooth
from meshops import catmull_clark, hull, nearest, ray_to_hull, ribbon, split_by_uv, vertex_normals

SIZE = 1536
KNIT, SMOOTH, NAVY = np.array([226, 228, 231.0]), np.array([238, 238, 236.0]), np.array([50, 66, 94.0])
EDGE, TREAD, LACE = (0.004, 0.115), (0.01, 0.125, 0.29, 0.235), (0.012, 0.80, 0.072, 0.99)  # places in the picture
MIDDLE = 0.497  # the line from the tongue to the toe
EYELETS = (0.602, 0.563, 0.524, 0.485, 0.446, 0.407)  # rows of holes, from the toe up


def opening(v):
    """Half the width of the gap over the tongue, in the picture."""
    return np.interp(v, [0.37, 0.46, 0.6, 0.63], [0.047, 0.04, 0.027, 0.012])


def lay(quads_uv, quads_values, size):
    """Lay numbers given at the corners of squares out over a picture."""
    out, got = np.zeros((size, size, quads_values.shape[-1]), np.float32), np.zeros((size, size), bool)
    for q, values in zip(quads_uv * size, quads_values):
        for t in ((0, 1, 2), (0, 2, 3)):
            p, a = q[list(t)], values[list(t)]
            x0, y0 = np.maximum(np.floor(p.min(axis=0) - 0.5).astype(int), 0)
            x1, y1 = np.minimum(np.ceil(p.max(axis=0) + 0.5).astype(int), size - 1)
            x, y = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(y0, y1 + 1) + 0.5)
            (ax, ay), (bx, by) = p[1] - p[0], p[2] - p[0]
            area = ax * by - bx * ay
            if abs(area) < 1e-9:
                continue
            w1, w2 = ((x - p[0, 0]) * by - bx * (y - p[0, 1])) / area, (ax * (y - p[0, 1]) - (x - p[0, 0]) * ay) / area
            inside = (w1 >= -1e-3) & (w2 >= -1e-3) & (w1 + w2 <= 1.001)
            w1, w2 = w1[inside][:, None], w2[inside][:, None]
            out[y0:y1 + 1, x0:x1 + 1][inside] = a[0] * (1 - w1 - w2) + a[1] * w1 + a[2] * w2
            got[y0:y1 + 1, x0:x1 + 1][inside] = True
    return out, got


def dashes(d, along, step=2.6):
    """A line of stitches along d = 0 (millimetres)."""
    return smooth(np.abs(d), 0.42, 0.2) * smooth(np.abs((along / step) % 1 - 0.5), 0.42, 0.34)


class Trainers:
    def __init__(self, shoes):
        quads = np.array([list(f) if len(f) == 4 else [*f, f[-1]] for f in shoes["faces"]], dtype=np.int64)
        uvs = np.array([list(f) if len(f) == 4 else [*f, f[-1]] for f in shoes["face_uvs"]], dtype=np.int64)
        flat = 1 - shoes["uvs"][uvs][..., 1]
        keep = (shoes["pos"][quads][:, :, 1].max(axis=1) < 0.165) & (flat.mean(axis=1) > 0.236)  # the old sole lies hidden under the new one
        self.pos, self.faces, self.face_uvs, self.uvs, (self.weights,) = catmull_clark(shoes["pos"], quads[keep], uvs[keep], shoes["uvs"], [shoes["weights"]])
        self.pos[:, 1] = np.where(self.pos[:, 1] < 0.09, np.maximum(self.pos[:, 1], 0.006), self.pos[:, 1])
        self.normals = vertex_normals(self.pos, np.concatenate([self.faces[:, [0, 1, 2]], self.faces[:, [0, 2, 3]]]))
        self.at = np.stack([self.uvs[self.face_uvs][..., 0], 1 - self.uvs[self.face_uvs][..., 1]], axis=-1)
        self.sock = (self.at[..., 0].mean(axis=1) > 0.775) & (self.at[..., 1].mean(axis=1) > 0.85)
        self.mine = {side: self.pos[self.faces][..., 0].mean(axis=1) * (1 if side == "L" else -1) > 0 for side in "LR"}
        upper = self.mine["R"] & ~self.sock
        self.laid, self.got = lay(self.at[upper], np.concatenate([self.pos[self.faces[upper]], self.normals[self.faces[upper]]], axis=-1), SIZE)
        skin = self.pos[np.unique(self.faces[upper])]
        self.low, self.high = skin.min(axis=0), skin.max(axis=0)

    def heel(self):
        """Where the seam runs down the back of the right shoe."""
        p = self.laid[self.got][:, :3]
        return np.median(p[p[:, 2] < self.low[2] + 0.004, 0])

    def on(self, u, v, side="R"):
        """A place and its normal on the upper, by where it lies in the picture."""
        x, y = np.clip(u * SIZE - 0.5, 0, SIZE - 1.001), np.clip(v * SIZE - 0.5, 0, SIZE - 1.001)
        i, j, f, g = x.astype(int), y.astype(int), x % 1, y % 1
        a = self.laid
        got = (a[j, i].T * (1 - f) * (1 - g) + a[j, i + 1].T * f * (1 - g) + a[j + 1, i].T * (1 - f) * g + a[j + 1, i + 1].T * f * g).T.astype(np.float64)
        p, n = got[:, :3], got[:, 3:] / np.linalg.norm(got[:, 3:], axis=1, keepdims=True)
        return (p, n) if side == "R" else (p * [-1, 1, 1], n * [-1, 1, 1])

    # -- shape ---------------------------------------------------------------------

    def parts(self):
        """Everything of both shoes: places, normals, picture places, weights, triangles."""
        out = []
        for side in "LR":
            mine = self.mine[side]
            vertex, coords, tris = split_by_uv(self.faces[mine], self.face_uvs[mine], self.uvs)
            pos, normals, weights = self.pos[vertex], self.normals[vertex], self.weights[vertex]
            up = smooth(pos[:, 1], 0.112, 0.127) * (coords[:, 0] > 0.775) * (coords[:, 1] > 0.85)
            out.append((pos - normals * 0.007 * up[:, None], normals, coords, weights, tris))  # the sock goes up inside the leggings
            used = np.unique(self.faces[mine])
            cloud, own = self.pos[used], self.weights[used]
            out += [(*part[:3], own[nearest(part[0], cloud)], part[3]) for part in (*self.sole(cloud, side), *self.laces(side))]
        first = np.cumsum([0] + [len(p[0]) for p in out])
        return (*(np.concatenate([p[k] for p in out]) for k in range(4)), np.concatenate([p[4] + n for p, n in zip(out, first)]))

    def sole(self, cloud, side):
        columns = 72
        theta = np.linspace(0, 2 * np.pi, columns + 1)
        direction = np.stack([np.sin(theta) * (1 if side == "R" else -1), np.cos(theta)], axis=1)
        shape = hull(cloud[cloud[:, 1] < 0.034][:, [0, 2]])
        middle = (shape.min(axis=0) + shape.max(axis=0)) / 2
        reach = ray_to_hull(shape, middle, direction)
        for _ in range(2):
            ring = reach[:-1]
            ring = ring * 0.5 + (np.roll(ring, 1) + np.roll(ring, -1)) * 0.25
            reach = np.append(ring, ring[0])
        ahead = direction[:, 1] * reach / reach.max()
        way = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(direction * reach[:, None], axis=0), axis=1))])

        # Higher up it closes in on the shoe.
        above = np.append(ray_to_hull(hull(cloud[np.abs(cloud[:, 1] - 0.034) < 0.006][:, [0, 2]]), middle, direction[:-1]), 0)
        above[-1] = above[0]
        above = np.maximum(above, reach - 0.0055)

        def ring(h, wide, shrink=1.0):
            flat = middle + direction * ((reach + (above + 0.0006 - reach) * smooth(h, 0.012, 0.0275)) * shrink + wide)[:, None]
            heel, spring = 0.4 * smooth(-ahead, 0.0, 0.9), 0.0075 * smooth(ahead, 0.68, 1.0) * (1 - 0.55 * smooth(h, 0.004, 0.022))
            return np.stack([flat[:, 0], h * (1 + heel) + spring, flat[:, 1]], axis=1)

        def skin(rings, coords):
            n = columns + 1
            grid = np.arange((len(rings) - 1) * n).reshape(-1, n)[:, :-1].ravel()
            tris = np.concatenate([np.stack([grid, grid + 1, grid + n + 1], axis=1), np.stack([grid, grid + n + 1, grid + n], axis=1)])
            points = np.concatenate(rings)
            if side == "L":
                tris = tris[:, ::-1]
            normals = vertex_normals(points, tris)
            seam = np.arange(len(rings)) * n  # the ring closes: its two ends share their normal
            both = normals[seam] + normals[seam + columns]
            normals[seam] = normals[seam + columns] = both / np.linalg.norm(both, axis=1, keepdims=True)
            return points, normals, coords, tris

        profile = ((0.0032, 0.0), (0.0058, 0.0016), (0.0095, 0.003), (0.0135, 0.0034), (0.0165, 0.0022), (0.0185, 0.0026), (0.022, 0.0036),
                   (0.0255, 0.0026), (0.0278, 0.0006), (0.0284, -0.006), (0.0281, -0.013), (0.0268, -0.022))  # the last ones close it under the toe cap
        rings = [ring(h, w) for h, w in profile]
        tall = np.append(np.linspace(1, 0, len(rings) - 2), [0, 0]) * (EDGE[1] - EDGE[0]) + EDGE[0]
        wall = skin(rings, np.concatenate([np.stack([0.01 + 0.98 * way / way[-1], np.full(columns + 1, v)], axis=1) for v in tall]))
        flat = [ring(0.0, 0, s) for s in (0.02, 0.5, 0.9)] + [ring(0.0, -0.0012), ring(0.0035, 0.0006)]
        points = np.concatenate(flat)
        low, high = shape.min(axis=0) - 0.004, shape.max(axis=0) + 0.004
        x = (points[:, 0] - low[0]) / (high[0] - low[0])
        z = (points[:, 2] - low[1]) / (high[1] - low[1])
        u0, v0, u1, v1 = TREAD
        return wall, skin(flat, np.stack([u0 + (u1 - u0) * z, v0 + (v1 - v0) * (x if side == "R" else 1 - x)], axis=1))

    def laces(self, side):
        """Six crossings and a bow, laid over the tongue."""
        out, mm = [], 1 / 283
        hole = lambda k, s: (MIDDLE + s * (opening(EYELETS[k]) + 4.2 * mm), EYELETS[k])

        def band(knots, half=0.0026, steps=22):
            """A flat lace through (place in the picture, height above the shoe)."""
            knots = np.array([[*k[0], k[1]] for k in knots], dtype=float)
            t, s = np.linspace(0, len(knots) - 1, steps), np.arange(len(knots))
            d = np.gradient(knots, axis=0)
            i = np.minimum(t.astype(int), len(knots) - 2)
            f = (t - i)[:, None]
            way = (knots[i] * (1 + 2 * f) * (1 - f) ** 2 + d[i] * f * (1 - f) ** 2 + knots[i + 1] * f * f * (3 - 2 * f) + d[i + 1] * f * f * (f - 1))
            p, n = self.on(way[:, 0], way[:, 1], side)
            path = p + n * (way[:, 2] / 1000)[:, None]
            pos, nrm, tris, src = ribbon(path, n, half, 0.0007, 8)
            far = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))])[src] / 0.04
            turn = np.tile(np.linspace(0, 2 * np.pi, 8, endpoint=False), len(path))
            u0, v0, u1, v1 = LACE
            coords = np.stack([u0 + (u1 - u0) * (0.5 + 0.47 * np.cos(turn)), v0 + (v1 - v0) * (0.02 + 0.96 * np.abs((far + 1) % 2 - 1))], axis=1)
            out.append((pos, nrm, coords, tris))

        band([(hole(0, -1), 0.1), ((MIDDLE - 0.012, EYELETS[0] + 0.004), 1.7), ((MIDDLE + 0.012, EYELETS[0] + 0.004), 1.7), (hole(0, 1), 0.1)], steps=14)
        for k in range(5):
            for s, over in ((1, 1.2 if k % 2 else 2.3), (-1, 2.3 if k % 2 else 1.2)):
                (u0, v0), (u1, v1) = hole(k, -s), hole(k + 1, s)
                band([((u0, v0), 0.1), ((u0 + (u1 - u0) * 0.28, v0 + (v1 - v0) * 0.24), 1.5), ((MIDDLE, (v0 + v1) / 2), over),
                      ((u0 + (u1 - u0) * 0.72, v0 + (v1 - v0) * 0.76), 1.5), ((u1, v1), 0.1)], steps=16)
        c, v = MIDDLE, 0.43
        for s in (-1, 1):  # up through the last holes to the knot, then a loop and a loose end on each side
            band([(hole(5, s), 0.1), ((c + s * 0.026, v + 0.002), 2.2), ((c, v + 0.002), 3.4)], steps=9)
            band([((c, v), 4.4), ((c + s * 0.034, v - 0.004), 8.0), ((c + s * 0.082, v + 0.014 + 0.005 * s), 7.0), ((c + s * 0.116, v + 0.05 + 0.008 * s), 3.2),
                  ((c + s * 0.098, v + 0.07 + 0.008 * s), 2.0), ((c + s * 0.05, v + 0.04), 3.6), ((c, v + 0.006), 3.6)], steps=28)
            band([((c, v + 0.006), 3.6), ((c + s * 0.026, v + 0.04), 4.0), ((c + s * 0.042, v + 0.088 + 0.01 * s), 2.0), ((c + s * (0.062 - 0.01 * s), v + 0.14 + 0.012 * s), 1.4)], half=0.0023, steps=16)
        band([((c - 0.004, v - 0.018), 1.2), ((c - 0.002, v - 0.006), 5.4), ((c + 0.002, v + 0.01), 5.6), ((c + 0.004, v + 0.022), 1.2)], half=0.0036, steps=10)
        return out

    # -- picture -------------------------------------------------------------------

    def picture(self):
        canvas = np.full((SIZE, SIZE, 3), 214.0)
        grid = (np.arange(SIZE) + 0.5) / SIZE
        U, V = np.meshgrid(grid, grid)
        got = self.got
        q = self.laid[got].astype(np.float64)
        p, u, v = q[:, :3], U[got], V[got]
        mm = p * 1000
        z = (p[:, 2] - self.low[2]) / (self.high[2] - self.low[2])  # 0 at the heel, 1 at the toe
        y, outer = mm[:, 1], u > MIDDLE
        across = (u - MIDDLE) * 283  # millimetres from the middle line, along the shoe's skin
        s = np.abs(across)
        # The lining turns its face to the ankle. How far each spot is from where it begins:
        ankle = np.array([(self.low[0] + self.high[0]) / 2, 0, self.low[2] + 0.055])
        inward = np.zeros(got.shape, bool)
        inward[got] = ((p - ankle) * q[:, 3:])[:, [0, 2]].sum(axis=1) < 0
        inward[got] &= (y > 45) & (v < 0.42)
        fold = got & ~inward & (np.roll(inward, 1, 0) | np.roll(inward, -1, 0) | np.roll(inward, 1, 1) | np.roll(inward, -1, 1) | (~np.roll(got, 1, 0) & (U > 0.31) & (U < 0.64) & (V < 0.45)))
        fold = self.laid[fold][::5, :3].astype(np.float64)
        rim, high = np.full(len(p), 1e3), np.flatnonzero(y > 45)
        for start in range(0, len(high), 4096):
            some = high[start:start + 4096]
            rim[some] = np.sqrt(((p[some, None] - fold[None]) ** 2).sum(axis=2).min(axis=1)) * 1000
        rim[inward[got]] = 0
        self.fold = fold

        c = np.repeat(KNIT[None], len(p), axis=0)
        shade = np.ones(len(p))

        def cover(colour, on):
            nonlocal c, shade
            c = c * (1 - on[:, None]) + np.asarray(colour) * on[:, None]
            shade = shade * (1 - on) + on

        # Knit: columns of small chevrons, with rows of openings where the foot bends.
        cu, cv = u * 208, v * 208
        leg = np.abs(cu % 1 - 0.5) * 2
        shade -= 0.13 * smooth(np.abs((cv + 0.5 * leg) % 1 - 0.5), 0.3, 0.5) + 0.1 * smooth(leg, 0.8, 1.0)
        row, column = np.floor(cv / 4), cu / 4 + 0.5 * (np.floor(cv / 4) % 2)
        hole = np.hypot(column % 1 - 0.5, cv / 4 % 1 - 0.5)
        airy = smooth(z, 0.6, 0.68) * smooth(z, 0.93, 0.87) * smooth(y, 34, 40) + 0.8 * smooth(z, 0.3, 0.36) * smooth(z, 0.62, 0.56) * smooth(y, 38, 44) * smooth(s, 26, 32)
        shade -= 0.34 * smooth(hole, 0.17, 0.1) * airy
        shade *= 1 + 0.05 * (noise3(mm / 9, 1) - 0.5)

        def panel(d, colour, along, stitch=True, thick=0.16):
            """A smooth piece sewn on: d is how far inside its edge a spot lies, in millimetres."""
            nonlocal shade
            shade = shade - thick * np.exp(-(np.minimum(d, 0) / 1.1) ** 2) * (d < 0.3)
            on = smooth(d, -0.12, 0.12)
            cover(np.asarray(colour) * (1 + 0.025 * (noise3(mm / 0.7, 3) - 0.5))[:, None], on)
            shade += 0.07 * np.exp(-((d - 0.45) / 0.35) ** 2) * on
            if stitch:
                line = np.exp(-((d - 1.9) / 0.5) ** 2) * on
                shade -= 0.1 * line
                c[:] = c + (np.array([250, 250, 248.0]) - c) * (0.8 * dashes(d - 1.9, along) * on)[:, None]

        length = 240 * z
        guard = np.interp(z, [0, 0.18, 0.4, 0.7, 0.82, 0.92, 1.0], [0, 24, 32, 32, 39, 49, 56]) + 1.2 * np.sin(length / 14) * smooth(z, 0.5, 0.4)
        panel(guard - y, SMOOTH * 0.965, length, thick=0.13)
        # A leaf on the outer side: the sign of the valley.
        shade += (0.95 - shade) * outer * smooth(np.hypot((mm[:, 2] - self.low[2] * 1000 - 108) / 40, (y - 52) / 21), 1.0, 0.8) * 0.8
        a, b = (mm[:, 2] - self.low[2] * 1000 - 108) * 0.955 + (y - 52) * -0.296, (mm[:, 2] - self.low[2] * 1000 - 108) * 0.296 + (y - 52) * 0.955
        t = np.clip((a + 27) / 54, 0, 1)
        leaf = np.where((t > 0) & (t < 1), 25 * t ** 0.75 * (1 - t) ** 0.95 * 0.92 - np.abs(b), -5)
        veins = np.minimum(np.abs(b), np.abs((np.abs(b) * 0.9 - a + 100) % 9 - 4.5) * 0.74 + 0.25)
        cover(NAVY * 1.05, smooth(leaf, -0.15, 0.15) * smooth(veins, 0.45, 0.75) * outer)
        # Heel: navy, higher at the back, with a pull strip up the seam.
        heel = np.interp(y, [20, 40, 60, 80, 100], [66, 56, 40, 31, 27]) - length
        panel(heel, NAVY, y * 1.2)
        back = np.abs(mm[:, 0] - self.heel() * 1000)
        cover(NAVY * 1.35 + 14, smooth(5.5 - back, -0.2, 0.2) * (length < 30))
        # The strips that hold the holes for the laces, and the tongue between them.
        gap = opening(v) * 283
        end = smooth(v, 0.668, 0.64)
        inside = np.minimum(s - gap, gap + 12.5 - s)
        strap = np.where(v < 0.62, inside, np.minimum(inside, 12.5 + gap - np.hypot(s, np.maximum(v - 0.62, 0) * 283 * 1.0)))
        strap = np.where((v > 0.62) & (s < gap + 2), np.minimum((v - 0.628) * 283, 12 - (v - 0.62) * 283 + gap), strap)
        panel(np.where(end > 0, strap, -9), SMOOTH, v * 283)
        tongue = np.minimum(gap - s, (0.63 - v) * 283)
        soft = np.array([196, 203, 214.0]) * (1 - 0.14 * smooth(np.hypot(cu / 2 % 1 - 0.5, cv / 2 % 1 - 0.5), 0.36, 0.2))[:, None]
        cover(soft, smooth(tongue, -0.1, 0.1))
        shade -= 0.4 * np.exp(-np.maximum(tongue, 0) / 2.2) * (tongue > 0)
        for side in (-1, 1):
            for row_ in EYELETS:
                d = np.hypot(across - side * (opening(row_) * 283 + 4.2), (v - row_) * 283)
                cover(NAVY * 0.9, smooth(d, 2.9, 2.5))
                cover((16, 18, 24), smooth(d, 1.8, 1.4))
        # A soft collar round the opening, and a woven tab on the tongue.
        panel(7.5 - rim, NAVY * 1.08, u * 283, thick=0.1)
        ribs = (u * 283 / 1.7) % 1
        shade -= 0.12 * smooth(np.abs(ribs - 0.5), 0.25, 0.5) * smooth(rim, 7.2, 6.8)
        # Light does not reach where the upper meets the sole.
        shade *= 0.72 + 0.28 * smooth(y, 27, 37)
        canvas[got] = c * np.clip(shade, 0.2, 1.12)[:, None]

        # The sock.
        w = U[SIZE * 85 // 100:, SIZE * 77 // 100:]
        ribbed = 0.93 + 0.07 * np.cos(w * 2 * np.pi * 230)
        canvas[SIZE * 85 // 100:, SIZE * 77 // 100:] = np.array([232, 232, 230]) * ribbed[..., None]

        # The edge of the sole: pale foam with a long groove, slanting cuts at the heel and a dark line where the tread begins.
        top = int((EDGE[1] + 0.006) * SIZE)
        a, h = U[:top] * 620, 1 - np.clip((V[:top] - EDGE[0]) / (EDGE[1] - EDGE[0]), 0, 1)
        foam = np.repeat(np.array([240, 240, 237.0])[None], top * SIZE, axis=0).reshape(top, SIZE, 3)
        dark = 0.2 * np.exp(-((h - 0.56 - 0.035 * np.sin(a / 23)) / 0.022) ** 2) + 0.05 * np.exp(-((h - 0.67) / 0.02) ** 2)
        back = smooth(np.abs(a - 310), 150, 115)  # the ring begins at the toe: its middle is the heel
        dark = dark + 0.17 * back * smooth(np.abs((a + (h * 34) * np.sign(a - 310)) / 9 % 1 - 0.5), 0.36, 0.5) * smooth(h, 0.2, 0.26) * smooth(h, 0.52, 0.46)
        dark = dark + 0.22 * smooth(h, 0.86, 1.0)
        dots = np.random.default_rng(5).random((top // 3 + 1, SIZE // 3)).repeat(3, axis=0).repeat(3, axis=1)[:top, :SIZE]
        foam *= (1 - dark - 0.05 * (dots > 0.985))[..., None]
        foam[h < 0.075] = NAVY * 0.62
        canvas[:top] = foam
        # The tread.
        u0, v0, u1, v1 = TREAD
        box = slice(int((v0 - 0.006) * SIZE), int((v1 + 0.004) * SIZE)), slice(0, int((u1 + 0.01) * SIZE))
        a, b = (U[box] - u0) / (u1 - u0) * 252, ((V[box] - v0) / (v1 - v0) - 0.5) * 98
        cut = smooth(np.abs(((a + np.abs(b) * 0.7) / 8.5) % 1 - 0.5), 0.3, 0.38)
        cut = np.maximum(cut, smooth(np.abs(b + 5 * np.sin(a / 40)), 2.0, 1.4))
        canvas[box] = (NAVY * 0.72)[None, None] * (1 - 0.55 * cut)[..., None]
        # The lace: a flat braid.
        u0, v0, u1, v1 = LACE
        box = slice(int((v0 - 0.008) * SIZE), int(min(v1 + 0.008, 1) * SIZE)), slice(0, int((u1 + 0.008) * SIZE))
        a, b = (U[box] - u0) / (u1 - u0) - 0.5, (V[box] - v0) / (v1 - v0) * 40
        plait = np.abs(((b * 1.1 + np.abs(a) * 3.2) % 1) - 0.5) * 2
        canvas[box] = np.array([247, 247, 245.0]) * (1 - 0.13 * smooth(plait, 0.55, 1.0) - 0.16 * smooth(np.abs(a), 0.36, 0.5))[..., None]

        # Past the edges of each piece its colour goes on.
        known = got.copy()
        known[:int(0.24 * SIZE), :] = known[SIZE * 85 // 100:, SIZE * 77 // 100:] = True
        known[int(0.79 * SIZE):, :int(0.09 * SIZE)] = True
        for radius in (2, 5, 12):
            blur = lambda x: np.asarray(Image.fromarray(np.clip(x, 0, 255).astype("u1")).filter(ImageFilter.BoxBlur(radius)), dtype=np.float32)
            weight = blur(known * 255.0)[..., None] / 255
            empty = ~known & (weight[..., 0] > 0.02)
            canvas[empty] = (blur(canvas * known[..., None]) / np.maximum(weight, 0.02))[empty]
            known |= empty
        return Image.fromarray(np.clip(canvas, 0, 255).astype("u1"))
