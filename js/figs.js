// Pomocníci na zlomky, tabuľky a obrázky (SVG)
export const fr = (a, b) => `<span class="fr" role="math" aria-label="${a} lomeno ${b}"><i>${a}</i><i>${b}</i></span>`;
export const table = (head, rows) => `<div class="tw"><table class="d"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
export const svg = (w, h, body, label) => `<svg class="fig" viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${label}">${body}</svg>`;
export const tx = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
export const ln = (x1, y1, x2, y2, o = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" ${o}/>`;
export const poly = (pts, fill = 'none') => `<polygon points="${pts.map(p => p.join()).join(' ')}" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`;
export function bars(labels, vals, { title, max, step, dec = 0 }) {
  const W = 340, H = 220, l = 44, b = 190, t = 26, bw = (W - l - 8) / vals.length, y = v => b - v / max * (b - t);
  let s = tx(l, 14, title, 'start');
  for (let v = 0; v <= max; v += step) s += `<line x1="${l}" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/>` + tx(l - 6, y(v) + 5, v, 'end');
  vals.forEach((v, i) => {
    const x = l + i * bw + bw * .2, w = bw * .6;
    s += `<path d="M${x} ${b}V${y(v) + 4}q0-4 4-4h${w - 8}q4 0 4 4V${b}z" fill="var(--fill)"/>` + tx(x + w / 2, y(v) - 5, v.toFixed(dec).replace('.', ',')) + tx(x + w / 2, b + 18, labels[i]);
  });
  return svg(W, H, s, title + ': ' + labels.map((x, i) => x + ' ' + String(vals[i]).replace('.', ',')).join(', '));
}
export function pie(parts, title) { // [popis, podiel v %, text]
  const sum = parts.reduce((a, p) => a + p[1], 0); let a = -Math.PI / 2, s = '';
  parts.forEach(([n, v, t], i) => {
    const e = a + v / sum * 2 * Math.PI, m = (a + e) / 2, P = z => [150 + 112 * Math.cos(z), 120 + 112 * Math.sin(z)].map(k => k.toFixed(1)).join(' ');
    s += `<path d="M150 120L${P(a)}A112 112 0 ${v / sum > .5 ? 1 : 0} 1 ${P(e)}z" fill="var(--t${i % 4 + 1})" stroke="var(--card)" stroke-width="2"/>`;
    const x = 150 + 70 * Math.cos(m), y = 120 + 70 * Math.sin(m);
    s += tx(x, y, n) + tx(x, y + 17, t); a = e;
  });
  return svg(300, 240, s, title + ': ' + parts.map(p => p[0] + ' ' + p[2]).join(', '));
}
export function grid(n, m, pts, note = '1 štvorček = 1 cm²') {
  const c = 32, o = 10; let s = '';
  s += poly(pts.map(([x, y]) => [o + x * c, o + y * c]), 'var(--t2)');
  for (let i = 0; i <= n; i++) s += `<line x1="${o + i * c}" x2="${o + i * c}" y1="${o}" y2="${o + m * c}" stroke="var(--muted)" stroke-width=".7"/>`;
  for (let i = 0; i <= m; i++) s += `<line y1="${o + i * c}" y2="${o + i * c}" x1="${o}" x2="${o + n * c}" stroke="var(--muted)" stroke-width=".7"/>`;
  return svg(n * c + 20, m * c + 40, s + tx(o, m * c + 32, note, 'start'), 'Útvar v štvorcovej sieti. ' + note);
}
const dash = 'stroke-dasharray="5 4"', thin = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--line)"/>`;
export const circ = (x, y, r, fill = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="currentColor" stroke-width="2"/>`;
// Stavba z kociek [x, výška, hĺbka] v priestorovom pohľade
export function cubes(list, s, label) {
  const k = .45, X = Math.max(...list.map(c => c[0])) + 1, Y = Math.max(...list.map(c => c[1])) + 1, Z = Math.max(...list.map(c => c[2])) + 1;
  const W = (X + k * Z) * s + 8, H = (Y + k * Z) * s + 8, P = (x, y, z) => [+(4 + s * (x + k * z)).toFixed(1), +(H - 4 - s * (y + k * z)).toFixed(1)];
  const b = [...list].sort((a, c) => c[2] - a[2] || a[0] - c[0] || a[1] - c[1]).map(([x, y, z]) =>
    poly([P(x, y, z), P(x + 1, y, z), P(x + 1, y + 1, z), P(x, y + 1, z)], 'var(--t3)') + poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 'var(--t1)') + poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], 'var(--t4)')).join('');
  return svg(Math.ceil(W), Math.ceil(H), b, label);
}
// Teleso vzniknuté posunutím prednej steny (body v smere hodinových ručičiek) dozadu o [dx, −dy]
export const prism = (pts, dx, dy) => pts.map(([x, y], i) => {
  const [a, b] = pts[(i + 1) % pts.length], nx = b - y, ny = -(a - x);
  return nx * dx - ny * dy > 0 ? poly([[x, y], [a, b], [a + dx, b - dy], [x + dx, y - dy]], nx > 0 ? 'var(--t4)' : 'var(--t1)') : '';
}).join('') + poly(pts, 'var(--t3)');
// Rovnoramenné váhy v rovnováhe; predmety: 'o' guľa, 's' kocka, 't' ihlan, iné = závažie s textom
export function scales(L, R, label) {
  const item = (c, x, y) => c === 'o' ? circ(x, y - 11, 11, 'var(--t2)') : c === 's' ? poly([[x - 11, y], [x + 11, y], [x + 11, y - 22], [x - 11, y - 22]], 'var(--t4)') : c === 't' ? poly([[x - 13, y], [x + 13, y], [x, y - 24]], 'var(--t1)') : poly([[x - 21, y], [x + 21, y], [x + 17, y - 26], [x - 17, y - 26]], 'var(--t3)') + tx(x, y - 7, c);
  const w = c => c.length > 1 ? 46 : 27, side = (a, cx) => { let x = cx - a.reduce((s, c) => s + w(c), 0) / 2; return a.map(c => { x += w(c); return item(c, x - w(c) / 2, 78); }).join('') + ln(cx - 68, 80, cx + 68, 80) + `<path d="M${cx - 50} 80q50 26 100 0" fill="none" stroke="currentColor" stroke-width="2"/>` + ln(cx, 93, cx, 116); };
  return svg(320, 160, side(L, 80) + side(R, 240) + ln(80, 116, 240, 116) + ln(160, 116, 160, 148) + ln(125, 148, 195, 148), label);
}
// Kruh rozdelený na rovnaké výseky s popismi; vyfarbené = zoznam poradí
export const wheel = (texts, on, r, label) => { const n = texts.length, c = r + 4, P = i => [c + r * Math.sin(i / n * 2 * Math.PI), c - r * Math.cos(i / n * 2 * Math.PI)].map(v => v.toFixed(1)).join(' ');
  return svg(2 * c, 2 * c, texts.map((t, i) => `<path d="M${c} ${c}L${P(i)}A${r} ${r} 0 0 1 ${P(i + 1)}z" fill="${on.includes(i) ? 'var(--fill)' : 'var(--t3)'}" stroke="currentColor" stroke-width="1.5"/>` + (t ? tx((c + r * .66 * Math.sin((i + .5) / n * 2 * Math.PI)).toFixed(1), (c + 5 - r * .66 * Math.cos((i + .5) / n * 2 * Math.PI)).toFixed(1), t) : '')).join(''), label); };
// Obdĺžnik zo štvorčekov; vyfarbené sú tie, pre ktoré on(stĺpec, riadok) platí. Prázdne (null) sa nekreslia.
export const cells = (n, m, c, on, label) => { let s = ''; for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) { const v = on(x, y); if (v !== null) s += `<rect x="${3 + x * c}" y="${3 + y * c}" width="${c}" height="${c}" fill="${v ? 'var(--fill)' : 'var(--card)'}" stroke="currentColor" stroke-width="1.5"/>`; } return svg(n * c + 6, m * c + 6, s, label); };
// Súradnicový graf: body [x, y], spojené čiarou alebo samostatné
export function plot(pts, { x0 = 0, x1, dx, y0 = 0, y1, dy, xt, yt, line = true, label }) {
  const L = 40, B = 186, X = v => +(L + (v - x0) / (x1 - x0) * 276).toFixed(1), Y = v => +(B - (v - y0) / (y1 - y0) * 156).toFixed(1), F = v => String(v).replace('-', '−').replace('.', ',');
  let s = tx(4, 16, yt, 'start') + tx(318, 222, xt, 'end');
  for (let v = y0; v <= y1; v += dy) s += thin(L, Y(v), 316, Y(v)) + tx(L - 6, Y(v) + 5, F(v), 'end');
  for (let v = x0; v <= x1; v += dx) s += thin(X(v), 30, X(v), B) + tx(X(v), B + 18, F(v));
  s += ln(L, 30, L, B) + ln(L, Y(Math.max(0, y0)), 316, Y(Math.max(0, y0)));
  if (line) s += `<polyline points="${pts.map(([a, b]) => X(a) + ',' + Y(b)).join(' ')}" fill="none" stroke="var(--brand)" stroke-width="3"/>`;
  return svg(324, 228, s + pts.map(([a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="5" fill="var(--brand)"/>`).join(''), label);
}
// Stĺpcový diagram s dvoma radmi hodnôt
export function bars2(labels, A, B, { title, names, max, step }) {
  const l = 44, b = 196, t = 50, bw = 284 / labels.length, y = v => b - v / max * (b - t); let s = tx(l, 14, title, 'start');
  names.forEach((n, i) => s += `<rect x="${l + i * 90}" y="23" width="13" height="13" fill="var(--${i ? 'fill' : 't2'})"/>` + tx(l + 19 + i * 90, 35, n, 'start'));
  for (let v = 0; v <= max; v += step) s += thin(l, y(v), 334, y(v)) + tx(l - 6, y(v) + 5, v, 'end');
  labels.forEach((n, i) => { const x = l + i * bw + 5, w = bw / 2 - 5; [A[i], B[i]].forEach((v, j) => s += `<rect x="${x + j * w}" y="${y(v)}" width="${w - 1}" height="${b - y(v)}" fill="var(--${j ? 'fill' : 't2'})"/>` + tx(x + j * w + w / 2, y(v) - 5, v)); s += tx(x + w, b + 18, n); });
  return svg(340, 222, s, `${title}: ` + labels.map((n, i) => `${n} ${names[0]} ${A[i]}, ${names[1]} ${B[i]}`).join('; '));
}
export { dash };
