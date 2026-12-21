"""Small geometry helpers used by the heroine builder."""

import numpy as np


def vertex_normals(positions, triangles):
    normals = np.zeros_like(positions)
    a, b, c = (positions[triangles[:, i]] for i in range(3))
    face = np.cross(b - a, c - a)
    for i in range(3):
        np.add.at(normals, triangles[:, i], face)
    length = np.linalg.norm(normals, axis=1, keepdims=True)
    return normals / np.maximum(length, 1e-12)


def split_by_uv(face_verts, face_uvs, uvs):
    """Faces (lists of vertex ids and uv ids) -> unique corners and triangles."""
    corners, tris, seen = [], [], {}
    for verts, tex in zip(face_verts, face_uvs):
        ids = []
        for v, t in zip(verts, tex):
            key = (int(v), int(t))
            if key not in seen:
                seen[key] = len(corners)
                corners.append(key)
            ids.append(seen[key])
        for k in range(1, len(ids) - 1):
            tris.append((ids[0], ids[k], ids[k + 1]))
    vertex = np.array([c[0] for c in corners])
    coords = uvs[[c[1] for c in corners]].copy()
    coords[:, 1] = 1.0 - coords[:, 1]  # glTF counts v from the top
    return vertex, coords, np.array(tris, dtype=np.uint32)


def catmull_clark(points, quads, face_uvs, uvs, attributes):
    """One level of Catmull-Clark. Old vertices keep their numbers.

    `attributes` are per-vertex arrays that are simply averaged (skin weights...).
    Returns points, quads, face_uvs, uvs and the extended attributes.
    """
    n, m = len(points), len(quads)
    ends = np.stack([quads, np.roll(quads, -1, axis=1)], axis=2).reshape(-1, 2)
    edges, which = np.unique(np.sort(ends, axis=1), axis=0, return_inverse=True)
    which = which.reshape(m, 4)
    k = len(edges)

    face_point = points[quads].mean(axis=1)
    faces_on_edge = np.bincount(which.ravel(), minlength=k)
    face_sum = np.zeros((k, 3))
    np.add.at(face_sum, which.ravel(), np.repeat(face_point, 4, axis=0))
    middle = points[edges].mean(axis=1)
    edge_point = np.where(faces_on_edge[:, None] == 2,
                          (points[edges].sum(axis=1) + face_sum) / 4, middle)

    valence = np.zeros(n)
    np.add.at(valence, edges.ravel(), 1)
    f_sum, f_count, r_sum = np.zeros((n, 3)), np.zeros(n), np.zeros((n, 3))
    np.add.at(f_sum, quads.ravel(), np.repeat(face_point, 4, axis=0))
    np.add.at(f_count, quads.ravel(), 1)
    np.add.at(r_sum, edges.ravel(), np.repeat(middle, 2, axis=0))

    moved = points.copy()
    used = valence > 0
    v = valence[used, None]
    moved[used] = (f_sum[used] / f_count[used, None] + 2 * r_sum[used] / v + (v - 3) * points[used]) / v
    border = edges[faces_on_edge == 1]
    if len(border):
        total, count = np.zeros((n, 3)), np.zeros(n)
        for a, b in (border.T, border.T[::-1]):
            np.add.at(total, a, points[b])
            np.add.at(count, a, 1)
        on = count == 2
        moved[on] = 0.75 * points[on] + 0.125 * total[on]

    new_points = np.concatenate([moved, edge_point, face_point])
    extended = [np.concatenate([a, a[edges].mean(axis=1), a[quads].mean(axis=1)]) for a in attributes]

    e = which + n
    centre = np.arange(m) + n + k
    new_quads = np.stack([
        np.stack([quads[:, i], e[:, i], centre, e[:, (i - 1) % 4]], axis=1) for i in range(4)
    ], axis=1).reshape(-1, 4)

    corner = uvs[face_uvs]  # m x 4 x 2
    mid = (corner + np.roll(corner, -1, axis=1)) / 2
    heart = corner.mean(axis=1)
    child = np.stack([
        np.stack([corner[:, i], mid[:, i], heart, mid[:, (i - 1) % 4]], axis=1) for i in range(4)
    ], axis=1).reshape(-1, 2)
    new_uvs, new_face_uvs = np.unique(np.round(child, 6), axis=0, return_inverse=True)
    return new_points, new_quads, new_face_uvs.reshape(-1, 4), new_uvs, extended


def hull(points):
    """Convex hull of 2D points, counter-clockwise (monotone chain)."""
    pts = sorted(map(tuple, points))

    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and ((out[-1][0] - out[-2][0]) * (p[1] - out[-2][1])
                                    - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0])) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]

    return np.array(half(pts) + half(pts[::-1]))


