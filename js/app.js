import { SUBJECTS, QUESTIONS, CONTEXTS } from '../data/index.js?v=10';
import { isCorrect, isNear, isEmpty, answerText } from './check.js';
import { initTools, showTools, hideTools, resetTools } from './tools.js?v=8';
import { compose, pick } from './compose.js';
import { LESSONS } from '../data/learn.js?v=10';
import { MODEL } from '../data/model.js?v=4';
import HM from '../data/hints-mat.js?v=10';
import HS from '../data/hints-sjl.js?v=10';
import * as rep from './report.js?v=7';

const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('monitor9.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('monitor9.' + k, JSON.stringify(v)); } catch { /* súkromný režim */ } }
};
let S = store.get('session', null);
if (S && !(Array.isArray(S.ids) && S.ids.length && S.ids.every(i => QUESTIONS[i]))) S = null;
let prefs = store.get('prefs', { mode: 'end', timer: true });
let notes = store.get('notes', {});
let tick = 0, last = 0;
const save = () => store.set('session', S);
const pct = (a, b) => Math.round(a / b * 100);
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const plural = (n, a, b, c) => n === 1 ? a : n >= 2 && n <= 4 ? b : c;
const answered = () => S.ids.filter(i => !isEmpty(S.ans[i])).length;
const daysLeft = () => { const n = new Date(); return Math.round((Date.UTC(2027, 2, 17) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };

/* ---------- rozloženie stránky: bočné menu, sivý pás s nadpisom, obsah ---------- */
const sec = (id, n) => `<button data-a="sec" data-t="${id}">${n}</button>`;
const page = (side, hero, main) => `<div class="page"><nav class="side" aria-label="Na tejto stránke">${side.join('')}</nav><div class="hero">${hero}</div><div class="main">${main}</div></div>`;
const crumbs = (...c) => `<p class="crumbs"><a href="#/">Úvod</a>${c.map(([n, h]) => `<i>&gt;</i>${h ? `<a href="#/${h}">${n}</a>` : `<b>${n}</b>`}`).join('')}</p>`;

/* ---------- úvod ---------- */
const TABS = { ucivo: 'Učivo', mat: 'Matematika', sjl: 'Slovenčina' };
const learnTab = () => `<p class="muted">Krátke návody, ako riešiť jednotlivé typy úloh. Každý si môžeš hneď vyskúšať.</p>
  <div class="box rows"><span class="lab">Návody</span>${Object.keys(SUBJECTS).map(k => `<button data-a="learn" data-s="${k}"><span><b>${TABS[k]}</b><small>${LESSONS.filter(l => l.subj === k).length} krátkych návodov</small></span></button>`).join('')}</div>`;
const testsTab = (k, best) => { const s = SUBJECTS[k]; return `<p class="muted">30 úloh, ${s.minutes} minút. ${s.info}.</p>
  <div class="box rows"><span class="lab">Testy</span><button data-a="random" data-s="${k}"><span><b>Náhodný test</b><small>${k === 'mat' ? '30 úloh rovnomerne zo všetkých tém' : '30 úloh v rovnakom zložení ako na monitore'}, prednostne nové</small></span></button>${MODEL[k].map((t, i) => row(k, i, best[t.id])).join('')}</div>
  <details class="plus"><summary>Precvičiť jednu tému</summary><p class="muted">10 náhodných úloh, prednostne nové, bez časového limitu.</p>
  <div class="chips">${Object.entries(s.topics).map(([t, n]) => `<button data-a="topic" data-s="${k}" data-t="${t}">${n}</button>`).join('')}</div></details>`; };
const row = (k, i, best) => `<button data-a="model" data-s="${k}" data-i="${i}"><span><b>Vzorový test ${i + 1}</b><small>${best !== undefined ? `Najlepší výsledok ${best} z 30` : 'Zatiaľ nevypracovaný'}</small></span></button>`;
function home() {
  stopTimer(); hideTools(); app.className = '';
  const best = store.get('best', {}), d = daysLeft();
  const tab = TABS[prefs.tab] ? prefs.tab : 'mat', sw = attr => Object.entries(TABS).map(([k, n]) => `<button data-a="tab" data-t="${k}" ${attr(k)}>${n}</button>`);
  app.innerHTML = page(sw(k => k === tab ? 'aria-current="true"' : ''), `
  <p class="over">Školský rok 2026/2027</p><h1>Monitor 9</h1>
  <p>Cvičné testy v štýle Testovania 9. Vyber si test, vypracuj ho a pri každej úlohe si pozri vysvetlenie. Stačí ti mobil: papier na výpočty aj kalkulačku máš priamo v teste.</p>`, `
  ${d > 0 ? `<div class="date"><div><b>17.3.</b>2027 st</div><p><b>Testovanie 9 – matematika a slovenčina</b><br>${plural(d, 'Zostáva', 'Zostávajú', 'Zostáva')} ${d} ${plural(d, 'deň', 'dni', 'dní')}</p></div>` : ''}
  ${S && !S.done ? `<div class="card box row"><span class="lab">Rozpracované</span><div class="grow"><b>${S.title}</b><br><span class="muted">Zodpovedané ${answered()} z ${S.ids.length}</span></div><div class="row"><button data-a="cancel">Zrušiť</button><button class="primary" data-a="resume">Pokračovať</button></div></div>` : ''}
  <div class="tabs" role="tablist" aria-label="Sekcie">${sw(k => `role="tab" id="t-${k}" aria-controls="panel" aria-selected="${k === tab}" tabindex="${k === tab ? 0 : -1}"`).join('')}</div>
  <section id="panel" role="tabpanel" aria-labelledby="t-${tab}">${tab === 'ucivo' ? learnTab() : testsTab(tab, best)}</section>
  <footer class="muted">
    <p>Úlohy sú pôvodné a cvičné. Stránka nie je oficiálnym webom NIVaM ani Testovania 9. Oficiálne testy z minulých rokov nájdeš na <a href="https://www2.nucem.sk/sk/merania/narodne-merania/testovanie-9">stránke NIVaM</a>.</p>
    <p>Cvičíš ako <b>${esc(rep.user().nick)}</b>. <a href="#/prezyvka">Zmeniť prezývku</a></p><p>Odpovede, výsledky a nahlásené chyby sa posielajú autorovi stránky. <a href="#/prezyvka">Čo sa posiela</a></p>
  </footer>`);
}

function cancel() {
  cur = null;
  S = null; notes = {}; save(); store.set('notes', notes); resetTools(); dlg.close(); home();
}
// Okno pred každým testom: spôsob vyhodnotenia a meranie času. Naposledy zvolené možnosti sú predvyplnené.
let next = null;
const hintOf = id => { const [f, n] = id.split('-'); return (HM[f] ?? HS[f])[n - 1]; };
function ask(o) {
  next = o; const n = o.ids.length;
  openDlg(`<h3>${o.title}</h3><p class="muted">${n} ${plural(n, 'úloha', 'úlohy', 'úloh')}${o.limit ? `, ${o.limit / 60} minút` : ', bez časového limitu'}</p>
  <div role="radiogroup" aria-labelledby="lm"><p id="lm"><b>Kedy vyhodnotiť odpovede?</b></p>
    <label class="opt"><input type="radio" name="mode" value="end" ${prefs.mode === 'end' ? 'checked' : ''}><span>Až na konci <span class="muted">– ako na skutočnom monitore</span></span></label>
    <label class="opt"><input type="radio" name="mode" value="each" ${prefs.mode === 'each' ? 'checked' : ''}><span>Po každej otázke <span class="muted">– hneď uvidíš aj vysvetlenie</span></span></label>
  </div>
  ${o.limit ? `<label class="opt sep"><input type="checkbox" id="timer" ${prefs.timer ? 'checked' : ''}><span>Merať čas <span class="muted">– po uplynutí limitu sa test sám ukončí</span></span></label>` : ''}
  <label class="opt sep"><input type="checkbox" id="hints" ${prefs.hints ? 'checked' : ''}><span>Tréning s nápovedami <span class="muted">– pri každej úlohe si môžeš ukázať krátku nápovedu. Výsledok sa neráta medzi najlepšie.</span></span></label>
  ${S && !S.done && answered() ? `<p class="trap"><b>Pozor!</b> Máš rozpracované: ${S.title}. Keď začneš nový test, rozpracovaný sa zahodí.</p>` : ''}
  <div class="nav"><button data-a="close">Späť</button><button class="primary" data-a="begin">Začať</button></div>`);
}
function start(o) {
  S = { ans: {}, flag: {}, chk: {}, i: 0, elapsed: 0, limit: 0, mode: prefs.mode, timed: false, done: false, ...o };
  notes = {}; store.set('notes', notes); resetTools();
  save(); go('test');
}

/* ---------- posielanie výsledkov ---------- */
let cur = null, since = 0; // otvorená úloha a čas, odkedy sa na nej pracuje
const plain = h => String(h).replace(/<svg.*?<\/svg>/gs, ' [obrázok] ').replace(/<i>([^<]*)<\/i><i>([^<]*)<\/i>/g, ' $1/$2 ').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const shown = (q, a) => isEmpty(a) ? '' : q.type === 'choice' ? `${'ABCD'[a]}: ${plain(q.options[a])}` : String(a);
const modeName = () => S.mode === 'each' ? 'po každej otázke' : 'na konci';
function spend() { if (cur && since && !S.chk[cur]) { S.sec ??= {}; S.sec[cur] = (S.sec[cur] ?? 0) + Math.min(900, (Date.now() - since) / 1000); } since = cur ? Date.now() : 0; }
function reportTest() {
  const got = S.ids.filter(i => !isEmpty(S.ans[i]) && (S.done || S.mode === 'end' || S.chk[i]));
  rep.push('t', S.sid, { t0: S.t0, t: Date.now(), title: S.title, mode: modeName() + (S.hints ? ` · nápovedy ${Object.keys(S.hint ?? {}).length}` : ''), n: S.ids.length, answered: got.length, ok: got.filter(i => isCorrect(QUESTIONS[i], S.ans[i])).length, sec: Math.round(Object.values(S.sec ?? {}).reduce((a, b) => a + b, 0)), done: S.done });
}
// Zavolá sa pri odchode z úlohy, po kontrole, na konci testu a pri skrytí stránky. Nezmenenú odpoveď neposiela znova.
function report(bye = false) {
  if (!cur || !S) return; spend(); S.sent ??= {};
  let any = false;
  for (const id of S.done ? S.ids : [cur]) {
    const q = QUESTIONS[id], a = S.ans[id];
    if ((S.mode === 'each' && !S.chk[id] && !S.done) || (S.sent[id] ?? '') === String(a ?? '')) continue;
    any = true; S.sent[id] = String(a ?? '');
    rep.push('q', `${S.sid}/${id}`, { t: Date.now(), title: S.title, mode: modeName() + (hintUsed(id) ? ' · nápoveda' : ''), subj: SUBJECTS[q.subj].name, topic: SUBJECTS[q.subj].topics[q.topic], no: S.ids.indexOf(id) + 1, id, q: plain(q.q).slice(0, 180), a: shown(q, a), c: q.type === 'choice' ? shown(q, q.answer) : answerText(q), ok: isCorrect(q, a), sec: Math.round(S.sec?.[id] ?? 0) });
  }
  if (any || S.done) reportTest();
  if (any || !bye) save(); // pri skrytí bez novej odpovede neprepisuj test z inej karty
  rep.flush(bye);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { report(true); since = 0; } else { if (cur) since = Date.now(); rep.flush(); } });

/* ---------- nahlásenie chyby v úlohe ---------- */
const bugBtn = id => `<p class="bug"><button data-a="bug" data-q="${id}">Nahlásiť chybu v úlohe</button></p>`;
function bugDlg(id) {
  const open = S.done || S.chk[id]; // dôvody o riešení sa ponúknu, až keď ho žiak vidí
  const why = [...(open ? ['Správna odpoveď je zle', 'Moja odpoveď mala byť uznaná'] : []), 'Nejasné zadanie', 'Chyba v texte alebo obrázku', ...(open ? ['Nezrozumiteľné vysvetlenie'] : []), ...(hintUsed(id) ? ['Zlá nápoveda'] : []), 'Niečo iné'];
  openDlg(`<h3>Čo je v úlohe zle?</h3><div role="radiogroup" aria-label="Čo je v úlohe zle">${why.map(w => `<label class="opt"><input type="radio" name="why" value="${w}"><span>${w}</span></label>`).join('')}</div>
  <label class="note">Poznámka (nepovinná)<textarea id="bugnote" rows="3" maxlength="500"></textarea></label>
  <p id="bugmsg" role="status"></p><div class="nav"><button data-a="close">Zrušiť</button><button class="primary" data-a="sendbug" data-q="${id}">Odoslať</button></div>`);
}
function sendBug(id) {
  const why = $('input[name=why]:checked')?.value, note = $('#bugnote').value.trim(), q = QUESTIONS[id], a = S.ans[id];
  if (!why) { $('#bugmsg').textContent = 'Vyber, čo je zle.'; return; }
  if (why === 'Niečo iné' && !note) { $('#bugmsg').textContent = 'Napíš do poznámky, čo je zle.'; return $('#bugnote').focus(); }
  rep.push('e', 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), { t: Date.now(), id, subj: SUBJECTS[q.subj].name, topic: SUBJECTS[q.subj].topics[q.topic], q: plain(q.q).slice(0, 180), why, note, a: shown(q, a), c: q.type === 'choice' ? shown(q, q.answer) : answerText(q), title: S.title });
  rep.flush();
  dlg.innerHTML = '<h3>Ďakujeme, chyba je nahlásená</h3><div class="nav"><button class="primary" data-a="close">Zavrieť</button></div>';
}

