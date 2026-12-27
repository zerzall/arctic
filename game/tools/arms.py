"""Tamsin's arms and hands: a picture of their own, painted on their shape.

The photograph of a body gives a hand a few hundred dots. Here both arms share one picture that is
three times as fine, and what makes a hand look alive is painted where the joints say it belongs:
nails with their pale moons and tips, the small folds over the knuckles, blood in the fingertips,
veins that shimmer through. The left arm wears the picture of the right one, mirrored.
"""
import numpy as np
from PIL import Image, ImageFilter

SIZE = (2048, 1216)
TONE = np.array([211, 167, 149], dtype=np.float32)
# Outline of each nail as it is modelled, in millimetres: middle and half width across, tip and root counted from the fingertip.
NAILS = {"1": (0.45, 5.05, 1.0, 11.5), "2": (-0.1, 3.75, 0.8, 12.2), "3": (-0.2, 3.85, 0.9, 11.6),
         "4": (0.2, 3.85, 0.9, 11.8), "5": (-0.3, 3.0, 0.8, 7.0)}


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def noise3(p, seed=0):
    """Soft noise in space, 0..1, so that no seam of the picture shows."""
    i = np.floor(p).astype(np.int64)
    f = (p - i).astype(np.float32)
    f = f * f * (3 - 2 * f)
    total = 0
    for corner in range(8):
        o = np.array([corner & 1, corner >> 1 & 1, corner >> 2 & 1])
        at = i + o
        n = at[..., 0] * 374761393 + at[..., 1] * 668265263 + at[..., 2] * 2147483647 + seed * 1274126177
        n = (n ^ (n >> 13)) * 1274126177 & 0x7FFFFFFF
        total = total + ((n ^ (n >> 16)) % 4096) / 4095 * (f[..., 0] if o[0] else 1 - f[..., 0]) * (f[..., 1] if o[1] else 1 - f[..., 1]) * (f[..., 2] if o[2] else 1 - f[..., 2])
    return total


def unit(a):
    return a / np.linalg.norm(a)


