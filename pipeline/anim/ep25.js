// Episode 25 — Your first 2027 check: the 3.6% raise, minus Medicare, and the age the money ends. Run the Number.
// Times from K (ep25/cues.js). World: a bank-app deposit screen; a winter mailbox with two letters; a 1040 page with line 11;
// the runway as calendar pages against an age axis.
const kt = c => typeof c === 'number' ? c : K[c];
function S25(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }
const fmK = v => '$' + Math.round(v).toLocaleString('en-US');
const fmC = v => '$' + v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});

// ---------------- props ----------------
function winterBg() {
  let s = wallBg('#07111F');
  s += R(0, 640, 1920, 440, {fill: '#223450'}) + R(0, 640, 1920, 5, {fill: '#9FB0D0', op: .6});
  s += glow(960, 300, 1200, '#9FB0D0', .08, {squash: .5});
  return s;
}
// mailbox 260x180 on a post; a letter rises out of it when k>0
function mailbox(x, y, k, o = {}) {
  let s = R(118, 160, 24, 220, {fill: '#5A4330'});
  s += R(0, 40, 260, 140, {fill: '#1B2A48', rx: 60, stroke: '#3B4D77', sw: 3});
  s += R(0, 110, 260, 70, {fill: '#1B2A48'});
  s += R(0, 178, 260, 10, {fill: '#0E1A30'});
  s += R(230, 0, 10, 70, {fill: '#C8362B'}) + R(222, 0, 26, 14, {fill: '#C8362B', rx: 4});
  return G(s, {x, y, op: o.op ?? 1});
}
function letter(x, y, head, lines, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 440, H0 = 60 + lines.length * 44 + 20;
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 6}) + R(0, 0, W0, 40, {fill: o.col || C.navy, rx: 6}) + R(0, 28, W0, 12, {fill: o.col || C.navy});
  s += T(18, 27, head, {size: 14, ls: 3, fill: C.gold, weight: 900});
  let yy = 80;
  lines.forEach(([a, b, hot]) => {
    if (hot) s += R(10, yy - 24, W0 - 20, 38, {fill: hot === 'red' ? '#F6D5D0' : hot === 'green' ? '#D9F0E1' : '#F7E7B5', rx: 5});
    s += T(22, yy, a, {size: 19, fill: C.ink, weight: 800});
    if (b) s += T(W0 - 22, yy + 1, b, {font: 'anton', size: hot === 'red' ? 30 : 26, fill: hot === 'red' ? C.block : C.ink, anchor: 'end'});
    yy += 44;
  });
  return G(s, {x, y: y + 40 * (1 - e), r: o.r, op: e});
}
// deposit screen: dark phone-style card with rows
function deposit(x, y, rows, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 620, H0 = 70 + rows.length * 58;
  let s = R(0, 0, W0, H0, {fill: '#0E1A30', rx: 18, stroke: '#3B4D77', sw: 2});
  s += T(24, 42, o.head || 'DIRECT DEPOSIT · JANUARY 2027', {size: 14, ls: 3, fill: C.gold, weight: 900});
  let yy = 100;
  rows.forEach(([a, b, col]) => {
    s += T(24, yy, a, {size: 22, fill: C.cream, weight: 800});
    if (b) s += T(W0 - 24, yy + 2, b, {font: 'anton', size: 34, fill: col || C.cream, anchor: 'end'});
    yy += 58;
  });
  return G(s, {x, y: y + 30 * (1 - e), op: e});
}
// runway bar on age axis 67..90
function runway(label, ageEnd, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 900, a0 = 67, a1 = 90, X = a => (a - a0) / (a1 - a0) * W0;
  let s = T(0, -16, label, {size: 18, ls: 3, fill: o.col || C.gold, weight: 900});
  s += R(0, 0, W0, 44, {fill: '#2B3447', rx: 8});
  s += R(0, 0, X(a0 + (ageEnd - a0) * e), 44, {fill: o.col || C.gold, rx: 8});
  for (let a = 70; a <= 90; a += 5) s += T(X(a), 72, String(a), {size: 16, fill: '#9FB0D0', anchor: 'middle', weight: 800});
  if (e >= 1) s += T(X(ageEnd) + 14, 32, 'EMPTY AT ' + Math.round(ageEnd), {font: 'anton', size: 30, fill: o.col || C.gold});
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
const tok25 = (t, x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: a.length > 12 ? 48 : 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = wallBg('#07111F') + glow(960, 540, 1100, '#FFD27A', .10, {squash: .7});
  const ok = ease(P(t, K.open, .6));
  s += T(200, 150, 'JANUARY 2027', {size: 22, ls: 6, fill: C.gold, weight: 900, op: ok});
  s += T(200, 260, 'your first check', {font: 'anton', size: 96, fill: C.cream, op: ok});
  s += G(pill(0, 0, '+3.6% COST-OF-LIVING RAISE', {size: 26, fill: '#7CD9A5'}), {x: 200, y: 310, op: ease(P(t, K.raise36, .5))});
  s += deposit(1040, 160, [['Social Security · raise', '+' + fmK(countTo(t, K.v75, 75)), '#7CD9A5'], ['Medicare Part B · premium increase', t >= K.takes650 ? '−$6.50' : '', C.block]], P(t, K.v75, .5), {w: 680});
  s += T(200, 560, '$75', {font: 'anton', size: 190, fill: '#7CD9A5', op: ease(P(t, K.v75, .4))});
  s += T(200, 700, '− $6.50', {font: 'anton', size: 120, fill: C.block, op: ease(P(t, K.takes650, .4))});
  s += T(200, 760, 'TAKEN BACK BEFORE IT REACHES YOUR ACCOUNT', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.takes650 + .4, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v75, K.premise - .3, 'SSA 2027 COLA fact sheet (Oct 14, 2026): average retired worker +$75. CMS (Nov 17, 2026): 2027 Part B premium $209.40, up $6.50.');

// ================= PREMISE =================
S25('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'The one month the paycheck changes', ease(P(t, K.premise, .4)));
  s += tok25(t, 200, K.p1, 'THE DEPOSIT', 'what actually lands');
  s += tok25(t, 700, K.p2, 'THE LINE', 'the return that sets the surcharge');
  s += tok25(t, 1200, K.p3, 'THE GAP', 'what the raise does to the runway');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disc, .4)) * (1 - ease(P(t, K.disc + 5, .5)))});
  return s;
});

