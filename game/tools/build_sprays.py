#!/usr/bin/env python3
"""Grow a leafy branch in Blender and photograph it for the canopy.

    pip install bpy pillow scipy          # Blender as a Python module
    python3 game/tools/build_sprays.py    # after build_leaves.py, whose sheet it finishes

Writes the lower-left quarter of leaves.webp, a whole branch, and leaves_n.webp:
which way every leaf in the sheet faces.
"""

import math
import sys
import tempfile
from pathlib import Path

import bpy
import numpy as np
from PIL import Image
from scipy import ndimage

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_leaves import OUT, SIZE, bleed  # noqa: E402

RNG = np.random.default_rng(5)


def unit(v):
    return v / max(np.linalg.norm(v), 1e-9)


def turn(v, axis, angle):
    axis = unit(axis)
    return v * math.cos(angle) + np.cross(axis, v) * math.sin(angle) + axis * (axis @ v) * (1 - math.cos(angle))


def leaf_shape(wide=0.36, fold=0.2, droop=0.35, rows=6):
    """One leaf along +y with its face to +z: folded at the midrib, drooping to a point."""
    points, faces = [], []
    for i in range(rows + 1):
        t = i / rows
        half = wide * math.sin(math.pi * min(1, t * 0.94 + 0.03) ** 0.8) * (1 - 0.25 * t)
        y, z = t - 0.08 * droop * t * t, -droop * 0.35 * t * t
        points += [(-half, y, z + half * fold * 2), (0, y, z), (half, y, z + half * fold * 2)]
        if i:
            a = i * 3
            faces += [(a - 3, a - 2, a + 1, a), (a - 2, a - 1, a + 2, a + 1)]
    return np.array(points), np.array(faces)


class Plant:
    def __init__(self):
        self.points, self.faces, self.colours, self.count = [], [], [], 0

    def add(self, points, faces, colours):
        self.points.append(points), self.faces.append(faces + self.count), self.colours.append(colours)
        self.count += len(points)

    def leaf(self, shape, foot, way, face, length, colour):
        points, faces = shape
        across = unit(np.cross(way, face))
        face = np.cross(across, way)
        rib = np.where(np.abs(points[:, :1]) < 1e-6, 1.22, 1.0)  # the midrib is paler
        self.add(foot + length * (points[:, :1] * across + points[:, 1:2] * way + points[:, 2:] * face), faces,
                 np.clip(colour * rib * (0.9 + 0.2 * points[:, 1:2]), 0, 1))

    def object(self):
        mesh = bpy.data.meshes.new("plant")
        points, faces, colours = np.concatenate(self.points), np.concatenate(self.faces), np.concatenate(self.colours)
        mesh.from_pydata(points.tolist(), [], faces.tolist())
        layer = mesh.color_attributes.new("tone", "FLOAT_COLOR", "POINT")
        layer.data.foreach_set("color", np.hstack([colours, np.ones((len(colours), 1))]).ravel())
        for p in mesh.polygons:
            p.use_smooth = True
        thing = bpy.data.objects.new("plant", mesh)
        bpy.context.scene.collection.objects.link(thing)
        return thing


GREENS = np.array([[0.050, 0.105, 0.022], [0.078, 0.145, 0.028], [0.118, 0.178, 0.036], [0.165, 0.200, 0.045]])
WOOD = np.array([0.060, 0.044, 0.030])


def tone(young):
    k = np.clip(young + RNG.normal(0, 0.18), 0, 1) * 2.999
    return (GREENS[int(k)] * (1 - k % 1) + GREENS[int(k) + 1] * (k % 1)) * RNG.uniform(0.82, 1.18)


def shapes(wide):
    return [leaf_shape(wide * RNG.uniform(0.85, 1.15), RNG.uniform(0.1, 0.35), RNG.uniform(0.1, 0.8)) for _ in range(8)]


def crown(count):
    """Where leaves want to be: tufts at the ends of side twigs, each reaching outwards, with air between them; x -0.5..0.5, y 0.1..1, a little thick."""
    tufts = [(0.05, 0.84, 0.13, 0.078, 82), (-0.17, 0.77, 0.125, 0.07, 116), (0.24, 0.735, 0.125, 0.07, 56), (0.01, 0.615, 0.115, 0.075, 96), (-0.345, 0.60, 0.125, 0.066, 146),
             (0.36, 0.53, 0.12, 0.062, 26), (-0.175, 0.535, 0.10, 0.06, 132), (0.19, 0.53, 0.10, 0.058, 44), (-0.325, 0.385, 0.12, 0.052, 172), (0.305, 0.345, 0.11, 0.05, 4), (-0.115, 0.36, 0.075, 0.045, 150), (0.125, 0.375, 0.07, 0.045, 30)]
    out = []
    while len(out) < count:
        x, y = RNG.uniform(-0.48, 0.48), RNG.uniform(0.12, 0.975)
        for k, (a, b, long, wide, lies) in enumerate(tufts):
            c, s = math.cos(math.radians(lies)), math.sin(math.radians(lies))
            along, across = ((x - a) * c + (y - b) * s) / long, (-(x - a) * s + (y - b) * c) / wide
            across *= 1 + 0.35 * along  # broad at its foot, pointed at its tip
            if math.hypot(along, across) < 1 + 0.2 * math.sin(5 * math.atan2(across, along) + k * 40):
                out.append((x, y, RNG.normal(0, 0.05)))
                break
    return np.array(out)


