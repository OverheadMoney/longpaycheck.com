// Episode 18 — The "Never Lose Money" Annuity: the cap, the missing dividend and the $17,120 exit fee. The Fine Print.
// Times from K (ep18/cues.js). Worlds: a desk with the contract; three brass dials (cap, participation, spread); three year
// columns (index vs contract); a dividend coupon tray; a surrender-schedule table and a ten-year door; the renewal letter.
const kt = c => typeof c === 'number' ? c : K[c];
function S18(a, b, fn, o = {}) { const A = kt(a), B = kt(b) - .2; scene(A, B, (lt, t) => cam(lt, B - A, fn(lt, t), o), o.fade ?? .35); }

// ---------------- props ----------------
function deskBg() {
  let s = wallBg('#07111F');
  s += glow(960, 700, 1300, '#FFD27A', .10, {squash: .3});
  s += R(0, 700, 1920, 380, {fill: '#3A2A1E'}) + R(0, 700, 1920, 6, {fill: '#5A4330'});
  for (let i = 0; i < 9; i++) s += R(0, 720 + i * 40, 1920, 1.5, {fill: '#2C2016', op: .6});
  return s;
}
// contract page 640x420 at origin. o: title, rows [[label, value, hot]], k
function contract(o = {}) {
  const W0 = o.w || 640, H0 = o.h || 420;
  let s = R(0, 0, W0, H0, {fill: C.cream, rx: 6}) + R(0, 0, W0, 54, {fill: C.navy, rx: 6}) + R(0, 40, W0, 14, {fill: C.navy});
  s += T(24, 36, o.title || 'FIXED INDEX ANNUITY · CONTRACT', {size: 17, ls: 3, fill: C.gold, weight: 900});
  s += T(W0 - 24, 36, o.page || 'PAGE 1', {size: 14, ls: 2, fill: C.cream, anchor: 'end', weight: 800});
  let y = 96;
  (o.rows || []).forEach(([lab, val, hot, k = 1]) => {
    if (k <= 0) { y += 52; return; }
    const e = ease(k);
    if (hot) s += R(14, y - 30, W0 - 28, 46, {fill: hot === 'red' ? '#F6D5D0' : '#F7E7B5', rx: 6, op: e});
    s += T(28, y, lab, {size: 21, fill: C.ink, weight: 800, op: e});
    if (val) s += T(W0 - 28, y + 2, val, {font: 'anton', size: 30, fill: hot === 'red' ? C.block : C.ink, anchor: 'end', op: e});
    y += 52;
  });
  for (let i = 0; i < (o.filler || 0); i++) s += R(28, y + i * 22, (W0 - 56) * [1, .9, .96, .7][i % 4], 7, {fill: '#C9CDD3', rx: 3});
  return s;
}
// a brass dial 220 wide: label on top, arc gauge, needle at value (0..max), caption under
function dial(label, val, max, cap, k, o = {}) {
  if (k <= 0) return '';
  const e = ease(k), r = 92, cx = 110, cy = 150;
  const ang = v => Math.PI * (1 - clamp(v / max));
  const px = (a, rr) => cx + rr * Math.cos(a), py = (a, rr) => cy - rr * Math.sin(a);
  let s = R(0, 0, 220, 230, {fill: '#1B2A48', rx: 16}) + T(110, 30, label, {size: 16, ls: 4, fill: C.gold, anchor: 'middle', weight: 900});
  s += `<path d="M${px(Math.PI, r)} ${py(Math.PI, r)} A${r} ${r} 0 0 1 ${px(0, r)} ${py(0, r)}" stroke="#3A4660" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  const a1 = ang(val * e);
  s += `<path d="M${px(Math.PI, r)} ${py(Math.PI, r)} A${r} ${r} 0 ${a1 < 0.0001 ? 1 : 0} 1 ${px(a1, r)} ${py(a1, r)}" stroke="${o.col || C.gold}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${px(a1, r - 22)}" y2="${py(a1, r - 22)}" stroke="${C.cream}" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="10" fill="${C.cream}"/>`;
  s += T(110, 206, cap, {font: 'anton', size: 34, fill: o.col || C.gold, anchor: 'middle'});
  return G(s, {op: e});
}
// year column: index bar (grey) vs contract bar (gold) with amounts; base at (0,0); heights scaled by h per $
function yearCol(year, idxV, conV, kI, kC, o = {}) {
  const h = o.h || .0052, base = o.base || 160000, w = 130;
  let s = T(130, 56, year, {size: 24, ls: 4, fill: C.cream, anchor: 'middle', weight: 900, op: Math.max(kI, kC)});
  const eI = ease(kI), eC = ease(kC);
  const hI = Math.max(0, (idxV - base)) * h * eI, hC = Math.max(0, (conV - base)) * h * eC;
  if (eI > 0) s += R(0, -hI, w, hI, {fill: '#4A5670', rx: 6}) + T(w / 2, -hI - 14, fm(base + (idxV - base) * eI), {font: 'anton', size: 26, fill: '#9FB0D0', anchor: 'middle'}) + T(w / 2, -hI - 44, o.idxLab || 'INDEX', {size: 13, ls: 3, fill: '#9FB0D0', anchor: 'middle', weight: 900});
  if (eC > 0) s += R(w + 20, -hC, w, hC, {fill: C.gold, rx: 6}) + T(w + 20 + w / 2, -hC - 14, fm(base + (conV - base) * eC), {font: 'anton', size: 26, fill: C.gold, anchor: 'middle'}) + T(w + 20 + w / 2, -hC - 44, 'CONTRACT', {size: 13, ls: 3, fill: C.gold, anchor: 'middle', weight: 900});
  if (o.move) s += G(pill(0, 0, o.move, {size: 22, fill: o.moveCol || '#2B3447', ink: C.cream, w: 240}), {x: 0, y: 20, op: Math.max(eI, eC)});
  return s;
}
// dividend coupon 200x90
function coupon(amount, k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 200, 90, {fill: '#DCE8F5', rx: 8, stroke: '#9FB0D0', sw: 3}) + T(16, 30, 'DIVIDEND', {size: 14, ls: 3, fill: C.navy, weight: 900}) + T(184, 68, amount, {font: 'anton', size: 36, fill: C.navy, anchor: 'end'});
  for (let i = 0; i < 6; i++) s += `<circle cx="${18 + i * 33}" cy="0" r="6" fill="#07111F"/><circle cx="${18 + i * 33}" cy="90" r="6" fill="#07111F"/>`;
  if (o.cross > 0) s += `<path d="M12 12 L${12 + 176 * ease(o.cross)} ${12 + 66 * ease(o.cross)}" stroke="#E0452E" stroke-width="8" stroke-linecap="round"/>`;
  return G(s, {op: e});
}
// surrender schedule table 420x(10 rows): highlight row hi (1-based)
function schedTable(k, hi, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 420, 70 + 10 * 38, {fill: C.cream, rx: 8}) + T(20, 40, 'SURRENDER CHARGE SCHEDULE', {size: 16, ls: 3, fill: C.ink, weight: 900}) + R(20, 52, 380, 3, {fill: C.ink});
  for (let i = 1; i <= 10; i++) {
    const y = 60 + i * 38, pct = 10 - i;
    const hot = i === hi ? ease(o.hk ?? 1) : 0;
    if (hot > 0) s += R(14, y - 26, 392, 36, {fill: '#F6D5D0', rx: 6, op: hot});
    s += T(28, y, `Contract year ${i}`, {size: 20, fill: C.ink, weight: 800}) + T(392, y + 2, pct + '%', {font: 'anton', size: 28, fill: hot > 0 ? C.block : C.ink, anchor: 'end'});
  }
  return G(s, {op: e});
}
// a dark door with a sign, 260x420, base at bottom-left
function door(k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 260, 420, {fill: '#1A2438', rx: 10, stroke: '#2E4062', sw: 6}) + R(26, 26, 208, 160, {fill: '#13192A', rx: 6}) + R(26, 210, 208, 184, {fill: '#13192A', rx: 6});
  s += `<circle cx="222" cy="230" r="10" fill="${C.gold}"/>`;
  s += R(40, 70, 180, 64, {fill: C.cream, rx: 6}) + T(130, 98, o.sign || 'TEN YEARS', {size: 20, ls: 3, fill: C.ink, anchor: 'middle', weight: 900}) + T(130, 122, o.sub || 'surrender period', {size: 14, fill: C.dim, anchor: 'middle', weight: 800});
  return G(s, {op: e});
}
// renewal letter 520x200
function letter(k, o = {}) {
  if (k <= 0) return ''; const e = ease(k);
  let s = R(0, 0, 520, 200, {fill: C.cream, rx: 8}) + R(0, 0, 520, 40, {fill: C.navy, rx: 8}) + R(0, 28, 520, 12, {fill: C.navy});
  s += T(20, 27, 'RENEWAL NOTICE · CONTRACT YEAR 3', {size: 15, ls: 3, fill: C.gold, weight: 900});
  s += T(24, 86, 'Annual cap, prior year', {size: 20, fill: C.ink, weight: 800}) + T(496, 88, '7%', {font: 'anton', size: 34, fill: C.dim, anchor: 'end'});
  s += T(24, 140, 'Annual cap, renewal', {size: 20, fill: C.ink, weight: 800}) + T(496, 144, '4%', {font: 'anton', size: 40, fill: C.block, anchor: 'end'});
  s += T(24, 182, 'as permitted under section 4.2 of your contract', {size: 15, fill: C.dim, weight: 800});
  return G(s, {x: o.x, y: (o.y || 0) + 30 * (1 - e), op: e});
}
function redStrike(x, y, w, k) { return k <= 0 ? '' : R(x, y - 4, w * ease(k), 8, {fill: '#E0452E', rx: 4}); }

// ================= COLD OPEN =================
scene(0, K.premise - .2, (lt, t) => {
  let s = deskBg() + glow(1300, 520, 900, '#FFD27A', .12, {squash: .7});
  const ck = ease(P(t, K.open, .7));
  s += shadow(1420, 790, 320, 18, .45 * ck);
  s += G(contract({rows: [['Guaranteed minimum value', '', 0], ['Index crediting · annual cap', '7%', 0], ['Participation rate', '100%', 0], ['Surrender charge period', '10 yrs', 0]], filler: 3}), {x: 1100, y: 330 + 60 * (1 - ck), r: 2, op: ck});
  s += stamp(1420, 420, 'NEVER LOSES MONEY', ease(P(t, K.open + .3, .6)), {fill: '#1E6B4E', size: 40, w: 520, r: -7});
  s += G(`<path d="M-26 0 L-8 18 L28 -22" stroke="#7CD9A5" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, {x: 1720, y: 300, s: ease(P(t, K.true, .4)), op: ease(P(t, K.true, .4))});
  s += T(1720, 350, 'true', {size: 26, ls: 4, fill: '#7CD9A5', anchor: 'middle', weight: 900, op: ease(P(t, K.true + .3, .4))});
  // the three nevers
  s += kicker(200, 150, 'What the contract also never does', ease(P(t, K.never1 - .4, .4)));
  [['pays you the dividend', K.never1], ['pays the part above the cap', K.never2], ['lets you leave early for free', K.never3]].forEach(([tx, ts], i) => {
    const e = ease(P(t, ts, .45));
    s += T(200, 240 + i * 90, 'never', {size: 34, fill: C.block, weight: 900, op: e, ls: 3});
    s += T(330, 240 + i * 90, tx, {size: 38, fill: C.cream, weight: 800, op: e});
  });
  // the hero number
  const v = countTo(t, K.v17120, 17120, 1.2);
  if (v > 0) s += T(200, 640, fm(v), {font: 'anton', size: 190, fill: C.gold, op: P(t, K.v17120, .2)});
  s += T(206, 700, 'STAYS WITH THE INSURER · YEAR TWO', {size: 30, ls: 5, fill: C.cream, weight: 900, op: ease(P(t, K.stays, .5))});
  // $200,000 token and the dinner pill
  s += G(token(0, 0, '$200,000', true, P(t, K.v200k, .5)), {x: 300, y: 820, s: 1.6});
  s += T(420, 832, 'into a fixed index annuity', {size: 30, fill: C.cream, weight: 800, op: ease(P(t, K.v200k + .5, .5))});
  s += G(pill(0, 0, 'the steak-dinner pitch: upside, no downside', {size: 26, fill: C.cream}), {x: 200, y: 900, op: ease(P(t, K.steak, .5))});
  s += T(200, 975, 'I’m going to read the pages that decide what you actually get · and run three ordinary years', {size: 24, fill: C.gold, weight: 800, op: ease(P(t, K.read, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.v17120, K.premise - .3, 'Computed: example contract (10-year schedule, 8% in year two) on a $214,000 balance; terms from the SEC and FINRA investor bulletins on indexed annuities');

// ================= PREMISE =================
S18('premise', 's1', (lt, t) => {
  let s = kicker(200, 170, 'By the end of this', ease(P(t, K.premise, .4)));
  const tok = (x, ts, a, b) => { const e = ease(P(t, ts, .5)); return G(R(0, 0, 440, 190, {fill: '#1B2A48', rx: 16}) + T(220, 90, a, {font: 'anton', size: 60, fill: C.gold, anchor: 'middle'}) + T(220, 140, b, {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x, y: 250 + 30 * (1 - e), op: e}); };
  s += tok(200, K.p1, 'THE CAP', 'the ceiling on a good year');
  s += tok(700, K.p2, 'THE DIVIDEND', 'the part the index leaves out');
  s += tok(1200, K.p3, 'THE SCHEDULE', 'what it costs to leave');
  s += T(200, 560, 'Educational only. Not financial, tax or legal advice.', {size: 34, fill: C.cream, weight: 700, op: ease(P(t, K.disclaimer, .4)) * (1 - ease(P(t, K.disclaimer + 5, .5)))});
  s += listAt(t, null, [[K.sources, 'the SEC’s investor bulletin on indexed annuities'], [K.sources + 1.2, 'FINRA’s investor alert'], [K.sources + 2.4, 'the arithmetic, out loud']], {y: 640, size: 36, gap: 80, numbered: false});
  return s;
});

// ================= 1 · WHAT YOU KEEP =================
S18('s1', 'notmarket', (lt, t) => sectionCard(t, K.s1, 'One', ['What you keep']));
scene(K.notmarket - .2, K.runit - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 500, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'Not the market · a formula about the market', ease(P(t, K.notmarket, .4)));
  // insurer keeps the money: a vault token and an index line
  const kk = ease(P(t, K.keeps, .6));
  s += G(R(0, 0, 300, 120, {fill: '#1B2A48', rx: 14}) + T(150, 48, 'INSURANCE CO.', {size: 18, ls: 4, fill: C.gold, anchor: 'middle', weight: 900}) + T(150, 96, 'keeps your $200,000', {size: 22, fill: C.cream, anchor: 'middle', weight: 800}), {x: 200, y: 190, op: kk * (1 - ease(P(t, K.dials, .4)))});
  s += T(540, 260, '→ credits interest based on how an index moved', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.keeps + .8, .5)) * (1 - ease(P(t, K.dials, .4)))});
  // three dials
  const d1 = P(t, K.cap, .6), d2 = P(t, K.part, .6), d3 = P(t, K.spread, .6);
  const rs = ease(P(t, K.reset4, 1.0));
  s += T(200, 230, 'THREE DIALS · PAGE ONE', {size: 22, ls: 5, fill: C.gold, weight: 900, op: ease(P(t, K.dials, .5))});
  s += G(dial('THE CAP', lerp(7, 4, rs), 12, lerp(7, 4, rs).toFixed(0) + '%', d1, {col: rs > .5 ? C.block : C.gold}), {x: 200, y: 270});
  s += G(dial('PARTICIPATION', 75, 100, '75%', d2), {x: 460, y: 270});
  s += G(dial('THE SPREAD', 3, 10, '− 3%', d3, {col: '#E0912E'}), {x: 720, y: 270});
  // the arithmetic lines
  const line = (y, ts1, ts2, a, b, c) => {
    const e1 = ease(P(t, ts1, .4)), e2 = ease(P(t, ts2, .4));
    return T(200, y, a, {size: 26, fill: C.cream, weight: 800, op: e1}) + T(560, y, b, {size: 26, fill: C.cream, weight: 800, op: e1}) + T(860, y + 4, c, {font: 'anton', size: 40, fill: C.gold, op: e2});
  };
  s += line(560, K.cap12, K.cap7, 'index rises 12%', 'cap 7%', 'you get 7%');
  s += line(625, K.part10, K.part75, 'index up 10%', '75% participation', 'you get 7.5%');
  s += line(690, K.spread9, K.spread6, 'index up 9%', '3% spread', 'you get 6%');
  // reset line
  s += letter(P(t, K.reset, .6), {x: 1180, y: 250});
  s += T(1180, 500, 'the dials can be reset every year', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.reset + 1.0, .5))});
  s += stamp(1440, 580, 'LEGAL', ease(P(t, K.legal, .5)), {fill: C.block, size: 50, w: 220, r: -8});
  // the fourth thing: dividend
  const f = ease(P(t, K.fourth, .5));
  s += R(200, 740, 1520, 3, {fill: '#2E4062', op: f});
  s += T(200, 800, '4 · the index is a price index', {size: 30, fill: C.gold, weight: 900, op: f});
  s += T(200, 850, 'it counts the stocks going up · it does not count the dividends they paid', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.nodiv, .5))});
  const sd = ease(P(t, K.secdiv, .5));
  s += G(R(0, 0, 420, 70, {fill: '#2B3447', rx: 10}) + T(20, 46, 'total return', {size: 22, fill: C.cream, weight: 800}) + T(400, 50, '7%', {font: 'anton', size: 40, fill: C.cream, anchor: 'end'}), {x: 200, y: 900, op: sd});
  s += G(R(0, 0, 420, 70, {fill: '#2B3447', rx: 10}) + T(20, 46, 'dividends · removed', {size: 22, fill: C.cream, weight: 800}) + T(400, 50, '− 2.5%', {font: 'anton', size: 40, fill: '#E0452E', anchor: 'end'}), {x: 660, y: 900, op: ease(P(t, K.secdiv + .8, .5))});
  s += G(R(0, 0, 420, 70, {fill: C.gold, rx: 10}) + T(20, 46, 'what the contract sees', {size: 22, fill: C.navy, weight: 900}) + T(400, 50, '4.5%', {font: 'anton', size: 40, fill: C.navy, anchor: 'end'}), {x: 1120, y: 900, op: ease(P(t, K.v45, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.cap, K.runit - .3, 'Source: SEC Office of Investor Education, Updated Investor Bulletin: Indexed Annuities (cap, participation rate, spread examples; dividends excluded; features may be changed periodically)');

// ================= THE RUN =================
scene(K.runit - .2, K.check1 - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(700, 520, 1000, '#FFD27A', .11, {squash: .6});
  s += kicker(200, 130, 'Run it · $200,000 · 7% cap · full participation · no spread', ease(P(t, K.runit, .4)));
  s += T(200, 180, 'the best version of the product', {size: 24, fill: C.cream, weight: 800, op: ease(P(t, K.best, .5))});
  s += R(200, 760, 1100, 3, {fill: '#2E4062'});
  // reset variant: year 3 contract shrinks to 222,560 on reset3
  const r3 = ease(P(t, K.reset3, 1.0));
  s += G(yearCol('YEAR 1', 224000, 214000, P(t, K.y1index, .8), P(t, K.y1cred, .8), {move: 'index +12%  ·  cap 7%', moveCol: '#2B3447'}), {x: 200, y: 760});
  s += G(yearCol('YEAR 2', 183680, 214000, P(t, K.y2index, .8), P(t, K.y2bal, .8), {move: 'index −18%  ·  credited 0', moveCol: '#2B3447', base: 160000}), {x: 600, y: 760});
  s += G(yearCol('YEAR 3', 231437, lerp(228980, 222560, r3), P(t, K.y3index, .8), P(t, K.y3bal, .8), {move: r3 > .5 ? 'index +26%  ·  cap 4%' : 'index +26%  ·  cap 7%', moveCol: r3 > .5 ? C.block : '#2B3447'}), {x: 1000, y: 760});
  s += T(220, 850, 'year 1: credited $14,000 · the index made $24,000', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.y1cred, .5)) * (1 - ease(P(t, K.y2, .4)))});
  s += T(220, 850, 'year 2: the promise is real · zero, not negative', {size: 22, fill: '#7CD9A5', weight: 800, op: ease(P(t, K.y2zero, .5)) * (1 - ease(P(t, K.y3, .4)))});
  s += T(220, 850, 'year 3: credited $14,980 · the index made $47,757', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.y3bal, .5)) * (1 - ease(P(t, K.even, .4)))});
  // even
  s += G(pill(0, 0, 'three years in: almost even', {size: 28, fill: C.cream}), {x: 220, y: 830, op: ease(P(t, K.even, .5)) * (1 - ease(P(t, K.divline, .4)))});
  s += T(220, 930, 'the honest case: in a choppy market the floor does its job', {size: 24, fill: '#7CD9A5', weight: 800, op: ease(P(t, K.honest, .5)) * (1 - ease(P(t, K.divline, .4)))});
  // dividends tray, right side
  const dv = ease(P(t, K.divline, .5));
  s += T(1340, 250, 'THE LINE THE CONTRACT LEFT OUT', {size: 18, ls: 4, fill: C.gold, weight: 900, op: dv});
  s += T(1340, 290, 'dividends · 2.5% a year on $200,000', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.div25, .5))});
  for (let i = 0; i < 3; i++) s += G(coupon('$5,000', P(t, K.div5k + i * .35, .5)), {x: 1340, y: 320 + i * 110, r: (i - 1) * 2});
  const v15 = countTo(t, K.v15000, 15000, 1.0);
  if (v15 > 0) s += T(1340, 760, fm(v15), {font: 'anton', size: 120, fill: '#E0452E', op: P(t, K.v15000, .2)});
  s += T(1344, 810, 'THE ANNUITY NEVER SAW', {size: 22, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.neversaw, .5))});
  // reset
  s += G(pill(0, 0, 'year 3 at a 4% cap: $8,560 instead of $14,980', {size: 26, fill: C.block, ink: C.cream}), {x: 220, y: 830, op: ease(P(t, K.v8560, .5))});
  const v6 = countTo(t, K.v6000, 6000, .8);
  if (v6 > 0) s += T(220, 980, '− ' + fm(v6), {font: 'anton', size: 90, fill: C.block, op: P(t, K.v6000, .2)}) + T(560, 975, 'gone in a renewal letter', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.v6000 + .6, .4))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.y1, K.check1 - .3, 'Computed: example years (+12%, −18%, +26%) on a 7% annual cap, 100% participation, no spread; dividends 2.5% (SEC bulletin example). Not a forecast.');