// ================= 1 · THE CHECK =================
S25('s1', 'oct14', (lt, t) => sectionCard(t, K.s1, 'One', ['The check']));
scene(K.oct14 - .2, K.deposit - .2, (lt, t) => {
  let s = winterBg();
  s += kicker(200, 130, 'Two letters', ease(P(t, K.oct14, .4)));
  s += mailbox(200, 420, 1);
  s += letter(520, 200, 'SOCIAL SECURITY · OCT 14, 2026 · COLA 3.6%', [['Average retired worker', t >= K.avg ? fmK(2095 + countTo(t, K.v2170, 75)) : ''], ['was $2,095 · raise', t >= K.v75b ? '+$75' : '', t >= K.v75b ? 'green' : null], ['Couple, both collecting', t >= K.couple ? fmK(3238 + countTo(t, K.v3355, 117)) : ''], ['was $3,238 · raise', t >= K.v117 ? '+$117' : '', t >= K.v117 ? 'green' : null]], P(t, K.oct14, .5), {w: 560});
  s += G(pill(0, 0, 'biggest raise since 2023', {size: 22, fill: C.gold}), {x: 520, y: 470, op: ease(P(t, K.biggest, .5))});
  s += letter(1180, 200, 'MEDICARE · NOV 17, 2026 · PART B 2027', [['Standard Part B premium', t >= K.v20940 ? fmC(202.90 + countTo(t, K.v20940, 6.5)) : ''], ['was $202.90 · increase', t >= K.up650 ? '+$6.50' : '', t >= K.up650 ? 'red' : null], ['Comes out of the check', t >= K.straight ? 'before deposit' : '']], P(t, K.letter2, .5), {w: 540});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v2170, K.deposit - .3, 'SSA 2027 COLA fact sheet: average retired worker $2,095 → $2,170; aged couple $3,238 → $3,355. CMS: Part B $202.90 → $209.40.');
scene(K.deposit - .2, K.check1 - .2, (lt, t) => {
  let s = wallBg('#07111F') + glow(960, 540, 1100, '#FFD27A', .08, {squash: .7});
  s += kicker(200, 130, 'What lands in January', ease(P(t, K.deposit, .4)));
  s += deposit(200, 200, [['Benefit', '$2,170.00'], ['Part B premium', '−$209.40', C.block], ['Deposit', t >= K.v196060 ? fmC(countTo(t, K.v196060, 1960.60)) : '', '#7CD9A5'], ['More than December', t >= K.v6850 ? '+$68.50' : '', '#7CD9A5']], P(t, K.deposit, .5), {w: 640, head: 'AVERAGE RETIRED WORKER · JANUARY 2027'});
  s += G(pill(0, 0, 'Part B kept 9¢ of every raise dollar', {size: 24, fill: C.block, ink: C.cream}), {x: 200, y: 560, op: ease(P(t, K.nine, .5))});
  s += deposit(900, 200, [['Benefit', '$3,355.00'], ['Two Part B premiums', '−$418.80', C.block], ['Deposit', '$2,936.20', '#7CD9A5'], ['More than December', '+$104.00', '#7CD9A5']], P(t, K.couple2, .5), {w: 520, head: 'COUPLE · JANUARY 2027'});
  s += G(pill(0, 0, '11¢ of every raise dollar', {size: 24, fill: C.block, ink: C.cream}), {x: 900, y: 560, op: ease(P(t, K.eleven, .5))});
  s += deposit(1460, 200, [['Benefit', '$1,554'], ['Part B', '−$209.40', C.block], ['Deposit', '$1,344.60', '#7CD9A5'], ['More', '+$47.50', '#7CD9A5']], P(t, K.smaller, .5), {w: 320, head: '$1,500 BENEFIT'});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v196060, K.check1 - .3, 'Computed from SSA and CMS figures: $2,170 − $209.40 = $1,960.60 (+$68.50 vs $2,095 − $202.90); couple $3,355 − $418.80 = $2,936.20 (+$104).');
S25('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  s += letter(200, 240, 'YOUR COLA NOTICE · my SOCIAL SECURITY', [['Your new monthly benefit', '$ ____', 'gold'], ['Medicare premium deducted', '$ ____', 'gold'], ['What you will receive', '$ ____']], P(t, K.check1 + .3, .5), {w: 760});
  s += T(1040, 420, 'line one', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.twolines, .5))});
  s += T(1040, 500, '− line two', {font: 'anton', size: 56, fill: C.block, op: ease(P(t, K.twolines + .6, .5))});
  s += rule(1040, 530, 500 * ease(P(t, K.subtract, .4)), {op: ease(P(t, K.subtract, .4))});
  s += T(1040, 620, '= your paycheck for the year', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.subtract, .5))});
  return s;
});

