// Episode 26 — The long-term-care policy fine print: $200 a day, a 90-day wait, and the gap. The Fine Print.
// Times from K (ep26/cues.js). World: a policy binder under a desk lamp at night; the schedule page; a wall calendar for the
// 90-day wait; a nursing-home door with a daily price tag; the premium letter with a +28% stamp; the survivor's runway as porch lights.
const kt = c => typeof c === 'number' ? c : K[c];
function S26(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }
const fmK = v => '$' + Math.round(v).toLocaleString('en-US');
const GREEN = '#7CD9A5', AMBER = '#FFB347';

// ---------------- props ----------------
function deskBg() {
  let s = wallBg('#07111F');
  s += R(0, 700, 1920, 380, {fill: '#2A1E14'}) + R(0, 700, 1920, 4, {fill: '#5A4330'});
  s += glow(960, 380, 1100, '#FFD27A', .11, {squash: .6});
  return s;
}
// schedule page: cream sheet with a header and rows [[label, value, hot]]; k reveals
function schedule(x, y, rows, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 640, H0 = 110 + rows.length * 54 + 24;
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 6});
  s += T(24, 40, o.head || 'POLICY SCHEDULE', {size: 14, ls: 4, fill: C.navy, weight: 900});
  s += T(24, 72, o.sub || 'Long-Term Care Insurance · Schedule of Benefits', {size: 18, fill: C.ink, weight: 800});
  s += R(24, 86, W0 - 48, 3, {fill: C.ink});
  let yy = 128;
  rows.forEach(([a, b, hot]) => {
    if (hot) s += R(12, yy - 30, W0 - 24, 46, {fill: hot === 'red' ? '#F6D5D0' : hot === 'green' ? '#D9F0E1' : '#F7E7B5', rx: 6});
    s += T(28, yy, a, {size: 21, fill: C.ink, weight: 800});
    if (b) s += T(W0 - 28, yy + 2, b, {font: 'anton', size: hot === 'red' ? 32 : 28, fill: hot === 'red' ? C.block : C.ink, anchor: 'end'});
    yy += 54;
  });
  return G(s, {x, y: y + 40 * (1 - e), r: o.r, op: e});
}
// nursing-home door with a price tag
function door(x, y, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 300, 520, {fill: '#3B4D77', rx: 8}) + R(16, 16, 268, 488, {fill: '#1B2A48', rx: 6});
  s += R(60, 60, 180, 130, {fill: '#9FB0D0', op: .25, rx: 4});
  s += R(240, 280, 22, 22, {fill: C.gold, rx: 11});
  s += R(60, 230, 180, 54, {fill: C.cream, rx: 4}) + T(150, 266, o.room || 'PRIVATE ROOM', {size: 18, ls: 3, fill: C.navy, anchor: 'middle', weight: 900});
  s += G(R(-150, -60, 300, 120, {fill: C.gold, rx: 10}) + T(0, 10, o.tag || '$355 / DAY', {font: 'anton', size: 54, fill: C.navy, anchor: 'middle'}) + T(0, 44, o.tagsub || '2025 NATIONAL MEDIAN', {size: 13, ls: 3, fill: C.navy, anchor: 'middle', weight: 900}), {x: 150, y: 400, s: lerp(.6, 1, e)});
  return G(s, {x, y, op: e});
}
// wall calendar: 90 cells, n crossed off; running counter
function calendar(x, y, n, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const cols = 15, cw = 46, ch = 46;
  let s = R(0, 0, cols * cw + 40, 6 * ch + 100, {fill: C.cream, rx: 8}) + R(0, 0, cols * cw + 40, 56, {fill: C.navy, rx: 8}) + R(0, 42, cols * cw + 40, 14, {fill: C.navy});
  s += T(20, 36, o.head || 'THE ELIMINATION PERIOD · 90 DAYS', {size: 15, ls: 3, fill: C.gold, weight: 900});
  for (let i = 0; i < 90; i++) {
    const cx = 20 + (i % cols) * cw, cy = 76 + Math.floor(i / cols) * ch;
    const svc = o.service ? ((i % 7) === 0 || (i % 7) === 2 || (i % 7) === 4) : true;
    s += R(cx + 3, cy + 3, cw - 6, ch - 6, {fill: svc ? '#FBF6EA' : '#EFE6D2', rx: 4, stroke: '#D9CFB8', sw: 1});
    if (i < n) s += T(cx + cw / 2, cy + 33, '×', {font: 'anton', size: 34, fill: C.block, anchor: 'middle'});
  }
  return G(s, {x, y: y + 30 * (1 - e), op: e});
}
// porch-light runway: survivor's savings on an age axis 81..95
function porch(label, ageEnd, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const W0 = o.w || 900, a0 = 81, a1 = 95, X = a => (a - a0) / (a1 - a0) * W0;
  let s = T(0, -16, label, {size: 18, ls: 3, fill: o.col || C.gold, weight: 900});
  s += R(0, 0, W0, 44, {fill: '#2B3447', rx: 8});
  s += R(0, 0, X(a0 + (ageEnd - a0) * e), 44, {fill: o.col || C.gold, rx: 8});
  for (let a = a0; a <= a1; a += 1) { const lit = a <= a0 + (ageEnd - a0) * e; s += `<circle cx="${X(a)}" cy="22" r="8" fill="${lit ? '#FFF4C2' : '#0E1A30'}" opacity="${lit ? 1 : .8}"/>`; }
  for (let a = 81; a <= 95; a += 2) s += T(X(a), 72, String(a), {size: 16, fill: '#9FB0D0', anchor: 'middle', weight: 800});
  if (e >= 1) s += T(X(ageEnd) + 14, 32, 'GONE AT ' + Math.round(ageEnd), {font: 'anton', size: 30, fill: C.navy, stroke: o.col || C.gold}) + T(X(ageEnd) + 60, 32, '', {});
  if (e >= 1) s += G(R(X(ageEnd) + 10, -4, 190, 52, {fill: o.col || C.gold, rx: 8}) + T(X(ageEnd) + 24, 32, 'GONE AT ' + Math.round(ageEnd), {font: 'anton', size: 30, fill: C.navy}), {});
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
// vertical bar pair for the cap
function vbar(x, y, h, col, label, val, k) { if (k <= 0) return ''; const e = ease(k); const hh = h * e; return R(x, y - hh, 150, hh, {fill: col, rx: 8}) + T(x + 75, y - hh - 16, val, {font: 'anton', size: 40, fill: col, anchor: 'middle', op: e}) + T(x + 75, y + 32, label, {size: 15, ls: 2, fill: C.cream, anchor: 'middle', weight: 900, op: e}); }
const tok26 = (t, x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: a.length > 12 ? 48 : 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = deskBg();
  const ok = ease(P(t, K.open, .6));
  s += kicker(200, 130, 'The long-term-care policy', ok);
  s += schedule(200, 180, [['Daily maximum benefit', '$200', 'gold'], ['Elimination period', t >= K.ninety ? '90 days' : '', t >= K.ninety ? 'red' : null], ['Policy pays, days 1–90', t >= K.zero ? '$0' : '', t >= K.zero ? 'red' : null]], P(t, K.open, .5), {w: 620});
  s += door(1000, 150, P(t, K.v355, .6));
  s += T(1380, 300, 'POLICY PAYS', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.v355, .5))});
  s += T(1380, 380, '$200', {font: 'anton', size: 90, fill: GREEN, op: ease(P(t, K.v355, .5))});
  s += T(1380, 470, 'ROOM COSTS', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.v355 + .4, .5))});
  s += T(1380, 550, '$355', {font: 'anton', size: 90, fill: C.block, op: ease(P(t, K.v355 + .4, .5))});
  s += T(1380, 660, 'FIRST 90 DAYS', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.ninety, .5))});
  s += T(1380, 780, '$0', {font: 'anton', size: 150, fill: C.block, op: ease(P(t, K.zero, .4))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v355, K.premise - .3, 'CareScout 2025 Cost of Care Survey: nursing-home private room, national median $355/day. The $200/day, 90-day-wait policy is a stated example.');

// ================= PREMISE =================
S26('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'Three pages of the contract', ease(P(t, K.premise, .4)));
  s += T(200, 260, '$200,000', {font: 'anton', size: 60, fill: C.block, op: ease(P(t, K.v200k, .5)) * (1 - ease(P(t, K.threepages, .4)))});
  s += tok26(t, 200, K.threepages, 'THE WAIT', 'before the first dollar');
  s += tok26(t, 700, K.threepages + .5, 'THE CAP', 'what it pays, and what it doesn\'t');
  s += tok26(t, 1200, K.threepages + 1, 'THE PREMIUM', 'the clause that raises it');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disc, .4)) * (1 - ease(P(t, K.disc + 5, .5)))});
  return s;
});

