// Episode 22 — The Inherited IRA 10-Year Rule: $500,000, a $160,000 tax bill in year 10, and the 25% penalty. The Fine Print.
// Times from K (ep22/cues.js). Worlds: a kitchen table with the IRA statement; a ten-year calendar strip with two clocks;
// the Single Life table card; two withdrawal bar charts with the bracket ladder; the 25% / 10% stamps.
const kt = c => typeof c === 'number' ? c : K[c];
function S22(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }
const fmK = v => '$' + Math.round(v).toLocaleString('en-US');

// ---------------- props ----------------
function tableBg() {
  let s = wallBg('#07111F');
  s += glow(960, 700, 1300, '#FFD27A', .10, {squash: .3});
  s += R(0, 700, 1920, 380, {fill: '#3A2A1E'}) + R(0, 700, 1920, 6, {fill: '#5A4330'});
  for (let i = 0; i < 9; i++) s += R(0, 720 + i * 40, 1920, 1.5, {fill: '#2C2016', op: .6});
  return s;
}
// statement page W x H with header and rows [[label, value, hot]]
function page(title, rows, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 560, H0 = o.h || (90 + rows.length * 52);
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 6}) + R(0, 0, W0, 50, {fill: C.navy, rx: 6}) + R(0, 36, W0, 14, {fill: C.navy});
  s += T(22, 33, title, {size: 16, ls: 3, fill: C.gold, weight: 900});
  if (o.pg) s += T(W0 - 22, 33, o.pg, {size: 13, ls: 2, fill: C.cream, anchor: 'end', weight: 800});
  let y = 90;
  rows.forEach(([lab, val, hot]) => {
    if (hot) s += R(12, y - 28, W0 - 24, 44, {fill: hot === 'red' ? '#F6D5D0' : '#F7E7B5', rx: 6});
    s += T(26, y, lab, {size: 20, fill: C.ink, weight: 800});
    if (val) s += T(W0 - 26, y + 2, val, {font: 'anton', size: hot === 'red' ? 36 : 28, fill: hot === 'red' ? C.block : C.ink, anchor: 'end'});
    y += 52;
  });
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), r: o.r, op: e});
}
// ten-year calendar strip: boxes 140 wide; ticks[i] = k of the annual-minimum tick in box i (0..8); stamp10 = k of the Dec 31 stamp
function calendar(k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = '';
  for (let i = 0; i < 10; i++) {
    const bk = ease(clamp((k * 10 - i) / 1.5));
    const x = i * 150;
    s += G(R(0, 0, 140, 150, {fill: i === 9 ? '#1B2A48' : '#DCE8F5', rx: 10, stroke: i === 9 ? C.gold : '#9FB0D0', sw: 3}) +
      R(0, 0, 140, 34, {fill: i === 9 ? C.gold : C.navy, rx: 10}) + R(0, 22, 140, 12, {fill: i === 9 ? C.gold : C.navy}) +
      T(70, 25, 'YEAR ' + (i + 1), {size: 15, ls: 3, fill: i === 9 ? C.navy : C.cream, anchor: 'middle', weight: 900}), {x, y: 0, op: bk});
    const tk = o.ticks ? ease(o.ticks[i] || 0) : 0;
    if (tk > 0 && i < 9) s += G(`<path d="M46 86 L62 102 L98 62" stroke="#E0452E" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      T(70, 134, 'MINIMUM', {size: 12, ls: 2, fill: C.block, anchor: 'middle', weight: 900}), {x, y: 0, op: tk});
  }
  if (o.stamp > 0) s += stamp(1420, 95, 'EMPTY', o.stamp, {size: 34, w: 170, r: -10});
  return G(s, {x: o.x, y: o.y, op: e});
}
// Single Life table card
function lifeTable(k, hot, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const rows = [['52', '34.3'], ['53', '33.4'], ['54', '32.5'], ['55', '31.6']];
  let s = R(0, 0, 420, 90 + rows.length * 52 + 16, {fill: C.cream, rx: 8}) + R(0, 0, 420, 50, {fill: C.navy, rx: 8}) + R(0, 36, 420, 14, {fill: C.navy});
  s += T(20, 33, 'IRS SINGLE LIFE TABLE · PUB 590-B', {size: 14, ls: 2, fill: C.gold, weight: 900});
  s += T(26, 78, 'AGE', {size: 13, ls: 3, fill: C.dim, weight: 900}) + T(394, 78, 'DIVISOR', {size: 13, ls: 3, fill: C.dim, anchor: 'end', weight: 900});
  rows.forEach(([a, d], i) => {
    const y = 120 + i * 52, h = i === 1 ? ease(hot) : 0;
    if (h > 0) s += R(12, y - 30, 396, 46, {fill: '#F7E7B5', rx: 6, op: h});
    s += T(26, y, a, {font: 'anton', size: 30, fill: C.ink}) + T(394, y, d, {font: 'anton', size: 30, fill: C.ink, anchor: 'end'});
  });
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), r: o.r, op: e});
}
// bracket ladder: rungs with rates, lit up to level L (0..4)
function ladder(k, L, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const rungs = [['22%', 'to $218,250'], ['24%', 'to $416,650'], ['32%', 'to $529,100'], ['35%', 'to $793,650']];
  let s = T(0, -16, 'HER BRACKET · JOINT · 2027', {size: 15, ls: 3, fill: C.gold, weight: 900});
  rungs.forEach(([r, lim], i) => {
    const lit = ease(clamp(L - i)), y = 300 - i * 80;
    s += R(0, y, 300, 64, {fill: lit > 0 ? (i >= 2 ? C.block : C.gold) : '#1B2A48', rx: 10, stroke: '#2E4062', sw: 3, op: 1});
    s += T(18, y + 42, r, {font: 'anton', size: 36, fill: lit > 0 ? C.navy : C.cream});
    s += T(284, y + 40, lim, {size: 16, fill: lit > 0 ? C.navy : '#9FB0D0', anchor: 'end', weight: 800});
  });
  return G(s, {x: o.x, y: o.y, op: e});
}
// bar chart of ten withdrawals: vals, k grows bars in sequence, scale px per $
function bars(vals, k, o = {}) {
  if (k <= 0) return '';
  const sc = o.scale || 0.00055, bw = 70, gap = 30; let s = '';
  s += R(0, 0, 10 * (bw + gap), 2, {fill: '#2E4062'});
  vals.forEach((v, i) => {
    const bk = ease(clamp((k * 10 - i) / 1.2)); if (bk <= 0) return;
    const h = v * sc * bk, x = i * (bw + gap);
    s += R(x, -h, bw, h, {fill: o.col ? o.col(i) : C.gold, rx: 6});
    s += T(x + bw / 2, 28, String(i + 1), {size: 16, fill: '#9FB0D0', anchor: 'middle', weight: 800});
    if (bk > .95 && (o.labels === 'all' || i === 0 || i === 9 || (o.labels === 'ends9' && i === 8)))
      s += T(x + bw / 2, -h - 14, (v >= 100000 ? '$' + Math.round(v / 1000) + 'k' : fmK(v)), {size: v >= 100000 ? 26 : 18, font: v >= 100000 ? 'anton' : undefined, fill: v >= 100000 ? C.block : C.cream, anchor: 'middle', weight: 800});
  });
  return G(s, {x: o.x, y: o.y});
}
// two-column totals table
function totals(k, rows, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = 900; let s = R(0, 0, W0, 70 + rows.length * 70, {fill: C.cream, rx: 8}) + R(0, 0, W0, 56, {fill: C.navy, rx: 8}) + R(0, 40, W0, 16, {fill: C.navy});
  s += T(24, 37, o.title || 'TEN YEARS · AT 5% GROWTH', {size: 16, ls: 3, fill: C.gold, weight: 900});
  s += T(560, 37, 'WAIT', {size: 16, ls: 3, fill: C.cream, anchor: 'middle', weight: 900}) + T(790, 37, 'LEVEL', {size: 16, ls: 3, fill: C.cream, anchor: 'middle', weight: 900});
  rows.forEach(([lab, a, b, ka, kb, hot], i) => {
    const y = 110 + i * 70, ea = ease(ka), eb = ease(kb);
    if (hot) s += R(12, y - 36, W0 - 24, 56, {fill: '#F7E7B5', rx: 6, op: Math.max(ea, eb)});
    s += T(24, y, lab, {size: 24, fill: C.ink, weight: 800, op: Math.max(ea, eb)});
    s += T(560, y + 2, a, {font: 'anton', size: 36, fill: hot ? C.block : C.ink, anchor: 'middle', op: ea});
    s += T(790, y + 2, b, {font: 'anton', size: 36, fill: C.ink, anchor: 'middle', op: eb});
  });
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), op: e});
}
const tok22 = (t, x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = tableBg() + glow(1300, 520, 900, '#FFD27A', .12, {squash: .7});
  const ok = ease(P(t, K.open, .7));
  s += shadow(1420, 712, 300, 16, .45 * ok);
  s += page('TRADITIONAL IRA · STATEMENT', [['Account owner', 'FATHER'], ['Beneficiary', 'DAUGHTER'], ['Balance · Dec 31', '$500,000', 'gold']], ok, {x: 1120, y: 440, r: 2, w: 600, pg: 'PAGE 1 OF 12'});
  s += G(pill(0, 0, 'not what reaches her', {size: 30, fill: C.block, ink: C.cream}), {x: 1180, y: 700, op: ease(P(t, K.notwhat, .5)), r: -4});
  // clock
  const ck = ease(P(t, K.clock, .5));
  s += G(`<circle r="92" fill="#1B2A48" stroke="${C.gold}" stroke-width="8"/>` + [...Array(12)].map((_, i) => `<rect x="-3" y="-82" width="6" height="16" fill="${C.cream}" transform="rotate(${i * 30})"/>`).join('') +
    `<path d="M0 0 L0 -62" stroke="${C.cream}" stroke-width="8" stroke-linecap="round" transform="rotate(${300 * ease(P(t, K.clock, 6))})"/>` + T(0, 150, 'TEN YEARS', {size: 18, ls: 4, fill: C.gold, anchor: 'middle', weight: 900}), {x: 340, y: 300, op: ck});
  s += T(200, 560, 'YEAR TEN · FEDERAL TAX', {size: 26, ls: 5, fill: C.gold, weight: 900, op: ease(P(t, K.mostpeople, .5))});
  const v = countTo(t, K.bill160, 160358, 1.2);
  if (v > 0) s += T(200, 760, fmK(v), {font: 'anton', size: 180, fill: C.block, op: P(t, K.bill160, .2)});
  s += T(206, 830, 'IN ONE APRIL', {size: 30, ls: 6, fill: C.cream, weight: 900, op: ease(P(t, K.april, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.bill160, K.premise - .3, 'Computed: $500,000 inherited IRA, minimum withdrawals years 1–9, the rest in year 10 at 5% growth; 2027 joint brackets on $120,000. Example.');

// ================= PREMISE =================
S22('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'The fine print on an inherited IRA', ease(P(t, K.premise, .4)));
  s += tok22(t, 200, K.p1, 'THE CLOCK', 'and who it applies to');
  s += tok22(t, 700, K.p2, 'THE BILL', 'run two ways');
  s += tok22(t, 1200, K.p3, 'THE PENALTY', 'for getting the calendar wrong');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disc, .4)) * (1 - ease(P(t, K.disc + 5, .5)))});
  return s;
});

// ================= 1 · THE CLOCK =================
S22('s1', 'secure', (lt, t) => sectionCard(t, K.s1, 'Page one', ['The clock']));
scene(K.secure - .2, K.exempt - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'Two clocks on one account', ease(P(t, K.secure, .4)));
  s += G(pill(0, 0, 'SECURE Act · 2019 · deaths in 2020 or later', {size: 24}), {x: 200, y: 160, op: ease(P(t, K.deaths2020, .4))});
  const ticks = [...Array(9)].map((_, i) => P(t, K.years19 + i * .25, .4));
  s += calendar(P(t, K.deaths2020, 2.2), {x: 200, y: 250, ticks, stamp: P(t, K.dec31, .5)});
  s += T(200, 470, 'Clock one: empty by December 31 of year ten', {size: 32, fill: C.cream, weight: 800, op: ease(P(t, K.dec31, .5))});
  const sk = ease(P(t, K.second, .5));
  s += T(200, 530, 'Clock two: a minimum withdrawal every year, one through nine', {size: 32, fill: C.gold, weight: 800, op: sk});
  s += G(pill(0, 0, 'final rules · July 2024 · if the owner died at or after 73, with RMDs already started', {size: 22}), {x: 200, y: 560, op: ease(P(t, K.rbd, .5))});
  // table + math
  s += lifeTable(P(t, K.table, .5), P(t, K.d334, .4), {x: 200, y: 640, r: -1});
  const mk = ease(P(t, K.divide, .5));
  s += T(680, 760, '$500,000 ÷ 33.4', {font: 'anton', size: 54, fill: C.cream, op: mk});
  const v = countTo(t, K.v14970, 14970, 1.0);
  if (v > 0) s += T(680, 880, '= ' + fmK(v), {font: 'anton', size: 100, fill: C.gold, op: P(t, K.v14970, .2)});
  s += T(686, 940, 'YEAR ONE · THEN 32.4, 31.4, 30.4 …', {size: 20, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.dropsby, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.july2024, K.exempt - .3, 'Sources: IRC §401(a)(9)(H); Treasury/IRS final regs TD 10001 (July 19, 2024); IRS Pub 590-B Appendix B, Table I (Single Life).');
scene(K.exempt - .2, K.check1 - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'Exempt from the ten-year rule', ease(P(t, K.exempt, .4)));
  s += T(200, 190, 'the IRS calls them eligible designated beneficiaries', {size: 26, fill: C.cream, weight: 700, op: ease(P(t, K.edb, .4))});
  [['a surviving spouse', K.spouse], ['a minor child, until 21', K.minor], ['someone disabled or chronically ill', K.disabled], ['anyone not more than 10 years younger', K.tenyounger]].forEach(([tx, ts], i) => {
    const e = ease(P(t, ts, .45));
    s += G(`<path d="M-20 0 L-6 14 L22 -18" stroke="#7CD9A5" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, {x: 230, y: 250 + i * 80, op: e});
    s += T(290, 262 + i * 80, tx, {size: 36, fill: C.cream, weight: 800, op: e});
  });
  s += G(pill(0, 0, 'everyone else, most adult children: ten years', {size: 28, fill: C.block, ink: C.cream}), {x: 200, y: 580, op: ease(P(t, K.everyone, .5))});
  s += page('TWO MORE LINES', [['Owner died before 73', 'no annual minimum'], ['Roth IRA', '10 years · no minimum · no tax']], P(t, K.twolines, .5), {x: 1080, y: 250, w: 640, r: 2});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
