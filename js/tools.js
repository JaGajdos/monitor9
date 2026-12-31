// Pracovná plocha počas testu: papier (kreslenie, text) a pri ňom kalkulačka alebo vzorce
import { evaluate, show } from './calc.js';
import { FORMULAS } from '../data/formulas.js?v=8';
const H = 1400, LINE = 22; // výška papiera a riadok mriežky v px
const KEYS = ['7', '8', '9', '÷', '(', ')', '4', '5', '6', '×', '√', 'x²', '1', '2', '3', '−', 'C', '⌫', '0', ',', '±', '+', '='];
const NAMES = { C: 'Vymazať všetko', '⌫': 'Vymazať posledný znak', '√': 'Odmocnina', 'x²': 'Na druhú', '÷': 'Delené', '×': 'Krát', '−': 'Mínus', '+': 'Plus', '=': 'Rovná sa', ',': 'Desatinná čiarka', '±': 'Zmeniť znamienko', '(': 'Ľavá zátvorka', ')': 'Pravá zátvorka' };
const SYM = ['+', '−', '·', ':', '=', '²', '√', 'π'];
const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {
  pen: ico('M4 20l1-5L16 4l4 4L9 19zM14 6l4 4'), text: ico('M5 7V4h14v3M12 4v16M9 20h6'), rub: ico('M8 20l-5-5L14 4l7 7-9 9zM8 10l7 7M8 20h13'), hand: ico('M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3'),
  undo: ico('M8 5L4 9l4 4M4 9h10a6 6 0 010 12h-3'), clear: ico('M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6'), big: ico('M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7'),
  copy: ico('M9 9h11v11H9zM15 9V4H4v11h5')
};
const esc = t => t.replace(/[&<>]/g, c => `&#${c.charCodeAt(0)};`);
const flat = FORMULAS.flatMap(([, f]) => f);
let el, cv, g, cx, layer, o, q, fig = '', open = false, side = '', tool = 'pen', big = false, cur = null;
let ed = null, closed = 0, drag = null; // upravovaný text, čas zatvorenia, presúvaný text
let ex = '', prev = '', fresh = false, err = false;

