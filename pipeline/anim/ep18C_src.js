// Native vertical short C (1080x1920): "7% cap when you sign. 4% at renewal." Ep18 cuts 100.65–106.8 + 207.55–221.7. Loop seam: opens and closes on the renewal letter.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[100.65, 106.8], [207.55, 221.7]];
const L = Lmap(CUTS);
const VDUR = 20.8;
const VSOURCES = [[0, VDUR, 'Source: SEC investor bulletin · insurers may reset the cap · example year']];
const VCUES = [[.1, 'paper'], [L(K.reset4), 'pop'], [L(K.legal), 'pop'], [6.15, 'whoosh'], [L(K.v8560), 'tick-train', .8], [L(K.v6000), 'tick-train', .8]];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const tA = 6.15;
  if (t < tA - .05) {
    const rs = ease(P(t, L(K.reset4), 1.0));
    s += G(dial('THE CAP', lerp(7, 4, rs), 12, lerp(7, 4, rs).toFixed(0) + '%', P(t, 0, .5), {col: rs > .5 ? C.block : C.gold}), {x: 320, y: 560, s: 1.8});
    s += T(540, 1050, 'when you sign', {size: 34, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, .4, .4)) * (1 - rs)});
    s += T(540, 1050, 'at renewal', {size: 34, fill: C.block, anchor: 'middle', weight: 900, op: rs});
    s += G(letter(P(t, L(K.reset4) + .4, .6)), {x: 280, y: 1110});
    s += stamp(540, 1400, 'LEGAL', ease(P(t, L(K.legal), .5)), {fill: C.block, size: 70, w: 300, r: -8});
  } else {
    s += T(540, 560, 'YEAR THREE · INDEX UP 26%', {size: 30, ls: 6, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, tA, .4))});
    s += G(letter(P(t, tA, .6)), {x: 280, y: 600});
    s += T(540, 900, 'at a 7% cap', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, tA + 1.0, .5))}) + T(540, 960, '$14,980', {font: 'anton', size: 70, fill: C.dim, anchor: 'middle', op: ease(P(t, tA + 1.0, .5))});
    s += T(540, 1060, 'at the renewal cap · 4%', {size: 30, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, L(K.v8560) - .3, .5))});
    const v = countTo(t, L(K.v8560), 8560, .8);
    if (v > 0) s += T(540, 1150, fm(v), {font: 'anton', size: 100, fill: C.gold, anchor: 'middle', op: P(t, L(K.v8560), .2)});
    const v6 = countTo(t, L(K.v6000), 6000, .8);
    if (v6 > 0) s += T(540, 1330, '− ' + fm(v6), {font: 'anton', size: 170, fill: C.block, anchor: 'middle', op: P(t, L(K.v6000), .2)});
    s += T(540, 1410, 'GONE IN A RENEWAL LETTER', {size: 30, ls: 6, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.v6000) + 1.2, .4))});
  }
  return s;
}
