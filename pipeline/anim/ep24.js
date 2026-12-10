// Episode 24 — Same returns, different order: $500,000 at 65 runs out at 87, 93 or never. Run the Number.
// Times from K (ep24/cues.js). World: a green felt table, a deck of thirty year-cards (one red), balance bars that drain
// while withdrawal chips leave, the recovery climb, and the lever cards.
const kt = c => typeof c === 'number' ? c : K[c];
function S24(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }
const fmK = v => '$' + Math.round(v).toLocaleString('en-US');

// ---------------- props ----------------
function feltBg() {
  let s = wallBg('#07111F');
  s += R(0, 560, 1920, 520, {fill: '#1B4A3A'});
  s += R(0, 560, 1920, 6, {fill: '#2E6B55'});
  s += glow(960, 760, 1300, '#7CD9A5', .07, {squash: .3});
  return s;
}
// one year-card 56x80: navy back with a gold year, or face: green '+7%' / red '−25%'
function ycard(n, face, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  const w = o.w || 56, h = o.h || 80, red = face === 'red';
  let s;
  if (!face) s = R(0, 0, w, h, {fill: '#1B2A48', rx: 6, stroke: '#3B4D77', sw: 2}) + T(w / 2, h / 2 + Math.round(w * .14), String(n), {font: 'anton', size: Math.round(w * .4), fill: C.gold, anchor: 'middle'});
  else { const fs = Math.round(w * (red ? .34 : .38)); s = R(0, 0, w, h, {fill: red ? '#C8362B' : '#D9F0E1', rx: 6, stroke: red ? '#8E2219' : '#9FCFB2', sw: 2}) + T(w / 2, h / 2 + fs * .36, red ? '−25%' : '+7%', {font: 'anton', size: fs, fill: red ? C.cream : '#1E5A3B', anchor: 'middle'}); }
  return G(s, {x: o.x, y: (o.y || 0) + 24 * (1 - e), r: o.r, op: e});
}
// a row of 30 cards dealt left to right over `dur` seconds; red at position `rp` (1-based); faces up if o.face
function row(t, t0, rp, o = {}) {
  const x0 = o.x || 200, y0 = o.y || 300, gap = o.gap || 50, dur = o.dur || 1.6;
  let s = '';
  for (let i = 0; i < 30; i++) {
    const k = P(t, t0 + i * (dur / 30), .3);
    const face = o.face ? (i + 1 === rp ? 'red' : 'green') : (i + 1 === rp && o.showRed ? 'red' : null);
    s += ycard(i + 1, face, k, {x: x0 + i * gap, y: y0, w: o.w, h: o.h});
  }
  if (o.label) s += T(x0, y0 - 18, o.label, {size: 18, ls: 3, fill: o.col || C.gold, weight: 900, op: ease(P(t, t0, .4))});
  return s;
}
// balance bar: width scaled to $600k max, label + value; drains from v0 to v1 over k
function balbar(label, v0, v1, k, o = {}) {
  const e = ease(k), v = v0 + (v1 - v0) * e, W0 = o.w || 900, X = x => x / 600000 * W0;
  let s = T(0, -16, label, {size: 18, ls: 3, fill: o.col || C.gold, weight: 900});
  s += R(0, 0, W0, 48, {fill: '#2B3447', rx: 8}) + R(0, 0, X(v), 48, {fill: o.col || C.gold, rx: 8});
  s += T(X(v) + 14, 34, fmK(v), {font: 'anton', size: 34, fill: C.cream});
  return G(s, {x: o.x, y: o.y, op: o.op ?? 1});
}
// small withdrawal chip
const chip2 = (x, y, txt, op, col = C.gold) => G(R(0, 0, 112, 34, {fill: col, rx: 17}) + T(56, 24, txt, {font: 'anton', size: 20, fill: col === C.gold ? C.navy : C.cream, anchor: 'middle'}), {x, y, op});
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
// age result card 360 wide: label, big age
function ageCard(label, big, sub, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 400, 230, {fill: C.cream, rx: 10}) + R(0, 0, 400, 50, {fill: o.col || C.navy, rx: 10}) + R(0, 36, 400, 14, {fill: o.col || C.navy});
  s += T(20, 33, label, {size: 15, ls: 3, fill: C.gold, weight: 900});
  s += T(200, 150, big, {font: 'anton', size: big.length > 4 ? 56 : 96, fill: o.hot || C.ink, anchor: 'middle'});
  if (sub) s += T(200, 200, sub, {size: 20, fill: C.ink, anchor: 'middle', weight: 800});
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), r: o.r, op: e});
}
const tok24 = (t, x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: a.length > 12 ? 48 : 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = feltBg();
  const ok = ease(P(t, K.open, .6));
  s += T(200, 150, '$500,000', {font: 'anton', size: 110, fill: C.cream, op: ok});
  s += T(200, 196, 'AT 65 · THIRTY YEARS OF RETURNS, ALREADY DECIDED', {size: 18, ls: 4, fill: C.gold, weight: 900, op: ease(P(t, K.thirty, .5))});
  s += row(t, K.thirty, 1, {x: 200, y: 300, label: 'BAD YEAR FIRST', showRed: t >= K.first, w: 40, h: 58, gap: 42});
  s += row(t, K.thirty + .4, 10, {x: 200, y: 460, label: 'BAD YEAR TENTH', showRed: t >= K.first, w: 40, h: 58, gap: 42});
  s += row(t, K.thirty + .8, 20, {x: 200, y: 620, label: 'BAD YEAR TWENTIETH', showRed: t >= K.twentieth, w: 40, h: 58, gap: 42});
  s += G(stamp(0, 0, 'GONE AT 87', ease(P(t, K.gone87, .5)), {size: 52, w: 380, r: -6, fill: C.block}), {x: 1690, y: 330});
  s += G(stamp(0, 0, 'NEVER RUNS OUT', ease(P(t, K.never, .5)), {size: 36, w: 390, r: -4, fill: '#7CD9A5'}), {x: 1690, y: 650});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.first, K.premise - .3, 'Computed: $500,000 at 65, $2,000/mo rising 3%/yr; 29 years at 7%, one at −25%, dealt in different orders. Example couple.');

