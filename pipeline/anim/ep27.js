// Episode 27 — The 4% rule on 2027 numbers: $750,000, $30,000 a year, and the bad first year. Run the Number.
// World: a two-lane road at dusk with a speed-limit sign; a pay stub that gets a raise each year; a year ladder (1926…) ;
// a runway of mile markers for the age the money ends. No binder/desk (Ep26), no mailbox/snow (Ep25), no cards (Ep24).
const kt = c => typeof c === 'number' ? c : K[c];
function S27(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }
const fmK = v => '$' + Math.round(v).toLocaleString('en-US');
const GREEN = '#7CD9A5', AMBER = '#FFB347';

// ---------------- props ----------------
function roadBg() {
  let s = wallBg('#0B1730');
  s += `<rect x="0" y="0" width="1920" height="620" fill="url(#sky27)"/>`;
  s += `<defs><linearGradient id="sky27" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1730"/><stop offset="1" stop-color="#3B2E4A"/></linearGradient></defs>`;
  s += glow(960, 620, 1400, '#FFB347', .10, {squash: .35});
  s += `<polygon points="0,1080 1920,1080 1180,620 740,620" fill="#1E2430"/>`;
  s += `<polygon points="955,620 965,620 1010,1080 910,1080" fill="#F7E7B5" opacity=".35"/>`;
  s += R(0, 1040, 1920, 40, {fill: '#14181F'});
  return s;
}
// speed-limit sign with a number
function sign(x, y, head, num, sub, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(-8, 0, 16, 420, {fill: '#6B7280'});
  s += R(-130, -320, 260, 330, {fill: C.cream, rx: 18, stroke: '#1B2A48', sw: 8});
  s += T(0, -262, head || 'SPEED', {size: 26, ls: 4, fill: C.navy, anchor: 'middle', weight: 900});
  s += T(0, -228, sub || 'LIMIT', {size: 26, ls: 4, fill: C.navy, anchor: 'middle', weight: 900});
  s += T(0, -70, num, {font: 'anton', size: o.size || 150, fill: o.col || C.navy, anchor: 'middle'});
  return G(s, {x, y: y + 40 * (1 - e), op: e});
}
// pay stub with a year label, a dollar figure and an optional "+raise" line
function stub(x, y, year, amt, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 360;
  let s = R(0, 0, W0, 150, {fill: C.cream, rx: 8});
  s += R(0, 0, W0, 36, {fill: o.col || C.navy, rx: 8}) + R(0, 24, W0, 12, {fill: o.col || C.navy});
  s += T(16, 25, year, {size: 15, ls: 3, fill: C.gold, weight: 900});
  s += T(W0 - 16, 25, o.tag || 'PAYCHECK', {size: 13, ls: 3, fill: C.cream, anchor: 'end', weight: 900});
  s += T(16, 96, amt, {font: 'anton', size: o.size || 48, fill: o.amtcol || C.ink});
  if (o.line) s += T(16, 132, o.line, {size: 15, ls: 2, fill: o.linecol || '#1E5A3B', weight: 900});
  return G(s, {x, y: y + 30 * (1 - e), r: o.r, s: o.s, op: e});
}
// runway: age axis 67..106 as mile markers
function runway(label, ageEnd, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 1200, a0 = 67, a1 = 107, X = a => (a - a0) / (a1 - a0) * W0;
  let s = T(0, -16, label, {size: 17, ls: 3, fill: o.col || C.gold, weight: 900});
  s += R(0, 0, W0, 38, {fill: '#2B3447', rx: 6});
  s += R(0, 0, X(a0 + (ageEnd - a0) * e), 38, {fill: o.col || C.gold, rx: 6});
  for (let a = 70; a <= 105; a += 5) { s += R(X(a) - 1, -6, 2, 50, {fill: '#9FB0D0', op: .5}); s += T(X(a), 66, String(a), {size: 15, fill: '#9FB0D0', anchor: 'middle', weight: 800}); }
  if (e >= 1) { const lx = Math.min(X(ageEnd) + 10, W0 - 200); s += G(R(lx, -4, 190, 46, {fill: o.col || C.gold, rx: 8}) + T(lx + 14, 30, 'ENDS AT ' + Math.round(ageEnd), {font: 'anton', size: 28, fill: C.navy}), {}); }
  return G(s, {x: o.x, y: o.y, op: e});
}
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
// balance curve for the runway scenes: returns svg path of balance over years
function curve(P, rate, ret, inf, bad, skip, x0, y0, w, h, kfrac, col) {
  let bal = P, draw = P * rate, pts = [[x0, y0 - h]];
  for (let y = 1; y <= 40; y++) { const g = (bad !== null && y === 1) ? bad : ret; bal = (bal - draw) * (1 + g); if (y > (skip || 0)) draw *= 1 + inf; if (bal <= 0) { pts.push([x0 + w * y / 40, y0]); break; } pts.push([x0 + w * y / 40, y0 - h * Math.min(1, bal / P)]); }
  const n = Math.max(2, Math.round(pts.length * kfrac));
  const d = pts.slice(0, n).map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const tok27 = (t, x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: a.length > 12 ? 48 : 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = roadBg();
  s += kicker(200, 130, 'The four percent rule, on your balance', ease(P(t, K.open, .5)));
  s += T(200, 300, '$750,000', {font: 'anton', size: 120, fill: C.cream, op: ease(P(t, K.open, .5))});
  s += T(200, 350, 'SAVED', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.open + .4, .5))});
  s += stub(200, 420, 'YEAR ONE · 4%', fmK(countTo(t, K.v30k, 30000)) + ' a year', P(t, K.v30k, .5), {w: 520, line: t >= K.v2500 ? '$2,500 A MONTH' : ''});
  s += sign(1420, 640, 'ONE BAD', '106', 'FIRST YEAR', P(t, K.badyear, .6) * (1 - ease(P(t, K.v93, .4))), {col: GREEN});
  s += sign(1420, 640, 'ONE BAD', '93', 'FIRST YEAR', P(t, K.v93, .4), {col: C.block});
  s += T(1420, 740, t >= K.v93 ? 'THE MONEY ENDS AT' : '', {size: 18, ls: 4, fill: C.gold, anchor: 'middle', weight: 900, op: ease(P(t, K.v93, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v30k, K.premise - .3, 'Stated-assumption example: $750,000 at 67, 4% first-year withdrawal rising 2.4% a year, 5% growth; one −20% first year. Computed in calc.py.');

// ================= PREMISE =================
S27('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'Three numbers', ease(P(t, K.premise, .4)));
  s += tok27(t, 200, K.three, 'WHERE IT', 'came from · 1994');
  s += tok27(t, 700, K.three + .5, '2027', 'the new number');
  s += tok27(t, 1200, K.three + 1, 'THE HABIT', 'that protects it');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disc, .4)) * (1 - ease(P(t, K.disc + 5, .5)))});
  return s;
});

