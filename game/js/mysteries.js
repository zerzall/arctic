// What the valley keeps to itself: the moon that fell into the wood and the hall under the lake, looked after together.
import { Vector3 } from 'three';
import { night } from './shading.js';
import { coolLight } from './places.js';
import { addMoon } from './moon.js';
import { addRuin } from './ruin.js';
import { RUIN, ruinDepth, sunken } from './secrets.js';

/** True where the eye would be in the stone round the stair and the hall below the lake. */
export const inRuin = (x, y, z) => sunken(x, z, y) && ruinDepth(x, y, z) < 0.24;

export function addMysteries(scene, tex, quality) {
  const moon = addMoon(scene, tex, quality), ruin = addRuin(scene, tex, quality), spot = new Vector3();
  let bright = 0;
  return {
    /** What of all this can be seen from here. */
    show(eye) { moon.show(eye); ruin.show(eye); },
    /** Deep below, nothing of the valley shows. Gives back what to undo. */
    alone: (scene_, eye) => ruin.alone(scene_, eye),
    /** True where neither rain nor leaves can fall on her. */
    inside: at => moon.within(at) || ruin.depth(at) > 0,
    /** 0 outside, 1 on the stair, 2 in the hall. */
    below: at => ruin.depth(at),
    inMoon: at => moon.within(at),
    update(dt, at, camera, hooks) {
      moon.update(dt, at, camera, night.value > 0.3, hooks);
      ruin.update(dt, at, hooks);
      const deep = ruin.depth(at), in_ = moon.within(at), near = in_ || deep > 0;
      if (in_) { coolLight.position.copy(moon.glowAt); coolLight.color.setHex(0xffc890); }
      else if (deep) { // along with her, on the side of the light
        const to = deep === 2 ? RUIN.hall : RUIN, l = Math.hypot(to.x - at.x, to.z - at.z) || 1, k = Math.min(1.7, l) / l;
        coolLight.position.lerp(spot.set(at.x + (to.x - at.x) * k, at.y + 2.3, at.z + (to.z - at.z) * k), bright < 0.05 ? 1 : 0.08); coolLight.color.setHex(0x7fe6e2);
      }
      if (near || bright > 0.01) { bright += ((near ? 1 : 0) - bright) * (1 - Math.exp(-3 * dt)); coolLight.intensity = bright * (deep ? 6 : 9); }
    },
  };
}