// ================= 2 · THE LINE =================
S25('s2', 'irmaa', (lt, t) => sectionCard(t, K.s2, 'Two', ['The line']));
scene(K.irmaa - .2, K.sixlines - .2, (lt, t) => {
  let s = wallBg('#07111F') + glow(960, 540, 1100, '#FFD27A', .08, {squash: .7});
  s += kicker(200, 130, 'The income surcharge · IRMAA', ease(P(t, K.irmaa, .4)));
  const yk = ease(P(t, K.twoyears, .5));
  s += G(R(0, 0, 200, 110, {fill: C.cream, rx: 10}) + T(100, 48, '2025', {font: 'anton', size: 44, fill: C.ink, anchor: 'middle'}) + T(100, 86, 'TAX RETURN', {size: 14, ls: 3, fill: C.navy, anchor: 'middle', weight: 900}), {x: 200, y: 200, op: yk});
  s += T(470, 270, '→', {font: 'anton', size: 64, fill: C.gold, op: yk});
  s += G(R(0, 0, 200, 110, {fill: '#1B2A48', rx: 10}) + T(100, 48, '2027', {font: 'anton', size: 44, fill: C.cream, anchor: 'middle'}) + T(100, 86, 'PART B PREMIUM', {size: 14, ls: 3, fill: C.gold, anchor: 'middle', weight: 900}), {x: 560, y: 200, op: yk});
  s += T(200, 380, 'first line, married filing jointly', {size: 22, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.v224k, .5))});
  s += T(200, 470, '$224,000', {font: 'anton', size: 90, fill: C.cream, op: ease(P(t, K.v224k, .5))});
  s += R(200, 500, 760 * ease(P(t, K.onedollar, .5)), 8, {fill: C.block, rx: 4});
  s += G(pill(0, 0, '$1 over', {size: 30, fill: C.block, ink: C.cream}), {x: 980, y: 466, op: ease(P(t, K.onedollar, .5))});
  s += card('PART B · EACH SPOUSE · 2027', [['Standard', '$209.40'], ['First surcharge tier', '$293.10', 'red'], ['More, each', '+$83.70']], P(t, K.v29310, .5), {x: 1100, y: 200, w: 620});
  s += T(1100, 560, '+$167.40 a month for the couple', {font: 'anton', size: 48, fill: C.block, op: ease(P(t, K.v16740, .5))});
  s += card('THE JANUARY MATH', [['Their raise', '+$117', 'green'], ['The surcharge', '−$167.40', 'red'], ['Deposit change', '−$50', 'red']], P(t, K.theirraise, .5), {x: 200, y: 580, w: 620});
  s += G(stamp(0, 0, 'DEPOSIT DOWN $50', ease(P(t, K.down50, .5)), {size: 52, w: 560, r: -6, fill: C.block}), {x: 1400, y: 760});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v224k, K.sixlines - .3, 'CMS 2027 Part B IRMAA (2025 MAGI): joint > $224,000 to $282,000 → $293.10 per person (standard $209.40 + $83.70). Couple: +$167.40/mo vs +$117 raise.');
