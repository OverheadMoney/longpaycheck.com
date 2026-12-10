// Native vertical short B (1080x1920): "Nine missed minimums. $41,267 penalty." Ep22 cut 307.74–328.2. Loop seam: opens on the calendar, closes on the red number.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[307.74, 328.2]];
const L = Lmap(CUTS);
const VDUR = 20.9;
const VSOURCES = [[0, VDUR, 'IRC §4974 (SECURE 2.0): 25% of the shortfall, 10% if fixed in time · example: $500,000 IRA']];
const VCUES = [[L(K.expensive) + .2, 'paper'], [L(K.ninemissed), 'tick-train', 1.4], [L(K.v165), 'pop'], [L(K.v41267), 'whoosh'], [L(K.sitting), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  s += T(540, 420, '“TEN YEARS” HEARD AS', {size: 26, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.heard10), .4))});
  s += T(540, 470, '“NOTHING DUE UNTIL YEAR TEN”', {size: 26, ls: 4, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.heard10), .4))});
  // 3x3 calendar of missed years + year 10
  const ck = ease(P(t, L(K.expensive), .8));
  for (let i = 0; i < 9; i++) {
    const col = i % 3, row = Math.floor(i / 3), x = 165 + col * 260, y = 520 + row * 160;
    const bk = ease(clamp((ck * 9 - i) / 1.5));
    s += G(R(0, 0, 230, 130, {fill: '#DCE8F5', rx: 10, stroke: '#9FB0D0', sw: 3}) + R(0, 0, 230, 36, {fill: C.navy, rx: 10}) + R(0, 24, 230, 12, {fill: C.navy}) +
      T(115, 26, 'YEAR ' + (i + 1), {size: 16, ls: 3, fill: C.cream, anchor: 'middle', weight: 900}), {x, y, op: bk});
    const xk = ease(P(t, L(K.ninemissed) + i * .15, .3));
    if (xk > 0) s += G(`<path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke="${C.block}" stroke-width="14" stroke-linecap="round"/>`, {x: x + 115, y: y + 82, op: xk});
  }
  s += T(540, 1050, 'NINE MISSED MINIMUMS', {size: 24, ls: 5, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.ninemissed), .5))});
  const v = countTo(t, L(K.v165), 165068, 1.0);
  if (v > 0) s += T(540, 1140, fmK(v), {font: 'anton', size: 96, fill: C.cream, anchor: 'middle', op: P(t, L(K.v165), .2)});
  s += G(stamp(0, 0, '× 25%', ease(P(t, L(K.v41267) - .8, .5)), {size: 36, w: 200, r: -8}), {x: 540, y: 1215});
  const p = countTo(t, L(K.v41267), 41267, 1.0);
  if (p > 0) s += T(540, 1390, fmK(p), {font: 'anton', size: 130, fill: C.block, anchor: 'middle', op: P(t, L(K.v41267), .2)});
  s += T(540, 1450, 'FOR MONEY STILL IN HER OWN ACCOUNT', {size: 22, ls: 4, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.sitting), .5))});
  return s;
}
