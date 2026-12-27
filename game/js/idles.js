// What Tamsin does while she stands and waits. Each posture says where her hands go, how she holds herself and for how long;
// between two of them her arms come down again. heroine.js lays her arms there.
import { clamp, mix, smooth } from './world.js';

/* A hand: `at`, where the wrist goes, in metres as she was modelled, for her left side (her right mirrors it), carried along by the bone `on`; `elbow`, which way that points;
 * `along`, where the fingers point; `palm`, where the palm faces; `curl`, how far they close, in degrees; `lift`, how far the shoulder rises, in degrees.
 * `way`: such hands one after the other, each with the second it is reached. */
const WAIST = { on: 'hips', at: [0.186, 0.99, -0.05], elbow: [1, -0.1, -0.62], along: [0.02, -0.42, 0.9], palm: [-0.97, -0.2, -0.1], curl: 3 };
const over = (hand, more) => ({ ...hand, ...more });
const EAR = { on: 'head', at: [0.118, 1.452, 0.115], elbow: [0.75, -1, 0.35], along: [-0.35, 0.86, -0.36], palm: [-0.8, -0.1, -0.5], curl: 16, lift: 9 };
const LOCK = { on: 'chest', at: [0.172, 1.25, 0.135], elbow: [1, -0.9, -0.1], along: [-0.52, 0.8, -0.2], palm: [-0.45, -0.1, -0.88], curl: 34, lift: 3 };

/** `lead`: the hand that goes first (or alone); `other`: the other one. `trunk`: how her spine, chest, neck and head turn besides, in degrees [x, y, z], for a lead on the left. `even`: she stands on both legs.
 * `eyes`: where she looks, in degrees to the side of her lead hand and down, or none. `low`: no arm is raised, so that it goes with a scarf. `often`: how readily she does it. */
