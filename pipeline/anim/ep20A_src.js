// Native vertical short A (1080x1920): "$500K house. $101K check. $535,000 owed." Ep20 cut 0.0–17.8. Loop seam: opens on the house, closes on the contract pages.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 17.8]];
const L = Lmap(CUTS);
const VDUR = 18.2;
const VSOURCES = [[0, VDUR, 'Computed · age 75 · HUD factor 0.400 at 7% · $19,000 costs · 7.5% compounding · example']];
const VCUES = [[L(K.open) + .2, 'pop'], [L(K.pays), 'paper'], [L(K.v101), 'tick-train', 1.0], [L(K.twenty), 'whoosh'], [L(K.v535), 'tick-train', 1.2], [L(K.contract), 'paper']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const hk = ease(P(t, L(K.open), .6)) * (1 - ease(P(t, L(K.contract), .4)));
  s += G(house('$500,000', hk, {cap: 'PAID OFF'}), {x: 410, y: 520, s: 1.0});
  s += check('the homeowner', fm(countTo(t, L(K.v101), 101000, 1.2)), 'first twelve months', P(t, L(K.pays), .6) * (1 - ease(P(t, L(K.contract), .4))), {x: 260, y: 880, r: -2});
  s += T(540, 850, 'YEAR ONE', {size: 28, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.pays), .5)) * (1 - ease(P(t, L(K.contract), .4)))});
  s += T(540, 1220, 'TWENTY YEARS LATER', {size: 28, ls: 6, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.twenty), .5)) * (1 - ease(P(t, L(K.contract), .4)))});
  const v = countTo(t, L(K.v535), 535298, 1.2);
  if (v > 0) s += T(540, 1400, fm(v), {font: 'anton', size: 170, fill: C.block, anchor: 'middle', op: P(t, L(K.v535), .2) * (1 - ease(P(t, L(K.contract), .4)))});
  s += T(540, 1460, 'OWED AGAINST THE HOUSE', {size: 26, ls: 5, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v535) + 1.0, .5)) * (1 - ease(P(t, L(K.contract), .4)))});
  // close: the contract pages
  const ck = ease(P(t, L(K.contract), .5));
  s += page('HECM · LOAN AGREEMENT', [['Principal limit', '$200,000', 0], ['Year-one cash', '$101,000', 'gold'], ['Year-20 balance', '$535,298', 'red']], ck, {x: 260, y: 700, r: -2, pg: 'PAGE 12'});
  s += T(540, 1120, 'every number is in the contract', {size: 32, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.contract) + .8, .5))});
  s += T(540, 1170, 'on different pages', {size: 32, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.contract) + 1.6, .5))});
  return s;
}