// ================= 1 · WHERE IT COMES FROM =================
S27('s1', 'bengen', (lt, t) => sectionCard(t, K.s1, 'One', ['Where 4% comes from']));
scene(K.bengen - .2, K.rule - .2, (lt, t) => {
  let s = roadBg();
  s += kicker(200, 130, '1994 · the question', ease(P(t, K.bengen, .4)));
  // year ladder 1926..1976 start years
  const yk = ease(P(t, K.question, 1.6));
  for (let i = 0; i <= 50; i += 2) { if (i / 50 > yk) break; const yr = 1926 + i; const hot = yr === 1966 && t >= K.unluckiest; s += R(200 + i * 29, 220, 24, hot ? 90 : 60, {fill: hot ? C.block : '#3B4D77', rx: 4}); if (i % 10 === 0) s += T(212 + i * 29, 310, String(yr), {size: 14, fill: '#9FB0D0', anchor: 'middle', weight: 800}); }
  s += T(200, 200, 'EVERY RETIREMENT YEAR SINCE 1926', {size: 16, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.question, .5))});
  s += listAt(t, null, [[K.fixedpct, 'A fixed percentage in year one'], [K.raised, 'Raised with inflation every year after'], [K.highest, 'The highest that never ran out in 30 years']], {y: 380, size: 36, gap: 70, numbered: true});
  s += G(pill(0, 0, '50% to 75% stocks, the rest bonds', {size: 24, fill: C.cream}), {x: 200, y: 620, op: ease(P(t, K.stocks, .5))});
  s += sign(1560, 700, 'SAFE', '4%', 'MAX', P(t, K.answer4, .6), {size: 130});
  s += T(1560, 760, '1966 · THE WORST YEAR TO RETIRE', {size: 16, ls: 3, fill: C.block, anchor: 'middle', weight: 900, op: ease(P(t, K.unluckiest, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.bengen, K.rule - .3, 'W. Bengen, Journal of Financial Planning, Oct 1994: retirements starting 1926–1976, 30-year horizon, 50–75% stocks. Worst start: 1966.');
scene(K.rule - .2, K.check1 - .2, (lt, t) => {
  let s = roadBg();
  s += kicker(200, 130, 'The rule · a paycheck that gets a raise', ease(P(t, K.rule, .4)));
  s += T(200, 260, '$750,000 × 4%', {font: 'anton', size: 64, fill: C.cream, op: ease(P(t, K.yr1, .5))});
  s += T(200, 360, fmK(countTo(t, K.v30k2, 30000)), {font: 'anton', size: 110, fill: C.gold, op: ease(P(t, K.v30k2, .4))});
  s += T(200, 410, 'YEAR ONE', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.v30k2, .5))});
  const years = [['YEAR 2', 30729, K.plusinf], ['YEAR 3', 31476, K.plusinf + .5], ['YEAR 10', 37236, K.plusinf + 1.0], ['YEAR 30', 60188, K.plusinf + 1.5]];
  years.forEach(([y, v, ts], i) => s += stub(820 + (i % 2) * 400, 220 + Math.floor(i / 2) * 190, y, fmK(v), P(t, ts, .5), {w: 360, line: '+ INFLATION, NOT + 4%', size: 44}));
  s += T(200, 560, 'forget the percentage', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.forget, .5))});
  s += T(200, 700, 'not 4% of what\'s left', {font: 'anton', size: 56, fill: C.block, op: ease(P(t, K.miss, .5))});
  s += T(200, 800, 'last year\'s dollars, plus a raise', {font: 'anton', size: 56, fill: GREEN, op: ease(P(t, K.paycheck, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.yr1, K.check1 - .3, 'Computed: $750,000 × 4% = $30,000; raised 2.43% a year (Morningstar 2027 inflation assumption): $30,729 → $37,236 (yr 10) → $60,188 (yr 30).');
S27('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  s += T(200, 300, 'your balance × 0.04', {font: 'anton', size: 72, fill: C.cream, op: ease(P(t, K.check1 + .3, .5))});
  s += T(200, 380, '= YEAR ONE', {size: 20, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.check1 + .8, .5))});
  s += T(200, 520, '+ Social Security', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.c1b, .5))});
  s += rule(200, 560, 900 * ease(P(t, K.c1b + .5, .4)), {op: ease(P(t, K.c1b + .5, .4))});
  s += T(200, 650, 'does it cover the spending?', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.c1b + .8, .5))});
  return s;
});