S22('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  s += listAt(t, null, [[K.dod, 'The date of death, and whether they had turned 73'], [K.letter, 'The custodian’s letter: by law they state the minimum, or offer to calculate it'], [K.bylaw, 'Pub 590-B, Appendix B, Table I: your age the year after the death']], {y: 230, size: 34, gap: 100, numbered: true});
  return s;
});

// ================= 2 · THE BILL =================
S22('s2', 'mfj', (lt, t) => sectionCard(t, K.s2, 'Page two', ['The bill']));
S22('mfj', 'way1', (lt, t) => {
  let s = kicker(200, 170, 'The assumptions, out loud', ease(P(t, K.mfj, .4)));
  s += listAt(t, null, [[K.mfj, 'Married, filing jointly'], [K.v120, '$120,000 of taxable income before the IRA'], [K.brackets, '2027 brackets, held flat'], [K.five, '5% growth · federal tax only · no state']], {y: 230, size: 40, gap: 90, numbered: false});
  return s;
});
const WA = [14970, 15719, 16504, 17330, 18196, 19106, 20061, 21064, 22118, 566653];
const WB = [50000, 52500, 55125, 57881, 60775, 63814, 67005, 70355, 73873, 77566];
scene(K.way1 - .2, K.way2 - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'Way one: the minimum, then the rest', ease(P(t, K.way1, .4)));
  s += T(200, 190, 'YEAR OF WITHDRAWAL', {size: 15, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.way1, .5))});
  s += bars(WA, P(t, K.way1 + .3, 3.2) * .9 + ease(P(t, K.lump, .3)) * .1, {x: 200, y: 640, scale: 0.00072, labels: 'ends9', col: i => i === 9 ? C.block : C.gold});
  s += ladder(P(t, K.climbs - .3, .5), ease(P(t, K.b22, .3)) + ease(P(t, K.b24, .3)) + ease(P(t, K.b32, .3)) + ease(P(t, K.b35, .3)), {x: 1400, y: 260});
  s += T(200, 740, 'YEAR TEN · FEDERAL TAX ON THAT ONE CHECK', {size: 20, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.fedtax, .5))});
  const v = countTo(t, K.v160358, 160358, 1.2);
  if (v > 0) s += T(200, 900, fmK(v), {font: 'anton', size: 150, fill: C.block, op: P(t, K.v160358, .2)});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