class Arms:
    """Which faces belong to the arms, and where they lie in their picture."""

    def __init__(self, b, faces):
        self.b = b
        uv = b.uvs[b.face_uvs[faces]].copy()
        uv[..., 1] = 1 - uv[..., 1]
        arm = (b.share("upperArm", "foreArm", "hand", "finger")[b.faces[faces]] > 0.3).all(axis=1)
        arm &= ((uv[..., 1] > 0.09) & (uv[..., 1] < 0.29) | (uv[..., 1] > 0.79) & (uv[..., 0] > 0.35)).all(axis=1)
        self.faces, self.rest = faces[arm], faces[~arm]
        uv = uv[arm]
        self.right = b.pos[b.faces[self.faces]][..., 0].mean(axis=1) < 0
        self.hand = uv[..., 1].mean(axis=1) > 0.5
        self.boxes = {}
        for hand in (True, False):
            mine = self.hand == hand
            left, right = uv[mine & ~self.right].reshape(-1, 2), uv[mine & self.right].reshape(-1, 2)
            middle = left[:, 0].min() + right[:, 0].max()
            uv[mine & ~self.right, :, 0] = middle - uv[mine & ~self.right, :, 0]
            both = uv[mine].reshape(-1, 2)
            self.boxes[hand] = both.min(axis=0), both.max(axis=0)
        edge = 12
        (h0, h1), (a0, a1) = self.boxes[True], self.boxes[False]
        fine = min((SIZE[1] - 2 * edge) / (h1 - h0)[1], 1200 / (h1 - h0)[0])
        wide = min((SIZE[0] - (h1 - h0)[0] * fine - 4 * edge) / (a1 - a0)[1], (SIZE[1] - 2 * edge) / (a1 - a0)[0])
        at = np.empty_like(uv)  # in dots
        at[self.hand] = (uv[self.hand] - h0) * fine + edge
        at[~self.hand] = ((uv[~self.hand] - a0) * wide)[..., ::-1] + [SIZE[0] - edge - (a1 - a0)[1] * wide, edge]
        self.at = at
        # The same places in metres of skin: the pores are drawn by these (heroine.js).
        p = b.pos[b.faces[self.faces]]
        for mine in (self.hand, ~self.hand):
            metres = np.linalg.norm(p[mine, 0] - p[mine, 2], axis=1).sum() / np.linalg.norm(at[mine, 0] - at[mine, 2], axis=1).sum()
            at_ = at[mine] * metres
            self.metres = np.empty_like(at) if not hasattr(self, "metres") else self.metres
            self.metres[mine] = at_ - at_.reshape(-1, 2).mean(axis=0)
        self.fingers = {f: self.finger(f, ".R") for f in "12345"}

    def finger(self, f, side):
        """The frame of a fingertip: its joint, along it, across it, out through the nail; and how far the tip is."""
        b = self.b
        j = {n: b.joints[i] for i, n in enumerate(b.names)}
        own = np.flatnonzero((b.share(f"finger{f}-3{side}") > 0.5) & b.used)
        root = j[f"finger{f}-3{side}"]
        way = (b.pos[own] - root) @ (root - j[f"finger{f}-2{side}"])
        a = unit(b.pos[own][np.argsort(-way)[:20]].mean(axis=0) - root)
        far = (b.pos[own] - root) @ a
        near = b.normals[own[far > far.max() - 0.011]]  # the nail has the most points, so it wins
        d = near.mean(axis=0)
        for _ in range(6):
            d = unit(d - a * (d @ a))
            d = near[(near @ d) > 0.8].mean(axis=0)
        d = unit(d - a * (d @ a))
        s = np.cross(a, d) * (1 if side == ".R" else -1)
        return {"joints": [j[f"finger{f}-{k}{side}"] for k in (1, 2, 3)], "root": root, "along": a, "out": d, "across": s, "tip": far.max()}

    def nail(self, p, f, side=".R", soft=0.25):
        """How much each point (metres) lies on the nail, and where on it: 0 at its tip, 1 at its root."""
        g = self.finger(f, side) if side != ".R" else self.fingers[f]
        middle, half, tip, root = NAILS[f]
        q = p - g["root"]
        x = ((q @ g["across"]) * 1000 - middle) / half
        y = ((g["tip"] - q @ g["along"]) * 1000 - tip) / (root - tip)
        bent = np.where(y > 0.55, (y - 0.55) / 0.45, np.clip((0.22 - y) / 0.22, 0, None) * 0.8)
        far = (np.abs(x) ** 2.5 + np.abs(bent) ** 2.3) ** 0.42  # 1 on the outline
        on = smooth(far, 1 + soft / half, 1 - soft / half) * smooth(q @ g["out"], 0.0005, 0.002)
        return on, y, far

    def corners(self):
        """Corners for the mesh: ids, places in the picture, triangles, and (metres, metres, nail) for the shader."""
        b, seen, ids, coords, extra, tris = self.b, {}, [], [], [], []
        verts = b.faces[self.faces]
        shine = np.zeros(len(b.pos))
        for f in NAILS:
            for side in (".R", ".L"):
                own = np.flatnonzero(b.share(f"finger{f}-3{side}") > 0.5)
                shine[own] = np.maximum(shine[own], self.nail(b.pos[own], f, side)[0])
        for k, face in enumerate(verts):
            now = []
            for c, v in enumerate(face):
                key = (int(v), round(self.at[k, c, 0] * 8), round(self.at[k, c, 1] * 8))
                if key not in seen:
                    seen[key] = len(ids)
                    ids.append(v)
                    coords.append(self.at[k, c] / SIZE)
                    extra.append([*self.metres[k, c], shine[v]])
                now.append(seen[key])
            tris += [(now[0], now[1], now[2]), (now[0], now[2], now[3])]
        return np.array(ids), np.array(coords), np.array(tris, dtype=np.uint32), np.array(extra)

    def spread(self, values, scale=1):
        """Lay numbers given at the points of the right arm out over the picture."""
        w, h = SIZE[0] // scale, SIZE[1] // scale
        out, got = np.zeros((h, w, values.shape[-1]), np.float32), np.zeros((h, w), bool)
        for q, ids in zip(self.at[self.right] / scale, self.b.faces[self.faces[self.right]]):
            for t in ((0, 1, 2), (0, 2, 3)):
                p, a = q[list(t)], values[ids[list(t)]]
                x0, y0 = np.maximum(np.floor(p.min(axis=0) - 0.5).astype(int), 0)
                x1, y1 = np.minimum(np.ceil(p.max(axis=0) + 0.5).astype(int), [w - 1, h - 1])
                x, y = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(y0, y1 + 1) + 0.5)
                (ax, ay), (bx, by) = p[1] - p[0], p[2] - p[0]
                area = ax * by - bx * ay
                if abs(area) < 1e-9:
                    continue
                w1 = ((x - p[0, 0]) * by - bx * (y - p[0, 1])) / area
                w2 = (ax * (y - p[0, 1]) - (x - p[0, 0]) * ay) / area
                inside = (w1 >= -1e-3) & (w2 >= -1e-3) & (w1 + w2 <= 1.001)
                if inside.any():
                    w1, w2 = w1[inside][:, None], w2[inside][:, None]
                    out[y0:y1 + 1, x0:x1 + 1][inside] = a[0] * (1 - w1 - w2) + a[1] * w1 + a[2] * w2
                    got[y0:y1 + 1, x0:x1 + 1][inside] = True
        return out, got

    def picture(self, fair=None):
        """The skin of her arms and hands. `fair`: the colour of clear skin without freckles, whose veins and patches hardly show."""
        b, rng = self.b, np.random.default_rng(23)
        shares = [b.share(f"finger{f}") for f in NAILS]
        near_hand = b.share("hand", "finger")
        laid, got = self.spread(np.column_stack([b.pos, b.normals, *shares, near_hand]))
        q = laid[got].astype(np.float64)
        p, n, share, hand = q[:, :3], q[:, 3:6], q[:, 6:11], q[:, 11]
        n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
        mm = p * 1000
        c = np.repeat(TONE[None], len(p), axis=0).astype(np.float64)

        def tint(colour, much):
            nonlocal c
            c = c * (1 - much[:, None]) + c * (np.array(colour) / TONE) * much[:, None]

        # Blood and pallor in soft patches, and the grain of the skin.
        tint((219, 163, 146), 0.4 * smooth(noise3(mm / 21, 1), 0.45, 0.85))
        tint((212, 173, 154), 0.45 * smooth(noise3(mm / 15, 2), 0.5, 0.9))
        c *= (1 + 0.035 * (noise3(mm / 5.5, 3) - 0.5) + 0.045 * (noise3(mm / 1.3, 4) - 0.5) + 0.05 * (noise3(mm / 0.55, 5) - 0.5))[:, None]

        joint = {name: b.joints[i] for i, name in enumerate(b.names)}
        along = unit(joint["finger3-1.R"] - joint["hand.R"])
        over = joint["finger2-1.R"] - joint["finger5-1.R"]
        over = unit(over - along * (over @ along))
        back = np.cross(along, over)
        palm = hand * smooth(n @ back, 0.15, -0.5)
        tint((221, 166, 150), 0.45 * palm)

        # Veins: under the back of the hand and the inside of the forearm.
        winding = mm / [17, 17, 17] + 1.6 * (noise3(mm / 24, 8)[:, None] - 0.5)
        ridge = smooth(np.abs(noise3(winding, 9) - 0.5), 0.055, 0.0)
        seen = smooth(hand, 0.3, 0.8) * smooth(n @ back, 0.35, 0.8) * (1 - share.max(axis=1)) + 0.75 * smooth(hand, 0.6, 0.1) * smooth(n @ back, -0.2, -0.75)
        tint((184, 163, 155), 0.38 * ridge * seen)

        shade = np.ones(len(p))
        for k, f in enumerate(NAILS):
            g = self.fingers[f]
            some = np.flatnonzero((share[:, k] > 0.3) | (np.linalg.norm(p - g["joints"][0], axis=1) < 0.02))
            c[some], shade[some] = self.digit(k, f, g, p[some], n[some], smooth(share[some, k], 0.35, 0.65), c[some], shade[some])

        # The three lines of the palm, and the folds of the wrist.
        x, z = ((p - joint["hand.R"]) @ over) * 1000, ((p - joint["hand.R"]) @ along) * 1000
        far_down = np.linalg.norm(joint["finger3-1.R"] - joint["hand.R"]) * 1000
        for line in (((0.42, 0.80), (0.1, 0.70), (-0.2, 0.72), (-0.42, 0.80)), ((0.44, 0.66), (0.15, 0.58), (-0.15, 0.47), (-0.35, 0.38)),
                     ((0.44, 0.67), (0.22, 0.52), (0.1, 0.32), (0.12, 0.08))):
            a, t = np.array(line), np.linspace(0, 1, 40)[:, None]
            way = (1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * a[1] + 3 * (1 - t) * t ** 2 * a[2] + t ** 3 * a[3]
            way = way * [70, far_down]
            close = self.near(x, z, way)
            fades = smooth(np.abs(x) / 70, 0.44, 0.3) * smooth(z / far_down, 0.1, 0.25)
            shade -= palm * fades * 0.11 * np.exp(-((close + (noise3(mm / 2, 70) - 0.5) * 0.6) / 0.6) ** 2)
        inner = smooth(n @ back, 0.0, -0.5)
        for off, deep in ((-1.0, 0.08), (-6.5, 0.05)):
            shade -= inner * deep * np.exp(-((z - off - (noise3(mm / 6, 71) - 0.5) * 3) / 0.4) ** 2)

        # Her elbow, and a few small freckles.
        elbow = np.linalg.norm(p - joint["foreArm.R"], axis=1) * 1000
        behind = smooth(n[:, 2], -0.1, -0.7)
        tint((214, 148, 130), 0.4 * np.exp(-(elbow / 34) ** 2) * behind)
        shade -= 0.05 * np.exp(-(elbow / 26) ** 2) * behind * smooth(np.abs(noise3(mm / [3.5, 1.6, 3.5], 72) - 0.5), 0.09, 0.0)
        for spot in () if fair else rng.choice(np.flatnonzero(hand < 0.5), 16, replace=False):
            d = np.linalg.norm(p - p[spot], axis=1) * 1000
            shade -= rng.uniform(0.08, 0.24) * smooth(d, rng.uniform(0.7, 1.3), 0.3)

        c = TONE + (c - TONE) * (0.6 if fair else 1.35)  # daylight washes much of it out again
        c *= (1 - (1 - np.clip(shade, 0.5, 1.1))[:, None] * ([0.6, 0.95, 1.0] if fair else [1.15, 1.5, 1.56]))
        tone = np.array(fair or TONE, dtype=np.float32)
        c *= tone / TONE
        full = np.zeros((*got.shape, 3), np.float32)
        full[got] = c
        # Past the edges of the skin the colour goes on, so that no seam shows from afar.
        fill, on = full.copy(), got.astype(np.float32)
        for radius in (2, 6, 18, 60):
            blur = lambda a: np.asarray(Image.fromarray(np.clip(a, 0, 255).astype("u1")).filter(ImageFilter.BoxBlur(radius)), dtype=np.float32)
            weight = blur(on * 255)[..., None] / 255
            fresh = np.where(weight > 0.02, blur(fill) / np.maximum(weight, 0.02), 0)
            empty = (on == 0) & (weight[..., 0] > 0.02)
            fill[empty] = fresh[empty]
            on = np.maximum(on, empty)
        fill[on == 0] = tone
        return Image.fromarray(np.clip(fill, 0, 255).astype("u1"))

    def digit(self, k, f, g, p, n, own, c, shade):
        """One finger: its knuckles, its tip, its nail."""
        mm = p * 1000

        def tint(colour, much):
            return c * (1 - much[:, None]) + c * (np.array(colour) / TONE) * much[:, None]

        wave = (noise3(mm / 1.9, 20 + k) - 0.5) * 0.8
        for number, (at, turn) in enumerate(zip(g["joints"], (0.0, 1.0, 0.8))):
            way = unit(g["joints"][2] - g["joints"][1]) if number < 2 else g["along"]
            out = unit(g["out"] - way * (g["out"] @ way))
            d = ((p - at) @ way) * 1000
            top, under = smooth(n @ out, 0.25, 0.8), smooth(n @ out, -0.1, -0.6)
            mine = own if number else smooth(np.linalg.norm(p - at, axis=1), 0.02, 0.012)
            # A knuckle: warmer, and gathered into short folds that run across it.
            c = tint((219, 152, 135), (0.36 if number else 0.24) * np.exp(-(d / 5.5) ** 2) * top * mine)
            if f == "1" and number == 1:
                turn, under = 0.35, under * 0
            if number:
                for off, deep in ((-3.3, 0.35), (-2.1, 0.6), (-1.0, 0.85), (0.0, 1.0), (1.1, 0.75), (2.2, 0.45)):
                    x = d - off * (0.8 if f == "5" else 1.0) - wave
                    broken = smooth(noise3(mm / 2.8 + off * 7, 50 + k), 0.2, 0.55)
                    shade = shade - mine * top * turn * deep * broken * (0.15 * np.exp(-(x / 0.27) ** 2) - 0.05 * np.exp(-((x - 0.55) / 0.3) ** 2))
                for off in (-0.7, 0.9) if number == 1 else (0.0,):
                    shade = shade - mine * under * 0.13 * np.exp(-((d - off - wave * 0.6) / 0.4) ** 2)
        # The tip is flushed; the nail lies in a fold, pale where it grows and where it ends.
        from_tip = (g["tip"] - (p - g["root"]) @ g["along"]) * 1000
        c = tint((222, 150, 135), 0.34 * own * smooth(from_tip, 14, 2))
        last = own * smooth(((p - g["joints"][2]) @ g["along"]) * 1000, 0, 3)
        on, y, far = self.nail(p, f)
        on, fold = on * last, np.exp(-((far - 1.045) / 0.05) ** 2) * last * smooth((p - g["root"]) @ g["out"], 0.0003, 0.0018)
        shade = shade - 0.2 * fold * (1 - on) * smooth(y, 0.02, 0.2)
        middle, half, tip, root = NAILS[f]
        across = (((p - g["root"]) @ g["across"]) * 1000 - middle) / half
        nail = np.array([228, 172, 160.0]) + np.array([5, 9, 9.0]) * smooth(np.abs(y - 0.45), 0.1, 0.45)[:, None]
        nail += np.array([12, 24, 24.0]) * (smooth(y + 0.36 * across ** 2, 0.83, 0.92) * (0.0 if f == "5" else 0.6))[:, None]
        nail += (np.array([240, 221, 208.0]) - nail) * 0.8 * smooth(y * (root - tip) - 0.5 * across ** 2, 1.15, 0.8)[:, None]
        nail *= (1 + 0.02 * (noise3(np.column_stack([across * 9, y * 0.8, y * 0]), 60) - 0.5))[:, None]
        return c * (1 - on[:, None]) + nail * on[:, None], shade + (1 - shade) * on

    @staticmethod
    def near(x, z, way):
        """How far points lie from a winding line."""
        best = np.full(len(x), 1e9)
        for a, b in zip(way[:-1], way[1:]):
            d = b - a
            t = np.clip(((x - a[0]) * d[0] + (z - a[1]) * d[1]) / (d @ d), 0, 1)
            best = np.minimum(best, np.hypot(x - a[0] - t * d[0], z - a[1] - t * d[1]))
        return best