/* ---------- nápovedy (iba v tréningu) ---------- */
// S.hint[id]: 1 = zobrazená, 0 = použitá a skrytá
const bulb = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8.5 14.5a6 6 0 117 0c-.6.5-1 1.2-1 2V18h-5v-1.5c0-.8-.4-1.5-1-2z"/></svg>';
const hintUsed = id => id in (S.hint ?? {});
const hintText = id => S.hints && S.hint?.[id] ? `<p class="tipbox"><b>Nápoveda:</b> ${esc(hintOf(id))}</p>` : '';
const hintBtn = id => `<button class="bulb" data-a="hint" aria-expanded="${!!S.hint?.[id]}">${bulb}Nápoveda</button>`;
function toggleHint() {
  const id = S.ids[S.i]; (S.hint ??= {})[id] = S.hint[id] ? 0 : 1; save();
  $('#hint').innerHTML = hintText(id); document.querySelectorAll('[data-a=hint]').forEach(b => b.setAttribute('aria-expanded', !!S.hint[id]));
  const t = $('#tools .task'); t.querySelector('.tipbox')?.remove(); t.insertAdjacentHTML('beforeend', hintText(id));
  if (S.hint[id] && !t.hidden) t.scrollTop = t.scrollHeight;
}

/* ---------- test ---------- */
const ctxHtml = q => q.ctx ? CONTEXTS[q.ctx] : null;
function input(q, locked) {
  const a = S.ans[q.id];
  if (q.type === 'choice') return `<div class="choices" role="group" aria-label="Možnosti">${q.options.map((o, i) => {
    const sel = a === i;
    const c = locked ? (i === q.answer ? 'good' : sel ? 'wrong' : '') : sel ? 'sel' : '';
    const sr = locked ? (i === q.answer ? ' (správna odpoveď)' : sel ? ' (tvoja odpoveď)' : '') : '';
    return `<button class="ch ${c}" data-a="pick" data-i="${i}" ${locked ? 'disabled' : `aria-pressed="${sel}"`}><span class="l">${'ABCD'[i]}</span><span>${o}${sr ? `<span class="muted">${sr}</span>` : ''}</span></button>`;
  }).join('')}</div>`;
  const num = q.type === 'number';
  return `<div class="ans ${num ? 'num' : ''}"><input id="in" aria-label="Tvoja odpoveď" placeholder="Odpoveď" value="${esc(a ?? '')}" ${num ? 'inputmode="decimal"' : ''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${locked ? 'disabled' : ''}>${q.unit ? `<span>${q.unit}</span>` : ''}${num && !locked ? '<button data-a="sign" aria-label="Zmeniť znamienko">+/−</button>' : ''}</div>`;
}
function solution(q) {
  const a = S.ans[q.id], ok = isCorrect(q, a), l = lessonOf(q.id);
  return `<div class="sol ${ok ? 'ok' : 'no'}" role="status"><div class="verdict">${ok ? '✓ Správne' : isEmpty(a) ? '✗ Bez odpovede' : '✗ Nesprávne'}</div>
  ${isNear(q, a) ? '<p>Slovo máš správne, ale je v ňom chyba v pravopise. Na monitore by sa odpoveď neuznala.</p>' : ''}
  ${ok ? '' : `<p>Správna odpoveď: <b>${answerText(q)}</b></p>`}
  <p>${q.explain}</p>
  ${q.why ? `<ul class="why">${q.why.map((w, i) => w ? `<li><b>${'ABCD'[i]}</b> – ${w}</li>` : '').join('')}</ul>` : ''}
  <p><button class="hint" data-a="lesson" data-s="${q.subj}" data-l="${l.id}">Ako na to: ${l.title}</button></p></div>`;
}
function test() {
  if (!S || S.done) return go(S ? 'vysledok' : '');
  const q = QUESTIONS[S.ids[S.i]], c = ctxHtml(q), n = S.ids.length, locked = !!S.chk[q.id], end = S.i === n - 1;
  if (cur !== q.id) { cur = q.id; since = Date.now(); }
  S.sid ??= Date.now().toString(36) + Math.random().toString(36).slice(2, 8); S.t0 ??= Date.now();
  app.className = 'run' + (c ? ' wide' : '');
  app.innerHTML = `
  <div class="bar"><button data-a="home" aria-label="Domov">✕</button><span class="t">${S.title}</span>${S.timed ? '<span class="timer" id="tm"></span>' : ''}<button data-a="list">${S.i + 1} / ${n} ▾</button></div>
  <div class="prog"><i style="width:${pct(answered(), n)}%"></i></div>
  <div class="split ${c ? 'has' : ''}">
    ${c ? `<details class="card ctx" open><summary>${c.title}</summary><div class="body" tabindex="0">${c.html}</div></details>` : ''}
    <section class="card">
      <div class="qn"><span>Úloha ${String(S.i + 1).padStart(2, '0')}</span><span class="row">${S.hints && !locked ? hintBtn(q.id) : ''}<button data-a="flag" aria-pressed="${!!S.flag[q.id]}">⚑ Vrátiť sa</button></span></div>
      <div class="q">${q.q}</div>
      <div id="hint" role="status">${locked ? '' : hintText(q.id)}</div>
      ${input(q, locked)}
      <div id="sol">${locked ? solution(q) : ''}</div>
      ${S.mode === 'each' && !locked ? `<p><button class="primary" id="chk" data-a="check" ${isEmpty(S.ans[q.id]) ? 'disabled' : ''}>Skontrolovať</button></p>` : ''}
      <div class="nav"><button data-a="prev" ${S.i ? '' : 'disabled'}>Späť</button><button class="${S.mode === 'end' || locked ? 'primary' : ''}" data-a="${end ? 'finish' : 'next'}">${end ? 'Ukončiť test' : 'Ďalej'}</button></div>
      ${bugBtn(q.id)}
    </section>
  </div>`;
  const noFig = h => h.replace(/<svg.*?<\/svg>/gs, '');
  showTools(q, (q.q + (c?.html ?? '')).match(/<svg.*?<\/svg>/s)?.[0], (c ? noFig(c.html) : '') + noFig(q.q) + (q.type === 'choice' && !/<svg/.test(q.options.join('')) ? `<p class="muted">${q.options.map((x, i) => `<b>${'ABCD'[i]}</b> ${x}`).join(' &nbsp; ')}</p>` : '') + (S.hints && !locked ? hintBtn(q.id) + hintText(q.id) : ''));
  startTimer();
}
function move(i) {
  report();
  const same = QUESTIONS[S.ids[S.i]].ctx && QUESTIONS[S.ids[S.i]].ctx === QUESTIONS[S.ids[i]].ctx;
  const top = same ? $('.ctx .body')?.scrollTop : 0, open = same ? $('.ctx')?.open : true;
  S.i = i; save(); test();
  if (same) { $('.ctx').open = open; $('.ctx .body').scrollTop = top; } else scrollTo(0, 0);
}
function startTimer() {
  if (!S.timed) return; showTime();
  if (tick) return; last = Date.now();
  tick = setInterval(() => {
    const now = Date.now(); S.elapsed += (now - last) / 1000; last = now; save(); showTime();
    if (S.elapsed >= S.limit) { dlg.close(); finish(); alert('Čas vypršal, test sa ukončil.'); }
  }, 1000);
}
function stopTimer() { clearInterval(tick); tick = 0; }
function showTime() { const e = $('#tm'); if (!e) return; const r = Math.max(0, S.limit - S.elapsed); e.textContent = mmss(r); e.classList.toggle('low', r < 300); }
function openDlg(h) { dlg.innerHTML = h; dlg.showModal(); dlg.scrollTop = 0; }
const listHtml = () => `<h3>Prehľad úloh</h3><div class="grid">${S.ids.map((id, i) => `<button data-a="jump" data-i="${i}" class="${isEmpty(S.ans[id]) ? '' : 'done'} ${i === S.i ? 'cur' : ''} ${S.flag[id] ? 'fl' : ''}" aria-label="Úloha ${i + 1}${isEmpty(S.ans[id]) ? ', bez odpovede' : ', zodpovedaná'}${S.flag[id] ? ', označená na návrat' : ''}">${i + 1}</button>`).join('')}</div><p class="muted">Vyfarbené sú zodpovedané úlohy, ⚑ označuje úlohy, ku ktorým sa chceš vrátiť.</p><div class="nav"><button data-a="close">Zavrieť</button><button class="primary" data-a="finish">Ukončiť test</button></div>`;

