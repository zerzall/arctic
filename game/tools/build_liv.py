#!/usr/bin/env python3
"""Build Liv, a young singer, as a skinned GLB on the same skeleton as Tamsin.

Made after the owner's own model and reference sheet: an ash-blonde bob to her shoulders with darker roots, blue-grey eyes, a wide choker of
pearls, a fitted white dress on thin straps and pointed white heels. Her face is made as finely as Tamsin's (build_heroine.py).
She is modelled with her ankles where Tamsin's are, though she stands on heels: the balls of her feet are LIFT lower, and the game raises her by that (js/women.js).

    python3 game/tools/build_liv.py [--cache DIR] [--out game/assets/liv.glb]
"""

import argparse
from pathlib import Path

import numpy as np

import build_heroine as h
import hair
import lips
import portrait
from meshops import hull, icosphere, nearest, ray_to_hull, ribbon, tube, vertex_normals
from mhdata import fetch

SKIN = (233, 195, 170)  # fair, with a warm undertone
MAKEUP = {"brows": (82, 63, 50), "pale": (132, 106, 86), "ink": 0.62, "under": 0.6, "blush": 0.12, "line": 0.55, "roots": (92, 74, 58)}
TILT = 30  # how far her heels are raised, in degrees
SOLE = 0.0035  # how thick the soles of her shoes are
HEM = 0.64  # how high her dress ends
smooth = h.smooth


def turned(p, at, degrees):
    """Turned about a line across her body at `at` (height, depth), toes down."""
    c, s = np.cos(np.radians(degrees)), np.sin(np.radians(degrees))
    y, z = p[:, 1] - at[0], p[:, 2] - at[1]
    return np.column_stack([p[:, 0], at[0] + c * y - s * z, at[1] + s * y + c * z])


