// Native vertical short B (1080x1920): "$1 over the line. −$50 a month." Ep25 cut 156.7–178.5. Loop seam: opens on $224,000, closes on DEPOSIT DOWN $50.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[156.7, 178.5]];
const L = Lmap(CUTS);
const VDUR = 22.3;
const VSOURCES = [[0, VDUR, 'CMS 2027 IRMAA: joint MAGI over $224,000 → $293.10 each; couple +$167.40 vs +$117 raise']];
const VCUES = [[L(K.onedollar), 'tick'], [L(K.v29310), 'pop'], [L(K.v16740), 'whoosh'], [L(K.down50), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .10, {squash: .6});
  const ok = ease(P(t, L(K.onedollar) - .4, .5));
  s += T(540, 530, 'MARRIED FILING JOINTLY · 2025 RETURN', {size: 18, ls: 3, fill: C.gold, anchor: 'middle', weight: 900, op: ok});
  s += T(540, 640, '$224,000', {font: 'anton', size: 120, fill: C.cream, anchor: 'middle', op: ok});
  s += R(100, 670, 880 * ease(P(t, L(K.onedollar), .5)), 8, {fill: C.block, rx: 4});
  s += G(pill(0, 0, '$1 over', {size: 30, fill: C.block, ink: C.cream}), {x: 440, y: 700, op: ease(P(t, L(K.onedollar), .5))});
  s += card('PART B · EACH SPOUSE', [['Standard', '$209.40'], ['First surcharge tier', '$293.10', 'red'], ['More, each', '+$83.70']], P(t, L(K.v29310), .5), {x: 100, y: 790, w: 880});
  s += T(540, 1100, '+$167.40 a month, the couple', {font: 'anton', size: 48, fill: C.block, anchor: 'middle', op: ease(P(t, L(K.v16740), .5))});
  s += card('THE JANUARY MATH', [['Their raise', '+$117', 'green'], ['The surcharge', '−$167.40', 'red']], P(t, L(K.theirraise), .5), {x: 100, y: 1150, w: 880});
  s += G(stamp(0, 0, 'DEPOSIT DOWN $50', ease(P(t, L(K.down50), .5)), {size: 64, w: 760, r: -5, fill: C.block}), {x: 540, y: 1400});
  return s;
}
