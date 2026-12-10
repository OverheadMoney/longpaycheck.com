// Episode 23 — Giving the kids $40,000 at Christmas: the money runs out at 88, not 90 (and the gift-tax myth). Run the Number.
// Times from K (ep23/cues.js). Worlds: a kitchen table with two gift envelopes; the runway bar against age; the exclusion
// card and Form 709 as a tally; three account cards with three prices for the same $40,000.
const kt = c => typeof c === 'number' ? c : K[c];
function S23(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }
const fmK = v => '$' + Math.round(v).toLocaleString('en-US');

// ---------------- props ----------------
function tableBg() {
  let s = wallBg('#07111F');
  s += glow(960, 700, 1300, '#FFD27A', .10, {squash: .3});
  s += R(0, 700, 1920, 380, {fill: '#3A2A1E'}) + R(0, 700, 1920, 6, {fill: '#5A4330'});
  for (let i = 0; i < 9; i++) s += R(0, 720 + i * 40, 1920, 1.5, {fill: '#2C2016', op: .6});
  return s;
}
// gift envelope 300x200 with a red ribbon; label under
function giftEnv(label, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 300, 200, {fill: '#F3E9D2', rx: 8, stroke: '#D9CBA8', sw: 3});
  s += `<path d="M0 0 L150 110 L300 0" stroke="#D9CBA8" stroke-width="3" fill="#EBE0C4"/>`;
  s += R(140, 0, 20, 200, {fill: '#C8362B'}) + R(0, 90, 300, 20, {fill: '#C8362B'});
  s += `<path d="M150 100 c-30 -40 -70 -10 -30 20 c-40 30 0 60 30 20 c30 40 70 10 30 -20 c40 -30 0 -60 -30 -20z" fill="#E0452E"/>`;
  if (label) s += T(150, 250, label, {font: 'anton', size: 46, fill: o.col || C.gold, anchor: 'middle'});
  if (o.cap) s += T(150, 284, o.cap, {size: 16, ls: 3, fill: C.cream, anchor: 'middle', weight: 900});
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), r: o.r, op: e});
}
// runway bar: age axis 70..92, fill to age A (k), marker label
function runway(label, ageEnd, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 1100, a0 = 70, a1 = 92, X = a => (a - a0) / (a1 - a0) * W0;
  let s = T(0, -16, label, {size: 18, ls: 3, fill: o.col || C.gold, weight: 900});
  s += R(0, 0, W0, 44, {fill: '#2B3447', rx: 8});
  s += R(0, 0, X(a0 + (ageEnd - a0) * e), 44, {fill: o.col || C.gold, rx: 8});
  for (let a = 70; a <= 90; a += 5) s += T(X(a), 72, String(a), {size: 16, fill: '#9FB0D0', anchor: 'middle', weight: 800});
  if (e >= 1) s += T(X(ageEnd) + 14, 32, 'EMPTY AT ' + Math.floor(ageEnd), {font: 'anton', size: 30, fill: o.col || C.gold});
  return G(s, {x: o.x, y: o.y, op: e});
}
// card 520 wide, title + rows [[label, value, hot]]
function card(title, rows, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 520, H0 = 90 + rows.length * 52;
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 8}) + R(0, 0, W0, 50, {fill: C.navy, rx: 8}) + R(0, 36, W0, 14, {fill: C.navy});
  s += T(22, 33, title, {size: 15, ls: 3, fill: C.gold, weight: 900});
  let y = 90;
  rows.forEach(([lab, val, hot]) => {
    if (hot) s += R(12, y - 28, W0 - 24, 44, {fill: hot === 'red' ? '#F6D5D0' : hot === 'green' ? '#D9F0E1' : '#F7E7B5', rx: 6});
    s += T(26, y, lab, {size: 20, fill: C.ink, weight: 800});
    if (val) s += T(W0 - 26, y + 2, val, {font: 'anton', size: hot === 'red' ? 36 : 28, fill: hot === 'red' ? C.block : C.ink, anchor: 'end'});
    y += 52;
  });
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), r: o.r, s: o.s, op: e});
}
const tok23 = (t, x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: a.length > 12 ? 48 : 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = tableBg() + glow(1300, 520, 900, '#FFD27A', .12, {squash: .7});
  const ok = ease(P(t, K.open, .7));
  s += shadow(1420, 712, 320, 16, .45 * ok);
  s += giftEnv('$20,000', P(t, K.twenty, .6), {x: 1120, y: 440, r: -4});
  s += giftEnv('$20,000', P(t, K.twenty + .3, .6), {x: 1440, y: 460, r: 3});
  s += T(1440, 380, '$40,000', {font: 'anton', size: 90, fill: C.cream, anchor: 'middle', op: ok});
  s += T(1440, 420, 'TO THE KIDS · THIS CHRISTMAS', {size: 18, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ok});
  s += runway('NO GIFT · SAVINGS LAST UNTIL', 90.7, P(t, K.ninety, 1.2), {x: 200, y: 300, w: 760});
  s += runway('ONE $40,000 GIFT', 88.9, P(t, K.v88, 1.2), {x: 200, y: 450, w: 760, col: '#FFB347'});
  s += runway('FIVE CHRISTMASES IN A ROW', 83.4, P(t, K.five, 1.4), {x: 200, y: 600, w: 760, col: C.block});
  s += T(200, 920, 'EMPTY AT 83', {font: 'anton', size: 150, fill: C.block, op: ease(P(t, K.v83, .4))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.ninety, K.premise - .3, 'Computed: $600,000 at 70, drawing $3,000/mo rising 3%/yr, 5% return; gifts of $40,000 at 70 (once, or each year for five years). Example.');

// ================= PREMISE =================
S23('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'Run it properly, then decide', ease(P(t, K.premise, .4)));
  s += tok23(t, 200, K.p1, 'THE MYTH', 'what the IRS really lets you give');
  s += tok23(t, 700, K.p2, 'THE RUNWAY', 'what a gift costs the age it ends');
  s += tok23(t, 1200, K.p3, 'WHERE IT COMES FROM', 'three prices, one gift');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disc, .4)) * (1 - ease(P(t, K.disc + 5, .5)))});
  return s;
});