export const POSES = {
  hip: { often: 3, stay: [6, 9], lead: WAIST },
  both: { often: 1.6, stay: [5, 8], lead: WAIST, other: WAIST, even: 0.6, trunk: { chest: [-2, 0, 0] } },
  folded: { often: 2.6, stay: [7, 12], trunk: { spine: [-1, 0, 0], head: [1, 0, 0] },
    lead: { on: 'chest', at: [-0.012, 1.118, 0.178], elbow: [1, -1.1, 0.1], along: [-0.93, 0.16, -0.32], palm: [0.25, -0.1, -0.96], curl: 22 },
    other: { on: 'chest', at: [-0.004, 1.082, 0.142], elbow: [1, -1.1, 0.1], along: [-0.97, -0.05, -0.12], palm: [0.1, 0.1, -0.98], curl: 10 } },
  front: { often: 2.4, stay: [7, 12], low: 1, even: 0.4,
    lead: { on: 'hips', at: [0.062, 0.905, 0.165], elbow: [1, -0.1, -0.5], along: [-0.72, -0.68, 0.08], palm: [-0.35, 0.25, -0.9], curl: 26 },
    other: { on: 'hips', at: [0.066, 0.9, 0.142], elbow: [1, -0.1, -0.5], along: [-0.72, -0.68, 0.0], palm: [-0.35, 0.25, -0.9], curl: 22 } },
  behind: { often: 2.4, stay: [7, 12], low: 1, trunk: { chest: [-2.5, 0, 0], upperChest: [-2, 0, 0], head: [2, 0, 0] },
    lead: { on: 'hips', at: [0.052, 0.925, -0.185], elbow: [1, 0, -0.35], along: [-0.86, -0.5, 0.05], palm: [0.1, 0.1, -1], curl: 26 },
    other: { on: 'hips', at: [0.058, 0.93, -0.16], elbow: [1, 0, -0.35], along: [-0.86, -0.5, 0.05], palm: [0.1, 0.1, -1], curl: 20 } },
  hair: { often: 2.4, stay: [5.2, 5.2], trunk: { neck: [1, 2, 3], head: [3, 4, 5] }, eyes: [14, 7],
    lead: { way: [[0, EAR], [0.9, over(EAR, { at: [0.128, 1.462, 0.045], along: [-0.4, 0.7, -0.6] })], [1.5, over(EAR, { at: [0.135, 1.43, 0.035], along: [-0.35, 0.72, -0.5] })], [2.8, LOCK], [4.4, over(LOCK, { at: [0.172, 1.13, 0.15], along: [-0.62, 0.5, -0.1] })]] } },
  far: { often: 2, stay: [5, 7.5], trunk: { chest: [-2, 0, 0], neck: [-2, 0, 0], head: [-3, 0, 0] }, seek: 1,
    lead: { on: 'head', at: [0.118, 1.548, 0.17], elbow: [1, -0.45, 0.25], along: [-0.97, 0.18, 0.08], palm: [-0.1, -0.86, -0.5], curl: 4, lift: 16 } },
  stretch: { often: 1.2, stay: [3.6, 3.6], even: 1, wave: 1, trunk: { spine: [-4, 0, 0], chest: [-6, 0, 0], upperChest: [-5, 0, 0], neck: [-3, 0, 0], head: [-7, 0, 0] },
    lead: { on: 'chest', at: [0.055, 1.72, 0.02], elbow: [1, 0.1, 0.35], along: [-0.9, 0.42, 0], palm: [0.42, 0.9, 0], curl: 30, lift: 24 },
    other: { on: 'chest', at: [0.055, 1.71, 0.035], elbow: [1, 0.1, 0.35], along: [-0.9, 0.42, 0], palm: [0.42, 0.9, 0], curl: 30, lift: 24 } },
  gold: { often: 1.4, stay: [6, 8], side: 'L', trunk: { neck: [5, -2, 0], head: [9, -3, 0] }, eyes: [-8, 14],
    lead: { on: 'chest', at: [-0.02, 1.095, 0.285], elbow: [1, -0.8, -0.2], along: [-0.85, -0.1, 0.25], palm: [-0.2, -0.9, -0.3], curl: 34 },
    other: { on: 'chest', at: [0.035, 1.075, 0.265], elbow: [1, -1, -0.2], along: [-0.55, 0.12, 0.8], palm: [-0.5, -0.8, -0.2], curl: 24 } },
  /* On the ground, her knees to the lead side and her feet to the other, leaning on her lead hand. `legs`: for the leg on the lead side and the other one how far the thigh is raised, how far it turns
   * about itself, how far the knee goes to the lead side, how far the knee and the foot are bent, all in degrees. */
  sit: { often: 0, stay: [26, 40], trunk: { hips: [0, 0, -5], spine: [7, 0, 4], chest: [4, 0, 5], upperChest: [2, 0, 3], neck: [-4, 0, -3], head: [-5, 0, -3] },
    legs: [[84, 90, 58, 108, 34], [80, 58, 34, 130, 36]],
    lead: { on: 'hips', at: [0.26, 0.835, -0.1], elbow: [0.3, 0, -1], along: [0.62, -0.5, -0.12], palm: [-0.3, -0.9, 0], curl: 5 },
    other: { on: 'hips', at: [-0.02, 0.965, 0.22], elbow: [1, 0.1, -0.2], along: [-0.75, -0.25, 0.6], palm: [0, -1, 0.1], curl: 16 } },
};

const PARTS = ['at', 'elbow', 'along', 'palm'], NONE = [0, 0, 0];
/** The hand at second `t`, between those it has been and will be. */
function handAt(hand, t, out) {
  if (!hand.way) return hand;
  const w = hand.way; let i = 0;
  while (i < w.length - 2 && t > w[i + 1][0]) i++;
  const [t0, a] = w[i], [t1, b] = w[i + 1], k = smooth(t0, t1, t);
  for (const p of PARTS) for (let n = 0; n < 3; n++) out[p][n] = mix(a[p][n], b[p][n], k);
  out.curl = mix(a.curl, b.curl, k); out.lift = mix(a.lift || 0, b.lift || 0, k);
  out.on = a.on; out.then = a.on === b.on ? null : b.on; out.k = k;
  return out;
}