class Liv:
    def stand(self, hero):
        """On her toes, as her shoes will hold her; from the ankle down everything then moves as one."""
        b, names = hero.body, hero.body.names
        for side in "LR":
            ankle, toe = hero.joint[f"foot.{side}"], hero.joint[f"toe.{side}"]
            foot, bend = names.index(f"foot.{side}"), names.index(f"toe.{side}")
            b.weights[:, foot] += b.weights[:, bend]
            b.weights[:, bend] = 0
            k = smooth(b.weights[:, foot], 0.05, 0.95)
            flat = smooth(b.pos[:, 2], toe[2] - 0.022, toe[2] + 0.014)  # her toes lie on the ground
            down = turned(b.pos, ankle[1:], TILT)
            ball = turned(np.array([[0, 0.012, toe[2] - 0.004]]), ankle[1:], TILT)[0]
            level = turned(down, ball[1:], -TILT)
            down += flat[:, None] * (level - down)
            mine = b.pos[:, 0] * np.sign(ankle[0]) > 0
            b.pos = np.where((mine & (k > 0))[:, None], b.pos + k[:, None] * (down - b.pos), b.pos)
        b.normals = vertex_normals(b.pos, np.concatenate([b.faces[:, [0, 1, 2]], b.faces[:, [0, 2, 3]]]))
        self.feet = b.used & (b.share("foot") > 0.5)
        self.ground = b.pos[self.feet, 1].min() - SOLE
        print(f"on her heels: LIFT {-self.ground:.4f} m")

    def top(self, hero):
        """The upper edge of her dress, by the way it faces: nearly straight in front with a soft dip in the middle, low across her back."""
        shoulder = hero.joint["upperArm.L"][1]
        ahead, side, back = shoulder - 0.026, shoulder - 0.078, shoulder - 0.112

        def at(front):
            corner = np.sqrt(np.clip(1 - front ** 2, 0, 1))  # 0 in the middle, 1 at her sides
            over = side + (ahead - side) * smooth(front, 0.12, 0.72) - 0.007 * smooth(corner, 0.5, 0.0)
            return np.where(front >= 0, over, side + (back - side) * smooth(-front, 0.05, 0.6))

        return at

    def hidden(self, hero):
        b, joint = hero.body, hero.joint
        front = np.cos(np.arctan2(b.pos[:, 0], b.pos[:, 2] - joint["chest"][2]))
        torso = b.share("hips", "spine", "chest", "upperChest", "thigh") > 0.75
        dressed = torso & (b.pos[:, 1] > HEM + 0.022) & (b.pos[:, 1] < self.top(hero)(front) - 0.03)
        toes = self.feet & (b.pos[:, 2] > self.vamp(hero) + 0.012)
        return dressed | toes

    def vamp(self, hero):
        """Where the closed front of her shoes begins."""
        return hero.joint["toe.L"][2] - 0.028

    def dress(self, hero):
        glb = hero.glb
        white = glb.material("dress", color=(0.93, 0.93, 0.92, 1), roughness=0.5, double=True)
        self.sheath(hero, white, glb.material("seam", color=(0.9, 0.9, 0.89, 1), roughness=0.5))
        self.pearls(hero, glb.material("pearl", color=(0.86, 0.8, 0.71, 1), roughness=0.24, metalness=0.08))
        self.heels(hero, glb.material("heel", color=(0.9, 0.895, 0.88, 1), roughness=0.3, double=True), glb.material("sole", color=(0.62, 0.5, 0.38, 1), roughness=0.6))

    def sheath(self, hero, material, seam):
        """Fitted from the bust to the hips and straight below them; closed between her legs, where it follows both."""
        b, joint = hero.body, hero.joint
        body = b.used & (b.share("hips", "spine", "chest", "upperChest", "thigh") > 0.55)
        cloud, own = b.pos[body], b.weights[body]
        columns, rows = 144, 150
        theta = np.linspace(0, 2 * np.pi, columns, endpoint=False)
        way = np.stack([np.sin(theta), np.cos(theta)], axis=1)
        tops = self.top(hero)(np.cos(theta))
        for _ in range(4):
            tops = tops * 0.5 + (np.roll(tops, 1) + np.roll(tops, -1)) * 0.25
        levels = HEM + (tops[None] - HEM) * np.linspace(0, 1, rows)[:, None]
        heights = np.arange(HEM - 0.02, tops.max() + 0.02, 0.006)
        radius, middle = np.zeros((len(heights), columns)), np.zeros(len(heights))
        for i, y in enumerate(heights):
            flat = cloud[np.abs(cloud[:, 1] - y) < 0.009][:, [0, 2]]
            middle[i] = (flat[:, 1].min() + flat[:, 1].max()) / 2
            radius[i] = ray_to_hull(hull(flat), np.array([0, middle[i]]), way)
        hips = joint["thigh.L"][1]
        # Below her seat it falls straight and keeps most of its width; the small of her back is bridged a little.
        widest = np.array([radius[(heights > hips - 0.1) & (heights < hips + 0.03), c].max() for c in range(columns)])
        fall = smooth(heights, hips - 0.03, hips - 0.16)[:, None]
        radius = np.maximum(radius, radius + (widest * 0.965 - radius) * fall * 0.9)
        for _ in range(12):
            radius[1:-1] = radius[1:-1] * 0.5 + (radius[:-2] + radius[2:]) * 0.25
            middle[1:-1] = middle[1:-1] * 0.5 + (middle[:-2] + middle[2:]) * 0.25
            high = heights > 1.02  # over her bust it lies in one soft curve
            for _ in range(7):
                radius[1:-1] += high[1:-1, None] * ((radius[:-2] + radius[2:]) / 2 - radius[1:-1]) * 0.5
            radius = radius * 0.6 + (np.roll(radius, 1, axis=1) + np.roll(radius, -1, axis=1)) * 0.2
        grid = np.zeros((rows, columns, 3))
        for c in range(columns):
            y = levels[:, c]
            out = np.interp(y, heights, radius[:, c]) + 0.0045 + 0.007 * smooth(y, HEM + 0.17, HEM)
            grid[:, c] = np.column_stack([out * way[c, 0], y, out * way[c, 1] + np.interp(y, heights, middle)])
        # Nowhere under her skin.
        points = grid.reshape(-1, 3)
        skin, facing = cloud, b.normals[body]
        for _ in range(3):
            near = nearest(points, skin)
            gap = ((points - skin[near]) * facing[near]).sum(axis=1)
            push = np.clip(0.0035 - gap, 0, 0.012) * (np.linalg.norm(points - skin[near], axis=1) < 0.03)
            points = points + facing[near] * push[:, None]
        grid = points.reshape(rows, columns, 3)
        for _ in range(3):
            grid[1:-1] = grid[1:-1] * 0.5 + (grid[:-2] + grid[2:]) * 0.25
            grid = grid * 0.6 + (np.roll(grid, 1, axis=1) + np.roll(grid, -1, axis=1)) * 0.2
        points = grid.reshape(-1, 3)
        weights = own[nearest(points, cloud)].copy()
        place = {n: i for i, n in enumerate(b.names)}
        loose = smooth(points[:, 1], hips + 0.05, hips - 0.05)
        swing = smooth(points[:, 1], hips + 0.06, HEM - 0.02) * (0.86 + 0.12 * smooth(np.abs(points[:, 0]), 0.03, 0.09))
        left = smooth(points[:, 0], -0.07, 0.07)
        skirt = np.zeros_like(weights)
        skirt[:, place["hips"]], skirt[:, place["thigh.L"]], skirt[:, place["thigh.R"]] = 1 - swing, swing * left, swing * (1 - left)
        weights = weights * (1 - loose[:, None]) + skirt * loose[:, None]
        w = weights.reshape(rows, columns, -1)
        for _ in range(6):  # evenly from one point to the next, so that it never puckers as she moves
            w[1:-1] = w[1:-1] * 0.5 + (w[:-2] + w[2:]) * 0.25
            w = w * 0.5 + (np.roll(w, 1, axis=1) + np.roll(w, -1, axis=1)) * 0.25
        weights = w.reshape(-1, w.shape[-1])
        wrapped = np.concatenate([grid, grid[:, :1]], axis=1)
        uv = np.stack([np.broadcast_to(np.linspace(0, 4, columns + 1), (rows, columns + 1)), wrapped[..., 1]], axis=-1)
        a = (np.arange(rows - 1)[:, None] * (columns + 1) + np.arange(columns)[None]).ravel()
        d = a + columns + 1
        tris = np.concatenate([np.column_stack([a, a + 1, d + 1]), np.column_stack([a, d + 1, d])])
        source = (np.arange(rows)[:, None] * columns + np.arange(columns + 1)[None] % columns).ravel()
        normals = vertex_normals(points, source[tris])
        hero.add("dress", wrapped.reshape(-1, 3), normals[source], uv.reshape(-1, 2), weights[source], tris, material)
        for row, size in ((rows - 1, 0.0021), (0, 0.0019)):
            pos, nrm, tri, src = tube(grid[row], size, closed=True)
            hero.add(f"dress-seam-{row}", pos, nrm, np.zeros((len(pos), 2)), w[row][src], tri, seam)
        self.straps(hero, grid, w, seam)
        self.wrap(hero, grid, w)

    def wrap(self, hero, grid, w):
        """A long plain skirt over it, from her waist to her ankles, which she puts on with her scarf near the mosque (js/women.js)."""
        names, columns, rows = hero.body.names, 72, 44
        place = {n: i for i, n in enumerate(names)}
        dress = grid[:, ::2]
        y = np.linspace(-0.035, 0.985, rows)
        hem = dress[0]
        middle = hem[:, 2].mean()
        out = np.empty((rows, columns, 3))
        for c in range(columns):
            near = np.column_stack([np.interp(y, dress[:, c, 1], dress[:, c, i]) for i in (0, 2)])
            way = near - [0, middle]
            way /= np.linalg.norm(way, axis=1, keepdims=True)
            turn = 2 * np.pi * c / columns
            fold = 0.011 * np.cos(9 * turn + 1.1 * np.sin(2 * turn)) + 0.006 * np.cos(17 * turn + 0.7)
            far = 0.009 + smooth(y, 0.84, 0.2) * (0.06 + fold) + smooth(y, 0.45, -0.05) * (0.05 + 0.6 * fold)
            flat = near + way * far[:, None]
            out[:, c] = np.column_stack([flat[:, 0], y, flat[:, 1]])
        points = out.reshape(-1, 3)
        above = w[:, ::2].reshape(-1, len(names))[nearest(points, dress.reshape(-1, 3))]
        side, low = smooth(points[:, 0], -0.15, 0.15), smooth(points[:, 1], 0.9, 0.62)
        thigh, shin = 0.92 * low, smooth(points[:, 1], 0.54, 0.24) * (0.42 + 0.5 * smooth(points[:, 2], middle + 0.02, middle - 0.08))  # behind her it goes with her heels
        hers = np.zeros_like(above)
        hers[:, place["hips"]] = 1 - thigh
        for s, k in (("L", side), ("R", 1 - side)):
            hers[:, place[f"thigh.{s}"]], hers[:, place[f"shin.{s}"]] = thigh * k * (1 - shin), thigh * k * shin
        hers = above * (1 - low[:, None]) + hers * low[:, None]
        a = (np.arange(rows - 1)[:, None] * columns + np.arange(columns)[None]).ravel()
        e = (np.arange(rows - 1)[:, None] * columns + (np.arange(columns)[None] + 1) % columns).ravel()
        tris = np.concatenate([np.column_stack([a, e, e + columns]), np.column_stack([a, e + columns, a + columns])])
        hero.add("wrap", points, vertex_normals(points, tris), np.zeros((len(points), 2)), hers, tris, hero.glb.material("wrap", color=(0.72, 0.69, 0.64, 1), roughness=0.95, double=True))

    def straps(self, hero, grid, w, material):
        """Two thin straps, from the corners of her neckline over her shoulders and down her back."""
        b, joint = hero.body, hero.joint
        near = np.flatnonzero(b.used & (b.share("chest", "upperChest", "clavicle", "upperArm", "neck") > 0.6))
        skin, facing, own = b.pos[near], b.normals[near], b.weights[near]
        ring, rim = grid[-1], w[-1]
        for side in (-1, 1):
            ends = [min((c for c in range(len(ring)) if (ring[c, 2] > ring[:, 2].mean()) == ahead), key=lambda c: abs(ring[c, 0] - side * x)) for ahead, x in ((True, 0.093), (False, 0.092))]
            a, z = ring[ends[0]], ring[ends[1]]
            pivot, steps = np.array([joint["upperArm.L"][1] - 0.07, joint["upperArm.L"][2] + 0.005]), 90
            t = np.linspace(0, 1, steps)
            angle = np.linspace(np.arctan2(a[1] - pivot[0], a[2] - pivot[1]), np.arctan2(z[1] - pivot[0], z[2] - pivot[1]) % (2 * np.pi), steps)
            x = a[0] + (z[0] - a[0]) * t + side * 0.006 * np.sin(np.pi * t)
            path = np.empty((steps, 3))
            slab = skin[np.abs(skin[:, 0] - side * 0.095) < 0.012][:, [1, 2]] - pivot
            turn, far = np.arctan2(slab[:, 0], slab[:, 1]), np.linalg.norm(slab, axis=1)
            turn[turn < -np.pi / 2] += 2 * np.pi
            reach = np.array([far[np.abs(turn - s) < 0.08].max(initial=0) for s in angle])
            reach = np.interp(angle, angle[reach > 0], reach[reach > 0])
            path = np.column_stack([x, pivot[0] + np.sin(angle) * reach, pivot[1] + np.cos(angle) * reach])
            for _ in range(6):
                index = nearest(path, skin)
                lift = ((path - skin[index]) * facing[index]).sum(axis=1)
                path[1:-1] += (facing[index] * (np.clip(lift, 0.0016, 0.0022) - lift)[:, None])[1:-1]
                path[:, 0] = path[:, 0] * 0.4 + x * 0.6
                path[0], path[-1] = a, z
                for _ in range(3):
                    path[1:-1] = path[1:-1] * 0.5 + (path[:-2] + path[2:]) * 0.25
            up = facing[nearest(path, skin)]
            for _ in range(12):
                up[1:-1] = up[1:-1] * 0.5 + (up[:-2] + up[2:]) * 0.25
            pos, nrm, tris, src = ribbon(path + up * 0.0008, up, 0.0034, 0.001)
            hers = own[nearest(path, skin)]
            for row, end in ((slice(0, 8), ends[0]), (slice(-8, None), ends[1])):
                k = np.linspace(1, 0, 8)[:: 1 if end == ends[0] else -1, None]
                hers[row] = hers[row] * (1 - k) + rim[end] * k
            for _ in range(4):
                hers[1:-1] = hers[1:-1] * 0.5 + (hers[:-2] + hers[2:]) * 0.25
            hero.add(f"strap{side}", pos, nrm, np.zeros((len(pos), 2)), hers[src], tris, material)

    def pearls(self, hero, material):
        """Six rows, close round her neck: the lowest rests where it meets her shoulders, and they hang lower in front."""
        b, joint = hero.body, hero.joint
        neck = b.used & (b.share("neck", "upperChest", "head") > 0.5) & (np.abs(b.pos[:, 0]) < 0.072)
        cloud, own = b.pos[neck], b.weights[neck]
        ball, faces = icosphere(2)
        size, tilt, base = 0.0034, 0.27, joint["neck"][1] + 0.0135
        pos, nrm, wgt, tris = [], [], [], []
        for row in range(6):
            y = base + row * size * 2.2
            level = cloud[:, 1] + tilt * (cloud[:, 2] - joint["neck"][2])
            ring = hull(cloud[np.abs(level - y) < 0.006][:, [0, 2]])
            closed = np.vstack([ring, ring[:1]])
            along = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(closed, axis=0), axis=1))])
            middle = ring.mean(axis=0)
            around = np.linspace(0, along[-1], 400, endpoint=False)
            line = np.column_stack([np.interp(around, along, closed[:, i]) for i in (0, 1)])
            for _ in range(20):
                line = line * 0.5 + (np.roll(line, 1, axis=0) + np.roll(line, -1, axis=0)) * 0.25
            line = line + (line - middle) / np.linalg.norm(line - middle, axis=1, keepdims=True) * size * (1.0 + 0.12 * (5 - row))
            closed = np.vstack([line, line[:1]])
            along = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(closed, axis=0), axis=1))])
            count = round(along[-1] / (size * 2.03))
            for k in range(count):
                s = (k + 0.5 * (row % 2)) / count * along[-1]
                p = np.array([np.interp(s, along, closed[:, i]) for i in (0, 1)])
                centre = np.array([p[0], y - tilt * (p[1] - joint["neck"][2]), p[1]])
                tris.append(faces + len(ball) * len(pos))
                pos.append(centre + ball * size)
                nrm.append(ball)
                wgt.append(np.repeat(own[nearest(centre[None], cloud)], len(ball), axis=0))
        pos, nrm, wgt, tris = (np.concatenate(a) for a in (pos, nrm, wgt, tris))
        hero.add("choker", pos, nrm, np.zeros((len(pos), 2)), wgt, tris, material)

    def heels(self, hero, leather, under):
        """Pointed slingbacks: closed over her toes and round her heel, open at the sides, on a thin tall heel."""
        b, names = hero.body, hero.body.names
        for side in "LR":
            sign = np.sign(hero.joint[f"foot.{side}"][0])
            mine = self.feet & (b.pos[:, 0] * sign > 0)
            foot = b.pos[mine] * [sign, 1, 1]  # both are made as her left
            only = np.zeros(len(names))
            only[names.index(f"foot.{side}")] = 1

            def add(name, pos, tris, material, crease=None):
                pos, tris = np.asarray(pos, dtype=float), np.asarray(tris)
                pos = pos * [sign, 1, 1]
                tris = tris if sign > 0 else tris[:, ::-1]
                facing = vertex_normals(pos, tris)
                facing[np.linalg.norm(facing, axis=1) < 0.5] = [0, 1, 0]
                hero.add(f"{name}.{side}", pos, facing, np.zeros((len(pos), 2)), np.tile(only, (len(pos), 1)), tris, material)

            def sheet(grid, closed=False, flip=False):
                rows, columns = grid.shape[:2]
                c = np.arange(columns if closed else columns - 1)
                a = (np.arange(rows - 1)[:, None] * columns + c[None]).ravel()
                e = (np.arange(rows - 1)[:, None] * columns + (c[None] + 1) % columns).ravel()
                tris = np.concatenate([np.column_stack([a, e, e + columns]), np.column_stack([a, e + columns, a + columns])])
                return grid.reshape(-1, 3), tris[:, ::-1] if flip else tris

            # The outline of her foot from above, seen from the back of the heel to the tip, and how high its underside is.
            back, front = foot[:, 2].min(), foot[:, 2].max()
            z = np.linspace(back + 0.004, front - 0.004, 46)
            inner, outer, low = (np.empty(len(z)) for _ in range(3))
            for i, at in enumerate(z):
                part = foot[np.abs(foot[:, 2] - at) < 0.005]
                low[i] = part[:, 1].min()
                part = part[part[:, 1] < low[i] + 0.03]
                inner[i], outer[i] = part[:, 0].min(), part[:, 0].max()
            for a in (inner, outer, low):
                for _ in range(4):
                    a[1:-1] = a[1:-1] * 0.5 + (a[:-2] + a[2:]) * 0.25
            tip = np.array([(inner[-8] * 0.52 + outer[-8] * 0.48), self.ground + 0.004, front + 0.03])
            vamp = self.vamp(hero)
            flat = z > vamp + 0.02
            low[flat] = self.ground + SOLE
            low = np.min([low, np.append(low[1:], low[-1]), np.append(low[0], low[:-1])], axis=0) + 0.0008  # nothing of her foot beneath it

            def edge(at, which):
                """Half of the outline: her foot's own as far as the balls of her toes, and from there drawn to a point."""
                line = np.interp(at, z, inner if which else outer)
                start = vamp + 0.03
                t = np.clip((at - start) / (tip[2] - start), 0, 1)
                wide = np.interp(start, z, inner if which else outer)
                point = tip[0] + (wide - tip[0]) * np.clip(1 - t ** 1.55, 0, 1) ** 0.86
                return np.where(at > start, point, line) + (-0.0022 if which else 0.0022) * np.clip((1 - t) * 6, 0, 1)

            # The sole: a thin sheet beneath all of it.
            along = np.concatenate([np.linspace(back - 0.003, vamp, 34), vamp + (tip[2] - vamp) * (1 - (1 - np.linspace(0, 1, 40)[1:]) ** 1.7)])
            height = np.interp(along, z, low)
            height = np.where(along > vamp, self.ground + SOLE + 0.004 * smooth(along, tip[2] - 0.05, tip[2]), height)
            for _ in range(6):
                height[1:-1] = height[1:-1] * 0.5 + (height[:-2] + height[2:]) * 0.25
            round_ = np.sqrt(np.clip(1 - np.clip((back + 0.022 - along) / 0.026, 0, 1) ** 2, 0, 1))
            left, right = edge(along, True), edge(along, False)
            waist = 1 - 0.3 * np.exp(-((along - (back + vamp) / 2 - 0.004) / 0.028) ** 2)  # narrow under her arch
            mid = (left + right) / 2
            left, right = (mid + (e - mid) * round_ * waist for e in (left, right))
            across = np.linspace(-1, 1, 11)
            def layer(drop, much=1.0):
                return np.stack([np.stack([mid + (right - left) / 2 * u * much, height - drop + 0.0015 * u * u * (along < vamp), along], axis=1) for u in across], axis=1)
            upper, lower = layer(0.0), layer(SOLE, 0.97)
            add("insole", *sheet(upper, flip=True), leather)
            add("sole", *sheet(lower), under)
            rim = np.concatenate([lower[:, -1], lower[::-1, 0]]), np.concatenate([upper[:, -1], upper[::-1, 0]])
            add("welt", *sheet(np.stack(rim), closed=True), leather)

            # The closed front: arches over her toes, lower and lower towards the tip.
            count = 30
            stations = np.linspace(0, 1, count)
            arcs = np.linspace(0, np.pi, 33)
            grid = np.empty((count, len(arcs), 3))
            tall = np.array([foot[(np.abs(foot[:, 2] - at) < 0.006), 1].max(initial=-9) if at < front - 0.004 else -9 for at in z])
            def roof(at):
                over = np.interp(at, z, tall)
                over = np.where(at > front - 0.02, np.interp(front - 0.02, z, tall), over)
                t = np.clip((at - (front - 0.03)) / (tip[2] - front + 0.03), 0, 1)
                return over + 0.003 + (self.ground + 0.0095 - over - 0.003) * t ** 0.8
            for j, arc in enumerate(arcs):
                s, c = np.sin(arc), np.cos(arc)
                begin = vamp + 0.017 * s ** 2.2 - 0.002  # cut low over her toes, longer at the sides
                at = begin + (tip[2] - begin) * (1 - (1 - stations) ** 1.5)
                base = np.interp(at, along, height)
                lo, hi = edge(at, True), edge(at, False)
                m, wide = (lo + hi) / 2, (hi - lo) / 2
                rise = roof(at) - base
                peak = -0.16 * wide  # highest over her great toe
                grid[:, j] = np.column_stack([m + wide * np.sign(c) * np.abs(c) ** 0.72 + peak * s ** 2, base + rise * s ** 0.8, at])
            for _ in range(2):
                grid[1:-1] = grid[1:-1] * 0.5 + (grid[:-2] + grid[2:]) * 0.25
            add("toe-cap", *sheet(grid), leather)
            def rolled(name, path, size=0.0011):
                pos, _, tris, _ = tube(path, size, sides=8)
                add(name, pos, tris, leather)
            rolled("vamp-edge", grid[0])

            # Round her heel: a low cup, highest behind.
            turn = np.linspace(-1.75, 1.75, 41)
            seat = np.array([(np.interp(back + 0.02, z, inner) + np.interp(back + 0.02, z, outer)) / 2, back + 0.03])
            ways = np.column_stack([np.sin(turn), -np.cos(turn)])
            rows = 14
            cup = np.empty((rows, len(turn), 3))
            under_ = np.interp(back + 0.01, along, height)
            for r in range(rows):
                f = r / (rows - 1)
                ys = np.interp(seat[1] + 0.03 * ways[:, 1], along, height) + f * (0.04 * np.cos(turn / 1.75 * np.pi / 2) + 0.006)
                for j in range(len(turn)):
                    part = foot[np.abs(foot[:, 1] - ys[j]) < 0.006]
                    part = part[part[:, 2] < seat[1] + 0.045][:, [0, 2]]
                    far = ray_to_hull(hull(part), seat, ways[j:j + 1])[0] + 0.0022
                    far = far if 0.012 < far < 0.045 else np.linalg.norm(cup[r, j - 1][[0, 2]] - seat)
                    cup[r, j] = [seat[0] + ways[j, 0] * far, ys[j], seat[1] + ways[j, 1] * far]
            for _ in range(4):
                cup[1:-1] = cup[1:-1] * 0.5 + (cup[:-2] + cup[2:]) * 0.25
                cup[:, 1:-1] = cup[:, 1:-1] * 0.5 + (cup[:, :-2] + cup[:, 2:]) * 0.25
            add("counter", *sheet(cup), leather)
            rolled("counter-edge", cup[-1])

            # A fine strap from the top of the cup along either side of her foot to the front, and one across her instep.
            def drawn(name, a, z_, bow, steps=30):
                t = np.linspace(0, 1, steps)[:, None]
                path = a + (z_ - a) * t + np.array(bow) * np.sin(np.pi * t)
                for _ in range(8):
                    near = nearest(path, foot)
                    way = b.normals[mine][near] * [sign, 1, 1]
                    lift = ((path - foot[near]) * way).sum(axis=1)
                    move = way * np.clip(0.0014 - lift, -0.004, 0.02)[:, None]
                    move[0] = move[-1] = 0
                    path = path + move
                    path[1:-1] = path[1:-1] * 0.5 + (path[:-2] + path[2:]) * 0.25
                rolled(name, path, 0.0014)
                return path
            high = len(turn) // 2
            for j, end, name in ((high - 11, 0, "strap-out" ), (high + 11, -1, "strap-in")):
                a = cup[-1, j]
                e = grid[0, 0 if a[0] > seat[0] else -1]
                drawn(name, a, e + [0, 0.004, 0], (0, 0.004, 0))
            at = vamp - 0.004  # and one across the root of her toes, just behind the front
            part = foot[np.abs(foot[:, 2] - at) < 0.005][:, :2]
            centre = np.array([(part[:, 0].min() + part[:, 0].max()) / 2, part[:, 1].min() + 0.008])
            fan = np.linspace(0.12, np.pi - 0.12, 40)
            ways = np.column_stack([np.cos(fan), np.sin(fan)])
            far = ray_to_hull(hull(part), centre, ways) + 0.0012
            rolled("strap-over", np.column_stack([centre + ways * far[:, None], at + 0.003 * (1 - np.sin(fan))]), 0.0013)

            # The heel itself: broad where it carries her, then thin as a pencil.
            f = np.linspace(0, 1, 22)
            top_y, foot_y = np.interp(back + 0.018, along, height) - 0.001, self.ground
            ring = np.linspace(0, 2 * np.pi, 20, endpoint=False)
            wide = 0.0052 + 0.0165 * (1 - f) ** 3.2
            deep = 0.005 + 0.0175 * (1 - f) ** 2.6
            behind = back + 0.0005 + 0.0065 * smooth(f, 0, 0.6)
            grid = np.stack([np.column_stack([seat[0] + wide[i] * np.sin(ring), np.full(20, top_y + (foot_y - top_y) * f[i]), behind[i] + deep[i] - deep[i] * np.cos(ring)]) for i in range(len(f))])
            top = np.interp(grid[0, :, 2], along, height) - 0.0005
            grid[:, :, 1] += (top - top_y)[None] * (1 - f[:, None]) ** 2
            add("stiletto", *sheet(grid, closed=True), leather)
            cap = np.vstack([grid[-1], grid[-1].mean(axis=0)])
            add("heel-tip", cap, [(20, k, (k + 1) % 20) for k in range(20)], under)

    def hair(self):
        """The bob: to just above her shoulders, almost straight, its ends turned in a little."""
        share = 0.77
        hair.LONG, hair.WAVE, hair.CROWN, hair.HOLD, hair.BROW, hair.CLOTH = 1.375 * share, 0.4, 0.035, 0.15, 0.62, 0.02
        hair.GUIDES = hair.TUCKED = hair.trimmed(hair.GUIDES, share)  # the same on both sides: her ears lie under it
        hair.LOOSE, hair.PART = 0.0, {1: (0.33, 0.12), -1: (0.36, 0.11)}


