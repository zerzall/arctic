"""What makes Tamsin sharp from close by: a picture of its own for her neck, the grain, pores and fine lines of skin
painted in space (so that no seam of any picture shows in them), and rounder edges where her outline showed corners."""
import numpy as np
from PIL import Image, ImageFilter

from arms import noise3, smooth

NECK = (1536, 1024)  # the picture of her neck, in dots
STRIP = 72           # rows at its foot that hold the few scraps of skin elsewhere: round her eyeballs, behind her lips


def cells(p, seed=0):
    """For each point (in units of one cell) how far the nearest of a crowd of scattered points is, and the second nearest."""
    near, next_ = np.full(len(p), 9.0, np.float32), np.full(len(p), 9.0, np.float32)
    i = np.floor(p).astype(np.int64)
    f = (p - i).astype(np.float32)
    for k in range(27):
        o = np.array([k % 3 - 1, k // 3 % 3 - 1, k // 9 - 1])
        at = i + o
        h = at[:, 0] * 374761393 + at[:, 1] * 668265263 + at[:, 2] * 1440662683 + seed * 1274126177
        h = (h ^ (h >> 13)) * 1274126177 & 0x7FFFFFFF
        h ^= h >> 16
        d = np.sqrt(sum((o[a] + ((h >> (9 * a)) & 511) / 511 - f[:, a]) ** 2 for a in range(3))).astype(np.float32)
        next_ = np.where(d < near, near, np.minimum(next_, d))
        near = np.minimum(near, d)
    return near, next_


def grain(p, pores=1.0, lines=1.0, patches=1.0):
    """Skin from close by, as three factors round 1 for every point (metres): blood and pallor in soft patches, uneven grain,
    pores, and the net of fine lines between them. The strengths may differ from point to point."""
    out = np.ones((len(p), 3), np.float32)
    for a in range(0, len(p), 400000):
        s = slice(a, a + 400000)
        mm = p[s] * 1000
        pore, line, patch = (np.broadcast_to(v, len(p))[s] for v in (pores, lines, patches))
        red = ((noise3(mm / 17, 31) - 0.5) * 0.8 + (noise3(mm / 6.5, 32) - 0.5) * 0.7) * patch
        even = (0.05 * (noise3(mm / 1.4, 33) - 0.5) + 0.055 * (noise3(mm / 0.6, 34) - 0.5)) * (0.5 + 0.5 * line)
        near, _ = cells(mm / 0.95, 35)
        spot = smooth(near, 0.26, 0.1) * smooth(noise3(mm / 2.3, 36), 0.25, 0.7) * pore
        one, two = cells(mm / [1.5, 1.15, 1.5], 37)
        net = smooth(two - one, 0.13, 0.0) * smooth(noise3(mm / 4.5, 38), 0.2, 0.75) * line
        dark = 0.1 * spot + 0.045 * net
        out[s] = (1 + even)[:, None] * (1 - dark[:, None] * [0.8, 1.15, 1.2]) * (1 + red[:, None] * [0.012, -0.05, -0.05])
        out[s] /= np.maximum(out[s].mean(axis=0), 1e-3)
    return out


def lay(at, ids, values, size):
    """Lay numbers given at points out over a picture of `size` dots; `at`: where the four corners of each square lie in it, `ids`: which points they are."""
    w, h = size
    out, got = np.zeros((h, w, values.shape[-1]), np.float32), np.zeros((h, w), bool)
    for q, who in zip(at, ids):
        for t in ((0, 1, 2), (0, 2, 3)):
            p, a = q[list(t)], values[who[list(t)]]
            x0, y0 = np.maximum(np.floor(p.min(axis=0) - 0.5).astype(int), 0)
            x1, y1 = np.minimum(np.ceil(p.max(axis=0) + 0.5).astype(int), [w - 1, h - 1])
            (ax, ay), (bx, by) = p[1] - p[0], p[2] - p[0]
            area = ax * by - bx * ay
            if abs(area) < 1e-9 or x1 < x0 or y1 < y0:
                continue
            x, y = np.arange(x0, x1 + 1)[None] + 0.5 - p[0, 0], np.arange(y0, y1 + 1)[:, None] + 0.5 - p[0, 1]
            w1, w2 = (x * by - bx * y) / area, (ax * y - x * ay) / area
            inside = (w1 >= -1e-3) & (w2 >= -1e-3) & (w1 + w2 <= 1.001)
            if inside.any():
                w1, w2 = w1[inside][:, None], w2[inside][:, None]
                out[y0:y1 + 1, x0:x1 + 1][inside] = a[0] * (1 - w1 - w2) + a[1] * w1 + a[2] * w2
                got[y0:y1 + 1, x0:x1 + 1][inside] = True
    return out, got


def read(picture, at):
    """The colours of a picture (numbers) at places in dots, evenly between its dots."""
    h, w = picture.shape[:2]
    x, y = np.clip(at[:, 0] - 0.5, 0, w - 1.001), np.clip(at[:, 1] - 0.5, 0, h - 1.001)
    i, j = x.astype(int), y.astype(int)
    f, g = (x - i)[:, None], (y - j)[:, None]
    return (picture[j, i] * (1 - f) + picture[j, i + 1] * f) * (1 - g) + (picture[j + 1, i] * (1 - f) + picture[j + 1, i + 1] * f) * g


def fill(picture, got):
    """Past the edges of what was painted its colour goes on, so that no seam shows from afar."""
    out, on = picture.copy(), got.astype(np.float32)
    for radius in (2, 6, 18, 60):
        blur = lambda a: np.asarray(Image.fromarray(np.clip(a, 0, 255).astype("u1")).filter(ImageFilter.BoxBlur(radius)), dtype=np.float32)
        weight = blur(on * 255)[..., None] / 255
        empty = (on == 0) & (weight[..., 0] > 0.02)
        out[empty] = (blur(out * on[..., None]) / np.maximum(weight, 0.02))[empty]
        on = np.maximum(on, empty)
    out[on == 0] = np.median(picture[got], axis=0)
    return out


class Neck:
    """Her neck and what a collar leaves free, unrolled round the line up through her throat with the cut behind;
    the scraps of skin round her eyes and behind her lips lie in a strip below it."""

    def __init__(self, b, faces, joint):
        self.b, self.faces = b, faces
        self.old = b.uvs[b.face_uvs[faces]] * [1, -1] + [0, 1]
        ids = b.faces[faces]
        p = b.pos[ids]
        self.neck = ((self.old[..., 1] < 0.3) & (self.old[..., 0] < 0.62)).all(axis=1) & (p[..., 1].min(axis=1) > joint["neck"][1] - 0.2)
        ring = b.used & (np.abs(b.pos[:, 1] - joint["neck"][1] - 0.02) < 0.012) & (b.share("neck", "upperChest", "head") > 0.8)
        middle = (b.pos[ring, 2].min() + b.pos[ring, 2].max()) / 2
        turn = np.arctan2(p[..., 0], p[..., 2] - middle)
        split = np.ptp(turn, axis=1) > np.pi
        turn[split] = np.where(turn[split] < 0, turn[split] + 2 * np.pi, turn[split])
        wide = np.hypot(p[..., 0], p[..., 2] - middle)
        down = 0.5 * wide - p[..., 1]  # it grows both down the neck and out over the shoulders
        q = p[self.neck]
        self.low, self.high = down[self.neck].min(), down[self.neck].max()
        w, h = NECK
        self.at = np.empty_like(self.old)
        reach = np.pi + 0.16
        self.at[..., 0] = (turn + reach) / (2 * reach) * w
        self.at[..., 1] = 8 + (down - self.low) / (self.high - self.low) * (h - STRIP - 24)
        # The scraps: each patch of the old picture that is still worn, with a rim round it.
        self.scraps, x = [], 14
        rest = np.flatnonzero(~self.neck)
        while len(rest):
            box = [self.old[rest[0]].min(axis=0), self.old[rest[0]].max(axis=0)]
            for _ in range(60):
                mine = ((self.old[rest] > box[0] - 0.012) & (self.old[rest] < box[1] + 0.012)).all(axis=2).any(axis=1)
                box = [self.old[rest[mine]].min(axis=(0, 1)), self.old[rest[mine]].max(axis=(0, 1))]
            size = box[1] - box[0]
            scale = min((STRIP - 28) / size[1], 200 / size[0])
            self.at[rest[mine]] = (self.old[rest[mine]] - box[0]) * scale + [x, h - STRIP + 14]
            self.scraps.append((x, h - STRIP + 14, box[0], size, scale))
            x += int(size[0] * scale) + 28
            rest = rest[~mine]
        assert x < w, "the strip is full"
        area = np.linalg.norm(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]), axis=1)
        a = self.at[self.neck]
        flat = (a[:, 1, 0] - a[:, 0, 0]) * (a[:, 2, 1] - a[:, 0, 1]) - (a[:, 2, 0] - a[:, 0, 0]) * (a[:, 1, 1] - a[:, 0, 1])
        fine = np.sqrt(area / np.maximum(np.abs(flat), 1e-9)) * 1000
        print(f"neck: {self.neck.sum()} squares, {np.median(fine):.2f} mm a dot, {(flat > 0).sum()} one way round and {(flat < 0).sum()} the other; {len(self.scraps)} scraps")

    def corners(self):
        """Corners for the mesh: ids, places in the picture, triangles."""
        seen, ids, coords, tris = {}, [], [], []
        for k, face in enumerate(self.b.faces[self.faces]):
            now = []
            for c, v in enumerate(face):
                key = (int(v), round(self.at[k, c, 0] * 8), round(self.at[k, c, 1] * 8))
                if key not in seen:
                    seen[key] = len(ids)
                    ids.append(v)
                    coords.append(self.at[k, c] / NECK)
                now.append(seen[key])
            tris += [(now[0], now[1], now[2]), (now[0], now[2], now[3])]
        return np.array(ids), np.array(coords), np.array(tris, dtype=np.uint32)

    def picture(self, body):
        """Her skin tone from the picture of her whole body, and on it everything that one was too coarse for."""
        b, source = self.b, np.asarray(body, dtype=np.float32)
        ids = b.faces[self.faces[self.neck]]
        flat = np.arange(ids.size).reshape(ids.shape)
        laid, got = lay(self.at[self.neck], flat, np.column_stack([b.pos[ids].reshape(-1, 3), self.old[self.neck].reshape(-1, 2)]), NECK)
        q = laid[got].astype(np.float64)
        full = np.zeros((*got.shape, 3), np.float32)
        full[got] = read(source, q[:, 3:5] * body.size) * throat(q[:, :3])
        full = fill(full, got)
        h, w = full.shape[:2]
        for x, y, start, size, scale in self.scraps:  # each with a rim, which its edge runs on into
            u, v = np.meshgrid(np.arange(x - 13, x + int(size[0] * scale) + 13), np.arange(h - STRIP, h))
            old = np.clip((np.stack([u, v], axis=-1) + 0.5 - [x, y]) / scale, 0, size) + start
            full[h - STRIP:h, x - 13:x + int(size[0] * scale) + 13] = read(source, old.reshape(-1, 2) * body.size).reshape(*u.shape, 3)
        return Image.fromarray(np.clip(full, 0, 255).astype("u1"))