// ================= PREMISE =================
S24('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'Same cards, different order', ease(P(t, K.premise, .4)));
  s += tok24(t, 200, K.p1, 'THE DECK', 'why order beats average');
  s += tok24(t, 700, K.p2, 'THE DRAW', 'the age it ends, three ways');
  s += tok24(t, 1200, K.p3, 'THE LEVER', 'the one card in your hands');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disc, .4)) * (1 - ease(P(t, K.disc + 5, .5)))});
  return s;
});

// ================= 1 · THE DECK =================
S24('s1', 'deck30', (lt, t) => sectionCard(t, K.s1, 'One', ['The deck']));
scene(K.deck30 - .2, K.neverseen - .2, (lt, t) => {
  let s = feltBg();
  s += kicker(200, 130, 'Thirty years, one deck', ease(P(t, K.deck30, .4)));
  const faced = t >= K.seven;
  for (let i = 0; i < 30; i++) {
    const k = P(t, K.deck30 + i * .04, .3);
    const fk = P(t, K.seven + i * .03, .3);
    const red = i === 11;
    const face = faced ? (red ? (t >= K.minus25 ? 'red' : 'green') : 'green') : null;
    s += ycard(i + 1, face, face ? Math.max(k, fk) : k, {x: 200 + i * 50, y: 240});
  }
  s += T(200, 420, '29 years at +7%', {font: 'anton', size: 48, fill: '#7CD9A5', op: ease(P(t, K.seven, .5))});
  s += T(200, 490, 'one year at −25%', {font: 'anton', size: 48, fill: C.block, op: ease(P(t, K.minus25, .5))});
  const k08 = ease(P(t, K.y2008, .5)), k22 = ease(P(t, K.y2022, .5));
  s += G(R(0, 0, 300, 120, {fill: '#1B2A48', rx: 12}) + T(150, 50, '2008', {font: 'anton', size: 40, fill: C.cream, anchor: 'middle'}) + T(150, 98, 'S&P 500 about −37%', {size: 20, fill: C.block, anchor: 'middle', weight: 800}), {x: 1000, y: 380, op: k08});
  s += G(R(0, 0, 300, 120, {fill: '#1B2A48', rx: 12}) + T(150, 50, '2022', {font: 'anton', size: 40, fill: C.cream, anchor: 'middle'}) + T(150, 98, 'S&P 500 about −18%', {size: 20, fill: C.block, anchor: 'middle', weight: 800}), {x: 1340, y: 380, op: k22});
  s += G(pill(0, 0, 'one bad year in thirty is ordinary', {size: 26, fill: C.cream, ink: C.navy}), {x: 1000, y: 540, op: ease(P(t, K.ordinary, .5))});
  s += T(200, 640, 'average of the thirty cards', {size: 24, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.avg, .5))});
  s += T(200, 740, (countTo(t, K.v593, 5.93)).toFixed(2) + '% a year', {font: 'anton', size: 90, fill: C.cream, op: ease(P(t, K.avg, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.y2008, K.neverseen - .3, 'S&P 500 total returns with dividends: 2008 about −37%, 2022 about −18% (S&P Dow Jones Indices). The 7% / −25% deck is a stated assumption.');
scene(K.neverseen - .2, K.nothing - .2, (lt, t) => {
  let s = feltBg();
  s += kicker(200, 130, 'No withdrawals · three orders', ease(P(t, K.neverseen, .4)));
  const rows = [[1, 'BAD YEAR FIRST', 0], [10, 'BAD YEAR TENTH', .5], [30, 'BAD YEAR LAST', 1.0]];
  rows.forEach(([rp, lab, d], i) => {
    const y = 250 + i * 190;
    s += row(t, K.dealfirst + d, rp, {x: 200, y, label: lab, face: true, w: 40, h: 58, gap: 42, dur: 1.2});
    const ck = P(t, K.same + d * .4, 1.2);
    const v = countTo(t, K.same + d * .4, 2667846, 1.2);
    s += T(1520, y + 44, fmK(v), {font: 'anton', size: 48, fill: C.cream, op: ease(P(t, K.same + d * .4, .3))});
  });
  s += G(stamp(0, 0, 'SAME · TO THE DOLLAR', ease(P(t, K.todollar, .5)), {size: 44, w: 560, r: -5, fill: '#7CD9A5'}), {x: 1180, y: 860});
  s += T(200, 900, 'multiplication does not care about order', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, K.multiply, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.same, K.nothing - .3, 'Computed: $500,000 × (1.07)^29 × 0.75 = $2,667,846 in every order. No withdrawals.');
S24('nothing', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  const sk = ease(P(t, K.check1 + .3, .5));
  s += R(200, 240, 1100, 300, {fill: C.cream, rx: 10, op: sk});
  s += T(230, 290, 'ACCOUNT STATEMENT', {size: 16, ls: 4, fill: C.navy, weight: 900, op: sk});
  s += T(230, 350, 'Beginning balance', {size: 26, fill: C.ink, op: sk}) + T(1270, 350, '$500,000.00', {size: 26, fill: C.ink, anchor: 'end', op: sk});
  s += T(230, 400, 'Dividends and interest', {size: 26, fill: C.ink, op: sk}) + T(1270, 400, '$9,850.00', {size: 26, fill: C.ink, anchor: 'end', op: sk});
  const wk = ease(P(t, K.wdline, .5));
  s += R(214, 426, 1072, 48, {fill: '#F7E7B5', rx: 6, op: wk});
  s += T(230, 458, 'Withdrawals / Distributions', {size: 26, fill: C.ink, weight: 900, op: sk}) + T(1270, 458, '$0.00', {font: 'anton', size: 34, fill: C.ink, anchor: 'end', op: sk});
  s += T(230, 512, 'Ending balance', {size: 26, fill: C.ink, op: sk}) + T(1270, 512, '$509,850.00', {size: 26, fill: C.ink, anchor: 'end', op: sk});
  s += T(200, 640, 'zero → this is about your future', {size: 36, fill: C.cream, weight: 800, op: ease(P(t, K.zero, .5))});
  s += T(200, 720, 'a number → this is about you now', {font: 'anton', size: 56, fill: C.gold, op: ease(P(t, K.younow, .5))});
  return s;
});

// ================= 2 · THE DRAW =================
S24('s2', 'assume', (lt, t) => sectionCard(t, K.s2, 'Two', ['The draw']));
S24('assume', 'badfirst', (lt, t) => {
  let s = kicker(200, 170, 'The assumptions, out loud', ease(P(t, K.assume, .4)));
  s += listAt(t, null, [[K.couple, 'A couple, 65, on top of Social Security · $500,000'], [K.draw2000, '$2,000 a month'], [K.raise3, 'rising 3% a year'], [K.v24k, '$24,000 out in year one · 29 years at 7%, one at −25%']], {y: 230, size: 40, gap: 90, numbered: false});
  return s;
});
scene(K.badfirst - .2, K.tenth - .2, (lt, t) => {
  let s = feltBg();
  s += kicker(200, 130, 'Bad year first', ease(P(t, K.badfirst, .4)));
  s += row(t, K.badfirst, 1, {x: 200, y: 200, showRed: true, w: 40, h: 58, gap: 42, dur: .8});
  const dk = P(t, K.badfirst + .8, 2.2);
  s += balbar('BALANCE · YEAR ONE', 500000, 354393, dk, {x: 200, y: 330, w: 900, col: C.block});
  for (let i = 0; i < 12; i++) { const ck = ease(P(t, K.badfirst + .8 + i * .18, .4)); s += chip2(200 + i * 96, 420 + 40 * ck, '−$2,000', ck * (1 - .6 * ck), i < 12 ? C.block : C.gold); }
  s += T(200, 560, '−$24,000 sold on the way down', {font: 'anton', size: 44, fill: C.block, op: ease(P(t, K.sold24, .5))});
  s += T(200, 610, 'at the worst prices they will ever get · those shares never recover', {size: 24, fill: C.cream, weight: 700, op: ease(P(t, K.worst, .5))});
  // recovery climb
  const rk = ease(P(t, K.recovery, .5));
  s += T(1400, 300, 'GETTING BACK TO EVEN', {size: 18, ls: 3, fill: C.gold, weight: 900, op: rk});
  s += R(1400, 320, 420, 280, {fill: '#0E1A30', rx: 10, op: rk});
  s += R(1400, 600 - 262 * .75, 420, 2, {fill: C.cream, op: rk * .5});
  const ck = ease(P(t, K.v33, 1.6));
  const pts = []; for (let j = 0; j <= 20; j++) { const f = j / 20 * ck; const yv = Math.min(1, .75 * Math.pow(1.07, 4.25 * f)); pts.push(`${1400 + 420 * f},${600 - 262 * yv}`); }
  if (ck > 0) s += `<polyline points="${pts.join(' ')}" fill="none" stroke="#7CD9A5" stroke-width="6" stroke-linecap="round"/>`;
  s += T(1400, 640, '−25% needs +33% to get even', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.v33, .5))});
  s += T(1400, 680, 'at 7% a year: more than 4 years', {size: 22, fill: C.gold, weight: 800, op: ease(P(t, K.fouryrs, .5))});
  s += G(stamp(0, 0, 'EMPTY AT 87', ease(P(t, K.dry87, .5)), {size: 70, w: 560, r: -6, fill: C.block}), {x: 500, y: 780});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v354, K.tenth - .3, 'Computed: $500,000, −25% in year one compounded monthly, $2,000/mo out → $354,393 at the first anniversary; 1 ÷ 0.75 = 1.333; 1.07^4.25 ≈ 1.333.');
scene(K.tenth - .2, K.firstfive - .2, (lt, t) => {
  let s = feltBg();
  s += kicker(200, 130, 'The age the money ends', ease(P(t, K.tenth, .4)));
  s += ageCard('BAD YEAR FIRST', '87', 'empty', P(t, K.tenth, .5), {x: 200, y: 230, hot: C.block});
  s += ageCard('BAD YEAR TENTH', '93', 'empty', P(t, K.v93, .5), {x: 760, y: 230, hot: '#B8761A'});
  s += ageCard('BAD YEAR TWENTIETH', '$184,975', 'still there at 95', P(t, K.v185, .5), {x: 1320, y: 230, hot: '#1E5A3B'});
  s += T(200, 560, 'same average return: 5.93%', {font: 'anton', size: 56, fill: C.cream, op: ease(P(t, K.sameavg, .5))});
  s += listAt(t, null, [[K.nobody, 'Nobody chose a worse fund. Nobody panicked.'], [K.onlydiff, 'The only difference: which year the bad card landed']], {y: 640, size: 32, gap: 70, numbered: false});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v93, K.firstfive - .3, 'Computed: same 30 returns, $2,000/mo rising 3%/yr. Bad year 1st → empty at 87.1; 10th → 92.8; 20th → $184,975 left at 95.');
S24('firstfive', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check2, .4)));
  s += T(200, 300, 'the first five years carry the most weight', {size: 36, fill: C.cream, weight: 800, op: ease(P(t, K.firstfive, .5))});
  s += T(200, 440, 'this year’s draw ÷ the balance', {font: 'anton', size: 64, fill: C.cream, op: ease(P(t, K.divide, .5))});
  s += rule(200, 480, 760 * ease(P(t, K.v48, .4)), {op: ease(P(t, K.v48, .4))});
  s += T(200, 580, '$24,000 ÷ $500,000 = 4.8%', {font: 'anton', size: 64, fill: C.gold, op: ease(P(t, K.v48, .5))});
  s += T(200, 680, 'at 4.8%, a bad first year costs six years of money', {size: 34, fill: C.cream, weight: 800, op: ease(P(t, K.sixyrs, .5))});
  s += T(200, 740, 'lower than that, and it costs less', {size: 30, fill: C.cream, weight: 700, op: ease(P(t, K.lower, .5))});
  return s;
});

