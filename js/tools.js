// Pomôcky počas testu: papier na poznámky a kalkulačka
import { evaluate, show } from './calc.js';
const H = 1400, KEYS = ['C', '(', ')', '⌫', '√', 'x²', '÷', '×', '7', '8', '9', '−', '4', '5', '6', '+', '1', '2', '3', '=', '0', ',', '±'];
const NAMES = { C: 'Vymazať všetko', '⌫': 'Vymazať posledný znak', '√': 'Odmocnina', 'x²': 'Na druhú', '÷': 'Delené', '×': 'Krát', '−': 'Mínus', '+': 'Plus', '=': 'Rovná sa', ',': 'Desatinná čiarka', '±': 'Zmeniť znamienko', '(': 'Ľavá zátvorka', ')': 'Pravá zátvorka' };
let el, cv, g, cx, o, q, fig = '', open = '', tool = 'pen', big = false, cur = null;
let ex = '', prev = '', fresh = false, err = false;

export function initTools(opts) { // { notes, saveNotes, insert, canInsert }
  o = opts; el = document.querySelector('#tools');
  el.innerHTML = `<div class="panel" hidden>
    <div class="paper" hidden>
      <div class="tb" role="toolbar" aria-label="Papier">
        <button data-t="pen">Pero</button><button data-t="rub">Guma</button><button data-t="hand">Posúvať</button>
        <span class="grow"></span><button data-t="undo" aria-label="Krok späť">↶</button><button data-t="clear">Zmazať</button><button data-t="big" aria-label="Zväčšiť alebo zmenšiť papier">⤢</button>
      </div>
      <div class="sheet"><div class="bg" aria-hidden="true"></div><canvas aria-label="Papier na poznámky a výpočty"></canvas></div>
    </div>
    <div class="calc" hidden>
      <div class="disp" aria-live="polite"><small></small><output></output></div>
      <div class="keys">${KEYS.map(k => `<button data-k="${k}" class="${/^[\d,]$/.test(k) ? 'dg' : k === '=' ? 'eq' : ''}" ${NAMES[k] ? `aria-label="${NAMES[k]}"` : ''}>${k}</button>`).join('')}</div>
      <button class="ins primary">Vložiť do odpovede</button>
    </div></div>
  <nav class="dock" aria-label="Pomôcky"><button data-o="paper">✎ Papier</button><button data-o="calc">Kalkulačka</button><button data-a="formulas">Vzorce</button></nav>`;
  cv = el.querySelector('canvas'); g = cv.getContext('2d'); cx = el.querySelector('.sheet');
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.o) toggle(d.o); else if (d.t) paperTool(d.t); else if (d.k) key(d.k);
    else if (b.classList.contains('ins')) o.insert(ex.replace('−', '-'));
  });
  cv.addEventListener('pointerdown', e => { if (tool === 'hand' || e.button) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = { id: e.pointerId, s: { e: tool === 'rub' ? 1 : 0, p: at(e) } }; stroke(cur.s); });
  cv.addEventListener('pointermove', e => {
    if (cur?.id !== e.pointerId) return; const p = cur.s.p, from = p.length - 2;
    const evs = e.getCoalescedEvents?.() ?? []; for (const c of evs.length ? evs : [e]) { const [x, y] = at(c), n = p.length; if (Math.hypot(x - p[n - 2], y - p[n - 1]) >= 2) p.push(x, y); }
    if (p.length - 2 > from) stroke({ e: cur.s.e, p: p.slice(from) });
  });
  const end = e => { if (cur?.id !== e.pointerId) return; (o.notes()[q.id] ??= []).push(cur.s); cur = null; o.saveNotes(); mark(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  addEventListener('resize', () => { if (open === 'paper') draw(); });
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => { if (open === 'paper') draw(); });
  document.addEventListener('keydown', e => {
    if (open !== 'calc' || el.hidden || e.ctrlKey || e.altKey || e.metaKey || e.target.matches('input') || document.querySelector('dialog[open]')) return;
    const k = { '*': '×', '/': '÷', '-': '−', '.': ',', Enter: '=', Backspace: '⌫', Delete: 'C' }[e.key] ?? e.key;
    if (KEYS.includes(k)) { e.preventDefault(); key(k); }
  });
}
export function hideTools() { el.hidden = true; }
export function showTools(question, figure) {
  const changed = q?.id !== question.id; q = question; fig = figure ?? ''; el.hidden = false;
  const mat = q.subj === 'mat'; el.querySelector('[data-o=calc]').hidden = el.querySelector('[data-a=formulas]').hidden = !mat;
  if (!mat && open === 'calc') open = '';
  if (changed) { cur = null; cx.scrollTop = 0; }
  layout();
}
export function resetTools() { open = ''; big = false; tool = 'pen'; ex = prev = ''; fresh = err = false; }
function toggle(n) { open = open === n ? '' : n; layout(); }
function layout() {
  el.querySelector('.panel').hidden = !open; el.querySelector('.paper').hidden = open !== 'paper'; el.querySelector('.calc').hidden = open !== 'calc';
  el.classList.toggle('big', big && open === 'paper');
  el.querySelectorAll('[data-o]').forEach(b => b.setAttribute('aria-expanded', b.dataset.o === open));
  el.querySelectorAll('[data-t=pen],[data-t=rub],[data-t=hand]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tool));
  cv.style.touchAction = tool === 'hand' ? 'pan-y' : 'none'; cv.style.cursor = tool === 'hand' ? 'grab' : 'crosshair';
  if (open === 'paper') { el.querySelector('.bg').innerHTML = fig; draw(); }
  if (open === 'calc') disp();
  mark(); document.documentElement.style.setProperty('--dock', el.offsetHeight + 'px');
}
/* papier */
const at = e => { const r = cv.getBoundingClientRect(); return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)]; };
const visible = () => { const a = o.notes()[q.id] ?? []; return a.slice(a.findLastIndex(s => s.c) + 1); };
function mark() { const b = el.querySelector('[data-o=paper]'), has = visible().length > 0; b.textContent = (open === 'paper' ? '✕' : '✎') + ' Papier' + (has ? ' •' : ''); b.setAttribute('aria-label', has ? 'Papier, obsahuje poznámky' : 'Papier');
  el.querySelector('[data-o=calc]').textContent = (open === 'calc' ? '✕ ' : '') + 'Kalkulačka'; }
