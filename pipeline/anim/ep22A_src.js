// Native vertical short A (1080x1920): "$500,000 IRA. Year 10: $160,000 to the IRS." Ep22 cut 0.0–21.2. Loop seam: opens on the statement, closes on the red number.
function Lmap(cuts) { let acc = 0; const segs = cuts.map(([a, b]) => { const s = [acc, a, b]; acc += b - a; return s; }); return t0 => { for (const [o, a, b] of segs) if (t0 >= a - .3 && t0 <= b + .3) return o + (t0 - a); const [o, a] = segs[segs.length - 1]; return o + (t0 - a); }; }
const CUTS = [[0.0, 21.2]];
const L = Lmap(CUTS);
const VDUR = 21.6;
const VSOURCES = [[0, VDUR, 'Computed: $500,000 IRA, minimums years 1–9, rest in year 10 at 5%; 2027 joint brackets on $120,000']];
const VCUES = [[L(K.open) + .2, 'paper'], [L(K.notwhat), 'pop'], [L(K.clock), 'tick-train', 1.0], [L(K.bill160), 'whoosh'], [L(K.april), 'pop']];
function vrender(t) {
  let s = glow(540, 900, 700, '#FFD27A', .12, {squash: .6});
  const ok = ease(P(t, L(K.open), .7));
  s += G(page('TRADITIONAL IRA · STATEMENT', [['Account owner', 'FATHER'], ['Beneficiary', 'DAUGHTER'], ['Balance · Dec 31', '$500,000', 'gold']], ok, {x: 0, y: 0, w: 760}), {x: 160, y: 380, s: 1.0});
  s += G(pill(0, 0, 'not what reaches her', {size: 34, fill: C.block, ink: C.cream}), {x: 300, y: 660, r: -4, op: ease(P(t, L(K.notwhat), .5))});
  const ck = ease(P(t, L(K.clock), .5));
  s += G(`<circle r="80" fill="#1B2A48" stroke="${C.gold}" stroke-width="8"/>` + [...Array(12)].map((_, i) => `<rect x="-3" y="-70" width="6" height="14" fill="${C.cream}" transform="rotate(${i * 30})"/>`).join('') +
    `<path d="M0 0 L0 -54" stroke="${C.cream}" stroke-width="8" stroke-linecap="round" transform="rotate(${300 * ease(P(t, L(K.clock), 6))})"/>` + T(0, 130, 'TEN YEARS', {size: 20, ls: 4, fill: C.gold, anchor: 'middle', weight: 900}), {x: 540, y: 880, op: ck});
  s += T(540, 1120, 'YEAR TEN · FEDERAL TAX', {size: 26, ls: 5, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, L(K.mostpeople), .5))});
  const v = countTo(t, L(K.bill160), 160358, 1.2);
  if (v > 0) s += T(540, 1300, fmK(v), {font: 'anton', size: 150, fill: C.block, anchor: 'middle', op: P(t, L(K.bill160), .2)});
  s += T(540, 1380, 'IN ONE APRIL', {size: 30, ls: 6, fill: C.cream, anchor: 'middle', weight: 900, op: ease(P(t, L(K.april), .5))});
  return s;
}