// ================= 1 · THE MYTH =================
S23('s1', 'think', (lt, t) => sectionCard(t, K.s1, 'One', ['The myth']));
scene(K.think - .2, K.twolines - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'What people think', ease(P(t, K.think, .4)));
  const tk = ease(P(t, K.think, .5)), rk = ease(P(t, K.rule, .5));
  s += T(200, 200, '“give more than the limit and you pay gift tax”', {size: 34, fill: C.cream, weight: 700, op: tk});
  s += R(200, 188, 820 * rk, 8, {fill: C.block, rx: 4, op: .9});
  s += card('2027 ANNUAL EXCLUSION · REV. PROC. 2026-35', [['Per person you give to', '$20,000'], ['From a married couple', '$40,000', 'gold'], ['Each child + each child’s spouse', '$160,000 / yr']], P(t, K.v20k, .5), {x: 200, y: 250, w: 640});
  s += G(pill(0, 0, 'no form, no tax', {size: 30, fill: '#7CD9A5'}), {x: 200, y: 520, op: ease(P(t, K.noform, .5))});
  s += card('GO OVER IT · FORM 709', [['Gift tax due', '$0', 'green'], ['Comes off your lifetime exemption', ''], ['2027 lifetime exemption, per person', '$15,480,000']], P(t, K.over, .5), {x: 960, y: 250, w: 760});
  s += G(stamp(0, 0, 'A TALLY, NOT A BILL', ease(P(t, K.tally, .5)), {size: 36, w: 480, r: -6, fill: '#7CD9A5'}), {x: 1340, y: 560});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v20k, K.twolines - .3, 'Sources: IRS Rev. Proc. 2026-35 §3.44, §3.46 (2027 figures); Form 709 instructions; IRC §2503(b), §2505. Tax only past the lifetime exemption.');
