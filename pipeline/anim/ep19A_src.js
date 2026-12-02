// Native vertical short A (1080x1920): "$0 tax. Sell $20,000 at 0%. Owe $1,035." Ep19 cuts 0.0–16.7 + 17.4–21.0. Loop seam: opens on $0, closes on the gain at 0%.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 17.3], [17.4, 21.0]];
const L = Lmap(CUTS);
const VDUR = 21.4;
const VSOURCES = [[0, VDUR, 'Computed · IRC §86 · 2027 brackets, Rev. Proc. 2026-35 · federal tax only']];
const VCUES = [[L(K.couple) + .3, 'pop'], [L(K.sell20), 'paper'], [L(K.taxfree), 'pop'], [L(K.v1035), 'tick-train', 1.0], [17.3, 'whoosh'], [L(K.really), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tA = 17.3;
  if (t < tA - .05) {
    const z = ease(P(t, .1, .4)) * (1 - ease(P(t, L(K.couple) - .2, .3)));
    s += T(540, 900, '0%', {font: 'anton', size: 260, fill: C.gold, anchor: 'middle', op: z}) + T(540, 1080, 'isn’t $0', {font: 'anton', size: 120, fill: C.cream, anchor: 'middle', op: z});
    s += T(540, 560, 'A RETIRED COUPLE · FEDERAL TAX', {size: 28, ls: 6, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.couple), .4))});
    s += T(540, 700, '$0', {font: 'anton', size: 160, fill: '#7CD9A5', anchor: 'middle', op: ease(P(t, L(K.couple) + .5, .4))});
    s += G(statementCard({gain: '$20,000', value: '$110,000'}), {x: 260, y: 760, s: 1.0, r: -1.5, op: ease(P(t, L(K.sell20), .5))});
    s += stamp(760, 820, '0% BRACKET', ease(P(t, L(K.taxfree), .5)), {fill: '#1E6B4E', size: 40, w: 330, r: -8});
    s += T(540, 1160, 'the tax bill goes to', {size: 32, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.v1035) - .6, .4))});
    const v = countTo(t, L(K.v1035), 1035, 1.0);
    if (v > 0) s += T(540, 1340, fm(v), {font: 'anton', size: 210, fill: C.gold, anchor: 'middle', op: P(t, L(K.v1035), .2)});
  } else {
    s += T(540, 600, 'NOT ON THE GAIN', {size: 34, ls: 8, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tA, .4))});
    s += G(statementCard({gain: '$20,000', value: '$110,000'}), {x: 260, y: 680, r: -1.5, op: ease(P(t, tA, .5))});
    s += stamp(540, 1120, 'TAXED AT 0%  ·  TRUE', ease(P(t, L(K.really), .5)), {fill: '#1E6B4E', size: 44, w: 560, r: -6});
    s += T(540, 1260, 'the bill comes from somewhere else', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.really) + 1.2, .5))});
    s += T(540, 1310, 'on the return', {size: 30, fill: C.block, anchor: 'middle', weight: 900, op: ease(P(t, L(K.really) + 1.6, .5))});
  }
  return s;
}