// ================= 1 · THE WAIT =================
S26('s1', 'elim', (lt, t) => sectionCard(t, K.s1, 'Page one', ['The wait']));
scene(K.elim - .2, K.privroom - .2, (lt, t) => {
  let s = deskBg();
  s += kicker(200, 130, 'The elimination period', ease(P(t, K.elim, .4)));
  s += G(pill(0, 0, 'a deductible, counted in days', {size: 26, fill: C.gold}), {x: 200, y: 170, op: ease(P(t, K.deductible, .5))});
  s += T(200, 390, '90', {font: 'anton', size: 150, fill: C.cream, op: ease(P(t, K.ninety2, .5))});
  s += T(200, 440, 'DAYS · THE COMMON ONE', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.ninety2 + .4, .5))});
  const adls = [['BATHING', K.adl1], ['DRESSING', K.adl2], ['EATING', K.adl3], ['TOILETING', K.adl4], ['TRANSFERRING', K.adl5], ['CONTINENCE', K.adl6]];
  s += T(760, 230, 'YOU QUALIFY WHEN A DOCTOR CERTIFIES · 2 OF 6', {size: 18, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.qualify, .5))});
  adls.forEach(([a, ta], i) => {
    const k = ease(P(t, ta, .4)); const hot = i < 2 && t >= K.cert90;
    s += G(R(0, 0, 330, 70, {fill: hot ? C.gold : '#1B2A48', rx: 10, stroke: '#3B4D77', sw: 2}) + T(165, 46, a, {font: 'anton', size: 30, fill: hot ? C.navy : C.cream, anchor: 'middle'}), {x: 760 + (i % 3) * 350, y: 260 + Math.floor(i / 3) * 90, op: k});
  });
  s += G(pill(0, 0, 'expected to last at least 90 days', {size: 24, fill: C.cream}), {x: 760, y: 470, op: ease(P(t, K.cert90, .5))});
  s += G(pill(0, 0, 'or supervision for dementia', {size: 24, fill: C.cream}), {x: 1290, y: 470, op: ease(P(t, K.dementia, .5))});
  s += T(760, 640, 'then the clock starts', {font: 'anton', size: 64, fill: C.cream, op: ease(P(t, K.clock, .5))});
  s += T(760, 740, 'for 90 days, you pay', {font: 'anton', size: 64, fill: C.block, op: ease(P(t, K.youpay, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.qualify, K.privroom - .3, '26 U.S.C. §7702B(c)(2): certified unable to do 2 of 6 daily activities for at least 90 days, or severe cognitive impairment. NAIC Shopper\'s Guide.');
scene(K.privroom - .2, K.check1 - .2, (lt, t) => {
  let s = deskBg();
  s += kicker(200, 130, 'What the wait costs', ease(P(t, K.privroom, .4)));
  const svc = t >= K.service;
  const n = svc ? Math.round(90 * ease(P(t, K.aide, 2))) : Math.round(90 * ease(P(t, K.median355, 2.2)));
  s += calendar(200, 180, n, P(t, K.privroom, .5), {service: svc, head: svc ? 'SERVICE DAYS · ONLY DAYS YOU PAID FOR CARE COUNT' : 'THE ELIMINATION PERIOD · 90 DAYS'});
  s += door(980, 150, P(t, K.privroom, .6) * (1 - ease(P(t, K.inside, .4))));
  s += T(1340, 300, 'OUT OF SAVINGS', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.v31950, .5)) * (1 - ease(P(t, K.inside, .4)))});
  s += T(1340, 400, fmK(countTo(t, K.v31950, 31950)), {font: 'anton', size: 96, fill: C.block, op: ease(P(t, K.v31950, .4)) * (1 - ease(P(t, K.inside, .4)))});
  s += T(1340, 450, '90 × $355 · BEFORE THE POLICY PAYS A DOLLAR', {size: 16, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.outsavings, .5)) * (1 - ease(P(t, K.inside, .4)))});
  const ik = ease(P(t, K.inside, .5));
  s += T(980, 240, 'the fine print inside the fine print', {size: 22, ls: 3, fill: C.gold, weight: 900, op: ik});
  s += card('HOW THE 90 DAYS ARE COUNTED', [['Calendar days', t >= K.calendar ? '90 days' : ''], ['Days of service', t >= K.service ? 'only paid days' : '', t >= K.service ? 'red' : null], ['Aide 3 days a week', t >= K.aide ? '30 weeks' : '', t >= K.thirtyweeks ? 'red' : null]], P(t, K.calendar, .5), {x: 980, y: 280, w: 740});
  s += T(980, 620, '7 months', {font: 'anton', size: 110, fill: C.block, op: ease(P(t, K.sevenmonths, .5))});
  s += T(980, 670, 'OF PAYING BEFORE THE FIRST CHECK', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.sevenmonths + .4, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v31950, K.check1 - .3, 'Computed: 90 × $355 (CareScout 2025) = $31,950. NAIC Shopper\'s Guide: calendar-day vs days-of-service periods; 3 paid days a week → 30 weeks.');