/** `chance()`: a number from 0 to 1. */
export function createIdles(chance) {
  const blank = () => ({ on: 'hips', then: null, k: 0, at: [0, 0, 0], elbow: [0, 0, 0], along: [0, 0, 0], palm: [0, 0, 0], curl: 0, lift: 0 });
  const way = { L: blank(), R: blank() }, last = [];
  const st = { pose: null, side: 'L', age: 0, rest: 0, stay: 0, leaving: false, hands: { L: null, R: null }, much: { L: 0, R: 0 }, k: 0, even: 0, sit: 0, legs: null, eyes: null, seek: 0, forced: null };
  function choose(low) {
    const open = Object.keys(POSES).filter(n => !last.includes(n) && (!low || POSES[n].low)), names = open.length ? open : Object.keys(POSES).filter(n => !low || POSES[n].low);
    let at = chance() * names.reduce((sum, n) => sum + POSES[n].often, 0);
    return names.find(n => (at -= POSES[n].often) < 0) || names[0];
  }
  /** `still`: seconds she has stood; 0 as soon as she does anything else. `on`: the leg she rests on, 1 left, -1 right. `low`: under a scarf no arm is raised. `seat`: she may sit down where she is. */
  function update(dt, still, on, low, seat) {
    const p = POSES[st.pose];
    if (p) {
      st.age += dt;
      if (!still || st.age > st.stay || (low && !p.low)) st.leaving = true;
      const fast = still ? 1 : p.legs ? 2.4 : 1.7;
      for (const side of 'LR') {
        const first = side === st.side, has = first ? p.lead : p.other, late = first ? 0 : 0.16;
        if (!has) { st.much[side] = Math.max(0, st.much[side] - dt * 2); continue; }
        st.hands[side] = handAt(has, st.age - 1.0, way[side]);
        st.much[side] = clamp(st.much[side] + (st.leaving ? -dt * fast / 1.0 : st.age > late ? dt / 1.15 : 0));
      }
      st.k = clamp(st.k + (st.leaving ? -dt * fast / 1.1 : dt / 1.3) * (p.legs ? 0.58 : 1));
      if (st.leaving && st.k <= 0 && !st.much.L && !st.much.R) { st.pose = null; st.rest = 1.6 + 4.5 * chance(); }
    } else if (still > 3.2 && (st.rest -= dt) < 0) {
      st.pose = st.forced || (still > 42 && seat && !last.includes('sit') ? 'sit' : choose(low));
      const q = POSES[st.pose];
      last.push(st.pose); if (last.length > 3) last.shift();
      st.side = q.side || (st.pose === 'hip' ? (on > 0 ? 'L' : 'R') : chance() < 0.5 ? 'L' : 'R');
      st.stay = mix(q.stay[0], q.stay[1], chance()) + 1.2; st.age = 0; st.leaving = false;
      st.phase = chance() * 6;
    }
    const q = POSES[st.pose], k = q ? smooth(0, 1, st.k) : 0;
    st.even = (q?.even || 0) * k;
    st.legs = q?.legs || null; st.sit = st.legs ? k : 0;
    st.eyes = q?.eyes && st.k > 0.3 && !st.leaving ? q.eyes : null;
    st.seek = q?.seek && !st.leaving ? k : 0;
    return st;
  }
  /** How much a part of her trunk turns besides, in degrees. */
  function turn(name, axis) {
    const p = POSES[st.pose]; if (!p || !st.k) return 0;
    const s = st.side === 'L' ? 1 : -1, k = smooth(0, 1, st.k);
    let v = (p.trunk?.[name] || NONE)[axis] * (axis ? s : 1);
    if (p.wave && axis === 2 && (name === 'spine' || name === 'chest' || name === 'upperChest')) v += 4.5 * s * Math.sin(clamp((st.age - 1) / 3.4) * Math.PI * 2); // a long stretch, first to one side, then to the other
    if (p.legs && !axis) v += 4 * (1 - k) * ({ spine: 9, chest: 8, upperChest: 5, head: -9 }[name] || 0); // she leans forward on her way down and up
    return v * k;
  }
  return { state: st, update, turn };
}