function finish() {
  stopTimer(); S.done = true; report(); cur = null; since = 0;
  const ok = S.ids.filter(i => isCorrect(QUESTIONS[i], S.ans[i])).length;
  if (S.test && !S.hints) { const b = store.get('best', {}); b[S.test] = Math.max(b[S.test] ?? 0, ok); store.set('best', b); }
  // Koľkokrát žiak úlohu zodpovedal – náhodný výber uprednostní nové úlohy
  const seen = store.get('seen', {}); for (const i of S.ids) if (!isEmpty(S.ans[i])) seen[i] = (seen[i] ?? 0) + 1; store.set('seen', seen);
  save(); go('vysledok');
}

/* ---------- učivo ---------- */
const lessonOf = id => LESSONS.find(l => l.ids.includes(id));
const back = () => !S ? '' : `<p class="back">${S.done ? '<button data-a="result">Späť na výsledok</button>' : '<button data-a="resume">Pokračovať v teste</button>'}</p>`;
const subjName = k => k === 'mat' ? 'matematika' : 'slovenčina';
function learn(subj, id) {
  stopTimer(); hideTools(); app.className = '';
  const all = LESSONS.filter(l => l.subj === subj), i = all.findIndex(l => l.id === id), s = SUBJECTS[subj];
  if (!s || (id && i < 0)) return go('');
  if (!id) {
    app.innerHTML = page(Object.entries(s.topics).map(([t, n]) => sec(t, n)), `${crumbs(['Učivo: ' + subjName(subj)])}<p class="over">Učivo</p><h1>${subj === 'mat' ? 'Matematika' : 'Slovenčina'}</h1><p>Vyber si, čo ti nejde. Každý návod prečítaš asi za minútu a hneď si ho vyskúšaš.</p>${back()}`,
    Object.entries(s.topics).map(([t, n]) => `<h2 id="s-${t}">${n}</h2><div class="rows less">${all.filter(l => l.topic === t).map(l => `<button data-a="lesson" data-s="${subj}" data-l="${l.id}"><span>${l.title}</span></button>`).join('')}</div>`).join(''));
    return;
  }
  rep.push('l', 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), { t: Date.now(), subj: s.name, title: all[i].title }); rep.flush();
  const l = all[i], n = Math.min(10, l.ids.length), nb = (x, t) => x ? `<button data-a="lesson" data-s="${subj}" data-l="${x.id}">${t}</button>` : '';
  const side = all.filter(x => x.topic === l.topic).map(x => `<a href="#/ucivo/${subj}/${x.id}" ${x === l ? 'aria-current="page"' : ''}>${x.title}</a>`);
  app.innerHTML = page(side, `${crumbs(['Učivo: ' + subjName(subj), 'ucivo/' + subj], [s.topics[l.topic]])}<h1>${l.title}</h1><p class="sum">${l.sum}</p>${back()}`, `<article class="lesson">
  <div class="card box"><h2 class="lab">Ako na to</h2><ol>${l.steps.map(x => `<li>${x}</li>`).join('')}</ol>${l.vis}</div>
  <div class="card box"><h2 class="lab">Príklad</h2><p>${l.ex}</p><details class="plus"><summary>Ukázať riešenie</summary><p>${l.sol}</p></details></div>
  <p class="trap"><b>Pozor!</b> ${l.trap}</p>
  <button class="primary wide" data-a="practice" data-s="${subj}" data-l="${l.id}">Vyskúšať (${n} ${plural(n, 'úloha', 'úlohy', 'úloh')})</button>
  <div class="nav">${nb(all[i - 1], '← Predošlé')}${nb(all[i + 1], 'Ďalšie →')}</div></article>`);
}