scene(K.sixlines - .2, K.check2 - .2, (lt, t) => {
  let s = wallBg('#07111F') + glow(960, 540, 1100, '#FFD27A', .08, {squash: .7});
  s += kicker(200, 130, 'The six lines · 2027 · per person', ease(P(t, K.sixlines, .4)));
  const rows = [['≤ $224,000 joint · ≤ $112,000 single', '$209.40'], ['> $224,000 – $282,000', '$293.10'], ['> $282,000 – $354,000', '$418.80'], ['> $354,000 – $424,000', '$544.40'], ['> $424,000 – $750,000', '$670.00'], ['≥ $750,000 · ≥ $500,000 single', '$711.80']];
  rows.forEach(([a, b], i) => {
    const k = ease(P(t, K.sixlines + .3 + i * .25, .4)); const y = 200 + i * 76;
    s += R(200, y, 1000, 62, {fill: i === 5 && t >= K.v71180 ? '#F6D5D0' : C.cream, rx: 8, op: k});
    s += T(224, y + 40, a, {size: 24, fill: C.ink, weight: 800, op: k});
    s += T(1176, y + 42, b, {font: 'anton', size: 34, fill: i === 0 ? '#1E5A3B' : C.block, anchor: 'end', op: k});
  });
  s += T(1260, 240, 'who it catches', {size: 20, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.catches, .5))});
  s += listAt(t, null, [[K.catches, 'sold a house in 2025'], [K.catches + .8, 'converted an IRA'], [K.catches + 1.6, 'took one big withdrawal']], {x: 1260, y: 290, size: 30, gap: 64, numbered: false});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.sixlines, K.check2 - .3, 'CMS fact sheet, Nov 17, 2026: 2027 Part B income-related monthly adjustment amounts, based on 2025 modified adjusted gross income.');
