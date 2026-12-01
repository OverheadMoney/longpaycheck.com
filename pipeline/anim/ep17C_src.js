// Native vertical short C (1080x1920): "Tax bill ×4. Same house, half the room." Ep17 cuts 277.78–279.8 + 140.86–148.9 + 281.96–292.9. Loop seam: opens and closes on the ×4.4 stamp over $802 → $3,558.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[277.78, 279.8], [140.86, 148.9], [281.96, 292.9]];
const L = Lmap(CUTS);
const VDUR = 21.5;
const VSOURCES = [[0, VDUR, 'Computed · 2027 IRS figures (Rev. Proc. 2026-35) · federal tax only']];
const VCUES = [[.1, 'pop'], [2.02, 'whoosh'], [L(K.single), 'pop'], [L(K.cuthalf), 'paper'], [10.06, 'whoosh'], [L(K.v85598), 'tick-train', .8], [L(K.v66042), 'tick-train', .8], [L(K.v19556b), 'tick-train', 1.0]];
function billPair(t, t0) {
  let s = '';
  const k = ease(P(t, t0, .4));
  s += G(R(0, 0, 420, 300, {fill: C.cream, rx: 10}) + T(210, 60, 'THE COUPLE', {size: 22, ls: 4, fill: C.dim, anchor: 'middle', weight: 900}) + T(210, 100, 'married · 2027', {size: 20, fill: C.dim, anchor: 'middle', weight: 800}) + T(210, 220, '$802', {font: 'anton', size: 110, fill: '#1E6B4E', anchor: 'middle'}) + T(210, 270, 'federal tax', {size: 20, ls: 3, fill: C.dim, anchor: 'middle', weight: 800}), {x: 90, y: 620, r: -2, op: k});
  s += G(R(0, 0, 420, 300, {fill: C.cream, rx: 10}) + T(210, 60, 'THE SURVIVOR', {size: 22, ls: 4, fill: C.dim, anchor: 'middle', weight: 900}) + T(210, 100, 'single · 2027', {size: 20, fill: C.dim, anchor: 'middle', weight: 800}) + T(210, 220, '$3,558', {font: 'anton', size: 110, fill: C.block, anchor: 'middle'}) + T(210, 270, 'federal tax', {size: 20, ls: 3, fill: C.dim, anchor: 'middle', weight: 800}), {x: 570, y: 620, r: 2, op: k});
  s += stamp(540, 1000, '× 4.4', ease(P(t, t0 + .1, .5)), {fill: C.block, size: 110, w: 380, r: -8});
  return s;
}
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tA = 2.02, tB = 10.06;
  if (t < tA - .05) {
    s += billPair(t, 0);
    s += T(540, 1180, 'same IRA withdrawal · one check instead of two', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, .6, .4))});
  } else if (t < tB - .05) {
    s += T(540, 560, 'THE YEAR AFTER', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tA, .4))});
    s += G(token(0, 0, 'SINGLE', true, P(t, L(K.single), .5)), {x: 540, y: 660, s: 2.2});
    s += T(540, 760, 'unless a dependent child lives at home', {size: 26, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.yearafter) + 1.2, .5))});
    const ck = ease(P(t, L(K.cuthalf), .5));
    const rows = [['Standard deduction', '$33,200', '$16,600', ck, ck], ['Over 65', '$1,700 × 2', '$2,100', ck, ck], ['Senior deduction', '$12,000', '$6,000', ck, ck], ['Before the first dollar of tax', '$48,600', '$24,700', ck, ck, '#1E6B4E', C.block, true], ['12% bracket ends at', '$104,050', '$52,025', ck, ck], ['SS taxed from', '$32,000', '$25,000', ck, ck]];
    s += G(taxReturn({rows, w: 1160, h: 600, k: ck}), {x: 18, y: 800, s: .9});
    s += T(540, 1400, 'every number cut roughly in half', {size: 36, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.cuthalf) + 1.6, .5))});
  } else {
    s += T(540, 560, 'KEPT AFTER FEDERAL TAX', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tB, .4))});
    s += T(540, 680, 'the couple', {size: 32, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.v85598), .4))});
    s += T(540, 800, fm(countTo(t, L(K.v85598), 85598, .8)), {font: 'anton', size: 120, fill: '#7CD9A5', anchor: 'middle', op: P(t, L(K.v85598), .2)});
    s += T(540, 900, 'the survivor', {size: 32, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.v66042), .4))});
    s += T(540, 1020, fm(countTo(t, L(K.v66042), 66042, .8)), {font: 'anton', size: 120, fill: '#E0912E', anchor: 'middle', op: P(t, L(K.v66042), .2)});
    const v = countTo(t, L(K.v19556b), 19556, 1.0);
    if (v > 0) s += R(240, 1080, 600, 6, {fill: C.gold, op: P(t, L(K.v19556b), .2)}) + T(540, 1230, '− ' + fm(v), {font: 'anton', size: 150, fill: C.gold, anchor: 'middle', op: P(t, L(K.v19556b), .2)});
    s += T(540, 1320, 'A YEAR · SAME HOUSE', {size: 36, ls: 6, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v19556b) + 1.2, .5))});
    const lp = ease(P(t, VDUR - .9, .4));
    if (lp > 0) s += R(0, 0, 1080, 1920, {fill: C.navy, op: lp}) + G(billPair(t, VDUR - .9), {op: lp});
  }
  return s;
}