/* ---------- prezývka (povinná, bez nej sa nič iné neotvorí) ---------- */
function nickPage() {
  stopTimer(); hideTools(); app.className = '';
  const u = rep.user();
  app.innerHTML = page([], `${u ? crumbs(['Prezývka']) : ''}<h1>${u ? 'Zmeniť prezývku' : 'Vyber si prezývku'}</h1><p>${u ? 'Nová prezývka bude platiť pre ďalšie odpovede.' : 'Bez prihlásenia a hesla. Stačí prezývka a môžeš začať cvičiť.'}</p>`, `
  <div class="card stack"><label>Prezývka<span class="ans wide"><input id="znick" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" aria-describedby="nickinfo" value="${esc(u?.nick ?? '')}"></span></label>
  <p id="zmsg" role="status"></p>
  <p class="muted" id="nickinfo">Nepíš celé meno, e-mail ani telefón.</p>
  <div class="row">${u ? '<button data-a="home">Zrušiť</button>' : ''}<button class="primary" data-a="nick">${u ? 'Uložiť' : 'Začať'}</button></div></div>
  <div class="card"><p><b>Čo sa posiela autorovi stránky</b></p><p>Do jeho Google tabuľky sa zapíše prezývka, tvoje odpovede a výsledky, otvorené návody, nahlásené chyby, čas, typ zariadenia, veľkosť displeja, prehliadač a náhodný kód zariadenia. Poznámky z papiera sa neposielajú.</p></div>`);
}
function saveNick() {
  const n = $('#znick').value.replace(/\s+/g, ' ').trim(), bad = n.length < 2 ? 'Prezývka musí mať aspoň 2 znaky.' : /@|\d{7}/.test(n.replace(/ /g, '')) ? 'Nepíš e-mail ani telefón, stačí prezývka.' : '';
  if (bad) { $('#zmsg').textContent = bad; return $('#znick').focus(); }
  rep.setNick(n); location.hash === '#/prezyvka' ? go('') : render();
}