S25('check2', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check2, .4)));
  const fk = ease(P(t, K.check2 + .3, .5));
  s += R(200, 240, 900, 330, {fill: C.cream, rx: 8, op: fk});
  s += T(230, 290, 'FORM 1040 · 2025', {size: 16, ls: 4, fill: C.navy, weight: 900, op: fk});
  s += R(216, 318, 868, 44, {fill: '#F7E7B5', rx: 6, op: ease(P(t, K.line11, .5))});
  s += T(230, 348, '11   Adjusted gross income', {size: 26, fill: C.ink, weight: 900, op: fk}) + T(1060, 348, '$ ______', {size: 26, fill: C.ink, anchor: 'end', op: fk});
  s += R(216, 374, 868, 44, {fill: '#F7E7B5', rx: 6, op: ease(P(t, K.line11 + .8, .5))});
  s += T(230, 404, '2a   Tax-exempt interest', {size: 26, fill: C.ink, weight: 900, op: fk}) + T(1060, 404, '+ $ ______', {size: 26, fill: C.ink, anchor: 'end', op: fk});
  s += T(230, 470, 'over $224,000 joint · $112,000 single → the letter is coming', {size: 24, fill: C.block, weight: 800, op: ease(P(t, K.over, .5))});
  s += T(230, 530, 'income stopped since? retired, widowed, divorced', {size: 22, fill: C.ink, weight: 700, op: ease(P(t, K.ssa44 - 2, .5))});
  s += G(pill(0, 0, 'Form SSA-44 · ask for a lower tier', {size: 28, fill: C.gold}), {x: 200, y: 640, op: ease(P(t, K.ssa44, .5))});
  return s;
});