function draw() {
  const w = cx.clientWidth, d = Math.min(devicePixelRatio || 1, 2); if (!w) return;
  cv.width = w * d; cv.height = H * d; cv.style.height = H + 'px'; g.setTransform(d, 0, 0, d, 0, 0); visible().forEach(stroke); if (cur) stroke(cur.s);
}
function stroke({ e, p }) {
  g.globalCompositeOperation = e ? 'destination-out' : 'source-over'; g.strokeStyle = g.fillStyle = getComputedStyle(cv).color; g.lineWidth = e ? 24 : 2.4; g.lineCap = g.lineJoin = 'round';
  g.beginPath(); g.moveTo(p[0], p[1]); if (p.length === 2) g.lineTo(p[0] + .1, p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke();
}
function paperTool(t) {
  if (t === 'undo') { o.notes()[q.id]?.pop(); o.saveNotes(); }
  else if (t === 'clear') { if (visible().length) { o.notes()[q.id].push({ c: 1 }); o.saveNotes(); } } // dá sa vrátiť cez ↶
  else if (t === 'big') big = !big; else tool = t;
  layout();
}
/* kalkulačka */
function key(k) {
  err = false;
  if (k === 'C') { ex = prev = ''; fresh = false; }
  else if (k === '⌫') { ex = fresh ? '' : ex.slice(0, -1); fresh = false; }
  else if (k === '=') { if (ex && !fresh) try { const v = show(evaluate(ex)); prev = ex + ' ='; ex = v; fresh = true; } catch { err = true; } }
  else if (k === '±') { ex = /^−\(.*\)$/.test(ex) ? ex.slice(2, -1) : /^−[\d,]+$/.test(ex) ? ex.slice(1) : /^[\d,]*$/.test(ex) ? '−' + ex : `−(${ex})`; fresh = false; }
  else {
    const c = k === 'x²' ? '²' : k;
    if (fresh && /[\d,(√]/.test(c)) ex = '';
    if (/[+×÷]/.test(c) && !ex) return disp();
    if (/[+−×÷]/.test(c) && /[+−×÷]$/.test(ex) && !(c === '−' && /[×÷]$/.test(ex))) ex = ex.replace(/[+−×÷]+$/, '');
    if (c === ',') { const n = /[\d,]*$/.exec(ex)[0]; if (n.includes(',')) return disp(); if (!n) ex += '0'; }
    if (ex.length < 60) ex += c; fresh = false;
  }
  disp();
}
function disp() {
  const out = el.querySelector('output'); el.querySelector('.disp small').textContent = err ? 'Výraz sa nedá vypočítať' : prev;
  out.textContent = ex || '0'; out.scrollLeft = out.scrollWidth;
  const b = el.querySelector('.ins'); b.hidden = !o.canInsert(); b.disabled = !/^−?\d+(,\d+)?$/.test(ex);
}