def ray_to_hull(polygon, centre, directions):
    """Distance from `centre` to the hull edge along each unit direction."""
    edge = np.roll(polygon, -1, axis=0) - polygon
    normal = np.stack([edge[:, 1], -edge[:, 0]], axis=1)
    normal /= np.maximum(np.linalg.norm(normal, axis=1, keepdims=True), 1e-12)
    height = ((polygon - centre) * normal).sum(axis=1)
    facing = directions @ normal.T
    reach = np.where(facing > 1e-6, height[None, :] / np.where(facing > 1e-6, facing, 1), np.inf)
    return reach.min(axis=1)


def nearest(points, cloud):
    """Index of the closest cloud point for every point."""
    out = np.empty(len(points), dtype=np.int64)
    for start in range(0, len(points), 512):
        block = points[start:start + 512]
        d = ((block[:, None, :] - cloud[None, :, :]) ** 2).sum(axis=2)
        out[start:start + 512] = d.argmin(axis=1)
    return out


def tube(path, radius, sides=6, closed=False):
    """Positions, normals, triangles and source index for a tube along a polyline."""
    path = np.asarray(path)
    count = len(path)
    pos, nrm, src, tris = [], [], [], []
    angles = np.linspace(0, 2 * np.pi, sides, endpoint=False)
    for i, p in enumerate(path):
        ahead = path[(i + 1) % count] if closed or i + 1 < count else p
        behind = path[i - 1] if closed or i > 0 else p
        axis = ahead - behind
        axis /= max(np.linalg.norm(axis), 1e-9)
        helper = np.array([0.0, 1.0, 0.0]) if abs(axis[1]) < 0.9 else np.array([1.0, 0.0, 0.0])
        u = np.cross(axis, helper)
        u /= np.linalg.norm(u)
        v = np.cross(axis, u)
        for t in angles:
            n = u * np.cos(t) + v * np.sin(t)
            pos.append(p + n * radius)
            nrm.append(n)
            src.append(i)
    for i in range(count if closed else count - 1):
        for s in range(sides):
            a, b = i * sides + s, i * sides + (s + 1) % sides
            c, d = ((i + 1) % count) * sides + s, ((i + 1) % count) * sides + (s + 1) % sides
            tris += [(a, b, d), (a, d, c)]
    return np.array(pos), np.array(nrm), np.array(tris), np.array(src)


def ribbon(path, up, half, thick, sides=8):
    """A flat band along a polyline: `up` is the direction its face points at each step."""
    path = np.asarray(path)
    along = np.gradient(path, axis=0)
    across = np.cross(along, up)
    across /= np.maximum(np.linalg.norm(across, axis=1, keepdims=True), 1e-9)
    face = np.cross(across, along)
    face /= np.maximum(np.linalg.norm(face, axis=1, keepdims=True), 1e-9)
    angles = np.linspace(0, 2 * np.pi, sides, endpoint=False)
    pos, nrm, src, tris = [], [], [], []
    for i in range(len(path)):
        for t in angles:
            pos.append(path[i] + across[i] * np.cos(t) * half + face[i] * np.sin(t) * thick)
            n = across[i] * np.cos(t) / half + face[i] * np.sin(t) / thick
            nrm.append(n / np.linalg.norm(n))
            src.append(i)
    for i in range(len(path) - 1):
        for s in range(sides):
            a, b = i * sides + s, i * sides + (s + 1) % sides
            tris += [(a, a + sides, b + sides), (a, b + sides, b)]
    tris = np.array(tris)
    pos, nrm = np.array(pos), np.array(nrm)
    first = tris[0]
    if np.dot(np.cross(pos[first[1]] - pos[first[0]], pos[first[2]] - pos[first[0]]), nrm[first[0]]) < 0:
        tris = tris[:, ::-1]
    return pos, nrm, tris, np.array(src)


def icosphere(level=1):
    """Unit sphere vertices and triangles."""
    t = (1 + 5 ** 0.5) / 2
    v = [(-1, t, 0), (1, t, 0), (-1, -t, 0), (1, -t, 0), (0, -1, t), (0, 1, t),
         (0, -1, -t), (0, 1, -t), (t, 0, -1), (t, 0, 1), (-t, 0, -1), (-t, 0, 1)]
    f = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2),
         (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5),
         (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]
    v = [np.array(p, dtype=float) / np.linalg.norm(p) for p in v]
    for _ in range(level):
        cache, faces = {}, []

        def mid(a, b):
            key = (min(a, b), max(a, b))
            if key not in cache:
                p = v[a] + v[b]
                cache[key] = len(v)
                v.append(p / np.linalg.norm(p))
            return cache[key]

        for a, b, c in f:
            ab, bc, ca = mid(a, b), mid(b, c), mid(c, a)
            faces += [(a, ab, ca), (b, bc, ab), (c, ca, bc), (ab, bc, ca)]
        f = faces
    return np.array(v), np.array(f)
