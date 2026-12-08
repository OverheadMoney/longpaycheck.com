// Native vertical short C (1080x1920): "The lump sum has to earn 3.9%. Every year." Ep21 cuts 160.7–167.4 + 175.0–193.9. Loop seam: opens on the see-saw, closes on the ladder.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[160.7, 167.4], [175.0, 193.9]];
const L = Lmap(CUTS);
const VDUR = 26.0;
const VSOURCES = [[0, VDUR, 'IRS Notice 2026-70 · required return computed on $400,000 vs $2,400/mo']];
const VCUES = [[0.2, 'pop'], [6.7, 'whoosh'], [L(K.otherway), 'pop'], [L(K.l85), 'tick-train', .6], [L(K.l90), 'tick-train', .6], [L(K.l95), 'tick-train', .6]];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tB = 6.7;
  if (t < tB - .05) {
    s += T(540, 560, 'WHEN RATES GO UP', {size: 28, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, .1, .4))});
    s += G(seesaw(ease(P(t, .3, 1.0))), {x: 150, y: 820, s: 1.6});
    s += T(540, 1180, 'the lump sum goes down', {font: 'anton', size: 80, fill: C.block, anchor: 'middle', op: ease(P(t, 1.2, .5))});
    s += T(540, 1300, 'a higher rate needs less cash today', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, 2.6, .5))});
    s += T(540, 1350, 'to pay the same stream later', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, 3.6, .5))});
  } else {
    s += T(540, 560, 'FOR THE CASH TO WIN,', {size: 28, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tB, .4))});
    s += T(540, 610, '$400,000 HAS TO EARN', {size: 28, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.hastoearn), .4))});
    s += G(ladder(P(t, L(K.l85), .6), P(t, L(K.l90), .6), P(t, L(K.l95), .6), {kn: P(t, L(K.nofees), .5)}), {x: 160, y: 700, s: 1.75});
  }
  return s;
}