// ================= 3 · THE LEVER =================
S24('s3', 'cardcant', (lt, t) => sectionCard(t, K.s3, 'Three', ['The lever']));
scene(K.cardcant - .2, K.honest - .2, (lt, t) => {
  let s = feltBg();
  s += kicker(200, 130, 'The card in your hands', ease(P(t, K.cardcant, .4)));
  s += ycard(1, 'red', P(t, K.cardcant, .5), {x: 200, y: 220, w: 120, h: 170});
  s += T(350, 290, 'the market', {size: 24, ls: 3, fill: C.cream, weight: 900, op: ease(P(t, K.cardcant, .5))});
  s += T(350, 330, 'not yours to choose', {size: 22, fill: '#9FB0D0', weight: 700, op: ease(P(t, K.cardcant, .5))});
  s += G(chip2(0, 0, '−$2,000', ease(P(t, K.cardcan, .5))), {x: 200, y: 440});
  s += T(350, 468, 'the draw', {size: 24, ls: 3, fill: C.gold, weight: 900, op: ease(P(t, K.cardcan, .5))});
  s += T(350, 505, 'yours', {size: 22, fill: '#9FB0D0', weight: 700, op: ease(P(t, K.cardcan, .5))});
  // lever 1
  const k1 = P(t, K.skip, .5);
  s += card('AFTER A DOWN YEAR · SKIP THE 3% RAISE, THREE YEARS', [['$2,000 stays $2,000', 'no cut'], ['Empty at', '87 → 90', 'gold']], k1, {x: 760, y: 220, w: 640});
  s += G(pill(0, 0, 'three years, from a raise they didn’t take', {size: 22, fill: '#7CD9A5'}), {x: 760, y: 420, op: ease(P(t, K.threeyrs, .5))});
  // lever 2
  s += card('START LOWER · $1,800 INSTEAD OF $2,000', [['$200 a month less, from day one', ''], ['Empty at', '87 → 91', 'gold']], P(t, K.startlower, .5), {x: 760, y: 520, w: 640});
  s += T(760, 790, '$200 a month at the start buys four years at the end', {font: 'anton', size: 40, fill: C.gold, op: ease(P(t, K.v200, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.skip, K.honest - .3, 'Computed, bad year first: no 3% raise for three years after it → empty at 90.1; $1,800/mo from the start (rising 3%) → 91.2. Example.');
S24('honest', 'so', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check3, .4)));
  s += listAt(t, null, [[K.fiduciary, 'A fee-only fiduciary or a CPA can run it with your balance, draw and raise'], [K.yours, 'The age that comes out will be yours, not 87 or 91']], {y: 230, size: 32, gap: 70, numbered: false});
  const fk = ease(P(t, K.check3, .5));
  s += R(200, 440, 1100, 260, {fill: C.cream, rx: 10, op: fk});
  s += T(230, 490, 'THE YEAR AFTER A BAD ONE', {size: 16, ls: 4, fill: C.navy, weight: 900, op: fk});
  s += T(230, 560, 'I stop raising:  ____________________', {size: 30, fill: C.ink, weight: 800, op: fk});
  s += T(230, 630, 'I trim:  ____________________', {size: 30, fill: C.ink, weight: 800, op: fk});
  s += T(200, 780, 'Decide it now, when nothing is wrong.', {font: 'anton', size: 50, fill: C.gold, op: ease(P(t, K.decidenow, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.so - .2, K.cadence - .2, (lt, t) => {
  let s = feltBg();
  const pk = ease(P(t, K.so, .5));
  s += kicker(200, 130, 'The pattern', pk);
  s += ageCard('FIRST', '87', 'empty', P(t, K.ends, .5), {x: 200, y: 220, hot: C.block});
  s += ageCard('TENTH', '93', 'empty', P(t, K.ends + .3, .5), {x: 640, y: 220, hot: '#B8761A'});
  s += ageCard('TWENTIETH', 'never', '$184,975 at 95', P(t, K.ends + .6, .5), {x: 1080, y: 220, hot: '#1E5A3B'});
  // squared deck, one red edge
  const dk = ease(P(t, K.indeck, .5));
  for (let i = 0; i < 30; i++) s += R(1540 + i * 1.2, 300 - i * 1.6, 120, 170, {fill: i === 17 ? '#C8362B' : '#1B2A48', rx: 8, stroke: '#3B4D77', sw: 1.5, op: dk});
  s += T(1600, 510, 'somewhere in your deck', {size: 18, ls: 3, fill: C.gold, weight: 900, anchor: 'middle', op: dk});
  s += listAt(t, null, [[K.nochoose, 'Which year the bad card lands: not yours to choose'], [K.inhands, 'What comes out of the account when it lands: yours']], {y: 560, size: 32, gap: 70, numbered: false});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.cadence - .2, DUR24, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 420, 900, '#FFD27A', .12, {squash: .7});
  s += `<g transform="translate(960 540) scale(1.04) translate(-960 -560)">${Blur(feltBg(), 6, .4)}</g>`;
  s += R(0, 0, 1920, 1080, {fill: '#071328', op: .55});
  const su = ease(P(t, K.cadence, .5)) * (1 - ease(P(t, K.tagline - .6, .5)));
  s += T(960, 300, 'New numbers every Tuesday and Friday.', {size: 54, anchor: 'middle', weight: 900, op: su});
  s += T(960, 390, 'Subscribe, so the next one finds you.', {size: 44, anchor: 'middle', weight: 700, fill: C.gold, op: su * ease(P(t, K.subscribe, .4))});
  s += T(960, 300, 'Will your money last', {size: 96, anchor: 'middle', weight: 900, op: ease(P(t, K.tagline - .3, .6))});
  s += T(960, 420, 'as long as you do?', {size: 96, anchor: 'middle', weight: 900, fill: C.gold, op: ease(P(t, K.tagline + .4, .6))});
  return s;
});

// ================= POLISH =================
hero(K.gone87, K.premise - .3, {cx: 1600, cy: 420, s1: 1.05, r: 600});
hero(K.v2667, K.nothing - .3, {cx: 1500, cy: 560, s1: 1.04, r: 620});
hero(K.trio, K.firstfive - .3, {cx: 960, cy: 360, s1: 1.04, r: 700});
chapters([['The deck', K.s1], ['The draw', K.s2], ['The lever', K.s3]], K.premise, K.so - .3,
  {hide: [[K.deck30, K.nothing], [K.badfirst, K.firstfive], [K.cardcant, K.honest]]});
window.SWELLS = [K.gone87, K.v2667, K.v354, K.trio, K.v91, K.tagline];
window.DIP = [K.trio, K.trio + 4.0];
