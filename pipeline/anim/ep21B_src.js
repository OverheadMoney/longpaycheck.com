// Native vertical short B (1080x1920): "42% of men reach 85. The cash doesn't." Ep21 cut 96.8–117.9. Loop seam: opens on the SSA card, closes on "stops when you do".
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[96.8, 117.9]];
const L = Lmap(CUTS);
const VDUR = 21.5;
const VSOURCES = [[0, VDUR, 'SSA 2022 period life table (2025 Trustees Report) · $400,000 at $2,400/mo, 4% · example']];
const VCUES = [[L(K.ssa), 'paper'], [L(K.m42), 'pop'], [L(K.f54), 'pop'], [L(K.ninety), 'pop'], [L(K.ninety) + .5, 'pop'], [L(K.half), 'whoosh'], [L(K.stops), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  s += T(540, 540, 'OF 100,000 BORN · ALIVE FROM 65', {size: 24, ls: 5, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.ssa), .5))});
  s += G(survBar('MEN · REACH 85', 42, P(t, L(K.m42), 1.0), '#7CD9A5'), {x: 120, y: 640, s: .95});
  s += G(survBar('WOMEN · REACH 85', 54, P(t, L(K.f54), 1.0), '#7CD9A5'), {x: 120, y: 760, s: .95});
  s += G(survBar('MEN · REACH 90', 21, P(t, L(K.ninety), 1.0), C.gold), {x: 120, y: 880, s: .95});
  s += G(survBar('WOMEN · REACH 90', 32, P(t, L(K.ninety) + .5, 1.0), C.gold), {x: 120, y: 1000, s: .95});
  const hk = ease(P(t, L(K.half), .5));
  s += T(540, 1200, 'AT 4%, THE CASH FAILS', {font: 'anton', size: 72, fill: C.block, anchor: 'middle', op: hk});
  s += T(540, 1280, 'BEFORE DEATH', {font: 'anton', size: 72, fill: C.block, anchor: 'middle', op: hk});
  s += T(540, 1340, 'for about half the room', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.half) + 1.0, .5))});
  s += T(540, 1420, 'the pension doesn’t fail', {size: 34, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.stops) - 1.2, .5))});
  s += T(540, 1475, 'it just stops when you do', {size: 34, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.stops), .5))});
  return s;
}