scene(K.twolines - .2, K.check1 - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'Two more lines on the same page', ease(P(t, K.twolines, .4)));
  s += card('PAID STRAIGHT TO THE SCHOOL OR PROVIDER · IRC §2503(e)', [['Tuition, to the school', 'no limit'], ['Medical bills, to the provider', 'no limit'], ['Counts against the $20,000?', 'no']], P(t, K.tuition, .5), {x: 200, y: 220, w: 720});
  s += card('529 PLAN · FIVE-YEAR ELECTION', [['Front-load five years at once', ''], ['Per giver, 2027', '$100,000', 'gold'], ['Form 709', 'once']], P(t, K.p529, .5), {x: 1000, y: 220, w: 720});
  s += T(200, 620, 'So the IRS is not the thing standing between you and your kids.', {size: 36, fill: C.cream, weight: 800, op: ease(P(t, K.notirs, .5))});
  s += T(200, 690, 'Your own runway is.', {font: 'anton', size: 64, fill: C.gold, op: ease(P(t, K.runway1, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.tuition, K.check1 - .3, 'Sources: IRC §2503(e) and 26 CFR 25.2503-6 (tuition and medical paid directly); IRC §529(c)(2)(B) (five-year election, 5 × $20,000 for 2027).');
S23('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  s += listAt(t, null, [[K.check1 + .3, 'Did any one person get more than $20,000 from you this year?'], [K.nothing, 'If not: nothing to file. If so: Form 709, a tally, $0 due']], {y: 230, size: 36, gap: 110, numbered: false});
  return s;
});

// ================= 2 · THE RUNWAY =================
S23('s2', 'couple70', (lt, t) => sectionCard(t, K.s2, 'Two', ['The runway']));
S23('couple70', 'nogifts', (lt, t) => {
  let s = kicker(200, 170, 'The assumptions, out loud', ease(P(t, K.couple70, .4)));
  s += listAt(t, null, [[K.couple70, 'A couple, 70, on top of Social Security'], [K.v600, '$600,000 saved'], [K.draw, '$3,000 a month, rising 3% a year'], [K.earn5, '5% return · held flat']], {y: 230, size: 40, gap: 90, numbered: false});
  return s;
});
scene(K.nogifts - .2, K.notice - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'The age the money ends', ease(P(t, K.nogifts, .4)));
  s += runway('NO GIFTS · 20 YEARS 8 MONTHS', 90.7, P(t, K.lasts20, 1.4), {x: 200, y: 230, w: 1100});
  s += runway('ONE $40,000 GIFT AT 70', 88.9, P(t, K.out40, 1.4), {x: 200, y: 380, w: 1100, col: '#FFB347'});
  s += G(pill(0, 0, '1 year 10 months off the end', {size: 26, fill: '#FFB347'}), {x: 1400, y: 364, op: ease(P(t, K.onegift, .5))});
  s += card('WHY SO MUCH', [['$40,000 × 5%, every year', '$2,000 / yr'], ['$40,000 left alone until 85', '$83,157']], P(t, K.why, .5), {x: 1160, y: 470, w: 560});
  s += runway('$40,000 EVERY CHRISTMAS · FIVE YEARS', 83.4, P(t, K.fiveyrs, 1.6), {x: 200, y: 640, w: 1100, col: C.block});
  s += G(pill(0, 0, 'seven years off the end', {size: 26, fill: C.block, ink: C.cream}), {x: 200, y: 720, op: ease(P(t, K.seven, .5))});
  s += T(200, 560, '$200,000 out the door by 74', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, K.v200k, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.lasts20, K.notice - .3, 'Computed: $600,000, $3,000/mo rising 3%/yr, 5% compounded monthly; gifts out Jan 1 of each year. Stated assumptions, held flat. Example couple.');
S23('notice', 'check2', (lt, t) => {
  let s = kicker(200, 170, 'The thing to notice', ease(P(t, K.notice, .4)));
  s += listAt(t, null, [[K.saidyes, 'The IRS said yes to every one of those gifts'], [K.saidyes + 1.5, 'None of them needed a form'], [K.arith, 'The rule that mattered was the arithmetic']], {y: 230, size: 40, gap: 100, numbered: false});
  s += G(stamp(0, 0, 'APPROVED', ease(P(t, K.saidyes, .5)), {size: 60, w: 360, r: -10, fill: '#7CD9A5'}), {x: 1400, y: 300});
  return s;
});
S23('check2', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check2, .4)));
  s += T(200, 330, 'the gift × 5%', {font: 'anton', size: 80, fill: C.cream, op: ease(P(t, K.times5, .5))});
  s += rule(200, 370, 700 * ease(P(t, K.income, .4)), {op: ease(P(t, K.income, .4))});
  s += T(200, 470, '= income you give away, every year, for life', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.income, .5))});
  s += T(200, 600, '$40,000 × 5% = $2,000 a year', {size: 40, fill: C.cream, weight: 800, op: ease(P(t, K.income + 1.0, .5))});
  s += T(200, 700, 'If you can live without that income, the gift is yours to make.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.yours, .5))});
  return s;
});

