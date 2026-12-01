// Native vertical short B (1080x1920): "One check stops. $16,800 gone." Ep17 cuts 93.36–99.2 + 85.36–92.9 + 110.7–119.6. Loop seam: opens and closes on the crossed check with $16,800.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[93.36, 99.2], [85.36, 92.9], [110.7, 119.6]];
const L = Lmap(CUTS);
const VDUR = 22.78;
const VSOURCES = [[0, 13.4, 'Source: SSA, survivor benefits: the survivor gets the larger of the two checks'], [13.4, VDUR, 'Source: SSA: one-time death payment $255 (cap set in 1954)']];
const VCUES = [[L(K.smaller) + .2, 'pop'], [L(K.v16800), 'tick-train', 1.0], [5.84, 'whoosh'], [L(K.larger), 'pop'], [13.38, 'whoosh'], [L(K.v255), 'pop'], [L(K.cap1954), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tA = 5.84, tB = 13.38;
  if (t < tA - .05 || t >= tB + 8.85) {
    // segment 1 (and the loop tail): her check crossed, $16,800 gone
    const t0 = t < tA ? 0 : tB + 8.85;
    s += G(benefitCheck({who: 'HERS', amount: '$1,400', label: '$16,800 a year', cross: P(t, t0 + .3, .8), dim: ease(P(t, t0 + 1.0, .6))}), {x: 100, y: 560, s: 2.0, r: -2});
    const v = t < tA ? countTo(t, L(K.v16800), 16800, 1.0) : 16800;
    if (v > 0) s += T(540, 1200, fm(v), {font: 'anton', size: 200, fill: '#E0452E', anchor: 'middle', op: P(t, t < tA ? L(K.v16800) : t0, .2)});
    s += T(540, 1290, 'A YEAR · GONE', {size: 44, ls: 8, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, t < tA ? L(K.gone) : t0 + .3, .4))});
  } else if (t < tB - .05) {
    // segment 2: the rule
    s += T(540, 560, 'SOCIAL SECURITY’S RULE', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tA, .4))});
    const lg = ease(P(t, L(K.larger), .8)), hs = ease(P(t, L(K.herstops), .7));
    s += G(benefitCheck({who: 'HERS', amount: '$1,400', cross: P(t, L(K.herstops) + .1, .8), dim: hs}), {x: 100 - 60 * hs, y: 980 + 60 * hs, s: lerp(1.3, 1.1, hs), r: 2, op: ease(P(t, tA + .3, .5))});
    s += G(benefitCheck({who: 'HIS', amount: '$2,800'}), {x: 160, y: lerp(640, 700, lg), s: lerp(1.3, 1.5, lg), r: -2, op: ease(P(t, tA, .5))});
    s += T(540, 1320, 'not both · the larger of the two', {size: 36, fill: C.cream, anchor: 'middle', weight: 900, op: lg});
    s += T(540, 1380, 'she steps up to his $2,800', {size: 32, fill: C.gold, anchor: 'middle', weight: 800, op: ease(P(t, L(K.stepsup), .5))});
  } else {
    // segment 3: $255, set in 1954
    s += T(540, 560, 'ONE-TIME DEATH PAYMENT', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tB, .4))});
    s += T(540, 620, 'to a surviving spouse', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, tB + .4, .4))});
    const v = countTo(t, L(K.v255), 255, .6);
    if (v > 0) s += T(540, 900, fm(v), {font: 'anton', size: 260, fill: C.gold, anchor: 'middle', op: P(t, L(K.v255), .2)});
    s += G(token(0, 0, '1954', true, P(t, L(K.cap1954), .5)), {x: 540, y: 1060, s: 1.8});
    s += T(540, 1180, 'the cap was set in 1954', {size: 36, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.cap1954) + .6, .5))});
    s += T(540, 1240, 'and it has never been raised', {size: 36, fill: C.block, anchor: 'middle', weight: 900, op: ease(P(t, L(K.cap1954) + 2.0, .5))});
  }
  return s;
}
