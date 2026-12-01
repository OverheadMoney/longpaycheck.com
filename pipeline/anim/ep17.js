// Episode 17 — The Widow's Penalty: one check stops, the tax bill goes up 4× ($19,556 a year). Run the Number.
// Times from K (ep17/cues.js). Worlds: a dark kitchen table with two benefit checks, an IRA jar and a house at the back;
// a two-column tax return (MARRIED | SINGLE); bracket stairs; the SSA rule cards; the "check yours" page. No people, no faces.
const kt = c => typeof c === 'number' ? c : K[c];
function S17(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }

// ---------------- props ----------------
function stageBg(o = {}) {
  let s = wallBg('#06101F');
  s += glow(960, 760, 1300, '#FFD27A', .10, {squash: .25});
  s += R(0, 640, 1920, 440, {fill: '#0E1826'});
  s += R(0, 640, 1920, 4, {fill: '#1E2A3C'});
  return s;
}
function redLine(x0, x1, y, k, o = {}) {
  if (k <= 0) return '';
  const w = (x1 - x0) * ease(k);
  return glow(x0 + w / 2, y, w * .7, '#E0452E', .25 * (o.glow ?? 1), {squash: .06}) + R(x0, y - 4, w, 8, {fill: '#E0452E', rx: 4});
}
// a benefit check, 440x210 at origin. o: who, amount (string), cross (k), dim (k), label
function benefitCheck(o = {}) {
  const W0 = 440, H0 = 210, d = o.dim ?? 0;
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 8}) + R(0, 0, 14, H0, {fill: C.gold, rx: 4});
  s += T(34, 40, 'SOCIAL SECURITY · MONTHLY BENEFIT', {size: 16, ls: 3, fill: C.ink, weight: 900});
  s += R(34, 56, 300, 3, {fill: '#9FB0D0'});
  s += T(34, 96, o.who || '', {size: 24, ls: 4, fill: C.dim, weight: 900});
  s += R(34, 118, 200, 6, {fill: '#C9CDD3', rx: 3}) + R(34, 134, 150, 6, {fill: '#C9CDD3', rx: 3});
  s += T(W0 - 30, 110, o.amount || '', {font: 'anton', size: 64, fill: C.ink, anchor: 'end'});
  s += T(W0 - 30, 150, 'per month', {size: 16, ls: 2, fill: C.dim, anchor: 'end', weight: 800});
  s += R(34, 176, W0 - 68, 3, {fill: C.ink});
  if (o.label) s += T(34, 198, o.label, {size: 15, ls: 2, fill: C.dim, weight: 800});
  if (d > 0) s += R(0, 0, W0, H0, {fill: '#06101F', rx: 8, op: .72 * d});
  const ck = o.cross ?? 0;
  if (ck > 0) {
    const e = ease(ck), L = Math.hypot(W0, H0);
    s += `<path d="M18 18 L${18 + (W0 - 36) * e} ${18 + (H0 - 36) * e}" stroke="#E0452E" stroke-width="12" stroke-linecap="round" fill="none" opacity=".92"/>`;
    const e2 = ease(clamp((ck - .35) / .65));
    s += `<path d="M${W0 - 18} 18 L${W0 - 18 - (W0 - 36) * e2} ${18 + (H0 - 36) * e2}" stroke="#E0452E" stroke-width="12" stroke-linecap="round" fill="none" opacity=".92"/>`;
  }
  return s;
}
// IRA jar, 220 wide, drawn with its base at (0,0) going up
function jar(o = {}) {
  const k = o.k ?? 1; if (k <= 0) return '';
  let s = shadow(110, 6, 100, 14, .45 * k);
  s += `<path d="M20 -240 Q20 -262 42 -262 L178 -262 Q200 -262 200 -240 L200 -24 Q200 0 176 0 L44 0 Q20 0 20 -24 Z" fill="#9FB8D8" opacity="${.22 * k}" stroke="#C9D8EA" stroke-width="3"/>`;
  s += R(36, -292, 148, 34, {fill: '#B8902E', rx: 6, op: k}) + R(36, -292, 148, 8, {fill: '#E2B64A', rx: 3, op: k});
  const n = Math.round(9 * ease(o.fill ?? 1));
  for (let i = 0; i < n; i++) s += `<ellipse cx="${110 + (i % 2 ? 14 : -14)}" cy="${-22 - i * 22}" rx="62" ry="12" fill="#E2B64A" opacity="${k}"/><ellipse cx="${110 + (i % 2 ? 14 : -14)}" cy="${-26 - i * 22}" rx="62" ry="12" fill="#F2C85A" opacity="${k}"/>`;
  s += `<path d="M20 -240 Q20 -262 42 -262 L178 -262 Q200 -262 200 -240 L200 -24 Q200 0 176 0 L44 0 Q20 0 20 -24 Z" fill="none" stroke="#DCE8F5" stroke-width="3" opacity="${.9 * k}"/>`;
  s += R(50, -200, 120, 54, {fill: C.cream, rx: 6, op: k}) + T(110, -170, 'IRA', {font: 'anton', size: 30, fill: C.ink, anchor: 'middle', op: k});
  if (o.amount) s += T(110, -156 + 0, '', {size: 1});
  if (o.amount) s += T(110, 44, o.amount, {font: 'anton', size: 38, fill: C.gold, anchor: 'middle', op: k}) + T(110, 70, 'a year', {size: 16, ls: 2, fill: C.cream, anchor: 'middle', weight: 800, op: .8 * k});
  return s;
}
// house silhouette at the back of the stage, 520 wide, base at (0,0)
function house(k = 1, o = {}) {
  if (k <= 0) return '';
  const col = o.col || '#182742', ln = o.line || '#2E4062';
  let s = `<path d="M0 0 L0 -220 L260 -400 L520 -220 L520 0 Z" fill="${col}" stroke="${ln}" stroke-width="4" opacity="${k}"/>`;
  s += R(380, -330, 44, 90, {fill: col, stroke: ln, sw: 4, op: k});
  s += R(80, -170, 90, 90, {fill: '#F2B632', op: (o.lit ?? .22) * k}) + R(350, -170, 90, 90, {fill: '#F2B632', op: (o.lit2 ?? .22) * k});
  s += R(220, -130, 80, 130, {fill: '#0B1424', op: k});
  return s;
}
// a small SSA rule card 520x150
function ruleCard(title, line, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 520, 150, {fill: C.cream, rx: 8}) + R(0, 0, 520, 40, {fill: '#1F5FA8', rx: 8}) + R(0, 26, 520, 14, {fill: '#1F5FA8'});
  s += T(20, 27, title, {size: 15, ls: 3, fill: C.cream, weight: 900});
  s += T(20, 88, line, {size: 24, fill: C.ink, weight: 800});
  if (o.sub) s += T(20, 124, o.sub, {size: 18, fill: o.subCol || C.dim, weight: 800});
  if (o.big) s += T(500, 112, o.big, {font: 'anton', size: 60, fill: o.bigCol || C.block, anchor: 'end'});
  return G(s, {x: o.x, y: (o.y || 0) + 20 * (1 - e), op: e});
}
// two-column tax return page. cols: {rows: [[label, married, single, kM, kS, colM, colS]], tot: [label, m, s, kM, kS]}
function taxReturn(o = {}) {
  const W0 = o.w || 1160, cm = W0 * .46, cs = W0 * .76, k = o.k ?? 1;
  let s = R(0, 0, W0, o.h || 620, {fill: C.cream, rx: 8});
  s += T(30, 50, 'Form 1040 · 2027 · U.S. Individual Income Tax Return', {size: 22, fill: C.ink, weight: 900});
  const hm = o.hm ?? 1, hs = o.hs ?? 1;
  s += G(R(-150, -26, 300, 40, {fill: C.navy, rx: 8}) + T(0, 2, 'MARRIED FILING JOINTLY', {size: 16, ls: 3, fill: C.cream, anchor: 'middle', weight: 900}), {x: cm, y: 100, op: hm});
  s += G(R(-120, -26, 240, 40, {fill: C.block, rx: 8}) + T(0, 2, 'SINGLE', {size: 16, ls: 4, fill: C.cream, anchor: 'middle', weight: 900}), {x: cs + 60, y: 100, op: hs});
  let y = 160;
  (o.rows || []).forEach(([lab, vm, vs, km, ks, colm, cols, big]) => {
    const e1 = ease(km ?? 0), e2 = ease(ks ?? 0), sz = big ? 40 : 28;
    if (e1 > 0 || e2 > 0 || o.showLabels) s += T(30, y + 10, lab, {size: 20, fill: C.ink, weight: 800, op: Math.max(e1, e2, o.showLabels ? .5 : 0)});
    if (e1 > 0) s += T(cm + 150, y + 12, vm, {font: 'anton', size: sz, fill: colm || C.ink, anchor: 'end', op: e1});
    if (e2 > 0) s += T(cs + 180, y + 12, vs, {font: 'anton', size: sz, fill: cols || C.block, anchor: 'end', op: e2});
    s += R(30, y + 26, W0 - 60, 1.5, {fill: '#C9CDD3'});
    y += big ? 70 : 56;
  });
  return G(s, {op: k});
}
// bracket stairs: steps [[label, width]] rising; k builds
function stairs(steps, k, o = {}) {
  let s = ''; const sh = o.sh || 70, col = o.col || '#3A4660';
  let x = 0;
  steps.forEach(([lab, w, val], i) => {
    const e = ease(P(k, i * .18, .4)); if (e <= 0) return;
    const h = (i + 1) * sh;
    s += G(R(0, -h, w - 6, h, {fill: i === 0 ? '#2B3447' : col, rx: 6}) + R(0, -h, w - 6, 8, {fill: C.cream, op: .3}) + T((w - 6) / 2, -h + 34, lab, {font: 'anton', size: 26, fill: i === 0 ? C.cream : o.hot || '#E0912E', anchor: 'middle'}) + (val ? T((w - 6) / 2, -h + 58, val, {size: 15, ls: 1, fill: C.cream, anchor: 'middle', weight: 800, op: .8}) : ''), {x, y: 50 * (1 - e), op: e});
    x += w;
  });
  return s;
}

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = stageBg() + glow(700, 520, 1000, '#FFD27A', .12, {squash: .7});
  s += G(house(ease(P(t, K.open, .8)), {lit: .25, lit2: .25}), {x: 1250, y: 640, s: .9});
  // two checks slide in
  const k1 = ease(P(t, K.open + .1, .6)), k2 = ease(P(t, K.open + .35, .6));
  const pull = ease(P(t, K.stops, .8));
  s += shadow(470, 720, 240, 16, .45 * k1);
  s += G(benefitCheck({who: 'ONE CHECK'}), {x: 250 - 400 * (1 - k1), y: 480, r: -2.5, op: k1});
  s += shadow(820 - 120 * pull, 620, 240, 16, .45 * k2 * (1 - .5 * pull));
  s += G(benefitCheck({who: 'THE OTHER CHECK', cross: P(t, K.stops + .2, .7), dim: pull}), {x: 760 - 140 * pull, y: 400 - 60 * pull, r: 2, s: lerp(1, .9, pull), op: k2});
  // the tax bill card
  const tb = ease(P(t, K.taxbill, .6));
  s += shadow(1480, 600, 200, 14, .4 * tb);
  s += G(R(0, 0, 360, 240, {fill: C.cream, rx: 8}) + R(0, 0, 360, 44, {fill: C.navy, rx: 8}) + R(0, 30, 360, 14, {fill: C.navy}) + T(20, 29, 'FEDERAL TAX · NEXT YEAR', {size: 15, ls: 3, fill: C.gold, weight: 900}) + R(24, 70, 220, 8, {fill: '#C9CDD3', rx: 4}) + R(24, 92, 160, 8, {fill: '#C9CDD3', rx: 4}) + R(24, 114, 260, 8, {fill: '#C9CDD3', rx: 4}) + R(24, 160, 312, 3, {fill: C.ink}) + T(336, 220, 'AMOUNT DUE', {size: 14, ls: 3, fill: C.dim, anchor: 'end', weight: 900}), {x: 1300, y: 370 + 40 * (1 - tb), r: 1.5, op: tb});
  s += stamp(1480, 520, '× 4', ease(P(t, K.fourx, .5)), {fill: C.block, size: 70, w: 220, r: -10});
  // the number
  s += kicker(200, 150, 'Run the number · an ordinary couple', ease(P(t, K.runit, .4)));
  const v = countTo(t, K.v19556, 19556, 1.2);
  if (v > 0) s += T(200, 330, fm(v), {font: 'anton', size: 190, fill: C.gold, op: P(t, K.v19556, .2)});
  s += T(206, 390, 'A YEAR LESS · SAME HOUSE', {size: 30, ls: 5, fill: C.cream, weight: 900, op: ease(P(t, K.v19556 + 1.0, .5))});
  // pills
  [['same mortgage', K.same], ['same property tax', K.same + .7], ['same heating bill', K.same + 1.5], ['one person', K.oneperson]].forEach(([tx, ts], i) => {
    s += G(pill(0, 0, tx, {size: 26, fill: i === 3 ? C.block : C.cream, ink: i === 3 ? C.cream : C.ink}), {x: 200, y: 850 - 0 + 0, op: 0});
    s += G(pill(0, 0, tx, {size: 26, fill: i === 3 ? C.block : C.cream, ink: i === 3 ? C.cream : C.ink}), {x: 200 + i * 330, y: 880, op: ease(P(t, ts, .4))});
  });
  // the name
  s += stamp(960, 760, 'THE WIDOW’S PENALTY', ease(P(t, K.widow, .6)), {fill: C.block, size: 56, w: 760, r: -5});
  s += T(960, 960, 'it lands on whichever of you lives longer · almost nobody runs the number first', {size: 26, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, K.lands, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v19556, K.premise - .3, 'Computed: 2027 IRS brackets and deductions (Rev. Proc. 2026-35), SSA survivor rule; worked example in this episode');

// ================= PREMISE =================
S17('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'By the end of this', ease(P(t, K.premise, .4)));
  const tok = (x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };
  s += tok(200, K.p1, 'THE CHECK', 'the one that disappears');
  s += tok(700, K.p2, 'THE COLUMN', 'the tax column, cut in half');
  s += tok(1200, K.p3, 'FINE PRINT', 'two lines that make it worse');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disclaimer, .4)) * (1 - ease(P(t, K.disclaimer + 5, .5)))});
  s += listAt(t, null, [[K.readwhat, 'what Social Security says'], [K.readwhat + .9, 'what the IRS says'], [K.readwhat + 1.8, 'the arithmetic, out loud']], {y: 640, size: 36, gap: 80, numbered: false});
  return s;
});