// ================= 3 · THE GAP =================
S25('s3', 'assume', (lt, t) => sectionCard(t, K.s3, 'Three', ['The gap']));
S25('assume', 'keeps', (lt, t) => {
  let s = kicker(200, 170, 'The assumptions, out loud', ease(P(t, K.assume, .4)));
  s += listAt(t, null, [[K.assume, 'A couple, 67 · $400,000 saved at 5%'], [K.spend5000, 'Spending $5,000 a month, rising 3% a year'], [K.ssin, 'Social Security $3,355 · two Part B premiums out'], [K.gap, 'Savings fill the gap: about $2,064 a month']], {y: 230, size: 40, gap: 90, numbered: false});
  s += G(pill(0, 0, 'the raise is not spending money · it keeps the gap from growing', {size: 22, fill: C.gold}), {x: 200, y: 660, op: ease(P(t, K.notspending, .5))});
  return s;
});
scene(K.keeps - .2, K.fiduciary - .2, (lt, t) => {
  let s = winterBg();
  s += kicker(200, 130, 'The age the money ends', ease(P(t, K.keeps, .4)));
  s += runway('RAISE KEEPS PACE · 3% A YEAR', 85.8, P(t, K.keeps, 1.4), {x: 200, y: 230, w: 900, col: '#7CD9A5'});
  s += runway('RAISE A POINT BEHIND · 2% A YEAR', 83.7, P(t, K.behind, 1.4), {x: 200, y: 400, w: 900, col: '#FFB347'});
  s += G(pill(0, 0, 'two years gone, from one point a year', {size: 24, fill: '#FFB347'}), {x: 200, y: 480, op: ease(P(t, K.twoyrs, .5))});
  s += runway('NO RAISE AT ALL', 81.4, P(t, K.noraise, 1.4), {x: 200, y: 600, w: 900, col: C.block});
  s += T(1260, 300, 'this January', {size: 22, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.really, .5))});
  s += T(1260, 400, 'not $75', {font: 'anton', size: 72, fill: C.cream, op: ease(P(t, K.really, .5))});
  s += T(1260, 500, '4½ years', {font: 'anton', size: 110, fill: C.gold, op: ease(P(t, K.fourhalf, .5))});
  s += T(1260, 545, 'OF MONEY, OVER A RETIREMENT', {size: 18, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.fourhalf + .4, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.keeps, K.fiduciary - .3, 'Computed: $400,000 at 5%, spend $5,000/mo rising 3%, SS $3,355 rising by the COLA, two Part B rising 5%/yr. COLA 3% → 85.8; 2% → 83.7; none → 81.4.');
S25('fiduciary', 'so', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check3, .4)));
  s += T(200, 300, 'A fee-only fiduciary or a CPA can run it with your benefit, your tier and your spending.', {size: 28, fill: C.cream, weight: 700, op: ease(P(t, K.fiduciary, .5))});
  s += T(200, 440, 'what you spend in a month', {font: 'anton', size: 60, fill: C.cream, op: ease(P(t, K.check3, .5))});
  s += T(200, 520, '− the January deposit', {font: 'anton', size: 60, fill: '#7CD9A5', op: ease(P(t, K.check3 + .8, .5))});
  s += rule(200, 550, 820 * ease(P(t, K.gap2, .4)), {op: ease(P(t, K.gap2, .4))});
  s += T(200, 640, '= the gap your savings carry', {font: 'anton', size: 60, fill: C.gold, op: ease(P(t, K.gap2, .5))});
  s += T(200, 730, 'the number to watch every January: the raise moves it, and so does Part B', {size: 26, fill: C.cream, weight: 700, op: ease(P(t, K.gap2 + 1.2, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.so - .2, K.cadence - .2, (lt, t) => {
  let s = winterBg();
  const pk = ease(P(t, K.so, .5));
  s += kicker(200, 130, 'The three lines', pk);
  s += mailbox(1500, 420, pk);
  s += letter(1300, 180, 'SSA · COLA NOTICE', [['3.6% · +$75', '']], pk * ease(P(t, K.l1, .5)), {w: 300, r: -5});
  s += letter(1560, 200, 'CMS · PART B', [['$209.40', '']], pk * ease(P(t, K.l1 + .3, .5)), {w: 260, r: 4});
  s += listAt(t, null, [[K.l1, 'The raise, minus the premium'], [K.l2, 'The surcharge, if your 2025 return crossed a line'], [K.l3, 'The gap the savings carry']], {y: 230, size: 40, gap: 100, numbered: true});
  s += T(200, 620, 'One check a year changes all three.', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.readit - 1.5, .5))});
  s += T(200, 700, 'This is the month to read it.', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.readit, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.cadence - .2, DUR25, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 420, 900, '#FFD27A', .12, {squash: .7});
  s += `<g transform="translate(960 540) scale(1.04) translate(-960 -560)">${Blur(winterBg(), 6, .4)}</g>`;
  s += R(0, 0, 1920, 1080, {fill: '#071328', op: .55});
  const su = ease(P(t, K.cadence, .5)) * (1 - ease(P(t, K.tagline - .6, .5)));
  s += T(960, 300, 'New numbers every Tuesday and Friday.', {size: 54, anchor: 'middle', weight: 900, op: su});
  s += T(960, 390, 'Subscribe, so the next one finds you.', {size: 44, anchor: 'middle', weight: 700, fill: C.gold, op: su * ease(P(t, K.subscribe, .4))});
  s += T(960, 300, 'Will your money last', {size: 96, anchor: 'middle', weight: 900, op: ease(P(t, K.tagline - .3, .6))});
  s += T(960, 420, 'as long as you do?', {size: 96, anchor: 'middle', weight: 900, fill: C.gold, op: ease(P(t, K.tagline + .4, .6))});
  return s;
});

// ================= POLISH =================
hero(K.takes650, K.premise - .3, {cx: 520, cy: 640, s1: 1.05, r: 600});
hero(K.v196060, K.check1 - .3, {cx: 520, cy: 380, s1: 1.04, r: 600});
hero(K.down50, K.sixlines - .3, {cx: 1400, cy: 760, s1: 1.04, r: 560});
hero(K.fourhalf, K.fiduciary - .3, {cx: 1500, cy: 480, s1: 1.04, r: 560});
chapters([['The check', K.s1], ['The line', K.s2], ['The gap', K.s3]], K.premise, K.so - .3,
  {hide: [[K.oct14, K.check1], [K.irmaa, K.check2], [K.keeps, K.fiduciary]]});
window.SWELLS = [K.takes650, K.v196060, K.v16740, K.down50, K.v81, K.fourhalf, K.tagline];
window.DIP = [K.keeps, K.keeps + 4.0];
