// Episode 14 — Medicare IRMAA 2027: the $1 that costs a couple $2,378 (Run the Number).
// Times from K (ep14/cues.js). Worlds: a dark stage with a painted red line and a gold coin; a Social Security pay stub
// with a punched-out line; a six-step staircase (the IRMAA tiers); a two-year mirror (2027 notice ↔ 2025 Form 1040);
// an adding-machine ledger and receipts; year tokens; the SSA-44 card. No people, no firms, no faces.
function cam(lt, len, inner, o = {}) {
  const k = easeIO(clamp(lt / Math.max(len, 1)));
  const s = lerp(o.s0 ?? 1.0, o.s1 ?? 1.035, k), cx = o.cx ?? 960, cy = o.cy ?? 540;
  return `<g transform="translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})">${inner}</g>`;
}
function pill(x, y, text, o = {}) {
  const w = o.w || (text.length * (o.size || 30) * 0.56 + 48), h = (o.size || 30) * 1.7;
  return R(x, y, w, h, {fill: o.fill || C.cream, rx: h / 2, op: o.op ?? 1}) +
    T(x + w / 2, y + h * 0.66, text, {size: o.size || 30, fill: o.ink || C.ink, anchor: 'middle', weight: 800, op: o.op ?? 1});
}
function grade(k) { return k <= 0 ? '' : `<rect width="1920" height="1080" fill="#0B1A33" opacity="${(.35 * k).toFixed(3)}" style="mix-blend-mode:multiply"/>`; }
function shadow(cx, cy, rx, ry, op = .4) { return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#020712" opacity="${op}"/>`; }
function wallBg(col = '#0A1730') { return R(0, 0, 1920, 1080, {fill: col}); }
function stamp(x, y, text, k, o = {}) {
  if (k <= 0) return '';
  const s = lerp(1.6, 1, back(k)), col = o.fill || C.block, w = o.w || text.length * 26 + 60;
  return G(R(-w / 2, -40, w, 80, {fill: 'none', stroke: col, sw: 8, rx: 10}) + T(0, 16, text, {font: 'anton', size: o.size || 46, fill: col, anchor: 'middle', ls: 3}), {x, y, s, r: o.r ?? -8, op: clamp(k * 2)});
}
const fm = v => '$' + Math.round(v).toLocaleString('en-US');
const fm2 = v => '$' + v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
function countTo(t, t0, v, dur = 1.2) { return v * ease(P(t, t0, dur)); }
const kt = c => typeof c === 'number' ? c : K[c];
function S14(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }
function cap2(t, t0, t1, a, b, col = C.cream, x = 200, y = 250) { const op = ease(P(t, t0, .5)) * (t1 == null ? 1 : 1 - ease(P(t, t1, .4))); return T(x, y, a, {size: 30, fill: col, weight: 800, op}) + (b ? T(x, y + 46, b, {size: 30, fill: col, weight: 800, op}) : ''); }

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
function coin(x, y, r, o = {}) {
  const tilt = o.tilt || 0; // 0 upright edge-on circle, 1 lying flat (ellipse)
  const ry = r * lerp(1, .22, tilt);
  let s = shadow(x, y + r * lerp(1, .35, tilt), r * .9, r * .18, .5);
  s += `<ellipse cx="${x + 6}" cy="${y}" rx="${r}" ry="${ry}" fill="#9A7A1E"/>`;
  s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="#E2B64A"/>`;
  s += `<ellipse cx="${x}" cy="${y}" rx="${r * .78}" ry="${ry * .78}" fill="none" stroke="#B8902E" stroke-width="4"/>`;
  s += `<ellipse cx="${x - r * .3}" cy="${y - ry * .3}" rx="${r * .35}" ry="${ry * .25}" fill="#FBF6EA" opacity=".35"/>`;
  if (o.label) s += T(x, y + 12, o.label, {font: 'anton', size: r * .7, fill: '#7A5C12', anchor: 'middle'});
  return s;
}
// Social Security pay stub, 760 wide. o: benefit, cola (k), partb (k), net (k), punch (k)
function paystub(o = {}) {
  const W0 = 760;
  let s = R(0, 0, W0, 470, {fill: C.cream, rx: 10});
  s += R(0, 0, W0, 64, {fill: C.navy, rx: 10}) + R(0, 40, W0, 24, {fill: C.navy});
  s += T(28, 42, 'SOCIAL SECURITY · BENEFIT STATEMENT · JANUARY 2027', {size: 18, ls: 3, fill: C.gold, weight: 900});
  const row = (y, l, v, k, col, strike) => { if (k <= 0) return ''; let r = T(28, y, l, {size: 28, fill: C.ink, weight: 700, op: k}) + T(W0 - 28, y + 2, v, {font: 'anton', size: 36, fill: col || C.ink, anchor: 'end', op: k}); return r; };
  s += row(126, 'Monthly benefit', fm2(o.benefit), 1);
  s += row(188, 'Cost-of-living adjustment · 3.6%', '+ ' + fm2(o.benefit * .036), o.cola ?? 0, '#1E6B4E');
  // Part B line, punched out
  const pk = o.punch ?? 0;
  if ((o.partb ?? 0) > 0) {
    s += row(250, 'Medicare Part B premium', '− ' + fm2(209.40), o.partb, C.block);
    if (pk > 0) { s += R(20, 218, (W0 - 40) * ease(pk), 54, {fill: '#1C2432', rx: 6}); for (let x = 36; x < 36 + (W0 - 72) * ease(pk); x += 28) s += `<circle cx="${x}" cy="${245}" r="4" fill="${C.cream}" opacity=".5"/>`; s += T(W0 / 2, 254, 'TAKEN OFF THE TOP · was $202.90, now $209.40, +$6.50', {size: 20, fill: C.cream, anchor: 'middle', weight: 900, op: ease(pk)}); }
  }
  s += R(28, 300, W0 - 56, 4, {fill: C.ink, op: o.net ?? 0});
  s += row(360, 'Net raise this January', '+ ' + fm2(o.benefit * .036 - 6.50), o.net ?? 0, '#1E6B4E');
  if ((o.net ?? 0) > 0) s += T(28, 420, 'the raise is ' + fm2(o.benefit * .036) + '; the premium takes ' + fm2(6.50) + ' of it', {size: 22, fill: C.dim, weight: 700, op: o.net});
  return s;
}
// coin chips: n coins, `taken` of them red
function chips(n, taken, k) {
  let s = '';
  for (let i = 0; i < n; i++) { const ck = ease(P(k, i * .05, .3)); const red = i >= n - taken; s += G(`<circle r="26" fill="${red ? C.block : '#E2B64A'}"/><circle r="18" fill="none" stroke="${red ? '#8E2A1C' : '#B8902E'}" stroke-width="3"/>`, {x: i * 64, y: 0, s: ck, op: ck}); }
  return s;
}
// IRMAA staircase: 6 steps; thresholds (risers) and per-person premium (treads)
const TIERS = [[224000, 209.40], [282000, 293.10], [354000, 418.80], [424000, 544.40], [750000, 670.00], [null, 711.80]];
function staircase(o = {}) {
  const half = o.half ? .5 : 1, sw = o.sw || 250, sh = o.sh || 82, built = o.built ?? 1, labels = o.labels || 6, scale = o.scale ?? 1;
  let s = '';
  for (let i = 0; i < 6; i++) {
    const k = ease(P(built, i * .12, .35)); if (k <= 0) continue;
    const x = i * sw, h = (i + 1) * sh;
    s += G(R(x, -h, sw - 6, h, {fill: i === 0 ? '#2B3447' : '#3A4660', rx: 6}) + R(x, -h, sw - 6, 10, {fill: C.cream, op: .35}), {y: 60 * (1 - k), op: k});
    // tread label: per-person premium
    s += T(x + (sw - 6) / 2, -h + 42, fm2(TIERS[i][1]), {font: 'anton', size: 30, fill: i === 0 ? C.cream : '#E0912E', anchor: 'middle', op: k});
    s += T(x + (sw - 6) / 2, -h + 66, 'per person / mo', {size: 14, ls: 2, fill: C.cream, anchor: 'middle', weight: 800, op: .7 * k});
    // riser label: threshold to climb to this step
    if (i < labels && TIERS[i][0]) { const thr = TIERS[i][0] * half; s += G(R(-66, -14, 132, 28, {fill: C.block, rx: 6}) + T(0, 7, fm(thr), {size: 18, fill: C.cream, anchor: 'middle', weight: 900}) + R(-2, -30, 4, 16, {fill: C.block}), {x: x + sw - 6, y: 24, op: k}); }
  }
  return G(s, {s: scale});
}
// the couple's two Medicare cards
function cards(x, y, o = {}) {
  let s = '';
  for (let i = 0; i < 2; i++) s += G(R(0, 0, 120, 76, {fill: o.fill || C.navy, rx: 8}) + R(0, 0, 120, 18, {fill: '#C8102E', rx: 8}) + R(0, 10, 120, 8, {fill: '#C8102E'}) + R(0, 58, 120, 18, {fill: '#1F5FA8', rx: 8}) + R(0, 58, 120, 8, {fill: '#1F5FA8'}) + T(60, 46, 'MEDICARE', {size: 14, ls: 2, fill: C.cream, anchor: 'middle', weight: 900}), {x: x + i * 70, y: y - i * 10, r: i ? 6 : -4});
  if (o.label) s += T(x + 95, y - 18, o.label, {size: 20, fill: o.col || C.cream, anchor: 'middle', weight: 900});
  return G(s, {op: o.op ?? 1});
}
// Form 1040 with lines 2a and 11
function form1040(o = {}) {
  let s = R(0, 0, 760, 520, {fill: C.cream, rx: 8}) + T(36, 56, 'Form 1040 · 2025 · U.S. Individual Income Tax Return', {size: 22, fill: C.ink, weight: 900});
  [['1a', 'Wages'], ['2a', 'Tax-exempt interest'], ['4b', 'IRA distributions, taxable'], ['6b', 'Social Security, taxable'], ['11', 'Adjusted gross income']].forEach(([n, l], i) => {
    const y = 116 + i * 62, hl = (n === '11' ? (o.l11 ?? 0) : n === '2a' ? (o.l2a ?? 0) : 0);
    if (hl > 0) s += R(22, y - 34, 716, 52, {fill: C.gold, rx: 8, op: hl});
    s += T(36, y, n, {font: 'anton', size: 28, fill: C.ink}) + T(100, y, l, {size: 24, fill: C.ink, weight: hl > 0 ? 900 : 700}) + R(520, y - 20, 200, 30, {fill: 'none', stroke: '#9FB0D0', sw: 2});
    if (n === '11' && o.v11) s += T(712, y + 2, o.v11, {font: 'anton', size: 26, fill: C.ink, anchor: 'end'});
    if (n === '2a' && o.v2a) s += T(712, y + 2, o.v2a, {font: 'anton', size: 26, fill: C.ink, anchor: 'end'});
  });
  if (o.sum) s += T(380, 470, 'line 11 + line 2a = modified AGI', {size: 24, fill: C.block, anchor: 'middle', weight: 900, op: o.sum});
  return s;
}
// 2027 premium notice (the envelope that arrives)
function notice(o = {}) {
  let s = R(0, 0, 560, 400, {fill: C.cream, rx: 8}) + R(0, 0, 560, 56, {fill: '#1F5FA8', rx: 8}) + R(0, 36, 560, 20, {fill: '#1F5FA8'});
  s += T(24, 38, 'YOUR 2027 MEDICARE PART B PREMIUM', {size: 18, ls: 3, fill: C.cream, weight: 900});
  s += T(24, 120, 'Standard premium', {size: 24, fill: C.ink, weight: 700}) + T(536, 122, '$209.40', {font: 'anton', size: 32, fill: C.ink, anchor: 'end'});
  s += T(24, 180, 'Income-related adjustment', {size: 24, fill: C.ink, weight: 700}) + T(536, 182, o.irmaa || '$0.00', {font: 'anton', size: 32, fill: o.irmaa ? C.block : C.ink, anchor: 'end'});
  s += R(24, 210, 512, 3, {fill: C.ink});
  s += T(24, 262, 'Monthly premium', {size: 24, fill: C.ink, weight: 900}) + T(536, 266, o.total || '$209.40', {font: 'anton', size: 44, fill: o.irmaa ? C.block : C.ink, anchor: 'end'});
  s += T(24, 340, 'Based on your 2025 federal tax return', {size: 22, fill: C.dim, weight: 800, op: o.based ?? 1});
  return s;
}
// adding-machine ledger: lines [[label, value, k, col]], total [label, value, k, col]
function ledger(title, lines, total, o = {}) {
  const w = o.w || 560, lh = 58, h = 110 + lines.length * lh + (total ? 150 : 30);
  let s = R(0, 0, w, h, {fill: C.cream, rx: 4}) + `<path d="M0 ${h} ${Array.from({length: Math.floor(w / 20)}, (_, i) => `L${i * 20 + 10} ${h - 10} L${i * 20 + 20} ${h}`).join(' ')}" fill="${C.cream}"/>`;
  s += T(w / 2, 56, title, {size: 20, ls: 4, fill: C.dim, anchor: 'middle', weight: 900});
  lines.forEach(([l, v, k, col], i) => { const y = 112 + i * lh; if (k > 0) s += T(30, y, l, {size: 22, fill: C.ink, weight: 700, op: k}) + T(w - 30, y + 2, v, {font: 'anton', size: 34, fill: col || C.ink, anchor: 'end', op: k}); });
  if (total && total[2] > 0) { const y = 112 + lines.length * lh + 16; s += R(30, y, (w - 60) * total[2], 4, {fill: C.ink}); s += T(30, y + 50, total[0], {size: 20, ls: 3, fill: C.dim, weight: 900, op: total[2]}) + T(w - 30, y + 110, total[1], {font: 'anton', size: 64, fill: total[3] || C.ink, anchor: 'end', op: total[2]}); }
  return s;
}
function token(x, y, year, lit, k) {
  if (k <= 0) return '';
  return G(`<circle r="56" fill="${lit ? C.block : '#2B3447'}"/><circle r="44" fill="none" stroke="${lit ? '#FBF6EA' : '#4A5A78'}" stroke-width="3" opacity=".7"/>` + T(0, 12, year, {font: 'anton', size: 34, fill: C.cream, anchor: 'middle'}), {x, y, s: lerp(1.3, 1, back(k)), op: clamp(k * 2)});
}
function ssaCard(k) {
  if (k <= 0) return '';
  let s = R(0, 0, 620, 360, {fill: C.cream, rx: 8}) + T(28, 54, 'Form SSA-44', {font: 'anton', size: 40, fill: C.ink}) + T(28, 92, 'Income-Related Monthly Adjustment Amount · Life-Changing Event', {size: 16, fill: C.dim, weight: 800});
  ['Work stoppage (retirement)', 'Death of a spouse', 'Divorce or annulment', 'Loss of a pension', 'Loss of income-producing property'].forEach((l, i) => s += R(32, 124 + i * 42, 22, 22, {fill: 'none', stroke: C.ink, sw: 2, rx: 4}) + T(68, 142 + i * 42, l, {size: 22, fill: C.ink, weight: 700}));
  s += T(590, 340, '2 pages', {size: 22, fill: C.block, anchor: 'end', weight: 900});
  return G(s, {op: ease(k)});
}

// ================= COLD OPEN (dry) =================
function coldOpen(t) {
  let s = stageBg();
  const up = ease(P(t, 0, .8));
  s += redLine(120, 1800, 760, ease(P(t, 0, 1.2)), {glow: .6 + .8 * ease(P(t, K.crosses, .6))});
  // the coin rolls from the left to the line and tips over it on "one extra dollar"
  const roll = ease(P(t, K.onedollar - 1.0, 1.6)), tip = ease(P(t, K.onedollar + .6, .7));
  const cx = lerp(300, 1180, roll), cy = 760 - 90 + 20 * tip;
  s += coin(cx + 40 * tip, cy + 40 * tip, 90, {tilt: tip, label: '$1'});
  const v = countTo(t, K.open + .05, 2378, 1.2);
  if (v > 0) s += T(640, 330, fm(v), {font: 'anton', size: 210, fill: C.gold, anchor: 'middle', op: P(t, K.open, .2)});
  s += T(640, 400, 'in Medicare premiums for 2027, for one extra dollar of income', {size: 32, fill: C.cream, anchor: 'middle', weight: 800, op: ease(P(t, K.onedollar, .5))});
  const nk = ease(P(t, K.nottax, .5)), ik = ease(P(t, K.income, .5));
  s += T(520, 500, 'one dollar of tax', {font: 'anton', size: 56, fill: '#8A95A8', anchor: 'middle', op: nk}) + R(300, 482, 440 * nk, 8, {fill: C.block, op: nk});
  s += T(1120, 500, 'one dollar of income', {font: 'anton', size: 56, fill: C.cream, anchor: 'middle', op: ik});
  s += G(pill(0, 0, 'the line Medicare published Nov 17, 2026', {size: 26, fill: C.block, ink: C.cream}), {x: 1180, y: 800, op: ease(P(t, K.crosses, .5))});
  s += grade(.25) + dim(.3, {inner: .3});
  s += R(0, 0, 1920, 1080, {fill: '#040B18', op: 1 - up});
  s += R(0, 0, 1920, 1080, {fill: '#040B18', op: ease(P(t, K.crosses + 2.4, .4))});
  return s;
}
scene(0, K.premise - .25, (lt, t) => coldOpen(t), .01);
source(K.onedollar, K.crosses + 2.0, 'Computed: CMS 2027 Part B and Part D income-related adjustments, first tier, married filing jointly ($83.70 + $15.40) × 2 × 12');

// ================= PREMISE =================
S14('premise', 's1', (lt, t) => {
  let s = kicker(200, 230, 'Run the Number · the new Part B numbers', ease(P(t, K.premise, .4)));
  s += T(200, 300, 'CMS published the 2027 figures on November 17', {size: 28, fill: C.cream, weight: 800, op: ease(P(t, K.released, .5))});
  s += listAt(t, null, [[K.p1, 'What the premium takes out of your January raise'], [K.p2, 'Where the six income lines sit'], [K.p3, 'Which year’s tax return decides it']], {numbered: true, y: 400, size: 46, gap: 115, x: 200});
  s += T(960, 960, 'Educational only. Not financial, tax or legal advice.', {size: 34, anchor: 'middle', fill: C.cream, op: .85 * ease(P(t, K.disclaimer - .3, .4)) * (1 - ease(P(t, K.disclaimer + 5, .4)))});
  return s;
});

// ================= 1 · THE PREMIUM =================
S14('s1', 'v20940', (lt, t) => sectionCard(t, K.s1, 'One', ['The premium']));
S14('v20940', 'raise', (lt, t) => {
  let s = kicker(200, 170, '2027 Part B · official', ease(P(t, K.v20940, .4)));
  const big = (x, y, v, l, k, col) => k <= 0 ? '' : G(R(0, 0, 500, 300, {fill: '#1B2A48', rx: 18}) + T(250, 130, v, {font: 'anton', size: 96, fill: col || C.gold, anchor: 'middle'}) + T(250, 200, l, {size: 24, fill: C.cream, anchor: 'middle', weight: 800}) + (k > .99 ? '' : ''), {x, y: y - 30 * (1 - ease(k)), op: ease(k)});
  s += big(200, 260, '$209.40', 'standard Part B premium · per month', P(t, K.v20940, .5));
  s += G(pill(0, 0, '+$6.50 · 3.2% · was $202.90', {size: 26, fill: C.block, ink: C.cream}), {x: 230, y: 585, op: ease(P(t, K.v650, .5))});
  s += big(760, 260, '$292', 'Part B deductible · was $283', P(t, K.v292, .5), C.cream);
  s += big(1320, 260, '$1,776', 'Part A hospital deductible · was $1,736', P(t, K.v1776, .5), C.cream);
  s += T(200, 760, 'Source: CMS, Medicare Part B premium rates and deductible for 2027 (Federal Register, Nov 19, 2026); Part A notice', {size: 22, fill: C.dim, weight: 700, op: ease(P(t, K.v1776 + .6, .5))});
  return s;
});
// set piece: the pay stub
scene(K.raise - .2, K.s2 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(700, 520, 1000, '#FFD27A', .12, {squash: .7});
  s += kicker(200, 130, 'Now the raise · January 2027', ease(P(t, K.raise, .4)));
  const bk = ease(P(t, K.raise, .6));
  const sk2 = ease(P(t, K.v1500, .6)); // second stub slides in, first slides left
  s += shadow(580 - 200 * sk2, 690, 380, 20, .45 * bk);
  s += G(paystub({benefit: 2083, cola: ease(P(t, K.cola, .5)), partb: ease(P(t, K.offtop, .5)), punch: P(t, K.sixfifty_out, .8), net: ease(P(t, K.in_out, .5))}), {x: 200 - 80 * sk2, y: 210, s: lerp(1, .82, sk2), op: bk});
  s += G(paystub({benefit: 1500, cola: 1, partb: 1, punch: 1, net: 1}), {x: 860, y: 260, s: .82, op: sk2});
  // chips: 11 coins, one red
  s += G(chips(11, 1, P(t, K.onein11, 1.0)), {x: 226, y: 770});
  s += T(200, 830, 'the premium takes about one dollar in eleven of the raise', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.onein11 + .8, .5))});
  s += G(chips(8, 1, P(t, K.onein8, .9)), {x: 1086, y: 770});
  s += T(1060, 830, 'on a $1,500 check: one in eight', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.onein8 + .6, .5))});
  s += T(1060, 870, 'smaller check, bigger bite', {size: 30, fill: C.gold, weight: 900, op: ease(P(t, K.smaller, .5))});
  s += T(200, 960, 'ordinary · it happens every January', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.ordinary, .5))});
  s += T(200, 1005, 'the part that isn’t ordinary: the surcharge', {size: 26, fill: C.block, weight: 900, op: ease(P(t, K.surcharge, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.cola, K.s2 - .3, 'Sources: SSA (Oct 14, 2026): 3.6% COLA, “about $75 a month” on the average retirement benefit; CMS: $209.40 vs $202.90. Net raise computed');

// ================= 2 · THE SIX LINES =================
S14('s2', 'irmaa', (lt, t) => sectionCard(t, K.s2, 'Two', ['The six lines']));
scene(K.irmaa - .2, K.s3 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(1000, 760, 1200, '#FFD27A', .10, {squash: .4});
  s += kicker(200, 130, 'IRMAA · the income-related monthly adjustment', ease(P(t, K.irmaa, .4)));
  s += T(200, 190, 'call it the surcharge · six steps · married filing jointly', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.callit, .5)) * (1 - ease(P(t, K.single, .4)))});
  s += T(200, 190, 'single filer: every line cut in half · first line $112,000', {size: 26, fill: C.gold, weight: 900, op: ease(P(t, K.single, .5))});
  const half = t >= K.single, SW = 190, SH = 66;
  const labels = t < K.keepgoing ? 1 : t < K.v282 ? 2 : t < K.v354 ? 3 : t < K.v424 ? 4 : t < K.v750 ? 5 : 6;
  const hk = ease(P(t, K.single, .8));
  s += G(staircase({built: P(t, K.sixsteps, 2.0), labels: Math.max(labels, half ? 6 : 0), half, sw: SW, sh: SH}), {x: 200, y: 940});
  const ov = ease(P(t, K.over, .8)), tp = ease(P(t, K.top, .9));
  const stepX = i => 200 + i * SW + 20, stepY = i => 940 - (i + 1) * SH - 90;
  let cx = lerp(20, stepX(0), ov), cy = lerp(940 - 120, stepY(0), ov);
  if (tp > 0) { cx = lerp(stepX(0), stepX(5), tp); cy = lerp(stepY(0), stepY(5), tp); }
  const lab = t < K.over ? '$209.40 each' : t < K.top ? '$293.10 each' : '$711.80 each';
  if (t >= K.couple_line) s += cards(cx, cy, {label: lab, col: t < K.over ? C.cream : '#E0912E', op: 1 - hk});
  s += cap2(t, K.v224, K.over, 'first line: $224,000 of income', 'under it, $209.40 each');
  s += cap2(t, K.over, K.keepgoing, 'one dollar over: $293.10 each', '+$83.70 a month, each', '#E0912E');
  s += T(200, 350, '+ Part D surcharge $15.40 each', {size: 28, fill: '#E0912E', weight: 800, op: ease(P(t, K.partd, .5)) * (1 - ease(P(t, K.keepgoing, .4)))});
  s += T(200, 396, '× 2 people × 12 months', {size: 28, fill: C.cream, weight: 800, op: ease(P(t, K.twopeople, .5)) * (1 - ease(P(t, K.keepgoing, .4)))});
  const v = countTo(t, K.v2378, 2378.40, 1.2);
  if (v > 0 && t < K.keepgoing + .5) s += T(200, 560, fm2(v), {font: 'anton', size: 130, fill: C.gold, op: P(t, K.v2378, .2) * (1 - ease(P(t, K.keepgoing, .4)))});
  s += stamp(1180, 520, 'FOR ONE DOLLAR', ease(P(t, K.forone, .6)) * (1 - ease(P(t, K.keepgoing + .4, .4))), {fill: C.block, size: 44, w: 440});
  s += cap2(t, K.keepgoing, K.top, 'the lines keep going:', '$282,000 · $354,000 · $424,000 · $750,000');
  s += cap2(t, K.top, K.single, 'at the top: $711.80 each, for Part B alone', '$12,058 a year more than the couple under line one', '#E0912E');
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.couple_line, K.s3 - .3, 'Source: CMS, 2027 Medicare Parts A & B premiums and deductibles (Nov 17, 2026); income-related adjustments by modified AGI, 2025 tax year');

// ================= 3 · TWO YEARS BACK =================
S14('s3', 'twoback', (lt, t) => sectionCard(t, K.s3, 'Three', ['Two years back']));
scene(K.twoback - .2, K.couple - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 520, 1000, '#FFD27A', .12, {squash: .6});
  s += kicker(200, 130, 'The two-year mirror', ease(P(t, K.twoback, .4)));
  const nk = ease(P(t, K.twoback, .6)), fk = ease(P(t, K.set2025, .7));
  s += shadow(480, 650, 300, 18, .4 * nk);
  s += G(notice({based: fk}), {x: 200, y: 240, r: -1.5, op: nk});
  // mirror frame + arrow
  s += G(R(-8, -220, 16, 440, {fill: '#8A95A8', rx: 8}) + R(-3, -210, 6, 420, {fill: '#C9CDD3', rx: 3}), {x: 900, y: 460, op: fk});
  s += G(`<path d="M-60 0 L60 0 M30 -22 L60 0 L30 22" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`, {x: 900, y: 460, op: fk});
  s += T(900, 420, '2027 ← 2025', {font: 'anton', size: 40, fill: C.gold, anchor: 'middle', op: fk});
  s += shadow(1400, 790, 340, 20, .4 * fk);
  s += G(form1040({l11: ease(P(t, K.line11, .5)), l2a: ease(P(t, K.line11 + .6, .5)), sum: ease(P(t, K.line11 + 1.2, .5))}), {x: 1000, y: 240, s: .9, r: 1.2, op: fk});
  s += T(200, 760, 'Medicare reads the return from two years back', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, K.twoback + .8, .5))});
  s += T(200, 810, 'modified AGI = adjusted gross income + tax-exempt interest', {size: 28, fill: C.gold, weight: 800, op: ease(P(t, K.magi, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.twoback, K.couple - .3, 'Source: 42 CFR 418.1105 (IRMAA uses the most recent return the IRS provides, usually two years prior); modified AGI = AGI + tax-exempt interest');
// the couple's ledger
scene(K.couple - .2, K.s4 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(700, 500, 1000, '#FFD27A', .12, {squash: .6});
  s += kicker(200, 130, 'The couple · 2025 return · example only', ease(P(t, K.couple, .4)));
  const alt = ease(P(t, K.had, .6));
  const L1 = [['pensions · Social Security · dividends', '$214,000', ease(P(t, K.v214, .45))], ['Roth conversion, December', '+ $20,000', ease(P(t, K.converted, .45)), '#E0912E']];
  s += shadow(480, 600, 260, 18, .5);
  s += G(ledger('MODIFIED AGI · 2025', L1, ['TOTAL', fm(countTo(t, K.v234, 234000, .9)), ease(P(t, K.runit, .5)), C.block], {w: 580}), {x: 200 - 120 * alt, y: 220, r: -1.5, s: lerp(1, .85, alt), op: ease(P(t, K.couple, .5))});
  // under/over gauge
  s += T(200, 760, 'ten thousand under the line', {size: 28, fill: C.cream, weight: 800, op: ease(P(t, K.tenunder, .5)) * (1 - ease(P(t, K.runit, .4)))});
  s += T(200, 760, 'over the first line by $10,000', {size: 28, fill: C.block, weight: 900, op: ease(P(t, K.overby, .5)) * (1 - alt)});
  // the cost receipt
  const rk = ease(P(t, K.sensible, .5));
  s += G(ledger('WHAT THE CONVERSION COST', [['tax · 22% × $20,000', '$4,400', ease(P(t, K.v4400, .45))], ['2027 surcharge · two people', '$2,378.40', ease(P(t, K.arrives, .45)), C.block]], ['TOTAL', fm(countTo(t, K.v6778, 6778, .9)), ease(P(t, K.didntcost, .5)), C.block], {w: 540}), {x: 800, y: 220, r: 1.2, op: rk * (1 - alt)});
  s += stamp(1070, 700, '34%, NOT 22%', ease(P(t, K.v34pct, .6)) * (1 - alt), {fill: C.block, size: 46, w: 420});
  // alternate ledger
  if (alt > 0) {
    s += G(ledger('HAD THEY CONVERTED $10,000', [['pensions · Social Security · dividends', '$214,000', 1], ['Roth conversion, December', '+ $10,000', 1, '#1E6B4E']], ['TOTAL', '$224,000', ease(P(t, K.v224flat, .5)), '#1E6B4E'], {w: 540}), {x: 800, y: 220, r: 1.2, op: alt});
    s += G(pill(0, 0, 'under the line · $2,200 in tax · no surcharge', {size: 26, fill: '#1E6B4E', ink: C.cream}), {x: 800, y: 720, op: ease(P(t, K.nosurcharge, .5))});
    s += T(800, 820, 'the second $10,000 cost $2,378 on top of its own tax', {size: 28, fill: C.block, weight: 900, op: ease(P(t, K.second10, .5))});
  }
  // mini staircase, right, step 1 lit on "overby"
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v214, K.s4 - .3, 'Computed: 22% × $20,000 (2025 joint bracket, Rev. Proc. 2024-40) + 2027 tier-1 surcharge ($83.70 + $15.40) × 2 × 12 = $2,378.40');

// ================= 4 · THE FINE PRINT =================
S14('s4', 'one', (lt, t) => sectionCard(t, K.s4, 'Four', ['The fine print']));
scene(K.one - .2, K.check - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 540, 1000, '#FFD27A', .10, {squash: .6});
  s += kicker(200, 130, 'Three lines of fine print', ease(P(t, K.one, .4)));
  // line one: year tokens
  const k1 = ease(P(t, K.one, .5));
  s += T(200, 250, '1 · it resets every year', {size: 32, fill: C.gold, weight: 900, op: k1});
  ['2025', '2026', '2027', '2028', '2029'].forEach((y, i) => s += token(260 + i * 150, 350, y, y === '2027', P(t, K.oneyear + i * .12, .4)));
  s += T(200, 450, 'one high year → one year of surcharge, two years later', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.notperm, .5))});
  s += T(200, 490, 'Roth conversion · house sale · capital gain · pension lump sum: each one is a year', {size: 22, fill: C.cream, weight: 700, op: ease(P(t, K.each, .5))});
  // line two: risers move
  const k2 = ease(P(t, K.two, .5));
  s += T(200, 600, '2 · the lines move', {size: 32, fill: C.gold, weight: 900, op: k2});
  const riser = (x, lab, val, k, dashed) => k <= 0 ? '' : G(R(0, -90, 200, 90, {fill: dashed ? 'none' : '#3A4660', stroke: dashed ? '#8A95A8' : 'none', sw: 3, rx: 6}) + (dashed ? '' : '') + T(100, -52, val, {font: 'anton', size: dashed ? 22 : 30, fill: dashed ? '#8A95A8' : C.cream, anchor: 'middle'}) + T(100, -18, lab, {size: 16, ls: 3, fill: C.cream, anchor: 'middle', weight: 900, op: .8}), {x, y: 740, op: ease(k)});
  s += riser(200, '2026 · FIRST LINE', '$218,000', P(t, K.v218, .5));
  s += riser(430, '2027 · FIRST LINE', '$224,000', P(t, K.v224b, .5));
  s += riser(660, '2028 · JUDGES 2026', 'not published', P(t, K.notpub, .5), true);
  s += T(900, 700, 'leave room', {font: 'anton', size: 40, fill: C.gold, op: ease(P(t, K.leaveroom, .5))});
  // line three: SSA-44
  const k3 = ease(P(t, K.three, .5));
  s += T(1100, 250, '3 · there’s an appeal', {size: 32, fill: C.gold, weight: 900, op: k3});
  s += shadow(1410, 650, 300, 16, .4 * ease(P(t, K.lifechange, .5)));
  s += G(ssaCard(P(t, K.lifechange, .6)), {x: 1100, y: 280, r: 1.5});
  s += T(1100, 740, 'ask Social Security to use a more recent year', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.ssa44, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.one, K.check - .3, 'Sources: CMS 2026 and 2027 IRMAA thresholds ($218,000 / $224,000 joint); SSA Form SSA-44 (life-changing event); 2028 thresholds not yet published');
S14('check', 'pattern', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check, .4)));
  s += shadow(580, 760, 380, 22, .4);
  s += G(form1040({l11: ease(P(t, K.check + .6, .5)), l2a: ease(P(t, K.check + 1.0, .5)), v11: '2025', sum: ease(P(t, K.check + 1.4, .5))}), {x: 200, y: 240, s: .9, r: -1.5});
  s += listAt(t, null, [[K.hold, 'Against $224,000 (couple) or $112,000 (single)'], [K.decided, 'That is your 2027 premium, already decided'], [K.thisyear, 'This year’s IRA moves land on the 2028 bill']], {y: 300, size: 30, gap: 130, x: 1000, numbered: true});
  s += G(pill(0, 0, 'before December 31 → the 2028 premium', {size: 26, fill: C.block, ink: C.cream}), {x: 1000, y: 760, op: ease(P(t, K.dec31, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.pattern - .2, K.subscribe - .2, (lt, t) => {
  let s = stageBg();
  const pk = ease(P(t, K.pattern, .5)), hk = ease(P(t, K.headline, .5)), lk = ease(P(t, K.lines_money, .5)), k1 = ease(P(t, K.knows, .5)), k2 = ease(P(t, K.doesnt, .5)), ot = ease(P(t, K.onething, .5));
  s += kicker(200, 130, 'The pattern', pk);
  s += redLine(120, 1800, 760, lk, {glow: 1});
  s += G(pill(0, 0, '$6.50 a month · the headline', {size: 28, fill: C.cream}), {x: 200, y: 220, op: hk});
  s += T(200, 330, 'the lines are where the money is', {size: 34, fill: C.gold, weight: 900, op: lk});
  // two couples: one $1,000 under, one $1 over
  s += cards(420, 600, {label: '$1,000 under · $209.40 each', col: '#7CD9A5', op: k1});
  s += coin(560, 714, 46, {tilt: 0, label: ''});
  s += cards(1180, 520, {label: 'one dollar over · $293.10 each', col: '#E0912E', op: k2});
  s += stamp(1300, 380, '$2,378 FOR THE YEAR', ease(P(t, K.doesnt + 1.2, .6)), {fill: C.block, size: 40, w: 520, r: -6});
  s += T(200, 900, 'a fee-only fiduciary or a CPA can run the exact number before the conversion, not after', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.fiduciary, .5))});
  s += G(pill(0, 0, 'This week: line 11 on last year’s return · write $224,000 (or $112,000) next to it · then this December’s IRA moves → 2028', {size: 22, fill: C.cream}), {x: 200, y: 960, op: ot});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR14, (lt, t) => {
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
kinetic(K.v34pct, null, {n: 4, y: 64, size: 56, gold: ['Thirty-four', 'percent,'], hold: .9});
hero(K.open, K.premise - .4, {cx: 640, cy: 330, s1: 1.05, r: 600});
hero(K.v2378, K.keepgoing - .2, {cx: 560, cy: 520, s1: 1.05, r: 560});
hero(K.v6778, K.had - .2, {cx: 1070, cy: 560, s1: 1.04, r: 520});
chapters([['The premium', K.s1], ['The six lines', K.s2], ['Two years back', K.s3], ['The fine print', K.s4]], K.premise, K.pattern - .3,
  {hide: [[K.raise, K.s2], [K.irmaa, K.s3], [K.twoback, K.s4], [K.one, K.check]]});
window.SWELLS = [K.v2378, K.v6778, K.s3, K.pattern, K.tagline];
window.DIP = [K.v2378, K.v2378 + 4.2];