def branch():
    """A bough's end that has grown towards the light: every twig reaches for the nearest open place, and forks where two pull at it."""
    plant, kinds, step = Plant(), shapes(0.29), 0.0165
    want = crown(980)
    nodes, parent = [np.array([0.0, 0.0, 0.0])], [-1]
    for k in range(7):  # the bare foot of it, with a slight bend
        nodes.append(nodes[-1] + step * unit(np.array([0.10 - 0.035 * k, 1.0, 0.02])))
        parent.append(len(nodes) - 2)
    for _ in range(140):
        all_ = np.array(nodes)
        far = np.linalg.norm(want[:, None] - all_[None], axis=-1)
        near = far.argmin(axis=1)
        keep = far[np.arange(len(want)), near] > 0.019
        pull = {}
        for w, n, d in zip(want[keep], near[keep], far[np.arange(len(want)), near][keep]):
            if d < 0.30:
                pull.setdefault(int(n), []).append(unit(w - all_[n]))
        want = want[keep]
        if not pull or not len(want):
            break
        for n, ways in pull.items():
            before = all_[n] - all_[parent[n]] if parent[n] >= 0 else np.array([0, 1.0, 0])
            way = unit(np.sum(ways, axis=0) / len(ways) + 0.55 * unit(before) + RNG.normal(0, 0.10, 3))
            foot = all_[n] + way * step
            if min(np.linalg.norm(foot - np.array(nodes[-60:]), axis=1)) > 0.006:
                nodes.append(foot)
                parent.append(n)
    nodes, children = np.array(nodes), [[] for _ in nodes]
    for i, p in enumerate(parent):
        if p >= 0:
            children[p].append(i)
    thick = np.zeros(len(nodes))
    for i in range(len(nodes) - 1, -1, -1):  # a limb is as thick as all it carries
        thick[i] = 0.0011 if not children[i] else sum(thick[c] ** 2.35 for c in children[i]) ** (1 / 2.35)
    thick *= 0.0085 / thick[0]
    thick = np.maximum(thick, 0.0009)

    def follow(start):
        line, here = [nodes[parent[start]], nodes[start]] if parent[start] >= 0 else [nodes[start]], start
        radii = [thick[start]] * len(line)
        while children[here]:
            ahead = max(children[here], key=lambda c: thick[c])
            for c in children[here]:
                if c != ahead:
                    follow(c)
            here = ahead
            line.append(nodes[here])
            radii.append(thick[here])
        limb(line, radii)

    def limb(line, radii, sides=6):
        points, faces = [], []
        for i, p in enumerate(line):
            along = unit(line[min(i + 1, len(line) - 1)] - line[max(i - 1, 0)])
            u = unit(np.cross(along, [0.1, 0.2, 1.0]))
            w = np.cross(along, u)
            points += [p + radii[i] * (math.cos(a) * u + math.sin(a) * w) for a in np.arange(sides) * 2 * math.pi / sides]
            if i:
                faces += [((i - 1) * sides + k, (i - 1) * sides + (k + 1) % sides, i * sides + (k + 1) % sides, i * sides + k) for k in range(sides)]
        plant.add(np.array(points), np.array(faces), np.tile(WOOD * RNG.uniform(0.85, 1.3), (len(points), 1)))

    sys.setrecursionlimit(5000)
    follow(0)
    reach = np.linalg.norm(nodes[:, :2] - [0, 0.3], axis=1)
    for i in range(8, len(nodes)):
        if thick[i] > 0.0034:
            continue
        along = unit(nodes[i] - nodes[parent[i]])
        for k in range(3 if children[i] else 7):
            side = 1 if k % 2 else -1
            way = unit(turn(along, np.array([0, 0, 1.0]), side * RNG.uniform(0.25, 1.35)) + np.array([0, 0, RNG.normal(0.05, 0.32)]))
            foot = nodes[i] - along * RNG.random() * step + np.array([*RNG.normal(0, 0.006, 2), RNG.normal(0, 0.012)])
            plant.leaf(kinds[int(RNG.integers(len(kinds)))], foot, way, unit(np.array([0, 0, 1.0]) + RNG.normal(0, 0.42, 3)),
                       0.0285 * RNG.uniform(0.6, 1.3), tone(0.05 + 0.8 * reach[i] + (0.15 if not children[i] else 0)))
    print(len(nodes), "twig joints")
    return plant