def build(assets, out):
    portrait.BASE = SKIN
    h.MAKEUP |= MAKEUP
    # Slimmer in the arm than Tamsin, who climbs trees.
    h.SHAPE |= {"armslegs/%-upperarm-muscle-incr": 0.0, "armslegs/%-upperarm-fat-decr": 0.7, "armslegs/%-upperarm-scale-horiz-decr": 0.3, "armslegs/%-lowerarm-fat-decr": 0.55}
    # Her mouth is softer and less full, and does not pout.
    h.SHAPE |= {"expression/units/caucasian/mouth-protusion": 0.0, "expression/units/caucasian/mouth-pursing": 0.06, "mouth/mouth-upperlip-volume-incr": 0.15, "mouth/mouth-upperlip-height-incr": 0.2,
                "mouth/mouth-lowerlip-volume-incr": 0.05, "expression/units/caucasian/mouth-corner-puller": 0.1}
    middle = lips.UPPER[-1][1]
    lips.UPPER, lips.LOWER = [(x, middle + (y - middle) * 0.82) for x, y in lips.UPPER], [(x, middle + (y - middle) * 0.95) for x, y in lips.LOWER]
    h.build(assets, out, outfit="dress", other=Liv())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "starbough")
    parser.add_argument("--out", type=Path, default=h.GAME / "assets" / "liv.glb")
    args = parser.parse_args()
    build(fetch(args.cache), args.out)