// ================= 3 · WHERE IT COMES FROM =================
S23('s3', 'threeprices', (lt, t) => sectionCard(t, K.s3, 'Three', ['Where it', 'comes from']));
scene(K.threeprices - .2, K.check3 - .2, (lt, t) => {
  let s = tableBg();
  s += kicker(200, 130, 'The same $40,000, three prices', ease(P(t, K.threeprices, .4)));
  s += card('SAVINGS · CHECKING', [['Tax already paid', ''], ['Cost to hand over $40,000', '$40,000', 'green']], P(t, K.savings, .5), {x: 200, y: 220, w: 480});
  s += card('TRADITIONAL IRA · 22% BRACKET', [['Every dollar out is income', ''], ['Withdraw to net $40,000', '$51,282', 'red'], ['More than it was worth', '$11,282']], P(t, K.ira, .5), {x: 720, y: 220, w: 480});
  s += G(pill(0, 0, 'Medicare surcharge sees it in two years', {size: 20, fill: C.block, ink: C.cream}), {x: 720, y: 500, op: ease(P(t, K.irmaa, .5))});
  s += card('BROKERAGE · STOCK', [['Shares worth $40,000, bought for', '$10,000'], ['Gift now: kids owe tax on', '$30,000', 'gold'], ['Hold to death: step-up, gain taxed', '$0', 'green']], P(t, K.stock, .5), {x: 1240, y: 220, w: 480});
  s += listAt(t, null, [[K.cheapest, 'Cheapest now: cash you’ve already paid tax on'], [K.mostexp, 'Most expensive: the IRA'], [K.will, 'The stock may be better left in the will']], {y: 600, size: 30, gap: 62, numbered: false});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.ira, K.check3 - .3, 'Sources: IRC §1015 (carryover basis on gifts), §1014 (step-up at death); 2027 22% bracket (Rev. Proc. 2026-35); CMS Part B IRMAA two-year lookback.');
S23('check3', 'so', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check3, .4)));
  s += T(200, 330, 'One question for each account:', {size: 40, fill: C.cream, weight: 800, op: ease(P(t, K.check3 + .3, .5))});
  s += T(200, 470, '“What does it cost to get $40,000 out of here?”', {font: 'anton', size: 60, fill: C.gold, op: ease(P(t, K.question, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.so - .2, K.subscribe - .2, (lt, t) => {
  let s = tableBg();
  const pk = ease(P(t, K.so, .5));
  s += kicker(200, 130, 'The one who says no', pk);
  s += shadow(1420, 712, 320, 16, .45 * pk);
  s += giftEnv('$20,000', pk, {x: 1120, y: 440, r: -4});
  s += giftEnv('$20,000', pk, {x: 1440, y: 460, r: 3});
  s += T(200, 300, 'not the IRS', {font: 'anton', size: 90, fill: C.cream, op: pk});
  s += T(200, 420, 'your runway', {font: 'anton', size: 90, fill: C.gold, op: ease(P(t, K.runway2, .5))});
  s += listAt(t, null, [[K.runit, 'Run the gift at 5%, and against the age the money ends'], [K.merry, 'If the answer is still yes: merry Christmas'], [K.fiduciary, 'A fee-only fiduciary or a CPA can run it with your accounts']], {y: 500, size: 30, gap: 64, numbered: false});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR23, (lt, t) => {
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
hero(K.v83, K.premise - .3, {cx: 640, cy: 860, s1: 1.05, r: 600});
hero(K.age83, K.notice - .3, {cx: 760, cy: 780, s1: 1.04, r: 600});
hero(K.v51282, K.stock - .3, {cx: 960, cy: 360, s1: 1.04, r: 520});
chapters([['The myth', K.s1], ['The runway', K.s2], ['Where it comes from', K.s3]], K.premise, K.so - .3,
  {hide: [[K.think, K.check1], [K.nogifts, K.notice], [K.threeprices, K.check3]]});
window.SWELLS = [K.v83, K.zero, K.age88, K.age83, K.v51282, K.tagline];
window.DIP = [K.v83, K.v83 + 4.0];
