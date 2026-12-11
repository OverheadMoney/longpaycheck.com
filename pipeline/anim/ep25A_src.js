// Native vertical short A (1080x1920): "$75 raise. $6.50 goes back." Ep25 cut 0–13.7 + 78.38–87.1. Loop seam: opens on the deposit line, closes on +$68.50.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 13.7], [78.38, 87.1]];
const L = Lmap(CUTS);
const VDUR = 22.9;
const VSOURCES = [[0, VDUR, 'SSA: avg worker $2,095 → $2,170 after the 3.6% COLA. CMS: Part B $202.90 → $209.40']];
const VCUES = [[L(K.v75), 'pop'], [L(K.takes650), 'whoosh'], [L(K.v196060), 'pop'], [L(K.v6850), 'tick']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .10, {squash: .6});
  const ok = ease(P(t, L(K.open), .6));
  s += T(540, 520, 'JANUARY 2027 · YOUR FIRST CHECK', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ok});
  s += G(pill(0, 0, '+3.6% RAISE', {size: 28, fill: '#7CD9A5'}), {x: 420, y: 560, op: ease(P(t, L(K.raise36), .5))});
  s += T(540, 800, '$75', {font: 'anton', size: 220, fill: '#7CD9A5', anchor: 'middle', op: ease(P(t, L(K.v75), .4))});
  s += T(540, 960, '− $6.50', {font: 'anton', size: 130, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.takes650), .4))});
  s += T(540, 1010, 'MEDICARE TAKES IT BACK FIRST', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.takes650) + .4, .5))});
  const dk = P(t, L(K.deposit), .5);
  s += deposit(100, 1080, [['Benefit', '$2,170.00'], ['Part B premium', '−$209.40', C.block], ['Deposit', t >= L(K.v196060) ? fmC(countTo(t, L(K.v196060), 1960.60)) : '', '#7CD9A5'], ['More than December', t >= L(K.v6850) ? '+$68.50' : '', '#7CD9A5']], dk, {w: 880, head: 'AVERAGE RETIRED WORKER · JANUARY 2027'});
  return s;
}
