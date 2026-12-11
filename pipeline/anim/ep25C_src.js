// Native vertical short C (1080x1920): "No raise: 81. Full raise: 86." Ep25 cut 263.32–287.5. Loop seam: opens on the first runway, closes on 4½ years.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[263.32, 287.5]];
const L = Lmap(CUTS);
const VDUR = 24.7;
const VSOURCES = [[0, VDUR, 'Computed: $400,000 at 5%, $5,000/mo rising 3%, SS $3,355 rising by the COLA. Example']];
const VCUES = [[L(K.v86), 'pop'], [L(K.v84), 'pop'], [L(K.v81), 'pop'], [L(K.fourhalf), 'whoosh']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .10, {squash: .6});
  s += T(540, 520, '$400,000 · $5,000 A MONTH · THE AGE IT ENDS', {size: 18, ls: 3, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.keeps), .4))});
  s += runway('RAISE KEEPS PACE · 3%', 85.8, P(t, L(K.keeps), 1.4), {x: 100, y: 620, w: 760, col: '#7CD9A5'});
  s += runway('RAISE A POINT BEHIND · 2%', 83.7, P(t, L(K.behind), 1.4), {x: 100, y: 800, w: 760, col: '#FFB347'});
  s += runway('NO RAISE AT ALL', 81.4, P(t, L(K.noraise), 1.4), {x: 100, y: 980, w: 760, col: C.block});
  s += T(540, 1250, 'not $75', {font: 'anton', size: 72, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.really), .5))});
  s += T(540, 1400, '4½ years of money', {font: 'anton', size: 96, fill: C.gold, anchor: 'middle', op: ease(P(t, L(K.fourhalf), .5))});
  return s;
}