// ================= 1 · THE CHECK THAT STOPS =================
S17('s1', 'couple', (lt, t) => sectionCard(t, K.s1, 'One', ['The check that stops']));
scene(K.couple - .2, K.s2 - .2, (lt, t) => {
  let s = stageBg() + glow(700, 520, 1000, '#FFD27A', .12, {squash: .7});
  s += G(house(ease(P(t, K.couple, .8)), {lit: .25, lit2: .25 * (1 - ease(P(t, K.him, .8)))}), {x: 1300, y: 640, s: .8});
  s += kicker(200, 130, 'The couple · both over 65 · both collecting', ease(P(t, K.couple, .4)));
  const hk = ease(P(t, K.his, .6)), rk = ease(P(t, K.hers, .6)), jk = ease(P(t, K.ira, .6));
  const him = ease(P(t, K.him, .8)), lg = ease(P(t, K.larger, .8)), hs = ease(P(t, K.herstops, .7));
  // her check: on herstops crossed and pushed back
  s += shadow(920 - 60 * hs, 660, 230, 16, .45 * rk * (1 - .5 * hs));
  s += G(benefitCheck({who: 'HERS', amount: '$1,400', label: '$16,800 a year', cross: P(t, K.herstops + .1, .8), dim: hs}), {x: 700 - 120 * hs, y: 430 + 120 * hs - 30 * (1 - rk), r: 2, s: lerp(1, .85, hs), op: rk});
  // his check: starts left; on "larger" slides to her position
  const hisX = lerp(200, 700, lg), hisY = lerp(230, 430, lg);
  s += shadow(hisX + 220, hisY + 240, 230, 16, .45 * hk);
  s += G(benefitCheck({who: 'HIS', amount: '$2,800', label: '$33,600 a year'}), {x: hisX, y: hisY + 30 * (1 - hk), r: -2, op: hk});
  // him: a dark veil token on his name
  s += G(R(-70, -24, 140, 48, {fill: C.block, rx: 10}) + T(0, 9, 'HE DIES', {size: 20, ls: 3, fill: C.cream, anchor: 'middle', weight: 900}), {x: 300, y: 215, op: him * (1 - lg)});
  s += T(960, 700, '→ the survivor gets the larger of the two', {size: 28, fill: C.gold, weight: 900, anchor: 'middle', op: lg * (1 - hs)});
  s += T(960, 700, 'her own check stops · she steps up to his $2,800', {size: 28, fill: C.gold, weight: 900, anchor: 'middle', op: ease(P(t, K.stepsup, .5)) * (1 - ease(P(t, K.twomore, .4)))});
  // jar
  s += G(jar({k: jk, fill: P(t, K.ira, 1.0), amount: '$36,000'}), {x: 1180, y: 600});
  // ledger right
  const L = [['his check · $2,800 × 12', '$33,600', hk], ['her check · $1,400 × 12', '$16,800', rk, hs > 0 ? '#9A9A9A' : undefined], ['IRA withdrawals', '$36,000', jk]];
  s += shadow(1620, 560, 200, 14, .45 * hk);
  s += G(ledger('INTO THE HOUSE · PER YEAR', L, ['TOTAL', t < K.v69600 ? fm(countTo(t, K.v86400, 86400, 1.0)) : fm(86400 - 16800 * ease(P(t, K.v69600, 1.0))), ease(P(t, K.v86400, .5)), t < K.v69600 ? C.ink : C.block], {w: 460}), {x: 1420, y: 180, r: 1.2, op: hk});
  // the red figure
  const v = countTo(t, K.v16800, 16800, 1.0);
  if (v > 0 && t < K.twomore + .4) s += T(200, 860, fm(v), {font: 'anton', size: 150, fill: '#E0452E', op: P(t, K.v16800, .2) * (1 - ease(P(t, K.twomore, .4)))});
  s += T(206, 920, 'A YEAR · GONE', {size: 30, ls: 5, fill: C.cream, weight: 900, op: ease(P(t, K.gone, .4)) * (1 - ease(P(t, K.twomore, .4)))});
  // two SSA cards
  s += ruleCard('SOCIAL SECURITY · RULE', 'No benefit for the month of death.', P(t, K.nopay, .6), {x: 200, y: 740, sub: 'a check that lands after he passes goes back', subCol: C.block});
  s += ruleCard('SOCIAL SECURITY · ONE-TIME DEATH PAYMENT', 'To a surviving spouse:', P(t, K.v255, .6), {x: 760, y: 740, big: '$255', sub: ''});
  s += G(token(0, 0, '1954', true, P(t, K.cap1954, .5)), {x: 1200, y: 810});
  s += T(1200, 870, 'the cap was set in 1954 · never raised', {size: 22, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, K.cap1954 + .6, .5))});
  s += T(200, 1000, 'the part most people expect · the part they don’t is the tax return', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.expect, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.rule, K.s2 - .3, 'Sources: SSA, survivor benefit amount (larger of the two; $255 lump-sum death payment); USA.gov/SSA: no benefit for the month of death; SSA history: $255 cap since 1954');