scene(K.way2 - .2, K.honest - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'Way two: level it out', ease(P(t, K.way2, .4)));
  s += T(200, 190, 'YEAR OF WITHDRAWAL', {size: 15, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.way2, .5))});
  s += bars(WB, P(t, K.v50k, 3.0), {x: 200, y: 640, scale: 0.0045, labels: 'all', col: () => '#7CD9A5'});
  s += ladder(P(t, K.way2, .5), ease(P(t, K.never22, .4)), {x: 1400, y: 260});
  s += G(pill(0, 0, 'never leaves the 22% bracket', {size: 30, fill: '#7CD9A5'}), {x: 200, y: 720, op: ease(P(t, K.never22, .5))});
  s += T(200, 870, 'biggest single year of tax: about $17,000', {size: 36, fill: C.cream, weight: 800, op: ease(P(t, K.v17k, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.way1, K.honest - .3, 'Computed, 2027 joint brackets (Rev. Proc. 2026-35) on $120,000 taxable; Single Life divisor 33.4 reduced by one each year; 5%.');
scene(K.honest - .2, K.check2 - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'The honest part', ease(P(t, K.honest, .4)));
  const z = ease(P(t, K.zero, .5));
  s += totals(P(t, K.t197, .5), [
    ['Federal tax, ten years', '$196,674', '$138,357', P(t, K.t197, .4), P(t, K.t138, .4), true],
    ['Withdrawn, ten years', '$731,721', '$628,895', P(t, K.butmore, .4), P(t, K.butmore + .3, .4), false],
    ['Kept after tax', '$535,048', '$490,538', P(t, K.keep535, .4), P(t, K.keep491, .4), false]], {x: 200, y: 200});
  s += totals(z, [['Kept after tax', '$379,170', '$390,000', P(t, K.keep379, .4), P(t, K.keep390, .4), false]], {x: 200, y: 560, title: 'SAME TEN YEARS · AT 0% GROWTH'});
  s += G(stamp(0, 0, 'IT FLIPS', ease(P(t, K.flips, .5)), {size: 40, w: 260, r: -8}), {x: 1340, y: 640});
  s += T(200, 870, 'it depends on what the money earns, and the room in her bracket', {size: 34, fill: C.gold, weight: 800, op: ease(P(t, K.depends, .5))});
  s += T(200, 925, 'neither one is on the statement', {size: 28, fill: C.cream, weight: 700, op: ease(P(t, K.neither, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
S22('check2', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check2, .4)));
  s += T(200, 330, 'top of your bracket', {font: 'anton', size: 64, fill: C.cream, op: ease(P(t, K.check2 + .3, .5))});
  s += T(200, 450, '− taxable income (Form 1040, line 15)', {font: 'anton', size: 64, fill: C.cream, op: ease(P(t, K.line15, .5))});
  s += rule(200, 490, 1100 * ease(P(t, K.yourroom, .4)), {op: ease(P(t, K.yourroom, .4))});
  s += T(200, 590, '= your room', {font: 'anton', size: 92, fill: C.gold, op: ease(P(t, K.yourroom, .5))});
  s += listAt(t, null, [[K.inside, 'inside the room: taxed at your rate'], [K.over, 'over it: taxed at the next one']], {y: 660, size: 36, gap: 70, numbered: false});
  return s;
});

// ================= 3 · THE PENALTY =================
S22('s3', 'miss', (lt, t) => sectionCard(t, K.s3, 'Page three', ['The penalty']));
scene(K.miss - .2, K.expensive - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'Miss an annual minimum', ease(P(t, K.miss, .4)));
  s += page('EXCISE TAX · IRC §4974', [['Amount not taken', '$14,970'], ['Missed', '25%', 'red'], ['Fixed in the correction window', '10%']], P(t, K.miss, .5), {x: 200, y: 200, w: 640});
  s += G(stamp(0, 0, '25%', ease(P(t, K.pct25, .5)), {size: 70, w: 260, r: -10}), {x: 1250, y: 300});
  s += G(stamp(0, 0, '10%', ease(P(t, K.pct10, .5)), {size: 70, w: 260, r: 8, fill: '#7CD9A5'}), {x: 1560, y: 330});
  s += T(1230, 440, 'generally two years · Form 5329', {size: 22, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, K.form5329, .5))});
  const a = countTo(t, K.v3743, 3743, .9), b = countTo(t, K.v1497, 1497, .9);
  s += T(200, 560, 'MISS IT', {size: 20, ls: 4, fill: C.block, weight: 900, op: ease(P(t, K.yr1min, .5))});
  if (a > 0) s += T(200, 680, fmK(a), {font: 'anton', size: 120, fill: C.block, op: P(t, K.v3743, .2)});
  s += T(900, 560, 'FIX IT IN TIME', {size: 20, ls: 4, fill: '#7CD9A5', weight: 900, op: ease(P(t, K.v1497 - .4, .5))});
  if (b > 0) s += T(900, 680, fmK(b), {font: 'anton', size: 120, fill: '#7CD9A5', op: P(t, K.v1497, .2)});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
scene(K.expensive - .2, K.onemore - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'The expensive version', ease(P(t, K.expensive, .4)));
  s += T(200, 200, '“ten years” heard as “nothing due until year ten”', {size: 30, fill: C.cream, weight: 700, op: ease(P(t, K.heard10, .4))});
  const ticks = [...Array(9)].map((_, i) => P(t, K.ninemissed + i * .15, .3));
  s += calendar(P(t, K.heard10, 1.5), {x: 200, y: 250, ticks});
  for (let i = 0; i < 9; i++) { const e = ease(P(t, K.ninemissed + i * .15, .3)); if (e > 0) s += G(`<path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke="${C.block}" stroke-width="12" stroke-linecap="round"/>`, {x: 270 + i * 150, y: 335, op: e}); }
  s += T(200, 500, 'NINE MISSED MINIMUMS', {size: 20, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.ninemissed, .5))});
  const v = countTo(t, K.v165, 165068, 1.0);
  if (v > 0) s += T(200, 600, fmK(v), {font: 'anton', size: 100, fill: C.cream, op: P(t, K.v165, .2)});
  s += G(stamp(0, 0, '× 25%', ease(P(t, K.v41267 - .8, .5)), {size: 44, w: 220, r: -8}), {x: 860, y: 560});
  const p = countTo(t, K.v41267, 41267, 1.0);
  if (p > 0) s += T(1040, 600, fmK(p), {font: 'anton', size: 100, fill: C.block, op: P(t, K.v41267, .2)});
  s += T(200, 690, 'for money still sitting in her own account', {size: 32, fill: C.cream, weight: 800, op: ease(P(t, K.sitting, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.pct25, K.onemore - .3, 'Sources: IRC §4974(a), (e) as amended by SECURE 2.0 (25% / 10%, correction window); 26 CFR 54.4974-1; Form 5329. Example math.');
S22('onemore', 'so', (lt, t) => {
  let s = kicker(200, 170, 'One more line', ease(P(t, K.onemore, .4)));
  s += listAt(t, null, [[K.yod, 'If the owner died after 73 and hadn’t taken that year’s own RMD, the heir takes it'], [K.deadline, 'The final rules give you until your tax-filing deadline for that year']], {y: 230, size: 36, gap: 110, numbered: false});
  return s;
});

// ================= CLOSE =================
scene(K.so - .2, K.subscribe - .2, (lt, t) => {
  let s = tableBg();
  const pk = ease(P(t, K.so, .5));
  s += kicker(200, 130, 'What reaches them', pk);
  s += shadow(1420, 712, 300, 16, .45 * pk);
  s += page('TRADITIONAL IRA · STATEMENT', [['Balance · Dec 31', '$500,000', 'gold']], pk, {x: 1120, y: 560, r: 2, w: 600, pg: 'PAGE 1 OF 12'});
  s += T(200, 330, 'the statement', {font: 'anton', size: 80, fill: C.cream, op: pk});
  s += T(200, 450, '− the IRS', {font: 'anton', size: 80, fill: C.block, op: ease(P(t, K.minus, .5))});
  s += T(200, 560, '= what reaches your kids', {font: 'anton', size: 80, fill: C.gold, op: ease(P(t, K.calendar, .5))});
  s += T(200, 630, 'and the calendar decides the IRS’s share', {size: 30, fill: C.cream, weight: 700, op: ease(P(t, K.calendar + .6, .5))});
  s += listAt(t, null, [[K.action, 'This week: the date of death, the age at death, the custodian’s letter'], [K.fiduciary, 'A fee-only fiduciary or a CPA can run the ten years both ways']], {y: 700, size: 28, gap: 60, numbered: false});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR22, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 420, 900, '#FFD27A', .12, {squash: .7});
  s += `<g transform="translate(960 540) scale(1.04) translate(-960 -560)">${Blur(tableBg(), 6, .4)}</g>`;
  s += R(0, 0, 1920, 1080, {fill: '#071328', op: .55});
  const su = ease(P(t, K.cadence, .5)) * (1 - ease(P(t, K.tagline - .6, .5)));
  s += T(960, 300, 'New numbers every Tuesday and Friday.', {size: 54, anchor: 'middle', weight: 900, op: su});
  s += T(960, 390, 'Subscribe, so the next one finds you.', {size: 44, anchor: 'middle', weight: 700, fill: C.gold, op: su * ease(P(t, K.subscribe, .4))});
  s += T(960, 300, 'Will your money last', {size: 96, anchor: 'middle', weight: 900, op: ease(P(t, K.tagline - .3, .6))});
  s += T(960, 420, 'as long as you do?', {size: 96, anchor: 'middle', weight: 900, fill: C.gold, op: ease(P(t, K.tagline + .4, .6))});
  return s;
});

// ================= POLISH =================
hero(K.bill160, K.premise - .3, {cx: 640, cy: 740, s1: 1.05, r: 600});
hero(K.v160358, K.way2 - .3, {cx: 640, cy: 860, s1: 1.04, r: 600});
hero(K.v41267, K.sitting - .3, {cx: 1240, cy: 580, s1: 1.04, r: 560});
chapters([['The clock', K.s1], ['The bill', K.s2], ['The penalty', K.s3]], K.premise, K.so - .3,
  {hide: [[K.secure, K.check1], [K.mfj, K.check2], [K.miss, K.onemore]]});
window.SWELLS = [K.bill160, K.v14970, K.v160358, K.keep535, K.v41267, K.tagline];
window.DIP = [K.bill160, K.bill160 + 4.0];
