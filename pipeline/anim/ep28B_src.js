// Native vertical short B (1080x1920): "The 12% room: $92,500 at 11.7%." Ep28 cut 100.7–124.2.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[100.7, 124.2]];
const L = Lmap(CUTS);
const VDUR = 23.5;
const VSOURCES = [[0, VDUR, 'Rev. Proc. 2026-35: 2027 joint 12% bracket to $104,050; couple 66, $60,000 income']];
const VCUES = [[L(K.ti114), 'tick'], [L(K.v925), 'pop'], [L(K.tax108), 'tick'], [L(K.pct117), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFB347', .10, {squash: .6});
  s += T(540, 520, 'ROTH CONVERSION · 2027', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.minus), .5))});
  s += T(540, 610, '$60,000 − $48,600', {font: 'anton', size: 64, fill: C.cream, anchor: 'middle', op: ease(P(t, L(K.minus), .5))});
  s += T(540, 690, '= $11,400 taxable', {font: 'anton', size: 64, fill: C.gold, anchor: 'middle', op: ease(P(t, L(K.ti114), .5))});
  // vertical bracket ladder: 10% / 12% / 22%
  const X0 = 140, W0 = 800, Y0 = 1120, PX = W0 / 250000;
  const steps = [[0, 25600, 60, '10%'], [25600, 104050, 110, '12%'], [104050, 218250, 170, '22%'], [218250, 250000, 230, '24%']];
  const sk = ease(P(t, L(K.ti114), .6));
  steps.forEach(([a, b, h, lab]) => { s += R(X0 + a * PX, Y0 - h, (b - a) * PX - 4, h, {fill: '#3B4D77', rx: 4, op: .55 * sk}); s += T(X0 + a * PX + 12, Y0 - h + 28, lab, {size: 20, ls: 2, fill: C.cream, weight: 900, op: sk}); });
  const fill = t < L(K.top12) ? 11400 : 11400 + (104050 - 11400) * ease(P(t, L(K.top12), 1.4));
  steps.forEach(([a, b, h]) => { if (fill > a) s += R(X0 + a * PX, Y0 - h, (Math.min(fill, b) - a) * PX - 4, h, {fill: C.gold, rx: 4, op: .9 * sk}); });
  s += T(X0 + 104050 * PX, Y0 + 40, '$104,050', {size: 18, fill: '#9FB0D0', anchor: 'middle', weight: 800, op: sk});
  const rk = ease(P(t, L(K.room), .5));
  s += T(540, 780, 'THE ROOM', {size: 20, ls: 4, fill: '#7CD9A5', anchor: 'middle', weight: 900, op: rk});
  s += T(540, 900, fmK(countTo(t, L(K.v925), 92500)), {font: 'anton', size: 130, fill: '#7CD9A5', anchor: 'middle', op: ease(P(t, L(K.v925), .4))});
  const tk = ease(P(t, L(K.tax108), .5));
  s += G(R(0, 0, 800, 150, {fill: C.cream, rx: 14}) + T(400, 66, 'TAX ON IT: ' + fmK(countTo(t, L(K.tax108), 10834)), {font: 'anton', size: 56, fill: C.navy, anchor: 'middle'}) + T(400, 122, t >= L(K.pct117) ? '11.7% · PAID NOW, NOT AT 22% LATER' : 'PAID NOW', {size: 17, ls: 3, fill: C.block, anchor: 'middle', weight: 900}), {x: 140, y: 1220 + 30 * (1 - tk), op: tk});
  return s;
}