export function initTools(opts) { // { notes, saveNotes, insert, canInsert }
  o = opts; el = document.querySelector('#tools');
  const tb = (t, n) => `<button data-t="${t}">${I[t]}<span>${n}</span></button>`;
  el.innerHTML = `<div class="panel" hidden>
    <div class="task" tabindex="0" aria-label="Zadanie úlohy"></div>
    <div class="tb" role="toolbar" aria-label="Papier">${tb('pen', 'Pero')}${tb('text', 'Text')}${tb('rub', 'Guma')}${tb('hand', 'Posun')}${tb('undo', 'Späť')}${tb('clear', 'Zmazať')}${tb('big', 'Celý')}</div>
    <div class="sym" role="toolbar" aria-label="Znaky" hidden>${SYM.map(c => `<button data-c="${c}">${c}</button>`).join('')}<button class="primary" data-c="ok">Hotovo</button></div>
    <div class="work">
      <div class="paper"><div class="sheet"><div class="bg" aria-hidden="true"></div><canvas aria-label="Papier na poznámky a výpočty"></canvas><div class="txt"></div></div><p class="tip" hidden>Ťukni na papier a píš</p><p class="toast" role="status"></p></div>
      <div class="calc" hidden>
        <div class="disp" aria-live="polite"><small></small><output></output></div>
        <div class="keys">${KEYS.map(k => `<button data-k="${k}" class="${/^[\d,]$/.test(k) ? 'dg' : k === '=' ? 'eq' : ''}" ${NAMES[k] ? `aria-label="${NAMES[k]}"` : ''}>${k}</button>`).join('')}</div>
        <div class="two"><button class="put">Na papier</button><button class="ins primary">Do odpovede</button></div>
      </div>
      <div class="vz" hidden>${FORMULAS.map(([t, f]) => `<h4>${t}</h4>${f.map(x => { const n = flat.indexOf(x); return `<div class="vr"><span><small>${x[0]}</small>${x[2] ?? x[1]}</span><button data-copy="${n}" aria-label="Kopírovať: ${x[0]}" title="Kopírovať">${I.copy}</button><button data-put="${n}" aria-label="Vložiť na papier: ${x[0]}">Na papier</button></div>`; }).join('')}`).join('')}</div>
    </div></div>
  <nav class="dock" aria-label="Pomôcky"><button data-o="paper"></button><button data-o="calc">Kalkulačka</button><button data-o="vz">Vzorce</button></nav>`;
  cv = el.querySelector('canvas'); g = cv.getContext('2d'); cx = el.querySelector('.sheet'); layer = el.querySelector('.txt');
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.o) toggle(d.o); else if (d.t) paperTool(d.t); else if (d.k) key(d.k); else if (d.c) symbol(d.c);
    else if (d.put) put(flat[d.put][1]); else if (d.copy) copy(flat[d.copy][1]);
    else if (b.classList.contains('put')) put(fresh && prev ? `${prev} ${ex}` : ex);
    else if (b.classList.contains('ins')) { o.insert(ex.replace('−', '-')); toast('Vložené do odpovede'); }
  });
  // Znaky sa vkladajú do rozpísaného textu, klávesnica sa pri tom nesmie zavrieť
  for (const t of ['pointerdown', 'mousedown']) el.querySelector('.sym').addEventListener(t, e => e.preventDefault());
  cv.addEventListener('pointerdown', e => { if (tool === 'hand' || tool === 'text' || e.button) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = { id: e.pointerId, s: { e: tool === 'rub' ? 1 : 0, p: at(e) } }; stroke(cur.s); if (cur.s.e) rubText(e); });
  cv.addEventListener('pointermove', e => {
    if (cur?.id !== e.pointerId) return; const p = cur.s.p, from = p.length - 2;
    const evs = e.getCoalescedEvents?.() ?? []; for (const c of evs.length ? evs : [e]) { const [x, y] = at(c), n = p.length; if (Math.hypot(x - p[n - 2], y - p[n - 1]) >= 2) p.push(x, y); if (cur.s.e) rubText(c); }
    if (p.length - 2 > from) stroke({ e: cur.s.e, p: p.slice(from) });
  });
  const end = e => { if (cur?.id !== e.pointerId) return; add(cur.s); cur = null; mark(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  // Ťuknutie mimo rozpísaného textu ho iba uloží, ďalšie ťuknutie začne nový
  cv.addEventListener('click', e => { if (tool !== 'text') return; if (ed) return commit(); if (Date.now() - closed < 400) return; const [x, y] = at(e); edit({ k: newKey(), x, y: Math.max(0, y - LINE / 2), t: '' }); });
  layer.addEventListener('pointerdown', e => { const b = e.target.closest('.t'); if (!b || e.button) return; b.setPointerCapture(e.pointerId); drag = { b, id: e.pointerId, x: e.clientX, y: e.clientY, s: texts().find(t => t.k === b.dataset.k), moved: false }; });
  layer.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true; drag.to = [clamp(drag.s.x + dx, 0, cx.clientWidth - 40), clamp(drag.s.y + dy, 0, H - LINE)]; drag.b.style.left = drag.to[0] + 'px'; drag.b.style.top = drag.to[1] + 'px';
  });
  const drop = e => { if (drag?.id !== e.pointerId) return; const d = drag; drag = null; if (d.moved) { closed = Date.now(); add({ ...d.s, x: d.to[0], y: d.to[1] }); drawTexts(); } };
  layer.addEventListener('pointerup', drop); layer.addEventListener('pointercancel', drop);
  layer.addEventListener('click', e => { const b = e.target.closest('.t'); if (!b || Date.now() - closed < 400) return; const s = texts().find(t => t.k === b.dataset.k); if (s) edit(s); });
  addEventListener('resize', () => { if (open) layout(); });
  for (const t of ['resize', 'scroll']) window.visualViewport?.addEventListener(t, keyboard);
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => { if (open) draw(); });
  document.addEventListener('keydown', e => {
    if (!open || side !== 'calc' || el.hidden || e.ctrlKey || e.altKey || e.metaKey || e.target.matches('input,textarea') || document.querySelector('dialog[open]')) return;
    if (e.key === 'Enter' && e.target.closest('button') && !e.target.dataset.k) return;
    const k = { '*': '×', '/': '÷', '-': '−', '.': ',', Enter: '=', Backspace: '⌫', Delete: 'C' }[e.key] ?? e.key;
    if (KEYS.includes(k)) { e.preventDefault(); key(k); }
  });
}
export function hideTools() { commit(); el.hidden = true; }
// task je zadanie bez obrázkov, ukáže sa nad papierom, keď papier zakryje úlohu
export function showTools(question, figure, task) {
  commit();
  const changed = q?.id !== question.id; q = question; fig = figure ?? ''; el.hidden = false; el.querySelector('.task').innerHTML = task;
  const mat = q.subj === 'mat'; el.querySelector('[data-o=calc]').hidden = el.querySelector('[data-o=vz]').hidden = !mat;
  if (!mat) side = '';
  if (changed) { cur = drag = null; cx.scrollTop = 0; el.querySelector('.task').scrollTop = 0; }
  layout();
}
export function resetTools() { commit(); open = big = false; side = ''; tool = 'pen'; ex = prev = ''; fresh = err = false; }
function toggle(n) {
  if (n === 'paper') { open = !open; if (!open) { side = ''; big = false; } }
  else if (open && side === n) side = ''; else { open = true; side = n; }
  layout();
}
function layout() {
  const $ = s => el.querySelector(s);
  $('.panel').hidden = !open; $('.calc').hidden = side !== 'calc'; $('.vz').hidden = side !== 'vz';
  // Na malom displeji zaberie papier s kalkulačkou celú obrazovku, zadanie ostane hore
  const full = open && (big || (!!side && !(innerWidth >= 600 && innerHeight >= 600)));
  el.classList.toggle('full', full); el.classList.toggle('duo', !!side); $('.task').hidden = !full;
  el.dataset.tool = tool;
  el.querySelectorAll('[data-o]').forEach(b => b.setAttribute('aria-expanded', open && (b.dataset.o === 'paper' || b.dataset.o === side)));
  el.querySelectorAll('[data-t=pen],[data-t=text],[data-t=rub],[data-t=hand],[data-t=big]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tool || (b.dataset.t === 'big' && big)));
  $('[data-t=big]').hidden = !!side && full;
  cv.style.touchAction = tool === 'hand' || tool === 'text' ? 'pan-y' : 'none'; cv.style.cursor = { hand: 'grab', text: 'text' }[tool] ?? 'crosshair';
  if (open) { $('.bg').innerHTML = fig; draw(); if (!ed) drawTexts(); }
  if (side === 'calc') disp();
  mark(); if (!full && !el.classList.contains('typing')) document.documentElement.style.setProperty('--dock', el.offsetHeight + 'px');
}
let tt = 0;
function toast(m) { const t = el.querySelector('.toast'); t.textContent = m; clearTimeout(tt); tt = setTimeout(() => { t.textContent = ''; }, 1800); }
async function copy(t) {
  let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { // staršie prehliadače
    const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch { /* nepodporované */ } a.remove();
  }
  toast(ok ? 'Skopírované: ' + t : 'Kopírovanie nejde, použi Na papier');
}

/* papier: zoznam krokov úlohy. {e,p} = ťah perom alebo gumou, {c} = zmazanie, {k,x,y,t} = text; posledný krok s rovnakým k platí, prázdny t text maže */
const clamp = (v, a, b) => Math.round(Math.min(b, Math.max(a, v)));
const newKey = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const at = e => { const r = cv.getBoundingClientRect(); return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)]; };
const add = s => { (o.notes()[q.id] ??= []).push(s); o.saveNotes(); };
const visible = () => { const a = o.notes()[q.id] ?? []; return a.slice(a.findLastIndex(s => s.c) + 1); };
const texts = () => { const m = new Map(); visible().forEach(s => { if (s.k) m.set(s.k, s); }); return [...m.values()].filter(s => s.t); };
function mark() {
  const b = el.querySelector('[data-o=paper]'), has = visible().some(s => s.p && !s.e) || texts().length > 0;
  b.textContent = (open ? '✕' : '✎') + ' Papier' + (has ? ' •' : ''); b.setAttribute('aria-label', has ? 'Papier, obsahuje poznámky' : 'Papier');
  el.querySelector('.tip').hidden = tool !== 'text' || !!ed || texts().length > 0;
}
function draw() {
  const w = cx.clientWidth, d = Math.min(devicePixelRatio || 1, 2); if (!w) return;
  cv.width = w * d; cv.height = H * d; cv.style.height = H + 'px'; g.setTransform(d, 0, 0, d, 0, 0); visible().forEach(s => { if (s.p) stroke(s); }); if (cur) stroke(cur.s);
}
function stroke({ e, p }) {
  g.globalCompositeOperation = e ? 'destination-out' : 'source-over'; g.strokeStyle = g.fillStyle = getComputedStyle(cv).color; g.lineWidth = e ? 24 : 2.4; g.lineCap = g.lineJoin = 'round';
  g.beginPath(); g.moveTo(p[0], p[1]); if (p.length === 2) g.lineTo(p[0] + .1, p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke();
}
function paperTool(t) {
  commit();
  if (t === 'undo') { o.notes()[q.id]?.pop(); o.saveNotes(); }
  else if (t === 'clear') { if (visible().length) add({ c: 1 }); } // dá sa vrátiť cez Späť
  else if (t === 'big') big = !big; else tool = t;
  layout();
}
/* text na papieri */
function drawTexts(hot) {
  const w = cx.clientWidth;
  layer.innerHTML = texts().map(s => { const x = Math.min(s.x, Math.max(0, w - 40)); return `<div class="t ${s.k === hot ? 'hot' : ''}" data-k="${s.k}" style="left:${x}px;top:${s.y}px;max-width:${w - x}px">${esc(s.t)}</div>`; }).join('');
}
function rubText(e) {
  for (const b of layer.querySelectorAll('.t')) { const r = b.getBoundingClientRect(); if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) { add({ k: b.dataset.k, t: '' }); b.remove(); } }
}
function edit(s) {
  commit(); drawTexts(); layer.querySelector(`[data-k="${s.k}"]`)?.remove();
  const a = document.createElement('textarea'), w = cx.clientWidth, x = clamp(s.x, 0, Math.max(0, w - 170)); a.value = s.t; a.maxLength = 300; a.rows = 1; a.spellcheck = false; a.autocapitalize = 'off'; a.setAttribute('autocorrect', 'off'); a.setAttribute('aria-label', 'Text na papieri');
  a.style.cssText = `left:${x}px;top:${s.y}px;width:${w - x}px`;
  ed = { a, s, x }; layer.append(a); a.oninput = fit; a.onblur = commit; a.onkeydown = e => { if (e.key === 'Escape') { e.preventDefault(); commit(); } };
  el.querySelector('.tb').hidden = true; el.querySelector('.sym').hidden = false; mark();
  a.focus({ preventScroll: true }); a.setSelectionRange(a.value.length, a.value.length); fit();
}
function fit() { if (!ed) return; const { a, s } = ed; a.style.height = 0; a.style.height = a.scrollHeight + 'px'; reveal(s.y, a.offsetHeight); }
function reveal(y, h) { if (y + h + 6 > cx.scrollTop + cx.clientHeight) cx.scrollTop = y + h + 6 - cx.clientHeight; if (y < cx.scrollTop) cx.scrollTop = Math.max(0, y - 6); }
function commit() {
  if (!ed) return; const { a, s, x } = ed, t = a.value.replace(/\s+$/, ''); ed = null; closed = Date.now(); a.onblur = null; a.remove();
  if (t !== s.t) add({ k: s.k, x: t && !s.t ? x : s.x, y: s.y, t });
  el.querySelector('.tb').hidden = false; el.querySelector('.sym').hidden = true; keyboard(); drawTexts(); mark();
}
function symbol(c) { if (!ed) return; if (c === 'ok') return commit(); const { a } = ed; a.setRangeText(c, a.selectionStart, a.selectionEnd, 'end'); a.focus({ preventScroll: true }); fit(); }
// Klávesnica mobilu prekryje spodok stránky, papier sa preto posunie nad ňu
function keyboard() {
  const v = window.visualViewport, on = !!ed && !!v && v.scale < 1.05 && innerHeight - v.height > 100;
  if (!on && !el.classList.contains('typing')) return;
  el.classList.toggle('typing', on); el.style.bottom = on ? Math.max(0, innerHeight - v.height - v.offsetTop) + 'px' : ''; el.style.setProperty('--vv', on ? v.height + 'px' : '');
  if (on) fit(); else layout();
}
// Vloží text na prvé voľné miesto vo viditeľnej časti papiera, ďalší vždy pod predošlý
function put(t) {
  if (!t) return toast('Najprv niečo vypočítaj'); commit();
  const used = texts().map(s => { const b = layer.querySelector(`[data-k="${s.k}"]`); return [s.y, s.y + (b?.offsetHeight ?? LINE)]; });
  visible().forEach(({ e, p }) => { if (p && !e) { const y = p.filter((_, i) => i % 2); used.push([Math.min(...y), Math.max(...y)]); } });
  const f = el.querySelector('.bg svg'); if (f) used.push([0, f.getBoundingClientRect().height + 12]);
  let y = Math.ceil(cx.scrollTop / LINE) * LINE; const from = y;
  while (used.some(([a, b]) => y < b && y + LINE > a)) { y += LINE; if (y > H - 2 * LINE) { y = from; break; } }
  const k = newKey(); add({ k, x: 11, y, t }); drawTexts(k); reveal(y, LINE * 2); mark(); toast('Vložené na papier');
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
  const b = el.querySelector('.ins'); b.hidden = !o.canInsert(); b.disabled = !/^−?\d+(,\d+)?$/.test(ex); el.querySelector('.calc .put').disabled = !ex;
}
