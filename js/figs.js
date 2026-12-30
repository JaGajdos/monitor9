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