/* ---------- výsledok ---------- */
function result() {
  if (!S) return go(''); if (!S.done) return go('test');
  stopTimer(); hideTools(); app.className = '';
  const n = S.ids.length, good = S.ids.filter(i => isCorrect(QUESTIONS[i], S.ans[i])), T = {};
  for (const id of S.ids) { const q = QUESTIONS[id], t = T[q.topic] ??= { n: 0, ok: 0, name: SUBJECTS[q.subj].topics[q.topic] }; t.n++; if (good.includes(id)) t.ok++; }
  const many = Object.keys(T).length > 1;
  app.innerHTML = page([sec('skore', 'Výsledok'), many ? sec('temy', 'Podľa tém') : '', sec('riesenia', 'Riešenia')], `${crumbs(['Výsledok'])}<p class="over">Výsledok</p><h1>${S.title}</h1>`, `
  <div class="card tone" id="s-skore"><div class="score">${good.length} z ${n}</div><p>Úspešnosť ${pct(good.length, n)} %${S.timed ? ` · čas ${mmss(S.elapsed)}` : ''}</p>
  ${S.hints ? `<p>Tréning s nápovedami, použité: <b>${Object.keys(S.hint ?? {}).length}</b></p>` : ''}
  ${S.test ? '<p class="muted">NIVaM zostavuje testy tak, aby priemerná úspešnosť bola 50 – 60 %.</p>' : ''}
  <div class="row">${good.length < n ? '<button class="primary" data-a="retry">Zopakovať chybné</button>' : ''}${S.lesson ? `<button data-a="lesson" data-s="${S.lesson.split('/')[0]}" data-l="${S.lesson.split('/')[1]}">Späť na návod</button>` : ''}<button data-a="home">Späť na výber</button></div></div>
  ${many ? `<h2 id="s-temy">Úspešnosť podľa tém</h2><div class="card">${Object.values(T).sort((a, b) => a.ok / a.n - b.ok / b.n).map(t => `<div class="meter"><span>${t.name}</span><span>${t.ok} z ${t.n}</span><div><i style="width:${pct(t.ok, t.n)}%"></i></div></div>`).join('')}</div>` : ''}
  <h2 id="s-riesenia">Riešenia</h2>
  <label class="opt"><input type="checkbox" id="only"><span>Zobraziť iba chybné</span></label>
  ${S.ids.map((id, i) => {
    const q = QUESTIONS[id], ok = good.includes(id), c = ctxHtml(q), plain = q.q.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, ' ');
    return `<details class="res" data-ok="${ok}"><summary><span class="n ${ok ? 'vok' : 'vno'}">${ok ? '✓' : '✗'} ${i + 1}.</span><span class="s">${plain}</span></summary>
    ${c ? `<details class="in"><summary>${c.title}</summary>${c.html}</details>` : ''}
    <div class="q">${q.q}</div>${input(q, true).replace('id="in"', '')}${solution(q)}${bugBtn(id)}</details>`;
  }).join('')}`);
}