def photograph(plant, folder):
    """Colour, open sky and facing, seen straight from above through a clear background."""
    thing = plant.object()
    scene = bpy.context.scene
    camera = bpy.data.objects.new("eye", bpy.data.cameras.new("eye"))
    camera.data.type, camera.data.ortho_scale = "ORTHO", 1.0
    camera.location = (0, 0.5, 3)
    scene.collection.objects.link(camera)
    scene.camera = camera
    scene.render.engine = "CYCLES"
    scene.cycles.device, scene.cycles.use_denoising = "CPU", False
    scene.render.film_transparent = True
    scene.render.resolution_x = scene.render.resolution_y = SIZE
    scene.view_settings.view_transform = "Raw"
    scene.render.image_settings.file_format, scene.render.image_settings.color_mode = "PNG", "RGBA"
    scene.render.image_settings.color_depth = "8"
    material = bpy.data.materials.new("m")
    material.use_nodes = True
    thing.data.materials.append(material)
    out = {}
    for what, samples in (("tone", 32), ("sky", 48), ("facing", 24)):
        nodes, links = material.node_tree.nodes, material.node_tree.links
        nodes.clear()
        glow, end = nodes.new("ShaderNodeEmission"), nodes.new("ShaderNodeOutputMaterial")
        links.new(glow.outputs[0], end.inputs[0])
        if what == "tone":
            source = nodes.new("ShaderNodeVertexColor")
            source.layer_name = "tone"
            links.new(source.outputs[0], glow.inputs[0])
        elif what == "sky":
            source = nodes.new("ShaderNodeAmbientOcclusion")
            source.samples, source.inputs["Distance"].default_value = 8, 0.16
            links.new(source.outputs["AO"], glow.inputs[0])
        else:
            source, half, up = nodes.new("ShaderNodeNewGeometry"), nodes.new("ShaderNodeVectorMath"), nodes.new("ShaderNodeVectorMath")
            half.operation, up.operation = "SCALE", "ADD"
            half.inputs["Scale"].default_value = 0.5
            up.inputs[1].default_value = (0.5, 0.5, 0.5)
            links.new(source.outputs["Normal"], half.inputs[0]), links.new(half.outputs[0], up.inputs[0]), links.new(up.outputs[0], glow.inputs[0])
        scene.cycles.samples = samples
        scene.render.filepath = str(folder / f"{what}.png")
        bpy.ops.render.render(write_still=True)
        out[what] = np.asarray(Image.open(scene.render.filepath).convert("RGBA"), dtype=np.float32) / 255
    bpy.data.objects.remove(thing), bpy.data.objects.remove(camera)
    return out


def developed(shots):
    """The sheet's own picture: linear colour, dimmed where little sky reaches, as sRGB."""
    alpha = shots["tone"][..., 3:]
    sky = shots["sky"][..., :3].mean(axis=-1, keepdims=True)
    linear = shots["tone"][..., :3] * (0.22 + 0.95 * sky ** 1.3) * 1.25
    rgb = np.where(linear < 0.0031, linear * 12.92, 1.055 * np.clip(linear, 1e-6, None) ** (1 / 2.4) - 0.055)
    return bleed(Image.fromarray((np.clip(np.dstack([rgb, alpha]), 0, 1) * 255).astype("u1"), "RGBA"))


def filled(facing):
    """Facing, carried out under the clear parts so edges do not turn away."""
    alpha = facing[..., 3]
    n = np.where(alpha[..., None] > 0.3, facing[..., :3], [0.5, 0.5, 1.0])
    away, near = ndimage.distance_transform_edt(alpha <= 0.3, return_indices=True)
    n = np.where(away[..., None] < 10, n[near[0], near[1]], [0.5, 0.5, 1.0])
    return np.clip(n * 255, 0, 255).astype("u1")


def from_picture(quarter):
    """For the painted quarters: leaves that are lighter stand higher."""
    data = np.asarray(quarter, dtype=np.float32) / 255
    high = ndimage.gaussian_filter(data[..., :3].mean(axis=-1) * data[..., 3], 1.6) * 7
    dy, dx = np.gradient(high)
    n = np.dstack([-dx, dy, np.full_like(dx, 0.55)])
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return ((n * 0.5 + 0.5) * 255).astype("u1")


if __name__ == "__main__":
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sheet = Image.open(OUT).convert("RGBA")
    facing = Image.new("RGB", sheet.size, (128, 128, 255))
    for x, y in ((0, 0), (SIZE, 0), (SIZE, SIZE)):
        facing.paste(Image.fromarray(from_picture(sheet.crop((x, y, x + SIZE, y + SIZE)))), (x, y))
    with tempfile.TemporaryDirectory() as folder:
        shots = photograph(branch(), Path(folder))
    sheet.paste(developed(shots), (0, SIZE))
    facing.paste(Image.fromarray(filled(shots["facing"])), (0, SIZE))
    sheet.save(OUT, "WEBP", quality=80, alpha_quality=85, method=6, exact=True)
    facing.save(OUT.with_name("leaves_n.webp"), "WEBP", quality=78, method=6)
    print(OUT.stat().st_size // 1024, "KB +", OUT.with_name("leaves_n.webp").stat().st_size // 1024, "KB")
