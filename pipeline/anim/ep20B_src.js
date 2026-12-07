// Native vertical short B (1080x1920): "$19,000 gone before the first dollar." Ep20 cuts 164.8–172.6 + 183.6–195.6. Loop seam: opens on the ledger, closes on the gate.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[164.8, 172.6], [183.6, 195.6]];
const L = Lmap(CUTS);
const VDUR = 20.2;
const VSOURCES = [[0, VDUR, 'HUD HECM page · 24 CFR 206.31, 206.25 · $500,000 home · $3,000 closing is an example']];
const VCUES = [[L(K.v19k), 'tick-train', .8], [L(K.v181), 'pop'], [7.8, 'whoosh'], [L(K.v120), 'pop'], [L(K.subtract), 'pop'], [L(K.v101b), 'tick-train', 1.0]];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tB = 7.8;
  if (t < tB - .05) {
    const rows = [['FHA premium · 2%', '− $10,000', 1, C.block], ['Origination · cap', '− $6,000', 1, C.block], ['Closing costs', '− $3,000', 1, C.block]];
    s += G(ledger('PRINCIPAL LIMIT · $200,000', rows, ['NET TO YOU', fm(lerp(200000, 181000, ease(P(t, L(K.v181), .8)))), ease(P(t, .1, .4)), C.ink], {w: 760}), {x: 160, y: 520, r: -1.5, op: ease(P(t, .1, .4))});
    const v = countTo(t, L(K.v19k), 19000, .8);
    if (v > 0) s += T(540, 1340, '− ' + fm(v), {font: 'anton', size: 190, fill: C.block, anchor: 'middle', op: P(t, L(K.v19k), .2)});
    s += T(540, 1400, 'GONE BEFORE THE FIRST DOLLAR', {size: 26, ls: 5, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v19k) + .8, .5))});
  } else {
    s += T(540, 560, 'THE LINE MOST PEOPLE MISS', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tB, .4))});
    s += T(540, 620, 'adjustable-rate HECM · first twelve months', {size: 26, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, tB + .4, .4))});
    s += G(gate(ease(P(t, tB, .5)), {k60: P(t, L(K.v120), .8), kfee: P(t, L(K.subtract), .6), krest: P(t, L(K.rest), .5)}), {x: 45, y: 760, s: 1.1});
    const v = countTo(t, L(K.v101b), 101000, 1.0);
    if (v > 0) s += T(540, 1200, fm(v), {font: 'anton', size: 200, fill: C.gold, anchor: 'middle', op: P(t, L(K.v101b), .2)});
    s += T(540, 1270, 'IN CASH · YEAR ONE', {size: 28, ls: 6, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v101b) + .9, .5))});
    s += T(540, 1380, 'out of a $500,000 house', {size: 32, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.rest), .5))});
  }
  return s;
}
