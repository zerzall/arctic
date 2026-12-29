"""Lets cloth fall over a body with Blender's simulator: `pip install bpy`."""

import numpy as np


def thing(name, points, faces):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(np.asarray(points).tolist(), [], np.asarray(faces).tolist())
    made = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(made)
    return made


def settle(points, faces, body, body_faces, held, spare=0.06, frames=36, stiff=6.0, weight=0.22):
    """Where cloth comes to rest. `held`: 1 where it is sewn fast, 0 where it hangs.

    `spare`: how much longer the cloth is than the shape it starts in; that is what makes folds.
    Everything is in metres, with y up.
    """
    global bpy
    import bpy  # only the townspeople's clothes need Blender
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.gravity = (0, -9.81, 0)
    scene.frame_start, scene.frame_end = 1, frames
    figure = thing("body", body, body_faces)
    figure.modifiers.new("solid", "COLLISION")
    figure.collision.thickness_outer, figure.collision.thickness_inner = 0.002, 0.02
    figure.collision.cloth_friction = 12
    used = np.unique(faces)  # loose points would only fall
    place = np.zeros(len(points), dtype=np.int64)
    place[used] = np.arange(len(used))
    cloth = thing("cloth", points[used], place[faces])
    pins = cloth.vertex_groups.new(name="held")
    for i, k in enumerate(np.clip(np.broadcast_to(held, len(points))[used], 0, 1)):
        if k > 0.01:
            pins.add([i], float(k), "REPLACE")
    sim = cloth.modifiers.new("cloth", "CLOTH")
    s, c = sim.settings, sim.collision_settings
    s.quality, s.mass, s.air_damping = 7, weight, 2.0
    s.tension_stiffness = s.compression_stiffness = 25
    s.shear_stiffness, s.bending_stiffness = stiff, 0.12
    s.vertex_group_mass, s.pin_stiffness = "held", 1.0
    s.shrink_min = -spare
    c.collision_quality, c.distance_min = 3, 0.003
    c.use_self_collision, c.self_distance_min = True, 0.003
    sim.point_cache.frame_end = frames
    for frame in range(1, frames + 1):
        scene.frame_set(frame)
    shape = cloth.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    out = np.empty(len(used) * 3)
    shape.vertices.foreach_get("co", out)
    result = np.array(points, dtype=float)
    result[used] = out.reshape(-1, 3)
    moved = np.linalg.norm(result - points, axis=1)
    if not np.isfinite(result).all() or moved.max() > 0.25:
        raise SystemExit(f"the cloth flew away: {moved.max():.2f} m")
    return result