// ================= 2 · THE 2027 NUMBER =================
S27('s2', 'morningstar', (lt, t) => sectionCard(t, K.s2, 'Two', ['The 2027 number']));
scene(K.morningstar - .2, K.runit - .2, (lt, t) => {
  let s = roadBg();
  s += kicker(200, 130, 'Looking forward, not back', ease(P(t, K.morningstar, .4)));
  s += G(pill(0, 0, '90% chance of lasting 30 years · today\'s yields and prices', {size: 22, fill: C.cream}), {x: 200, y: 170, op: ease(P(t, K.ninety, .5))});
  const bars = [['2022', 3.3, K.v33, '#3B4D77'], ['2026', 3.9, K.v39, '#3B4D77'], ['2027', 4.1, K.v41, C.gold]];
  bars.forEach(([yr, v, ts, col], i) => { const k = ease(P(t, ts, .7)); const h = v * 80 * k; s += R(240 + i * 260, 700 - h, 180, h, {fill: col, rx: 8}); s += T(330 + i * 260, 700 - h - 18, v.toFixed(1) + '%', {font: 'anton', size: 56, fill: col === C.gold ? C.gold : C.cream, anchor: 'middle', op: k}); s += T(330 + i * 260, 740, 'FOR ' + yr, {size: 16, ls: 3, fill: C.cream, anchor: 'middle', weight: 900, op: k}); });
  s += T(240, 820, 'bonds pay more now', {font: 'anton', size: 48, fill: GREEN, op: ease(P(t, K.bonds, .5))});
  s += card('ON $750,000', [['4.0% · the old rule', '$30,000'], ['4.1% · for 2027', t >= K.v30750 ? '$30,750' : '', t >= K.v30750 ? 'gold' : null], ['The difference', t >= K.lunch ? '$750 a year' : '']], P(t, K.v30750, .5), {x: 1100, y: 200, w: 620});
  s += T(1100, 560, 'the useful part', {size: 20, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.forty, .5))});
  s += T(1100, 650, '40% stocks', {font: 'anton', size: 90, fill: C.cream, op: ease(P(t, K.forty, .5))});
  s += T(1100, 730, 'more bonds, not fewer', {font: 'anton', size: 48, fill: GREEN, op: ease(P(t, K.morebonds, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v33, K.runit - .3, 'Morningstar, State of Retirement Income: base-case safe starting rate 3.3% (2022), 3.9% (2026), 4.1% (2027); 40% stocks, 30 yrs, 90% success.');
scene(K.runit - .2, K.check2 - .2, (lt, t) => {
  let s = roadBg();
  s += kicker(200, 130, 'Run it · $750,000 at 67', ease(P(t, K.runit, .4)));
  s += G(pill(0, 0, '5% growth · withdrawals rising 2.4% a year', {size: 22, fill: C.cream}), {x: 200, y: 170, op: ease(P(t, K.assume, .5))});
  // chart frame
  s += R(200, 300, 2, 400, {fill: '#3B4D77'}) + R(200, 700, 1000, 2, {fill: '#3B4D77'});
  s += T(190, 310, '$750K', {size: 14, fill: '#9FB0D0', anchor: 'end', weight: 800}); s += T(190, 705, '$0', {size: 14, fill: '#9FB0D0', anchor: 'end', weight: 800});
  for (let a = 67; a <= 107; a += 10) s += T(200 + 1000 * (a - 67) / 40, 730, String(a), {size: 15, fill: '#9FB0D0', anchor: 'middle', weight: 800});
  s += curve(750000, .04, .05, .0243, null, 0, 200, 700, 1000, 400, ease(P(t, K.at4, 2.2)), GREEN);
  s += curve(750000, .05, .05, .0243, null, 0, 200, 700, 1000, 400, ease(P(t, K.at5, 2.0)), C.block);
  s += T(1230, 300, '4% withdrawals', {size: 18, ls: 3, fill: GREEN, weight: 900, op: ease(P(t, K.at4, .5))});
  s += T(1230, 390, '106', {font: 'anton', size: 110, fill: GREEN, op: ease(P(t, K.age106, .5))});
  s += T(1230, 430, '39 YEARS · THE MONEY OUTLIVES YOU', {size: 15, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.age106 + .4, .5))});
  s += T(1230, 540, '5% withdrawals', {size: 18, ls: 3, fill: C.block, weight: 900, op: ease(P(t, K.at5, .5))});
  s += T(1230, 630, '95', {font: 'anton', size: 110, fill: C.block, op: ease(P(t, K.age95, .5))});
  s += T(1230, 670, '28 YEARS', {size: 15, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.age95 + .4, .5))});
  s += T(1230, 800, 'one point = eleven years', {font: 'anton', size: 48, fill: C.gold, op: ease(P(t, K.eleven, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.at4, K.check2 - .3, 'Computed: $750,000, 5% growth, withdrawals rising 2.43%/yr. 4% start ($30,000) lasts 39 years → 106; 5% start ($37,500) 28 years → 95.');
S27('check2', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check2, .4)));
  s += T(200, 300, 'what do your bonds yield today?', {font: 'anton', size: 64, fill: C.cream, op: ease(P(t, K.check2 + .3, .5))});
  s += card('THE 2027 MATH ASSUMES', [['Investment-grade bonds · 30-yr', '5.5%'], ['Cash', '3.8%'], ['Inflation', '2.4%']], P(t, K.check2 + .8, .5), {x: 200, y: 360, w: 640});
  s += T(950, 470, 'near 5: it applies', {font: 'anton', size: 48, fill: GREEN, op: ease(P(t, K.check2 + 1.6, .5))});
  s += T(950, 560, 'cash at 3: it doesn\'t', {font: 'anton', size: 48, fill: C.block, op: ease(P(t, K.c2b, .5))});
  return s;
});
source(K.check2, K.s3 - .3, 'Morningstar 2027 report assumptions: 30-year investment-grade bond return 5.49%, cash 3.83%, inflation 2.43%.');