// how to check 1
S18('check1', 's2', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check1, .4)));
  const ck = ease(P(t, K.check1, .6));
  s += shadow(560, 760, 320, 18, .45 * ck);
  s += G(contract({title: 'INDEX CREDITING', page: 'PAGE 4', rows: [['Annual cap', '____ %', P(t, K.find3, .5) > 0 ? 'gold' : 0, P(t, K.find3, .5)], ['Participation rate', '____ %', 'gold', P(t, K.find3 + .4, .5)], ['Spread / margin', '____ %', 'gold', P(t, K.find3 + .8, .5)], ['Rates may be changed by the Company', 'annually', 'red', P(t, K.change, .5)]], filler: 2}), {x: 200, y: 250, r: -1.5, op: ck});
  s += listAt(t, null, [[K.find3, 'Find three words: cap · participation · spread'], [K.change, 'Find the sentence that says whether they can change'], [K.annually, '“Annually”: sold one number, keep another']], {y: 300, size: 28, gap: 130, x: 920, numbered: true});
  return s;
});

// ================= 2 · WHAT YOU CAN'T TOUCH =================
S18('s2', 'schedule', (lt, t) => sectionCard(t, K.s2, 'Two', ['What you can’t touch']));
scene(K.schedule - .2, K.check2 - .2, (lt, t) => {
  let s = deskBg() + glow(600, 520, 900, '#FFD27A', .11, {squash: .7});
  s += kicker(200, 130, 'The surrender schedule · an example contract', ease(P(t, K.schedule, .4)));
  s += G(door(ease(P(t, K.sixten, .7)), {sign: '6 – 10 YEARS', sub: 'SEC · typical period'}), {x: 1560, y: 300});
  s += shadow(430, 920, 220, 16, .45 * ease(P(t, K.nine, .5)));
  s += G(schedTable(P(t, K.nine, .6), 2, {hk: P(t, K.y2eight, .5)}), {x: 220, y: 230, r: -1});
  s += T(220, 720, 'starts at 9% · steps down one point a year', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.nine + .8, .5))});
  // the ledger of leaving
  const nd = ease(P(t, K.need, .5));
  s += T(760, 260, 'YEAR TWO · YOU NEED IT BACK', {size: 20, ls: 4, fill: C.gold, weight: 900, op: nd});
  s += T(760, 330, 'balance', {size: 26, fill: C.cream, weight: 800, op: nd}) + T(1440, 335, '$214,000', {font: 'anton', size: 48, fill: C.cream, anchor: 'end', op: nd});
  const fr = ease(P(t, K.free10, .5));
  s += T(760, 420, 'free withdrawal · 10% a year', {size: 26, fill: '#7CD9A5', weight: 800, op: fr}) + T(1440, 425, fm(countTo(t, K.v21400, 21400, .8)), {font: 'anton', size: 48, fill: '#7CD9A5', anchor: 'end', op: ease(P(t, K.v21400, .3))});
  s += T(760, 470, 'walks out clean', {size: 20, fill: '#7CD9A5', weight: 800, op: ease(P(t, K.v21400 + .8, .5))});
  const ci = ease(P(t, K.cashin, .5));
  s += T(760, 560, 'cash in the whole contract · 8% × $214,000', {size: 26, fill: C.cream, weight: 800, op: ci});
  const v = countTo(t, K.v17120b, 17120, 1.0);
  if (v > 0) s += T(760, 700, fm(v), {font: 'anton', size: 150, fill: C.block, op: P(t, K.v17120b, .2)});
  s += T(764, 760, 'STAYS BEHIND · FOR WANTING YOUR OWN MONEY', {size: 22, ls: 4, fill: C.cream, weight: 900, op: ease(P(t, K.forwanting, .5))});
  s += G(pill(0, 0, 'before 59½: the IRS adds its own 10% on the gains · federal law, not the contract', {size: 22, fill: C.cream}), {x: 760, y: 800, op: ease(P(t, K.irs10, .5))});
  // anniversary
  const an = ease(P(t, K.anniv, .5));
  s += T(760, 880, 'MONEY TAKEN OUT BEFORE THE ANNIVERSARY · THAT YEAR CREDITS NOTHING', {size: 16, ls: 3, fill: C.gold, weight: 900, op: an});
  for (let i = 0; i < 12; i++) {
    const hot = i === 10 ? ease(P(t, K.month11, .5)) : 0;
    s += G(R(0, 0, 50, 50, {fill: hot > 0 ? C.block : '#2B3447', rx: 8}) + T(25, 33, String(i + 1), {font: 'anton', size: 22, fill: C.cream, anchor: 'middle'}), {x: 760 + i * 58, y: 895, op: an * (1 - .5 * hot) + hot});
  }
  s += T(1460, 928, '← eleven months, left behind', {size: 18, fill: C.block, weight: 900, op: ease(P(t, K.month11 + .6, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.sixten, K.check2 - .3, 'Sources: SEC investor bulletin (surrender period typically 6–10 years; 10% federal tax penalty before 59½); NAIC Annuity Buyer’s Guide (FIA surrender periods typically 7–10 years; free withdrawals e.g. up to 10% a year). Schedule shown is an example.');
S18('check2', 's3', (lt, t) => {
  let s = kicker(200, 170, 'How to check yours', ease(P(t, K.check2, .4)));
  s += G(schedTable(P(t, K.check2, .6), 3, {hk: P(t, K.findyear, .5)}), {x: 200, y: 250, s: .9});
  s += listAt(t, null, [[K.check2 + .6, 'The schedule is a table on its own page: ten rows'], [K.findyear, 'Find the year you’re in'], [K.findyear + 1.4, 'Then the free withdrawal line, usually 10%']], {y: 300, size: 28, gap: 130, x: 720, numbered: true});
  s += G(pill(0, 0, 'those two numbers are what it costs to change your mind this year', {size: 26, fill: C.gold, ink: C.navy}), {x: 720, y: 740, op: ease(P(t, K.findyear + 3.0, .5))});
  return s;
});

// ================= 3 · WHO IT'S FOR =================
S18('s3', 'fair', (lt, t) => sectionCard(t, K.s3, 'Three', ['Who it’s for']));
scene(K.fair - .2, K.thisweek - .2, (lt, t) => {
  let s = wallBg('#07121F') + glow(960, 520, 1000, '#FFD27A', .10, {squash: .6});
  s += kicker(200, 130, 'Be fair to the thing', ease(P(t, K.fair, .4)));
  s += T(200, 200, 'a fixed annuity with a bonus formula on top', {size: 26, fill: C.cream, weight: 800, op: ease(P(t, K.fair + .8, .5))});
  // the floor bar
  const fl = ease(P(t, K.floor2, .6));
  s += T(200, 290, 'THE FLOOR', {size: 20, ls: 4, fill: C.gold, weight: 900, op: fl});
  s += R(200, 310, 800, 54, {fill: '#2B3447', rx: 8, op: fl});
  s += R(200, 310, 800 * .875 * ease(P(t, K.v875, .8)), 54, {fill: '#1E6B4E', rx: 8});
  s += T(214, 346, '87.5% of what you paid in', {size: 20, fill: C.cream, weight: 900, op: ease(P(t, K.v875, .5))});
  s += T(1020, 346, 'at 1–3% a year, guaranteed', {size: 22, fill: C.cream, weight: 800, op: ease(P(t, K.v875 + .8, .5))});
  s += T(200, 410, 'worst case: a slow, small loss over the early years · not a crash', {size: 24, fill: '#7CD9A5', weight: 800, op: ease(P(t, K.worst, .5))});
  // fits / fails
  const ft = ease(P(t, K.fits, .5)), fa = ease(P(t, K.fails, .5));
  s += G(R(0, 0, 700, 300, {fill: '#13331F', rx: 16}) + T(30, 50, 'IT FITS', {size: 20, ls: 5, fill: '#7CD9A5', weight: 900}) + T(30, 110, 'money that would otherwise sit in savings', {size: 24, fill: C.cream, weight: 800}) + T(30, 160, 'won’t be touched for ten years', {size: 24, fill: C.cream, weight: 800}) + T(30, 210, 'can’t stomach a down year', {size: 24, fill: C.cream, weight: 800}) + T(30, 270, 'the floor is worth something real', {size: 22, fill: '#7CD9A5', weight: 900, op: ease(P(t, K.worth, .5))}), {x: 200, y: 480, op: ft});
  s += G(R(0, 0, 700, 300, {fill: '#3A1512', rx: 16}) + T(30, 50, 'IT FAILS', {size: 20, ls: 5, fill: '#F2A79E', weight: 900}) + T(30, 110, 'people told it was the stock market', {size: 24, fill: C.cream, weight: 800}) + T(30, 160, 'without the risk', {size: 24, fill: C.cream, weight: 800}) + stamp(520, 150, 'IT ISN’T', ease(P(t, K.isnt, .5)), {fill: C.block, size: 40, w: 260, r: -8}), {x: 1020, y: 480, op: fa});
  // the slice
  const sl = ease(P(t, K.slice, .5));
  s += T(200, 860, 'what it is:', {size: 24, fill: C.gold, weight: 900, op: sl});
  [['a capped slice', K.slice], ['of the price index', K.slice + .5], ['dividend removed', K.slice + 1.0], ['behind a ten-year door', K.door]].forEach(([tx, ts], i) => {
    s += G(pill(0, 0, tx, {size: 26, fill: i === 3 ? C.block : C.cream, ink: i === 3 ? C.cream : C.ink}), {x: 360 + i * 340, y: 830, op: ease(P(t, ts, .4))});
  });
  s += G(door(ease(P(t, K.door, .6))), {x: 1580, y: 560, s: .5});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .4);
source(K.floor2, K.thisweek - .3, 'Source: FINRA, The Complicated Risks and Rewards of Indexed Annuities (guaranteed minimum usually 1–3% on at least 87.5% of premium)');
S18('thisweek', 'pattern', (lt, t) => {
  let s = kicker(200, 170, 'This week', ease(P(t, K.thisweek, .4)));
  s += listAt(t, null, [[K.thisweek + .4, 'Own one: find the cap and the renewal clause'], [K.shown, 'Being shown one: ask for the surrender table in writing'], [K.fiduciary, 'A fee-only fiduciary, not paid when you sign, runs it against an index fund and a CD ladder']], {y: 260, size: 30, gap: 130, numbered: true});
  s += G(pill(0, 0, 'side by side · your own number', {size: 28, fill: C.gold, ink: C.navy}), {x: 310, y: 720, op: ease(P(t, K.fiduciary + 2.8, .5))});
  return s;
});

// ================= CLOSE =================
scene(K.pattern - .2, K.subscribe - .2, (lt, t) => {
  let s = deskBg();
  const pk = ease(P(t, K.pattern, .5));
  s += kicker(200, 130, 'The pattern', pk);
  s += shadow(1420, 790, 320, 18, .45 * pk);
  s += G(contract({rows: [['Guaranteed minimum value', '', 0], ['Index crediting · annual cap', '7%', 0], ['Participation rate', '100%', 0], ['Surrender charge period', '10 yrs', 0]], filler: 3}), {x: 1100, y: 330, r: 2, op: pk});
  s += stamp(1420, 420, 'NEVER LOSES MONEY', pk, {fill: '#1E6B4E', size: 40, w: 520, r: -7});
  s += T(200, 300, 'never loses money', {size: 40, fill: '#7CD9A5', weight: 900, op: pk}) + T(620, 300, '· true', {size: 40, fill: C.cream, weight: 800, op: pk});
  [['never sees the dividend', K.never2nd], ['never clears the cap', K.never2nd + .9], ['never leaves early for free', K.never2nd + 1.8]].forEach(([tx, ts], i) => {
    const e = ease(P(t, ts, .45));
    s += T(200, 400 + i * 90, tx, {size: 38, fill: C.cream, weight: 800, op: e}) + T(760, 400 + i * 90, '· also true', {size: 30, fill: C.block, weight: 900, op: e});
  });
  s += G(pill(0, 0, 'they just aren’t on the brochure', {size: 30, fill: C.block, ink: C.cream}), {x: 200, y: 700, op: ease(P(t, K.brochure, .5))});
  s += grade(.2) + dim(.25, {inner: .4});
  return s;
}, .5);
scene(K.subscribe - .2, DUR18, (lt, t) => {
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
kinetic(K.legal, null, {n: 8, y: 64, size: 50, gold: ['legal'], hold: .9});
hero(K.v17120, K.v200k - .3, {cx: 640, cy: 640, s1: 1.05, r: 600});
hero(K.v15000, K.reset3 - .3, {cx: 1560, cy: 740, s1: 1.04, r: 520});
hero(K.v17120b, K.irs10 - .3, {cx: 1100, cy: 700, s1: 1.04, r: 560});
chapters([['What you keep', K.s1], ['The exit', K.s2], ['Who it fits', K.s3]], K.premise, K.pattern - .3,
  {hide: [[K.notmarket, K.check1], [K.schedule, K.check2], [K.fair, K.thisweek]]});
window.SWELLS = [K.v17120, K.v15000, K.v17120b, K.pattern, K.tagline];
window.DIP = [K.v17120, K.v17120 + 4.0];
