// Native vertical short C (1080x1920): "$1 over $224,000: Medicare +$2,009 a year." Ep28 cut 201.0–218.1.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[201.0, 216.7]];
const L = Lmap(CUTS);
const VDUR = 15.7;
const VSOURCES = [[0, VDUR, 'CMS 2027 Part B: $209.40; $293.10 above $224,000 joint MAGI (two-year lookback)']];
const VCUES = [[L(K.line224), 'pop'], [L(K.onedollar), 'tick'], [L(K.p293), 'pop'], [L(K.v2009), 'whoosh']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFB347', .10, {squash: .6});
  s += T(540, 520, 'THE MEDICARE WALL · 2027', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.line224), .5))});
  s += T(540, 660, '$224,000', {font: 'anton', size: 150, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.line224), .4))});
  s += T(540, 715, 'JOINT INCOME · PART B GOES UP', {size: 18, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.line224) + .4, .5))});
  s += G(R(0, 0, 440, 64, {fill: C.block, rx: 10}) + T(220, 44, 'ONE DOLLAR OVER', {size: 22, ls: 4, fill: C.cream, anchor: 'middle', weight: 900}), {x: 320, y: 790, op: ease(P(t, L(K.onedollar), .5))});
  s += T(300, 1000, '$209.40', {font: 'anton', size: 96, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.p209), .5))});
  s += T(540, 990, '→', {font: 'anton', size: 90, fill: C.gold, anchor: 'middle', op: ease(P(t, L(K.p293), .5))});
  s += T(790, 1000, '$293.10', {font: 'anton', size: 96, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.p293), .5))});
  s += T(540, 1060, 'EACH · EVERY MONTH · TWO YEARS LATER', {size: 18, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.p293) + .4, .5))});
  const k = ease(P(t, L(K.v2009), .5));
  s += G(R(0, 0, 820, 150, {fill: C.gold, rx: 14}) + T(410, 72, '+$2,009 A YEAR', {font: 'anton', size: 70, fill: C.navy, anchor: 'middle'}) + T(410, 120, 'FOR THE TWO OF THEM · ON A $1 ROTH CONVERSION', {size: 16, ls: 3, fill: C.navy, anchor: 'middle', weight: 900}), {x: 130, y: 1180 + 30 * (1 - k), op: k});
  return s;
}