// ================= 3 · THE BAD FIRST YEAR =================
S27('s3', 'builtfor', (lt, t) => sectionCard(t, K.s3, 'Three', ['The bad first year']));
scene(K.builtfor - .2, K.habit - .2, (lt, t) => {
  let s = roadBg();
  s += kicker(200, 130, 'The year the rule was built for', ease(P(t, K.builtfor, .4)));
  s += T(200, 260, '−20%', {font: 'anton', size: 120, fill: C.block, op: ease(P(t, K.drop20, .5))});
  s += T(200, 310, 'IN YEAR ONE · THEN 5% A YEAR', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.drop20 + .4, .5))});
  s += runway('4% · CALM FIRST YEAR', 106, P(t, K.drop20 + .8, 1.2), {x: 200, y: 400, w: 1100, col: GREEN});
  s += runway('4% · BAD FIRST YEAR', 93, P(t, K.ends93, 1.2), {x: 200, y: 540, w: 1100, col: AMBER});
  s += runway('5% · BAD FIRST YEAR', 87, P(t, K.at5bad, 1.2), {x: 200, y: 680, w: 1100, col: C.block});
  s += T(1440, 520, '13 years', {font: 'anton', size: 72, fill: C.gold, op: ease(P(t, K.thirteen, .5))});
  s += T(1440, 560, 'NOTHING ELSE CHANGED', {size: 15, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.thirteen + .4, .5))});
  s += T(200, 860, 'you sold $30,000 at the bottom, and those shares never recover', {font: 'anton', size: 40, fill: C.cream, op: ease(P(t, K.sold, .5))});
  s += T(200, 930, 'every withdrawal in a down year is permanent', {font: 'anton', size: 40, fill: C.block, op: ease(P(t, K.permanent, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.drop20, K.habit - .3, 'Computed: same $750,000 and 5% growth, but −20% in year one. 4% start ends at 93 (26 yrs); 5% start ends at 87 (20 yrs). Stated-assumption example.');
scene(K.habit - .2, K.check3 - .2, (lt, t) => {
  let s = roadBg();
  s += kicker(200, 130, 'The one habit', ease(P(t, K.habit, .4)));
  s += stub(200, 200, 'YEAR 2 · THE RULE SAYS', '$30,729', P(t, K.habit + .3, .5), {w: 480, line: '+ 2.4% RAISE', size: 56});
  s += T(460, 420, 'after a losing year…', {font: 'anton', size: 48, fill: C.cream, anchor: 'middle', op: ease(P(t, K.dont, .5))});
  s += stub(200, 460, 'YEAR 2 · AFTER A LOSS', '$30,000', P(t, K.skip, .5), {w: 480, line: 'NO RAISE · SAME DOLLARS', linecol: C.block, size: 56, col: C.block});
  s += T(200, 760, 'skip the raise', {font: 'anton', size: 90, fill: C.gold, op: ease(P(t, K.skip, .5))});
  s += runway('4% · BAD FIRST YEAR · RAISE EVERY YEAR', 93, P(t, K.twoyears, 1.0), {x: 800, y: 300, w: 1000, col: AMBER});
  s += runway('4% · BAD FIRST YEAR · NO RAISE FOR 2 YEARS', 95, P(t, K.ends95, 1.2), {x: 800, y: 460, w: 1000, col: GREEN});
  s += T(800, 640, 'two flat years buy two more years at the end', {font: 'anton', size: 40, fill: C.cream, op: ease(P(t, K.buys, .5))});
  s += T(800, 700, 'AND YOU NEVER TOUCHED THE PERCENTAGE', {size: 16, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.buys + .6, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.habit, K.check3 - .3, 'Computed: −20% year one, then 5%; 4% start with no inflation raise for two years lasts 28 years → 95, vs 26 years → 93 with the raise every year.');
S27('check3', 'so', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours · after any down year', ease(P(t, K.check3, .4)));
  s += stub(200, 260, 'LAST YEAR', 'what you took out', P(t, K.check3 + .4, .5), {w: 640, size: 40});
  s += stub(200, 440, 'THIS YEAR, WITH THE RAISE', 'what the rule would take', P(t, K.check3 + .9, .5), {w: 640, size: 40});
  s += T(900, 400, 'the difference', {size: 22, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.lever, .5))});
  s += T(900, 500, 'is your lever', {font: 'anton', size: 90, fill: C.gold, op: ease(P(t, K.lever, .5))});
  s += T(200, 720, 'A fee-only fiduciary or a CPA can run it with your real balance, yields and Social Security.', {size: 26, fill: C.cream, weight: 700, op: ease(P(t, K.fiduciary, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.so - .2, K.cadence - .2, (lt, t) => {
  let s = roadBg();
  s += kicker(200, 130, 'Not a promise · a speed limit', ease(P(t, K.so, .4)));
  s += sign(1560, 700, 'SAFE', '4.1', 'FOR 2027', P(t, K.speedlimit, .6), {size: 120});
  s += T(200, 260, 'from the worst road anyone has driven', {font: 'anton', size: 48, fill: C.cream, op: ease(P(t, K.speedlimit, .5))});
  s += T(200, 340, 'with more bonds than you\'d guess', {font: 'anton', size: 48, fill: GREEN, op: ease(P(t, K.says41, .5))});
  s += T(200, 480, 'what decides it isn\'t the first digit', {font: 'anton', size: 48, fill: C.cream, op: ease(P(t, K.decides, .5))});
  s += T(200, 560, 'it\'s the raise, the year after the fall', {font: 'anton', size: 48, fill: C.gold, op: ease(P(t, K.theraise, .5))});
  s += listAt(t, null, [[K.pullout, 'Pull out your balance'], [K.multiply, 'Multiply by 0.04'], [K.writedown, 'Write down what you\'d stop raising if next year is the bad one']], {y: 660, size: 34, gap: 70, numbered: true});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.cadence - .2, DUR27, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 420, 900, '#FFB347', .12, {squash: .7});
  s += `<g transform="translate(960 540) scale(1.04) translate(-960 -560)">${Blur(roadBg(), 6, .4)}</g>`;
  s += R(0, 0, 1920, 1080, {fill: '#071328', op: .55});
  const su = ease(P(t, K.cadence, .5)) * (1 - ease(P(t, K.tagline - .6, .5)));
  s += T(960, 300, 'New numbers every Tuesday and Friday.', {size: 54, anchor: 'middle', weight: 900, op: su});
  s += T(960, 390, 'Subscribe, so the next one finds you.', {size: 44, anchor: 'middle', weight: 700, fill: C.gold, op: su * ease(P(t, K.subscribe, .4))});
  s += T(960, 300, 'Will your money last', {size: 96, anchor: 'middle', weight: 900, op: ease(P(t, K.tagline - .3, .6))});
  s += T(960, 420, 'as long as you do?', {size: 96, anchor: 'middle', weight: 900, fill: C.gold, op: ease(P(t, K.tagline + .4, .6))});
  return s;
});

// ================= POLISH =================
hero(K.v93, K.premise - .3, {cx: 1420, cy: 500, s1: 1.05, r: 600});
hero(K.answer4, K.rule - .3, {cx: 1560, cy: 560, s1: 1.04, r: 560});
hero(K.age106, K.check2 - .3, {cx: 1300, cy: 420, s1: 1.04, r: 560});
hero(K.ends93, K.habit - .3, {cx: 900, cy: 560, s1: 1.04, r: 600});
chapters([['Where 4% comes from', K.s1], ['The 2027 number', K.s2], ['The bad first year', K.s3]], K.premise, K.so - .3,
  {hide: [[K.bengen, K.check1], [K.morningstar, K.check2], [K.builtfor, K.check3]]});
window.SWELLS = [K.v93, K.answer4, K.v41, K.age106, K.ends93, K.ends95, K.tagline];
window.DIP = [K.ends93, K.ends93 + 4.0];