def throat(p):
    """The skin of her neck: its grain, and two faint creases that run round the front of it."""
    out, mm = grain(p, 0.12, 0.4, 0.3), p * 1000
    front = smooth(p[:, 2], 0.03, 0.06)
    for high, deep, seed in ((1383.0, 0.045, 41), (1364.5, 0.035, 42)):
        off = mm[:, 1] - high - 0.0022 * mm[:, 0] ** 2 - (noise3(mm / 19, seed) - 0.5) * 5
        out *= 1 - (deep * front * smooth(noise3(mm / 11, seed + 4), 0.25, 0.6) * np.exp(-(off / 0.42) ** 2))[:, None] * [0.8, 1.15, 1.15]
    return out


def sharper(b, squares, at, face, seam):
    """The picture of her face with what a photograph of this size cannot hold: pores where the skin has them, close on her nose and beside it,
    fine creases across her lips. `at`: where the corners of her `squares` lie in it; `seam`: height below which it runs into her neck."""
    size = face.size[0]
    lips = b.lips / max(b.lips.max(), 1e-9)
    laid, got = lay(at * size, b.faces[squares], np.column_stack([b.pos, lips]), (size, size))
    front = got & (laid[..., 2] > 0.025)
    q = laid[front].astype(np.float64)
    seen = np.asarray(face.filter(ImageFilter.GaussianBlur(3)), dtype=np.float32)[front]
    red = seen[:, 0] / np.maximum(seen[:, 1], 1)
    p, lip = q[:, :3], smooth(q[:, 3], 0.3, 0.6) * smooth(red / np.median(red), 1.05, 1.2)  # only what is really red
    x, y = np.abs(p[:, 0]), p[:, 1]
    eye = np.exp(-((x - 0.031) / 0.017) ** 2 - ((y - 1.514) / 0.011) ** 2)  # thin and smooth round her eyes
    close = np.clip(0.3 + 0.7 * np.exp(-(x / 0.03) ** 2 - ((y - 1.482) / 0.024) ** 2) + 0.3 * np.exp(-(x / 0.035) ** 2 - ((y - 1.552) / 0.02) ** 2), 0, 1)
    brow = smooth(y, 1.596, 1.561)
    down = smooth(y, seam + 0.012, seam - 0.006)  # below her chin it is the skin of her neck
    calm = (1 - 0.85 * eye) * (1 - lip) * brow
    much = grain(p, 0.1 * close * calm, 0.25 * (1 - 0.5 * eye) * (1 - lip) * brow, 0.2 * calm)  # her skin is smooth: one has to come close to see its pores
    much += (throat(p) - much) * down[:, None]
    mm = p * 1000
    fan = mm[:, 0] * (1 + 0.012 * (mm[:, 1] - 1449)) + 0.35 * (noise3(mm / 3, 51) - 0.5)
    row = lambda step, seed: noise3(np.column_stack([fan / step, mm[:, 1] / 9, fan * 0]), seed)
    crease = smooth(row(0.8, 52), 0.4, 0.14) * 0.8 + smooth(row(0.42, 53), 0.4, 0.12) * 0.45
    much *= 1 - (0.1 * crease * lip)[:, None] * [0.75, 1.1, 1.05]
    out = np.asarray(face, dtype=np.float32).copy()
    out[front] *= much
    # A picture is seen through its own smaller copies, which soften it by about a dot of the screen: that much is given back beforehand.
    soft = np.asarray(Image.fromarray(np.clip(out, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(1.7)), dtype=np.float32)
    k = np.zeros(got.shape, np.float32)
    k[front] = 0.55 * smooth(p[:, 2], 0.04, 0.08) * brow
    out += (out - soft) * k[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype("u1"))


def sharper_arms(arms, picture, strong=1.0):
    """The net of fine lines on the backs of her hands and the grain of her forearms, over the picture of her arms."""
    b = arms.b
    laid, got = arms.spread(np.column_stack([b.pos, b.share("hand", "finger")]))
    q, shine = laid[got].astype(np.float64), np.zeros(got.sum())
    for f in arms.fingers:
        shine = np.maximum(shine, arms.nail(q[:, :3], f)[0])
    hand = smooth(q[:, 3], 0.2, 0.8)
    out = np.asarray(picture, dtype=np.float32).copy()
    much = grain(q[:, :3], (0.7 - 0.4 * hand) * strong, (0.7 + 0.5 * hand) * min(1, 2 * strong), 0.0)
    out[got] *= 1 + (much - 1) * (1 - shine[:, None])
    return Image.fromarray(np.clip(out, 0, 255).astype("u1"))


def in_socket(b, squares, eyes):
    """Which squares lie behind her eyeballs, where nobody can ever see them."""
    p, hid = b.pos[b.faces[squares]], np.zeros(len(squares), bool)
    for side in (-1, 1):
        ball = eyes[eyes[:, 0] * side > 0]
        middle = (ball.min(axis=0) + ball.max(axis=0)) / 2
        wide = np.ptp(ball[:, 0]) / 2
        middle[2] = ball[:, 2].min() + wide  # the front of it bulges
        off = p - middle
        hid |= ((np.abs(off).max(axis=2) < 0.022) & ((off[..., 2] < 0.001) | (np.linalg.norm(off, axis=2) < wide - 0.0006))).all(axis=1)
    return hid


def rounded(pos, normals, tris, more, bow, fixed=None, above=-1.0, times=2, finer=None):
    """Triangles whose sides cut a corner of the outline short are split, and the new points put where the curve between their ends runs;
    the old ones stay where they are. `bow`: how far (metres) a side may lie beneath that curve. `more`: whatever else each point has, halfway between.
    Two parts that meet split the sides they share alike, so that no gap can open; between points that are `fixed`, and below the height `above`, nothing is split.
    `finer`: which sides to split in any case, by their middles, the way they face there and their lengths."""
    n0, fixed = len(tris), np.zeros(len(pos), bool) if fixed is None else fixed
    for _ in range(times):
        a, b_ = np.sort(np.concatenate([tris[:, [0, 1]], tris[:, [1, 2]], tris[:, [2, 0]]]), axis=1).T
        lines, which = np.unique(a.astype(np.int64) * len(pos) + b_, return_inverse=True)
        a, b_, which = lines // len(pos), lines % len(pos), which.reshape(3, -1).T
        way, na, nb = pos[b_] - pos[a], normals[a], normals[b_]
        long = np.linalg.norm(way, axis=1)
        rise = ((way * na).sum(axis=1)[:, None] * na - (way * nb).sum(axis=1)[:, None] * nb) / 8
        bend, off = (na * nb).sum(axis=1), np.linalg.norm(rise, axis=1)
        middle = (pos[a] + pos[b_]) / 2
        # Her lids and lips fit against each other as they are.
        x, y, z = np.abs(middle[:, 0]), middle[:, 1], middle[:, 2]
        still = (z > 0.088) & (((np.abs(x - 0.0305) < 0.022) & (np.abs(y - 1.5149) < 0.012)) | ((x < 0.032) & (np.abs(y - 1.4565) < 0.014)))
        split = (off > bow) & (bend > 0.35) & (y > above) & ~still & ~(fixed[a] & fixed[b_])
        if finer is not None:
            split |= finer(middle, na + nb, long)
        if not split.any():
            break
        rise *= np.minimum(1, 0.15 * long / np.maximum(off, 1e-12))[:, None]
        new = np.full(len(lines), -1)
        new[split] = len(pos) + np.arange(split.sum())
        a, b_ = a[split], b_[split]
        n = na[split] + nb[split]
        fixed = np.concatenate([fixed, np.zeros(len(a), bool)])
        pos = np.concatenate([pos, (middle - rise)[split]])
        normals = np.concatenate([normals, n / np.linalg.norm(n, axis=1, keepdims=True)])
        more = [np.concatenate([m, (m[a] + m[b_]) / 2]) for m in more]
        e = new[which]
        out = [tris[(e < 0).all(axis=1)]]
        for many in (1, 2, 3):
            for turn in range(3):
                t, f = np.roll(tris, -turn, axis=1), np.roll(e, -turn, axis=1)
                cut = f >= 0
                if many == 1:
                    s = cut[:, 0] & ~cut[:, 1] & ~cut[:, 2]
                    out += [np.stack(c, axis=1) for c in ((t[s, 0], f[s, 0], t[s, 2]), (f[s, 0], t[s, 1], t[s, 2]))]
                elif many == 2:
                    s = cut[:, 0] & cut[:, 1] & ~cut[:, 2]
                    out += [np.stack(c, axis=1) for c in ((f[s, 0], t[s, 1], f[s, 1]), (t[s, 0], f[s, 0], f[s, 1]), (t[s, 0], f[s, 1], t[s, 2]))]
                elif not turn:
                    s = cut.all(axis=1)
                    out += [np.stack(c, axis=1) for c in ((t[s, 0], f[s, 0], f[s, 2]), (f[s, 0], t[s, 1], f[s, 1]), (f[s, 2], f[s, 1], t[s, 2]), (f[s, 0], f[s, 1], f[s, 2]))]
        tris = np.concatenate(out)
    print(f"rounded: {n0} triangles, now {len(tris)}")
    return pos, normals, tris.astype(np.uint32), more
