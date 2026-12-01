// Long Paycheck cinematic helpers (rebuilt Nov 30 2026 after the container reset; same call shapes as Ep7–Ep16).
// glow(x, y, r, color, op, {squash})  soft radial light pool.  dim(op, {inner})  edge vignette.  Blur(inner, std, op)  blurred group.
const _gid = {};
function glow(x, y, r, color = '#FFD27A', op = .12, o = {}) {
  const id = 'gl_' + color.replace('#', '');
  let d = '';
  if (!_gid[id]) { _gid[id] = 1; }
  d = `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="1"/><stop offset=".55" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>`;
  return d + `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * (o.squash ?? 1)}" fill="url(#${id})" opacity="${op}"/>`;
}
function dim(op = .25, o = {}) {
  const inner = o.inner ?? .4;
  return `<defs><radialGradient id="dimv" cx="50%" cy="50%" r="72%"><stop offset="${inner}" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient></defs>` +
    `<rect width="1920" height="1080" fill="url(#dimv)" opacity="${op}"/>`;
}
function Blur(inner, std = 6, op = 1) {
  const id = 'blur' + String(std).replace('.', '_');
  return `<defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${std}"/></filter></defs><g filter="url(#${id})" opacity="${op}">${inner}</g>`;
}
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
function cap2(t, t0, t1, a, b, col = C.cream, x = 200, y = 250) { const op = ease(P(t, t0, .5)) * (t1 == null ? 1 : 1 - ease(P(t, t1, .4))); return T(x, y, a, {size: 30, fill: col, weight: 800, op}) + (b ? T(x, y + 46, b, {size: 30, fill: col, weight: 800, op}) : ''); }
// paper ledger card: rows [[label, value, k, col?]], total [label, value, k, col]
function ledger(title, rows, total, o = {}) {
  const w = o.w || 560, rh = 54; let y = 96;
  let s = R(0, 0, w, 120 + rows.length * rh + (total ? 110 : 0), {fill: C.cream, rx: 8}) + T(24, 44, title, {size: 20, ls: 3, fill: C.ink, weight: 900}) + R(24, 60, w - 48, 3, {fill: C.ink});
  rows.forEach(([l, v, k, col]) => { if (k > 0) { s += T(24, y + 20, l, {size: 22, fill: C.ink, weight: 700, op: k}) + T(w - 24, y + 22, v, {font: 'anton', size: 30, fill: col || C.ink, anchor: 'end', op: k}); } y += rh; });
  if (total) { const [l, v, k, col] = total; if (k > 0) { s += R(24, y + 6, w - 48, 4, {fill: C.ink, op: k}) + T(24, y + 60, l, {size: 22, ls: 2, fill: C.ink, weight: 900, op: k}) + T(w - 24, y + 68, v, {font: 'anton', size: 48, fill: col || C.ink, anchor: 'end', op: k}); } }
  return s;
}
// year/word token chip
function token(x, y, text, hot, k) { if (k <= 0) return ''; const e = ease(k); return G(R(-60, -30, 120, 60, {fill: hot ? C.gold : '#2B3447', rx: 10}) + T(0, 12, text, {font: 'anton', size: 32, fill: hot ? C.navy : C.cream, anchor: 'middle'}), {x, y: y + 20 * (1 - e), s: lerp(.8, 1, e), op: e}); }