/* ---------- udalosti ---------- */
const go = h => { if (location.hash.slice(2) === h) render(); else location.hash = h ? '#/' + h : '#/'; };
function render() {
  if (dlg.open) dlg.close();
  menu(false);
  if (location.hash !== '#/test' && cur) { report(); cur = null; since = 0; }
  const r = location.hash.slice(2);
  const [p, s, l] = r.split('/');
  !rep.user() ? nickPage() : p === 'ucivo' ? learn(s, l) : p === 'prezyvka' ? nickPage() : r === 'test' ? test() : r === 'vysledok' ? result() : home(); scrollTo(0, 0);
  $('#top').hidden = app.classList.contains('run');
  const here = p === 'ucivo' ? `#/ucivo/${s}` : '#/';
  document.querySelectorAll('#nav a').forEach(a => a.getAttribute('href') === here ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}
const menu = on => { $('#menu').setAttribute('aria-expanded', on); $('#nav').classList.toggle('open', on); };
$('#menu').onclick = () => menu($('#menu').getAttribute('aria-expanded') !== 'true');
$('#nav').onclick = () => menu(false);
addEventListener('hashchange', render);
const act = {
  tab: d => { prefs.tab = d.t; store.set('prefs', prefs); const y = scrollY; home(); scrollTo(0, y); $('#t-' + d.t).focus({ preventScroll: true }); },
  sec: d => $('#s-' + d.t).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }),
  begin: () => { const o = next; dlg.close(); start({ ...o, mode: prefs.mode, timed: !!o.limit && prefs.timer, hints: !!prefs.hints }); },
  home: () => go(''), resume: () => go('test'), close: () => dlg.close(),
  cancel: () => openDlg(`<h3>Zrušiť rozpracovaný test?</h3><p>${S.title}: tvoje odpovede a poznámky sa vymažú a test sa nevyhodnotí.</p><div class="nav"><button data-a="close">Ponechať</button><button class="primary" data-a="drop">Zrušiť test</button></div>`), drop: cancel,
  random: d => { const s = SUBJECTS[d.s]; ask({ title: `${d.s === 'mat' ? 'Matematika' : 'Slovenčina'} – náhodný test`, ids: compose(d.s, QUESTIONS, s.topics, store.get('seen', {})), limit: s.minutes * 60 }); },
  model: d => { const t = MODEL[d.s][d.i]; ask({ title: `${d.s === 'mat' ? 'Matematika' : 'Slovenčina'} – vzorový test ${+d.i + 1}`, test: t.id, ids: t.ids, limit: SUBJECTS[d.s].minutes * 60 }); },
  topic: d => { const s = SUBJECTS[d.s]; ask({ title: s.topics[d.t], ids: pick(Object.values(QUESTIONS).filter(q => q.subj === d.s && q.topic === d.t), 10, store.get('seen', {})).map(q => q.id) }); },
  nick: saveNick,
  hint: toggleHint,
  bug: d => bugDlg(d.q), sendbug: d => sendBug(d.q),
  learn: d => go('ucivo/' + d.s), lesson: d => go(`ucivo/${d.s}/${d.l}`), result: () => go('vysledok'),
  practice: d => { if (S && !S.done && answered() && !confirm(`Máš rozpracované: ${S.title}. Začať precvičovanie a rozpracované zahodiť?`)) return; const l = LESSONS.find(x => x.subj === d.s && x.id === d.l); start({ title: l.title, ids: pick(l.ids.map(i => QUESTIONS[i]), 10, store.get('seen', {})).map(q => q.id), mode: 'each', hints: true, lesson: `${d.s}/${d.l}` }); },
  retry: () => { const ids = S.ids.filter(i => !isCorrect(QUESTIONS[i], S.ans[i])); ask({ title: 'Opakovanie chýb', ids }); },
  pick: d => {
    const q = QUESTIONS[S.ids[S.i]]; S.ans[q.id] = +d.i; save();
    document.querySelectorAll('.ch').forEach((b, i) => { b.classList.toggle('sel', i === +d.i); b.setAttribute('aria-pressed', i === +d.i); });
    changed();
  },
  sign: () => { const e = $('#in'), v = e.value.trim(); e.value = /^[-−]/.test(v) ? v.slice(1) : '-' + v; e.dispatchEvent(new Event('input', { bubbles: true })); e.focus(); },
  check: () => { const id = S.ids[S.i]; if (isEmpty(S.ans[id])) return; spend(); S.chk[id] = true; report(); const y = scrollY, c = $('.ctx .body')?.scrollTop, o = $('.ctx')?.open; test(); if (c !== undefined) { $('.ctx').open = o; $('.ctx .body').scrollTop = c; } scrollTo(0, y); $('#sol').scrollIntoView({ block: 'nearest' }); },
  prev: () => move(S.i - 1), next: () => move(S.i + 1), jump: d => { dlg.close(); move(+d.i); },
  flag: (d, b) => { const id = S.ids[S.i]; S.flag[id] = !S.flag[id]; save(); b.setAttribute('aria-pressed', S.flag[id]); },
  list: () => openDlg(listHtml()),
  finish: () => { const m = S.ids.length - answered(); dlg.close(); openDlg(`<h3>Ukončiť test?</h3><p>${m ? `Bez odpovede ${plural(m, 'zostáva', 'zostávajú', 'zostáva')} ${m} ${plural(m, 'úloha', 'úlohy', 'úloh')}.` : 'Všetky úlohy máš zodpovedané.'} Po ukončení uvidíš výsledok a riešenia.</p><div class="nav"><button data-a="close">Pokračovať v teste</button><button class="primary" data-a="done">Ukončiť</button></div>`); },
  done: () => { dlg.close(); finish(); }
};
function changed() { const c = $('#chk'); if (c) c.disabled = isEmpty(S.ans[S.ids[S.i]]); const p = $('.prog i'); if (p) p.style.width = pct(answered(), S.ids.length) + '%'; }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act[b.dataset.a](b.dataset, b); });
document.addEventListener('input', e => { if (e.target.id === 'in') { S.ans[S.ids[S.i]] = e.target.value; save(); changed(); } });
document.addEventListener('keydown', e => {
  if (e.target.role === 'tab' && /^Arrow(Left|Right)$/.test(e.key)) { const k = Object.keys(TABS), i = k.indexOf(e.target.dataset.t) + (e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); return act.tab({ t: k[(i + k.length) % k.length] }); }
  if (e.key === 'Enter' && e.target.id === 'znick') { e.preventDefault(); return saveNick(); }
  if (e.key === 'Enter' && e.target.id === 'in') { e.preventDefault(); $('#chk') ? act.check() : $('[data-a=next]')?.click(); } });
document.addEventListener('change', e => {
  if (e.target.name === 'mode') prefs.mode = e.target.value;
  else if (e.target.id === 'timer') prefs.timer = e.target.checked;
  else if (e.target.id === 'hints') prefs.hints = e.target.checked;
  else if (e.target.id === 'only') return document.querySelectorAll('.res').forEach(r => { r.hidden = e.target.checked && r.dataset.ok === 'true'; });
  else return;
  store.set('prefs', prefs);
});
initTools({
  notes: () => notes, saveNotes: () => store.set('notes', notes),
  canInsert: () => { const e = $('#in'); return !!e && !e.disabled && QUESTIONS[S.ids[S.i]].type === 'number'; },
  insert: v => { const e = $('#in'); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.scrollIntoView({ block: 'center' }); }
});
render();
rep.hello();