// ================= 2 · THE TAX COLUMN =================
S17('s2', 'yeardies', (lt, t) => sectionCard(t, K.s2, 'Two', ['The tax column']));
scene(K.yeardies - .2, K.runit2 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 520, 1000, '#FFD27A', .12, {squash: .6});
  s += kicker(200, 130, 'The married column and the single column · 2027', ease(P(t, K.yeardies, .4)));
  s += G(token(0, 0, 'YEAR OF DEATH', false, P(t, K.yeardies, .5)), {x: 320, y: 190, s: 1.6});
  s += T(440, 200, 'still files jointly', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.yeardies + .5, .5))});
  s += G(token(0, 0, 'NEXT YEAR', true, P(t, K.yearafter, .5)), {x: 1000, y: 190, s: 1.6});
  s += T(1100, 200, 'single · unless a dependent child lives at home', {size: 24, fill: C.gold, weight: 900, op: ease(P(t, K.single, .5))});
  const rows = [
    ['Standard deduction', '$33,200', '$16,600', P(t, K.std33200, .5), P(t, K.v16600, .5)],
    ['Over 65 · additional', '$1,700 × 2', '$2,100', P(t, K.plus1700, .5), P(t, K.v2100, .5)],
    ['Senior deduction · 2025–2028', '$12,000', '$6,000', P(t, K.senior, .5), P(t, K.v6000, .5)],
    ['Income before the first dollar of tax', '$48,600', '$24,700', P(t, K.v48600, .5), P(t, K.v24700, .5), '#1E6B4E', C.block, true],
    ['12% bracket ends at (taxable income)', '$104,050', '$52,025', P(t, K.v104k, .5), P(t, K.v52k, .5)],
    ['Social Security starts being taxed at', '$32,000', '$25,000', P(t, K.v32k, .5), P(t, K.v25k, .5)],
  ];
  s += shadow(780, 920, 560, 22, .45 * ease(P(t, K.cuthalf, .5)));
  s += G(taxReturn({rows, hm: ease(P(t, K.married, .5)), hs: ease(P(t, K.singlecol, .5)), h: 600, k: ease(P(t, K.cuthalf, .5))}), {x: 200, y: 250, r: -.6});
  s += T(1440, 340, 'every number', {size: 34, fill: C.cream, weight: 900, op: ease(P(t, K.cuthalf, .5))});
  s += T(1440, 390, 'cut roughly in half', {size: 34, fill: C.gold, weight: 900, op: ease(P(t, K.cuthalf + .6, .5))});
  s += G(token(0, 0, '1983', true, P(t, K.y1983, .5)), {x: 1500, y: 620});
  s += G(token(0, 0, '1993', true, P(t, K.y1983 + .5, .5)), {x: 1640, y: 620});
  s += T(1440, 700, 'the Social Security lines', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.y1983, .5))});
  s += T(1440, 740, 'have never changed', {size: 24, fill: C.block, weight: 900, op: ease(P(t, K.neverchanged, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.married, K.runit2 - .3, 'Sources: IRS Rev. Proc. 2026-35 (2027 standard deduction, §63(f) additional amounts, brackets); IRS: senior deduction $6,000, 2025–2028; SSA OACT: §86 thresholds from the 1983 and 1993 laws');
// the run
scene(K.runit2 - .2, K.offset - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(700, 500, 1000, '#FFD27A', .12, {squash: .6});
  s += kicker(200, 130, 'Run it · same IRA withdrawal · two checks, then one', ease(P(t, K.runit2, .4)));
  const A = [['IRA withdrawals', '$36,000', ease(P(t, K.cpl, .45))], ['taxable Social Security · over the $44,000 line', '$20,620', ease(P(t, K.v20620, .45))], ['income', '$56,620', ease(P(t, K.v56620, .45))], ['minus deductions', '− $48,600', ease(P(t, K.sub48600, .45)), '#1E6B4E'], ['taxable income · all at 10%', '$8,020', ease(P(t, K.v8020, .45))]];
  s += shadow(520, 700, 300, 18, .5 * ease(P(t, K.cpl, .5)));
  s += G(ledger('THE COUPLE · MARRIED FILING JOINTLY', A, ['FEDERAL TAX', fm(countTo(t, K.v802, 802, .8)), ease(P(t, K.v802, .5)), '#1E6B4E'], {w: 600}), {x: 200, y: 200, r: -1.2, op: ease(P(t, K.cpl, .5))});
  const B = [['IRA withdrawals', '$36,000', ease(P(t, K.survivor, .45))], ['taxable Social Security · over the $34,000 line', '$20,480', ease(P(t, K.v20480, .45))], ['income', '$56,480', ease(P(t, K.v56480, .45))], ['minus deductions', '− $24,700', ease(P(t, K.sub24700, .45)), C.block], ['taxable income · most of it at 12%', '$31,780', ease(P(t, K.v31780, .45))]];
  s += shadow(1300, 700, 300, 18, .5 * ease(P(t, K.survivor, .5)));
  s += G(ledger('THE SURVIVOR · SINGLE', B, ['FEDERAL TAX', fm(countTo(t, K.v3558, 3558, .8)), ease(P(t, K.v3558, .5)), C.block], {w: 600}), {x: 960, y: 200, r: 1.2, op: ease(P(t, K.survivor, .5))});
  s += T(960, 760, 'she lost $16,800 of income · her tax bill went up $2,756', {size: 28, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, K.lost, .5)) * (1 - ease(P(t, K.together, .4)))});
  s += stamp(1260, 540, '× 4.4', ease(P(t, K.fourx2, .6)) * (1 - ease(P(t, K.together, .4))), {fill: C.block, size: 70, w: 260, r: -8});
  // bottom lines
  const tg = ease(P(t, K.together, .5));
  s += G(R(0, 0, 1520, 150, {fill: '#1B2A48', rx: 16}), {x: 200, y: 800, op: tg});
  s += T(240, 860, 'KEPT AFTER FEDERAL TAX', {size: 18, ls: 4, fill: C.cream, weight: 900, op: tg});
  s += T(240, 920, 'the couple', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.v85598, .5))}) + T(640, 925, fm(countTo(t, K.v85598, 85598, .8)), {font: 'anton', size: 60, fill: '#7CD9A5', anchor: 'end', op: ease(P(t, K.v85598, .3))});
  s += T(760, 920, 'the survivor', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.v66042, .5))}) + T(1180, 925, fm(countTo(t, K.v66042, 66042, .8)), {font: 'anton', size: 60, fill: '#E0912E', anchor: 'end', op: ease(P(t, K.v66042, .3))});
  const v = countTo(t, K.v19556b, 19556, 1.0);
  if (v > 0) s += T(1680, 925, '− ' + fm(v), {font: 'anton', size: 72, fill: C.gold, anchor: 'end', op: P(t, K.v19556b, .2)});
  s += T(1680, 860, 'A YEAR · SAME HOUSE · SAME BILLS', {size: 18, ls: 4, fill: C.gold, anchor: 'end', weight: 900, op: ease(P(t, K.samehouse, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.cpl, K.offset - .3, 'Computed: IRC §86 (50%/85% of benefits over $32,000/$44,000 joint, $25,000/$34,000 single); 2027 deductions and brackets, Rev. Proc. 2026-35; federal tax only');
// the offset
S17('offset', 's3', (lt, t) => {
  let s = kicker(200, 170, 'One honest offset', ease(P(t, K.offset, .4)));
  const k = ease(P(t, K.onepremium, .6));
  for (let i = 0; i < 2; i++) s += G(R(0, 0, 120, 76, {fill: C.navy, rx: 8}) + R(0, 0, 120, 18, {fill: '#C8102E', rx: 8}) + R(0, 10, 120, 8, {fill: '#C8102E'}) + R(0, 58, 120, 18, {fill: '#1F5FA8', rx: 8}) + R(0, 58, 120, 8, {fill: '#1F5FA8'}) + T(60, 46, 'MEDICARE', {size: 14, ls: 2, fill: C.cream, anchor: 'middle', weight: 900}) + (i ? `<path d="M10 10 L110 66 M110 10 L10 66" stroke="#E0452E" stroke-width="8" stroke-linecap="round" opacity="${ease(P(t, K.onepremium + .6, .5))}"/>` : ''), {x: 200 + i * 160, y: 260, r: i ? 5 : -4, op: k});
  s += T(560, 310, 'one Part B premium now, not two', {size: 36, fill: C.cream, weight: 900, op: k});
  s += T(200, 480, '$209.40 × 12 =', {size: 40, fill: C.cream, weight: 800, op: ease(P(t, K.v2513, .5))});
  s += T(520, 500, fm(countTo(t, K.v2513, 2513, .9)), {font: 'anton', size: 120, fill: '#7CD9A5', op: P(t, K.v2513, .2)});
  s += T(900, 480, 'a year back · 2027 rate', {size: 28, fill: C.cream, weight: 800, op: ease(P(t, K.v2513 + .9, .5))});
  s += G(pill(0, 0, 'it softens it · it doesn’t close it', {size: 30, fill: C.block, ink: C.cream}), {x: 200, y: 640, op: ease(P(t, K.softens, .5))});
  s += T(200, 800, '$19,556 − $2,513 = still $17,043 a year less, before state tax', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.softens + 1.2, .5))});
  return s;
});
source(K.onepremium, K.s3 - .3, 'Source: CMS, 2027 standard Part B premium $209.40 (Federal Register, Nov 19, 2026)');

