// Native vertical short A (1080x1920): "$500,000. One bad year. Gone at 87, or never." Ep24 cut 0.0–16.3. Loop seam: opens on the number, closes on NEVER RUNS OUT.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 16.3]];
const L = Lmap(CUTS);
const VDUR = 16.8;
const VSOURCES = [[0, VDUR, '$500,000 at 65, $2,000/mo rising 3%/yr; 29 years at 7%, one at −25%, in different orders']];
const VCUES = [[L(K.thirty), 'tick'], [L(K.gone87), 'pop'], [L(K.never), 'whoosh']];
function vrow(t, t0, rp, y, label, showRed) {
  let s = T(100, y - 14, label, {size: 16, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, t0, .4))});
  for (let i = 0; i < 30; i++) s += ycard(i + 1, (showRed && i + 1 === rp) ? 'red' : null, P(t, t0 + i * .05, .3), {x: 100 + i * 30, y, w: 26, h: 38});
  return s;
}
function vrender(t) {
  let s = glow(540, 900, 700, '#7CD9A5', .08, {squash: .6});
  const ok = ease(P(t, L(K.open), .6));
  s += T(540, 540, '$500,000', {font: 'anton', size: 130, fill: C.cream, anchor: 'middle', op: ok});
  s += T(540, 585, 'AT 65 · 30 YEARS OF RETURNS, ALREADY DECIDED', {size: 18, ls: 3, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.thirty), .5))});
  s += vrow(t, L(K.thirty), 1, 680, 'BAD YEAR FIRST', t >= L(K.first));
  s += vrow(t, L(K.thirty) + .4, 10, 800, 'BAD YEAR TENTH', t >= L(K.first));
  s += vrow(t, L(K.thirty) + .8, 20, 920, 'BAD YEAR TWENTIETH', t >= L(K.twentieth));
  s += G(stamp(0, 0, 'GONE AT 87', ease(P(t, L(K.gone87), .5)), {size: 90, w: 760, r: -5, fill: C.block}), {x: 540, y: 1120});
  s += G(stamp(0, 0, 'NEVER RUNS OUT', ease(P(t, L(K.never), .5)), {size: 64, w: 760, r: -4, fill: '#7CD9A5'}), {x: 540, y: 1320});
  return s;
}
