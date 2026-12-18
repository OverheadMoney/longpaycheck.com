// Native vertical short C (1080x1920): "After a loss, skip the raise: 93 → 95." Ep27 cut 248.72–265.9.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[248.72, 265.9]];
const L = Lmap(CUTS);
const VDUR = 17.2;
const VSOURCES = [[0, VDUR, 'Computed: −20% year one, then 5%; 4% start, no inflation raise for 2 years → 95 vs 93']];
const VCUES = [[L(K.skip), 'pop'], [L(K.twoyears), 'tick'], [L(K.ends95), 'whoosh']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFB347', .10, {squash: .6});
  s += T(540, 520, 'AFTER A LOSING YEAR', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.dont), .5))});
  s += stub(140, 580, 'YEAR 2 · THE RULE SAYS', '$30,729', P(t, L(K.dont), .5), {w: 800, line: '+ 2.4% RAISE', size: 64});
  s += stub(140, 760, 'YEAR 2 · AFTER A LOSS', '$30,000', P(t, L(K.skip), .5), {w: 800, line: 'NO RAISE · SAME DOLLARS', linecol: C.block, size: 64, col: C.block});
  s += T(540, 1010, 'skip the raise', {font: 'anton', size: 96, fill: C.gold, anchor: 'middle', op: ease(P(t, L(K.skip), .5))});
  s += runway('RAISE EVERY YEAR', 93, P(t, L(K.twoyears), 1.0), {x: 100, y: 1120, w: 880, col: '#FFB347'});
  s += runway('NO RAISE FOR 2 YEARS', 95, P(t, L(K.ends95), 1.2), {x: 100, y: 1260, w: 880, col: '#7CD9A5'});
  s += T(540, 1440, 'two flat years, two more at the end', {font: 'anton', size: 44, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.buys), .5))});
  return s;
}