// ================= 3 · THE FINE PRINT =================
S17('s3', 'twolines', (lt, t) => sectionCard(t, K.s3, 'Three', ['The fine print']));
scene(K.twolines - .2, K.check - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 540, 1000, '#FFD27A', .10, {squash: .6});
  s += kicker(200, 130, 'Two lines that decide whether it gets worse', ease(P(t, K.twolines, .4)));
  // line one: the IRA rolls over, withdrawals climb the single stairs
  const k1 = ease(P(t, K.first, .5)), ro = ease(P(t, K.rollover, .9));
  s += T(200, 230, '1 · the IRA doesn’t go away', {size: 32, fill: C.gold, weight: 900, op: k1});
  s += G(jar({k: k1, fill: 1}), {x: lerp(200, 420, ro), y: 600, s: .62});
  s += T(240, 640, 'HIS', {size: 18, ls: 4, fill: C.cream, weight: 900, op: k1 * (1 - ro)});
  s += T(460, 640, 'HERS · rolled over', {size: 18, ls: 3, fill: C.gold, weight: 900, op: ro});
  s += G(stairs([['10%', 150, 'to $12,800'], ['12%', 150, 'to $52,025'], ['22%', 150, 'to $109,125'], ['24%', 150, '']], P(t, K.rmd, 1.6), {sh: 60}), {x: 200, y: 900});
  s += T(200, 940, 'single brackets · the required withdrawals climb them twice as fast', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.twiceasfast, .5))});
  s += T(200, 975, 'required from age 73 · based on her age now', {size: 20, fill: C.dim, weight: 800, op: ease(P(t, K.rmd, .5))});
  // line two: IRMAA line halves
  const k2 = ease(P(t, K.second, .5));
  s += T(1000, 230, '2 · the Medicare surcharge line is cut in half', {size: 32, fill: C.gold, weight: 900, op: k2});
  const bar = (x, y, w, lab, val, k, col) => k <= 0 ? '' : G(R(0, 0, w * ease(k), 54, {fill: col, rx: 8}) + T(14, 36, lab, {size: 18, ls: 2, fill: C.cream, weight: 900}) + T(w * ease(k) + 20, 36, val, {font: 'anton', size: 34, fill: col}), {x, y, op: ease(k)});
  s += bar(1000, 300, 560, 'COUPLE · first surcharge line', '$224,000', P(t, K.v224k, .8), '#3A4660');
  s += bar(1000, 400, 280, 'ONE PERSON', '$112,000', P(t, K.v112k, .8), C.block);
  s += T(1000, 540, 'a survivor with a large IRA can cross a line', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.cross, .5))});
  s += T(1000, 580, 'the couple never got near', {size: 24, fill: C.block, weight: 900, op: ease(P(t, K.cross + .8, .5))});
  s += T(1000, 660, '2027 Part B: $209.40 under the line · $293.10 one dollar over', {size: 20, fill: C.dim, weight: 800, op: ease(P(t, K.cross + 1.4, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.first, K.check - .3, 'Sources: IRS (spousal rollover; RMDs from age 73); CMS 2027 IRMAA first line $224,000 joint / $112,000 single; 2027 single brackets, Rev. Proc. 2026-35');
S17('check', 'pattern', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check, .4)));
  const ck = ease(P(t, K.check, .6));
  s += shadow(520, 760, 300, 18, .45 * ck);
  s += G(benefitCheck({who: 'THE SMALLER CHECK', amount: '', label: 'the one that stops', cross: P(t, K.crossout, .8)}), {x: 200, y: 260, r: -2, op: ease(P(t, K.findsmaller, .5))});
  s += listAt(t, null, [[K.findsmaller, 'Last year’s return · find the smaller Social Security check'], [K.redo, 'Redo it in the single column: $16,600 · single brackets · the $25,000 line'], [K.gap, 'The gap between the two bottom lines is your number']], {y: 300, size: 28, gap: 130, x: 760, numbered: true});
  s += G(pill(0, 0, 'a fee-only fiduciary or a CPA can run it with your state tax on top', {size: 24, fill: C.cream}), {x: 760, y: 740, op: ease(P(t, K.fiduciary, .5))});
  s += T(760, 860, 'and show what moving money between the two columns, while you’re both here, would do', {size: 24, fill: C.gold, weight: 800, op: ease(P(t, K.fiduciary + 2.5, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.pattern - .2, K.subscribe - .2, (lt, t) => {
  let s = stageBg();
  const pk = ease(P(t, K.pattern, .5)), tk = ease(P(t, K.treats, .5)), wk = ease(P(t, K.werent, .5));
  s += kicker(200, 130, 'The pattern', pk);
  s += G(house(pk, {lit: .25, lit2: 0}), {x: 1300, y: 640, s: .8});
  s += redLine(120, 1800, 760, tk, {glow: 1});
  s += shadow(470, 650, 230, 16, .45 * pk);
  s += G(benefitCheck({who: 'ONE CHECK', amount: '$2,800'}), {x: 250, y: 400, r: -2, op: pk});
  s += T(200, 330, 'one check stops', {size: 40, fill: C.cream, weight: 900, op: pk});
  s += T(760, 330, 'the tax code treats the survivor as if the bills were cut in half too', {size: 28, fill: C.gold, weight: 800, op: tk});
  s += stamp(1150, 520, 'THEY WEREN’T', ease(P(t, K.werent, .6)), {fill: C.block, size: 60, w: 520, r: -5});
  s += T(200, 900, 'this week: find the smaller check on last year’s return · cross it out · redo the bottom line in the single column', {size: 24, fill: C.cream, weight: 800, op: pk});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR17, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 420, 900, '#FFD27A', .12, {squash: .7});
  s += `<g transform="translate(960 540) scale(1.04) translate(-960 -560)">${Blur(stageBg() + redLine(120, 1800, 760, 1), 6, .4)}</g>`;
  s += R(0, 0, 1920, 1080, {fill: '#071328', op: .55});
  const su = ease(P(t, K.cadence, .5)) * (1 - ease(P(t, K.tagline - .6, .5)));
  s += T(960, 300, 'New numbers every Tuesday and Friday.', {size: 54, anchor: 'middle', weight: 900, op: su});
  s += T(960, 390, 'Subscribe, so the next one finds you.', {size: 44, anchor: 'middle', weight: 700, fill: C.gold, op: su * ease(P(t, K.subscribe, .4))});
  s += T(960, 300, 'Will your money last', {size: 96, anchor: 'middle', weight: 900, op: ease(P(t, K.tagline - .3, .6))});
  s += T(960, 420, 'as long as you do?', {size: 96, anchor: 'middle', weight: 900, fill: C.gold, op: ease(P(t, K.tagline + .4, .6))});
  return s;
});

// ================= POLISH =================
kinetic(K.fourx2, null, {n: 6, y: 64, size: 52, gold: ['four', 'times'], hold: .9});
hero(K.v19556, K.same - .3, {cx: 640, cy: 330, s1: 1.05, r: 600});
hero(K.v16800, K.twomore - .3, {cx: 520, cy: 820, s1: 1.04, r: 520});
hero(K.v19556b, K.offset - .4, {cx: 1200, cy: 900, s1: 1.04, r: 560});
chapters([['The check', K.s1], ['The tax column', K.s2], ['The fine print', K.s3]], K.premise, K.pattern - .3,
  {hide: [[K.couple, K.s2], [K.yeardies, K.offset], [K.twolines, K.check]]});
window.SWELLS = [K.v19556, K.v16800, K.v3558, K.v19556b, K.pattern, K.tagline];
window.DIP = [K.v19556b, K.v19556b + 4.0];
