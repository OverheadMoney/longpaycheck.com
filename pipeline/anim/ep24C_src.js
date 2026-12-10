// Native vertical short C (1080x1920): "Skip the raise. 87 becomes 90." Ep24 cut 233.1–257.3. Loop seam: opens on the red card, closes on the $200 line.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[233.1, 257.3]];
const L = Lmap(CUTS);
const VDUR = 24.7;
const VSOURCES = [[0, VDUR, 'Bad year first: no 3% raise for 3 yrs → 90; $1,800/mo from the start → 91. Example']];
const VCUES = [[L(K.skip), 'tick'], [L(K.v90), 'pop'], [L(K.startlower), 'tick'], [L(K.v91), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .10, {squash: .6});
  const ok = ease(P(t, L(K.skip) - .6, .5));
  s += ycard(1, 'red', ok, {x: 100, y: 520, w: 110, h: 156});
  s += T(240, 580, 'the market: not yours', {size: 22, ls: 2, fill: C.cream, weight: 900, op: ok});
  s += G(chip2(0, 0, '−$2,000', ok), {x: 240, y: 610});
  s += T(240, 680, 'the draw: yours', {size: 22, ls: 2, fill: C.gold, weight: 900, op: ok});
  s += card('AFTER A DOWN YEAR · SKIP THE 3% RAISE, 3 YEARS', [['$2,000 stays $2,000', 'no cut'], ['Empty at', '87 → 90', 'gold']], P(t, L(K.skip), .5), {x: 100, y: 760, w: 880});
  s += card('START LOWER · $1,800 INSTEAD OF $2,000', [['$200 a month less, from day one', ''], ['Empty at', '87 → 91', 'gold']], P(t, L(K.startlower), .5), {x: 100, y: 1020, w: 880});
  s += T(540, 1330, '$200/mo at the start', {font: 'anton', size: 64, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.v200), .5))});
  s += T(540, 1410, '= 4 years at the end', {font: 'anton', size: 64, fill: C.gold, anchor: 'middle', op: ease(P(t, L(K.v200) + .6, .5))});
  return s;
}