S26('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  s += schedule(200, 240, [['Elimination period', t >= K.findelim ? '90' : '', t >= K.findelim ? 'gold' : null], ['Counted as', t >= K.words ? 'calendar days  /  days of service' : '', t >= K.words ? 'gold' : null], ['Applies', 'once per lifetime  /  each episode']], P(t, K.check1 + .3, .5), {w: 900, sub: 'the first page after the cover'});
  s += T(1180, 420, 'the first', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.check1 + .8, .5))});
  s += T(1180, 500, 'page after', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.check1 + 1.1, .5))});
  s += T(1180, 580, 'the cover', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.check1 + 1.4, .5))});
  return s;
});

// ================= 2 · THE CAP =================
S26('s2', 'dailymax', (lt, t) => sectionCard(t, K.s2, 'Page two', ['The cap']));
scene(K.dailymax - .2, K.rider - .2, (lt, t) => {
  let s = deskBg();
  s += kicker(200, 130, 'The daily maximum', ease(P(t, K.dailymax, .4)));
  s += vbar(260, 640, 240, GREEN, 'POLICY PAYS', '$200', P(t, K.ex200, .8));
  s += vbar(480, 640, 426, C.block, 'ROOM COSTS', '$355', P(t, K.room355, .8));
  s += R(700, 640 - 426, 4, 186, {fill: C.gold, op: ease(P(t, K.gap155, .5))});
  s += T(730, 640 - 426 + 60, 'the gap', {size: 22, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.gap155, .5))});
  s += T(730, 640 - 426 + 150, '$155 a day', {font: 'anton', size: 80, fill: C.gold, op: ease(P(t, K.gap155, .5))});
  s += card('FROM SAVINGS · WITH THE POLICY PAYING', [['A day', '$155'], ['A month', t >= K.gapmo ? '$4,715' : ''], ['A year', t >= K.gapyr ? '$56,575' : '', t >= K.gapyr ? 'red' : null]], P(t, K.gapmo, .5), {x: 1180, y: 200, w: 540});
  s += G(pill(0, 0, 'the policy is paying, and this still comes out', {size: 22, fill: C.block, ink: C.cream}), {x: 1180, y: 480, op: ease(P(t, K.withpaying, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.gap155, K.rider - .3, 'Computed: $355 − $200 = $155/day; × 30.4 = $4,715/month; × 365 = $56,575/year. CareScout 2025 median; the $200 policy is a stated example.');
scene(K.rider - .2, K.wholestay - .2, (lt, t) => {
  let s = deskBg();
  s += kicker(200, 130, 'The inflation rider · and the pool', ease(P(t, K.rider, .4)));
  const rk = ease(P(t, K.bought15, 2));
  // rider growth line 130 -> 200 over 15 years
  const X = i => 220 + i * 46, Y = v => 560 - (v - 100) * 2.2;
  s += T(200, 220, 'BOUGHT 15 YEARS AGO AT $130 A DAY', {size: 18, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.bought15, .5))});
  let path = '';
  for (let i = 0; i <= 15; i++) { if (i / 15 > rk) break; const v = 130 * Math.pow(1.03, i); path += (i ? ' L' : 'M') + X(i) + ' ' + Y(v); }
  s += `<path d="${path}" fill="none" stroke="${GREEN}" stroke-width="10" stroke-linecap="round"/>`;
  s += R(220, Y(130) - 5, 15 * 46 * ease(P(t, K.norider, 1.2)), 10, {fill: C.block, rx: 5});
  s += T(X(15) + 20, Y(200) + 10, '$200 · 3%', {font: 'anton', size: 34, fill: GREEN, op: ease(P(t, K.pays200, .5))});
  s += T(X(15) + 20, Y(130) + 10, '$130 · no rider', {font: 'anton', size: 34, fill: C.block, op: ease(P(t, K.norider + 1, .5))});
  s += R(200, 580, 790, 2, {fill: '#3B4D77'});
  s += T(200, 660, 'gap without the rider', {size: 20, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.gap225, .5))});
  s += T(200, 740, '$225 a day · $82,125 a year', {font: 'anton', size: 56, fill: C.block, op: ease(P(t, K.gap225, .5))});
  s += card('THE POOL OF MONEY', [['Daily maximum', '$200'], ['Benefit period · 3 years', t >= K.pool ? '1,095 days' : ''], ['Pool', t >= K.v219k ? fmK(countTo(t, K.v219k, 219000)) : '', t >= K.v219k ? 'gold' : null]], P(t, K.benefitperiod, .5), {x: 1300, y: 200, w: 440});
  s += G(pill(0, 0, 'care that costs more does not make it bigger', {size: 22, fill: C.cream}), {x: 1180, y: 520, op: ease(P(t, K.poolispool, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.bought15, K.wholestay - .3, 'Computed: $130 × 1.03^15 = $202.54; without the rider $355 − $130 = $225 a day, $82,125 a year. Pool: $200 × 1,095 days = $219,000.');
scene(K.wholestay - .2, K.check2 - .2, (lt, t) => {
  let s = deskBg();
  s += kicker(200, 130, 'The whole stay · three years, private room', ease(P(t, K.wholestay, .4)));
  s += door(200, 170, P(t, K.wholestay, .6), {tag: '3 YEARS', tagsub: '1,095 DAYS + THE WAIT'});
  s += G(ledger('WITH THE POLICY', [['Policy pays · $200 × 1,095', '$219,000', ease(P(t, K.policypays, .4)), '#1E5A3B'], ['You pay · the 90-day wait', '$31,950', ease(P(t, K.youpay2, .4)), C.block], ['You pay · the gap · $155 × 1,095', '$169,725', ease(P(t, K.youpay2 + .6, .4)), C.block]], ['FROM YOUR SAVINGS', fmK(countTo(t, K.v201675, 201675)), ease(P(t, K.v201675, .4)), C.block], {w: 640}), {x: 620, y: 180});
  s += G(ledger('WITHOUT A POLICY', [['1,185 days × $355', '$420,675', ease(P(t, K.v420k, .4)), C.block]], ['FROM YOUR SAVINGS', '$420,675', ease(P(t, K.v420k + .3, .4)), C.block], {w: 560}), {x: 1300, y: 180});
  s += T(1300, 640, 'the policy covered', {size: 20, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.v420k + .8, .5))});
  s += T(1300, 720, 'about half', {font: 'anton', size: 80, fill: C.cream, op: ease(P(t, K.v420k + .8, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.policypays, K.check2 - .3, 'Computed: policy $200 × 1,095 = $219,000; insured pays $31,950 + $155 × 1,095 = $201,675; uninsured (90 + 1,095) × $355 = $420,675.');
S26('check2', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check2, .4)));
  s += schedule(200, 240, [['Daily / monthly maximum', t >= K.c2a ? '$ ____' : '', t >= K.c2a ? 'gold' : null], ['Benefit period / lifetime maximum', t >= K.c2b ? '____ years · $ ______' : '', t >= K.c2b ? 'gold' : null], ['Inflation rider', t >= K.c2c ? '___ % · simple / compound' : '', t >= K.c2c ? 'gold' : null]], P(t, K.check2 + .3, .5), {w: 900});
  s += T(1180, 400, 'cost of care', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.c2d, .5))});
  s += T(1180, 480, '− daily maximum', {font: 'anton', size: 56, fill: GREEN, op: ease(P(t, K.c2d + .6, .5))});
  s += rule(1180, 510, 560 * ease(P(t, K.subtraction, .4)), {op: ease(P(t, K.subtraction, .4))});
  s += T(1180, 600, '= your gap, per day', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.subtraction, .5))});
  s += T(1180, 680, 'carescout.com/cost-of-care · your state and city', {size: 22, fill: C.cream, weight: 700, op: ease(P(t, K.c2d, .5))});
  return s;
});

// ================= 3 · THE PREMIUM =================
S26('s3', 'guaranteed', (lt, t) => sectionCard(t, K.s3, 'Page three', ['The premium']));
scene(K.guaranteed - .2, K.v3600 - .2, (lt, t) => {
  let s = deskBg();
  s += kicker(200, 130, 'Guaranteed renewable', ease(P(t, K.guaranteed, .4)));
  s += G(stamp(0, 0, 'GUARANTEED RENEWABLE', ease(P(t, K.guaranteed + .3, .5)), {size: 44, w: 620, r: -6, fill: '#1E5A3B'}), {x: 520, y: 240});
  s += T(200, 360, 'the coverage is guaranteed', {font: 'anton', size: 48, fill: C.cream, op: ease(P(t, K.guaranteed + 1, .5))});
  s += T(200, 440, 'the price is not', {font: 'anton', size: 72, fill: C.block, op: ease(P(t, K.notprice, .5))});
  s += G(pill(0, 0, 'raised on every like policy in your state, with state approval', {size: 22, fill: C.cream}), {x: 200, y: 480, op: ease(P(t, K.canraise, .5))});
  s += card('RATE INCREASES · APPROVED', [['Industry survey · 17 insurers · average approved', t >= K.v28 ? '+28%' : '', t >= K.v28 ? 'red' : null], ['One Maryland filing · asked', t >= K.v34 ? '+33.8%' : ''], ['Maryland · allowed', t >= K.v15 ? '+15%' : '', t >= K.v15 ? 'gold' : null], ['Notice', t >= K.notice ? '60–90 days' : '']], P(t, K.survey, .5), {x: 1080, y: 200, w: 640});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v28, K.v3600 - .3, 'NAIC Shopper\'s Guide. Milliman survey, Apr 2025: average approved increase 28% (17 insurers). Maryland DOI 2025: 33.8% asked, 15% approved.');
scene(K.v3600 - .2, K.assume - .2, (lt, t) => {
  let s = deskBg();
  s += kicker(200, 130, 'The premium letter', ease(P(t, K.v3600, .4)));
  s += T(200, 300, '$3,600', {font: 'anton', size: 96, fill: C.cream, op: ease(P(t, K.v3600, .5))});
  s += T(560, 300, '→', {font: 'anton', size: 80, fill: C.gold, op: ease(P(t, K.v4600, .5))});
  s += T(680, 300, fmK(3600 + countTo(t, K.v4600, 1008)), {font: 'anton', size: 96, fill: C.block, op: ease(P(t, K.v4600, .5))});
  s += G(stamp(0, 0, '+28%', ease(P(t, K.v4600 + .3, .5)), {size: 60, w: 280, r: 10, fill: C.block}), {x: 1200, y: 270});
  s += T(200, 420, 'the letter offers a trade', {size: 22, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.trade, .5))});
  s += listAt(t, null, [[K.t1, 'Drop the inflation rider'], [K.t2, 'Shorten the benefit period'], [K.t3, 'Lengthen the wait'], [K.t4, 'Or stop paying']], {y: 470, size: 40, gap: 80, numbered: true});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
S26('assume', 'keep', (lt, t) => {
  let s = kicker(200, 170, 'The assumptions, out loud', ease(P(t, K.assume, .4)));
  s += listAt(t, null, [[K.assume, 'A couple, 78 · $500,000 saved'], [K.oneneeds, 'One needs three years in that room · $355 a day'], [K.otherhome, 'The other stays home: $2,500 a month from savings'], [K.otherhome + 1.5, 'Rising 3% a year · earning 5%']], {y: 230, size: 40, gap: 90, numbered: false});
  return s;
});
scene(K.keep - .2, K.taxlines - .2, (lt, t) => {
  let s = deskBg();
  s += kicker(200, 130, 'The age the money ends · for the spouse at home', ease(P(t, K.keep, .4)));
  s += T(200, 220, 'KEEP IT, WITH THE RIDER · STAY TAKES $201,675 · $298,325 LEFT', {size: 16, ls: 3, fill: GREEN, weight: 900, op: ease(P(t, K.keep, .5))});
  s += porch('', 92.3, P(t, K.v298k, 1.4), {x: 200, y: 240, w: 900, col: GREEN});
  s += T(200, 390, 'KEPT IT, DROPPED THE RIDER · STAY TAKES $278,325 · $221,675 LEFT', {size: 16, ls: 3, fill: AMBER, weight: 900, op: ease(P(t, K.dropped, .5))});
  s += porch('', 89.2, P(t, K.dropped + .8, 1.4), {x: 200, y: 410, w: 900, col: AMBER});
  s += T(200, 560, 'LET IT LAPSE · STAY TAKES $420,675 · $79,325 LEFT', {size: 16, ls: 3, fill: C.block, weight: 900, op: ease(P(t, K.lapse, .5))});
  s += porch('', 83.8, P(t, K.v79k, 1.4), {x: 200, y: 580, w: 900, col: C.block});
  s += T(1260, 300, 'top line to bottom', {size: 22, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.eightyears, .5))});
  s += T(1260, 420, '8 years', {font: 'anton', size: 120, fill: C.gold, op: ease(P(t, K.eightyears, .5))});
  s += T(1260, 470, 'AND NONE OF IT IS THE MARKET', {size: 18, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.eightyears + .6, .5))});
  s += T(1260, 580, 'three pages', {font: 'anton', size: 72, fill: C.cream, op: ease(P(t, K.threepages2, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.keep, K.taxlines - .3, 'Computed: $500,000 less the stay; survivor draws $2,500/mo rising 3% at 5%. $298,325 → 92; $221,675 → 89; $79,325 → 84. Stated-assumption example.');
S26('taxlines', 'so', (lt, t) => {
  let s = kicker(200, 170, 'Two tax lines · 2027', ease(P(t, K.taxlines, .4)));
  s += card('PREMIUMS AS A MEDICAL EXPENSE · PER PERSON', [['Age 61–70', t >= K.v5030 ? '$5,030' : ''], ['Over 70', t >= K.v6290 ? '$6,290' : '', t >= K.v6290 ? 'gold' : null], ['Only above 7.5% of income', t >= K.v75pct ? 'deductible' : '']], P(t, K.taxlines + .3, .5), {x: 200, y: 240, w: 700});
  s += card('BENEFITS · FLAT DAILY POLICY', [['Tax-free up to', t >= K.v445 ? '$445 a day' : '', t >= K.v445 ? 'gold' : null]], P(t, K.v445 - .5, .5), {x: 1000, y: 240, w: 620});
  s += T(200, 620, 'A fee-only fiduciary or a CPA can run it with your schedule page.', {size: 28, fill: C.cream, weight: 700, op: ease(P(t, K.fiduciary, .5))});
  s += G(pill(0, 0, 'free: your state\'s SHIP counseling program', {size: 26, fill: C.gold}), {x: 200, y: 680, op: ease(P(t, K.ship, .5))});
  return s;
});
source(K.v5030, K.so - .3, 'IRS Rev. Proc. 2026-35: 2027 eligible LTC premiums $5,030 (61–70), $6,290 (over 70); per-diem limit $445/day. IRC §213(a): 7.5% of AGI floor.');

// ================= CLOSE =================
scene(K.so - .2, K.cadence - .2, (lt, t) => {
  let s = deskBg();
  const pk = ease(P(t, K.so, .5));
  s += kicker(200, 130, 'The three pages', pk);
  s += T(200, 230, 'a floor, not a roof', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.floor, .5))});
  s += listAt(t, null, [[K.l1, 'The wait'], [K.l2, 'The cap'], [K.l3, 'The premium']], {y: 290, size: 40, gap: 80, numbered: true});
  s += schedule(1100, 180, [['The wait', t >= K.n1 ? '____ days' : '', t >= K.n1 ? 'gold' : null], ['The daily maximum', t >= K.n2 ? '$ ____' : '', t >= K.n2 ? 'gold' : null], ['The pool', t >= K.n3 ? '$ ______' : '', t >= K.n3 ? 'gold' : null], ['The rider', t >= K.n4 ? '___ %' : '', t >= K.n4 ? 'gold' : null], ['Cost of care where you live', t >= K.local ? '$ ____ / day' : '', t >= K.local ? 'red' : null]], pk * ease(P(t, K.readit, .5)), {w: 620, sub: 'write down four numbers', r: 2});
  s += T(200, 600, 'Read the schedule page this week,', {font: 'anton', size: 48, fill: C.cream, op: ease(P(t, K.readit, .5))});
  s += T(200, 670, 'before the next premium letter.', {font: 'anton', size: 48, fill: C.cream, op: ease(P(t, K.readit + .5, .5))});
  s += T(200, 780, 'The difference is your number.', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.yournumber, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.cadence - .2, DUR26, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 420, 900, '#FFD27A', .12, {squash: .7});
  s += `<g transform="translate(960 540) scale(1.04) translate(-960 -560)">${Blur(deskBg(), 6, .4)}</g>`;
  s += R(0, 0, 1920, 1080, {fill: '#071328', op: .55});
  const su = ease(P(t, K.cadence, .5)) * (1 - ease(P(t, K.tagline - .6, .5)));
  s += T(960, 300, 'New numbers every Tuesday and Friday.', {size: 54, anchor: 'middle', weight: 900, op: su});
  s += T(960, 390, 'Subscribe, so the next one finds you.', {size: 44, anchor: 'middle', weight: 700, fill: C.gold, op: su * ease(P(t, K.subscribe, .4))});
  s += T(960, 300, 'Will your money last', {size: 96, anchor: 'middle', weight: 900, op: ease(P(t, K.tagline - .3, .6))});
  s += T(960, 420, 'as long as you do?', {size: 96, anchor: 'middle', weight: 900, fill: C.gold, op: ease(P(t, K.tagline + .4, .6))});
  return s;
});

// ================= POLISH =================
hero(K.zero, K.premise - .3, {cx: 1480, cy: 720, s1: 1.05, r: 600});
hero(K.v31950, K.inside - .3, {cx: 1500, cy: 400, s1: 1.04, r: 600});
hero(K.v201675, K.check2 - .3, {cx: 940, cy: 560, s1: 1.04, r: 560});
hero(K.eightyears, K.taxlines - .3, {cx: 1500, cy: 440, s1: 1.04, r: 560});
chapters([['The wait', K.s1], ['The cap', K.s2], ['The premium', K.s3]], K.premise, K.so - .3,
  {hide: [[K.elim, K.check1], [K.dailymax, K.check2], [K.guaranteed, K.taxlines]]});
window.SWELLS = [K.zero, K.v31950, K.v201675, K.v84, K.eightyears, K.tagline];
window.DIP = [K.keep, K.keep + 4.0];
