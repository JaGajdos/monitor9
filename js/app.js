import { SUBJECTS, QUESTIONS, CONTEXTS } from '../data/index.js?v=4';
import { isCorrect, isNear, isEmpty, answerText } from './check.js';
import { initTools, showTools, hideTools, resetTools } from './tools.js';
import { compose, pick } from './compose.js';
import { LESSONS } from '../data/learn.js?v=4';
import { MODEL } from '../data/model.js?v=4';
import * as rep from './report.js?v=6';
import { FORMULAS } from '../data/formulas.js';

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
    ${rep.conf() ? `<p>Odpovede z tohto zariadenia sa posielajú do tabuľky pod prezývkou <b>${esc(rep.conf().nick)}</b>. <a href="#/zber">Zmeniť alebo vypnúť</a></p>` : '<p>Stránka nevyžaduje prihlásenie. Tvoje odpovede a poznámky ostávajú iba v tomto prehliadači.</p><p><a href="#/zber">Pre rodičov: posielanie výsledkov do tabuľky</a></p>'}
  </footer>`);
}

function cancel() {
  cur = null;
  S = null; notes = {}; save(); store.set('notes', notes); resetTools(); dlg.close(); home();
}
// Okno pred každým testom: spôsob vyhodnotenia a meranie času. Naposledy zvolené možnosti sú predvyplnené.
let next = null;
function ask(o) {
  next = o; const n = o.ids.length;
  openDlg(`<h3>${o.title}</h3><p class="muted">${n} ${plural(n, 'úloha', 'úlohy', 'úloh')}${o.limit ? `, ${o.limit / 60} minút` : ', bez časového limitu'}</p>
  <div role="radiogroup" aria-labelledby="lm"><p id="lm"><b>Kedy vyhodnotiť odpovede?</b></p>
    <label class="opt"><input type="radio" name="mode" value="end" ${prefs.mode === 'end' ? 'checked' : ''}><span>Až na konci <span class="muted">– ako na skutočnom monitore</span></span></label>
    <label class="opt"><input type="radio" name="mode" value="each" ${prefs.mode === 'each' ? 'checked' : ''}><span>Po každej otázke <span class="muted">– hneď uvidíš aj vysvetlenie</span></span></label>
  </div>
  ${o.limit ? `<label class="opt sep"><input type="checkbox" id="timer" ${prefs.timer ? 'checked' : ''}><span>Merať čas <span class="muted">– po uplynutí limitu sa test sám ukončí</span></span></label>` : ''}
  ${S && !S.done && answered() ? `<p class="trap"><b>Pozor!</b> Máš rozpracované: ${S.title}. Keď začneš nový test, rozpracovaný sa zahodí.</p>` : ''}
  <div class="nav"><button data-a="close">Späť</button><button class="primary" data-a="begin">Začať</button></div>`);
}
function start(o) {
  S = { ans: {}, flag: {}, chk: {}, i: 0, elapsed: 0, limit: 0, mode: prefs.mode, timed: false, done: false, ...o };
  notes = {}; store.set('notes', notes); resetTools();
  save(); go('test');
}

/* ---------- posielanie výsledkov (iba ak je na zariadení zapnuté) ---------- */
let cur = null, since = 0; // otvorená úloha a čas, odkedy sa na nej pracuje
const plain = h => String(h).replace(/<svg.*?<\/svg>/gs, ' [obrázok] ').replace(/<i>([^<]*)<\/i><i>([^<]*)<\/i>/g, ' $1/$2 ').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const shown = (q, a) => isEmpty(a) ? '' : q.type === 'choice' ? `${'ABCD'[a]}: ${plain(q.options[a])}` : String(a);
const modeName = () => S.mode === 'each' ? 'po každej otázke' : 'na konci';
function spend() { if (cur && since && !S.chk[cur]) { S.sec ??= {}; S.sec[cur] = (S.sec[cur] ?? 0) + Math.min(900, (Date.now() - since) / 1000); } since = cur ? Date.now() : 0; }
function reportTest() {
  const got = S.ids.filter(i => !isEmpty(S.ans[i]) && (S.done || S.mode === 'end' || S.chk[i]));
  rep.push('t', S.sid, { t0: S.t0, t: Date.now(), title: S.title, mode: modeName(), n: S.ids.length, answered: got.length, ok: got.filter(i => isCorrect(QUESTIONS[i], S.ans[i])).length, sec: Math.round(Object.values(S.sec ?? {}).reduce((a, b) => a + b, 0)), done: S.done });
}
// Zavolá sa pri odchode z úlohy, po kontrole, na konci testu a pri skrytí stránky. Nezmenenú odpoveď neposiela znova.
function report(bye = false) {
  if (!cur || !S) return; spend(); S.sent ??= {};
  let any = false;
  if (rep.conf()) for (const id of S.done ? S.ids : [cur]) {
    const q = QUESTIONS[id], a = S.ans[id];
    if ((S.mode === 'each' && !S.chk[id] && !S.done) || (S.sent[id] ?? '') === String(a ?? '')) continue;
    any = true; S.sent[id] = String(a ?? '');
    rep.push('q', `${S.sid}/${id}`, { t: Date.now(), title: S.title, mode: modeName(), subj: SUBJECTS[q.subj].name, topic: SUBJECTS[q.subj].topics[q.topic], no: S.ids.indexOf(id) + 1, id, q: plain(q.q).slice(0, 180), a: shown(q, a), c: q.type === 'choice' ? shown(q, q.answer) : answerText(q), ok: isCorrect(q, a), sec: Math.round(S.sec?.[id] ?? 0) });
  }
  if (any || (S.done && rep.conf())) reportTest();
  if (any || !bye) save(); // pri skrytí bez novej odpovede neprepisuj test z inej karty
  rep.flush(bye);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { report(true); since = 0; } else { if (cur) since = Date.now(); rep.flush(); } });

/* ---------- nahlásenie chyby v úlohe ---------- */
const bugBtn = id => `<p class="bug"><button data-a="bug" data-q="${id}">Nahlásiť chybu v úlohe</button></p>`;
function bugDlg(id) {
  const open = S.done || S.chk[id], c = rep.conf(); // dôvody o riešení sa ponúknu, až keď ho žiak vidí
  const why = [...(open ? ['Správna odpoveď je zle', 'Moja odpoveď mala byť uznaná'] : []), 'Nejasné zadanie', 'Chyba v texte alebo obrázku', ...(open ? ['Nezrozumiteľné vysvetlenie'] : []), 'Niečo iné'];
  openDlg(`<h3>Čo je v úlohe zle?</h3><div role="radiogroup" aria-label="Čo je v úlohe zle">${why.map(w => `<label class="opt"><input type="radio" name="why" value="${w}"><span>${w}</span></label>`).join('')}</div>
  <label class="note">Poznámka (nepovinná)<textarea id="bugnote" rows="3" maxlength="500"></textarea></label>
  ${c ? '' : '<p class="muted">Otvorí sa GitHub s pripraveným textom. Treba tam mať účet a nahlásenie bude verejné, preto nepíš svoje meno.</p>'}
  <p id="bugmsg" role="status"></p><div class="nav"><button data-a="close">Zrušiť</button><button class="primary" data-a="sendbug" data-q="${id}">${c ? 'Odoslať' : 'Pokračovať na GitHub'}</button></div>`);
}
function sendBug(id) {
  const why = $('input[name=why]:checked')?.value, note = $('#bugnote').value.trim(), q = QUESTIONS[id], a = S.ans[id];
  if (!why) { $('#bugmsg').textContent = 'Vyber, čo je zle.'; return; }
  if (!why.startsWith('Niečo') || note) {
    if (rep.conf()) {
      rep.push('e', 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), { t: Date.now(), id, subj: SUBJECTS[q.subj].name, topic: SUBJECTS[q.subj].topics[q.topic], q: plain(q.q).slice(0, 180), why, note, a: shown(q, a), c: q.type === 'choice' ? shown(q, q.answer) : answerText(q), title: S.title });
      rep.flush();
    } else {
      const body = `Úloha: ${id}\nZadanie: ${plain(q.q).slice(0, 180)}\nČo je zle: ${why}\nOdpoveď žiaka: ${shown(q, a) || '–'}\n\n${note}`;
      open('https://github.com/JaGajdos/monitor9/issues/new?' + new URLSearchParams({ title: `Chyba v úlohe ${id}: ${why}`, body }), '_blank', 'noopener');
    }
    dlg.innerHTML = `<h3>${rep.conf() ? 'Ďakujeme, chyba je nahlásená' : 'Dokonči nahlásenie na GitHube'}</h3><div class="nav"><button class="primary" data-a="close">Zavrieť</button></div>`;
  } else { $('#bugmsg').textContent = 'Napíš do poznámky, čo je zle.'; $('#bugnote').focus(); }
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
      <div class="qn"><span>Úloha ${String(S.i + 1).padStart(2, '0')}</span><span class="row"><button data-a="flag" aria-pressed="${!!S.flag[q.id]}">⚑ Vrátiť sa</button></span></div>
      <div class="q">${q.q}</div>
      ${input(q, locked)}
      <div id="sol">${locked ? solution(q) : ''}</div>
      ${S.mode === 'each' && !locked ? `<p><button class="primary" id="chk" data-a="check" ${isEmpty(S.ans[q.id]) ? 'disabled' : ''}>Skontrolovať</button></p>` : ''}
      <div class="nav"><button data-a="prev" ${S.i ? '' : 'disabled'}>Späť</button><button class="${S.mode === 'end' || locked ? 'primary' : ''}" data-a="${end ? 'finish' : 'next'}">${end ? 'Ukončiť test' : 'Ďalej'}</button></div>
      ${bugBtn(q.id)}
    </section>
  </div>`;
  showTools(q, (q.q + (c?.html ?? '')).match(/<svg.*?<\/svg>/s)?.[0]);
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
  if (S.test) { const b = store.get('best', {}); b[S.test] = Math.max(b[S.test] ?? 0, ok); store.set('best', b); }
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
  if (rep.conf()) { rep.push('l', 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), { t: Date.now(), subj: s.name, title: all[i].title }); rep.flush(); }
  const l = all[i], n = Math.min(10, l.ids.length), nb = (x, t) => x ? `<button data-a="lesson" data-s="${subj}" data-l="${x.id}">${t}</button>` : '';
  const side = all.filter(x => x.topic === l.topic).map(x => `<a href="#/ucivo/${subj}/${x.id}" ${x === l ? 'aria-current="page"' : ''}>${x.title}</a>`);
  app.innerHTML = page(side, `${crumbs(['Učivo: ' + subjName(subj), 'ucivo/' + subj], [s.topics[l.topic]])}<h1>${l.title}</h1><p class="sum">${l.sum}</p>${back()}`, `<article class="lesson">
  <div class="card box"><h2 class="lab">Ako na to</h2><ol>${l.steps.map(x => `<li>${x}</li>`).join('')}</ol>${l.vis}</div>
  <div class="card box"><h2 class="lab">Príklad</h2><p>${l.ex}</p><details class="plus"><summary>Ukázať riešenie</summary><p>${l.sol}</p></details></div>
  <p class="trap"><b>Pozor!</b> ${l.trap}</p>
  <button class="primary wide" data-a="practice" data-s="${subj}" data-l="${l.id}">Vyskúšať (${n} ${plural(n, 'úloha', 'úlohy', 'úloh')})</button>
  <div class="nav">${nb(all[i - 1], '← Predošlé')}${nb(all[i + 1], 'Ďalšie →')}</div></article>`);
}

/* ---------- zapnutie posielania výsledkov ---------- */
const setupLink = c => `${location.origin}${location.pathname}#/zber/${c.id}/${encodeURIComponent(c.nick)}`;
function zber(id, nick) {
  stopTimer(); hideTools(); app.className = '';
  const c = rep.conf(), n = rep.pending(); try { nick = decodeURIComponent(nick ?? ''); } catch { nick = ''; }
  const link = id && rep.parseId(id);
  app.innerHTML = page([], `${crumbs(['Posielanie výsledkov'])}<h1>Posielanie výsledkov</h1><p>Každá odpoveď z tohto zariadenia sa zapíše do Google tabuľky rodiča.</p>`, `
  ${c ? `<div class="card box stack"><span class="lab">Zapnuté</span><p>Prezývka: <b>${esc(c.nick)}</b><br><span class="muted">${n ? `Na odoslanie čaká: ${n}. ${rep.old() ? 'Nahlásené chyby sa odošlú po aktualizácii skriptu.' : 'Odošle sa samo, keď bude internet.'}` : 'Všetko je odoslané.'}</span></p><div class="row"><button data-a="unzber">Vypnúť na tomto zariadení</button></div></div>
  ${rep.old() ? `<h2>Aktualizuj skript v tabuľke</h2><div class="card lesson"><p>Nová verzia pridá hárok <b>Chyby</b> s nahlásenými chybami v úlohách. Stačí to urobiť raz, na počítači.</p><ol>
  <li>V tabuľke otvor <b>Rozšírenia → Apps Script</b>.</li>
  <li>Zmaž starý skript, vlož nový a ulož ho. <button class="hint" data-a="copyscript">Skopírovať skript</button></li>
  <li>Zvoľ <b>Nasadiť → Spravovať nasadenia</b>, klikni na ceruzku, pri verzii vyber <b>Nová verzia</b> a potvrď <b>Nasadiť</b>. Adresa ostane rovnaká.</li>
  <li>Obnov túto stránku. Keď je skript aktuálny, tento návod zmizne.</li></ol></div>` : ''}
  <h2>Zapnúť na ďalšom zariadení</h2><p>Otvor tam tento odkaz a potvrď ho. Nezverejňuj ho, dá sa cezeň zapisovať do tabuľky.</p><p class="ans wide"><input id="slink" readonly aria-label="Odkaz na zapnutie" value="${esc(setupLink(c))}"></p><p><button data-a="copylink">Skopírovať odkaz</button></p>` : ''}
  ${!c || link ? `<h2>${c ? 'Zmeniť nastavenie' : link ? 'Zapnúť posielanie?' : '1. Zapnutie'}</h2>
  <div class="card stack"><p>Posiela sa prezývka, názov testu, úloha, odpoveď, či bola správna, čas a nahlásené chyby v úlohách. Poznámky z papiera sa neposielajú. Použi iba prezývku, nie celé meno.</p>
  <label>Prezývka<span class="ans wide"><input id="znick" maxlength="30" autocomplete="off" value="${esc(nick || c?.nick || '')}"></span></label>
  <label ${link ? 'hidden' : ''}>Adresa webovej aplikácie (končí sa na /exec)<span class="ans wide"><input id="zurl" inputmode="url" autocomplete="off" placeholder="https://script.google.com/macros/s/…/exec" value="${link ? esc(link) : ''}"></span></label>
  <p id="zmsg" role="status"></p><button class="primary" data-a="zapni">Vyskúšať spojenie a zapnúť</button></div>` : ''}
  ${!c && !link ? `<h2>2. Ako získať adresu</h2><div class="card lesson"><ol>
  <li>Prihlás sa do súkromného Google účtu a otvor <a href="https://sheets.new" target="_blank" rel="noopener">novú tabuľku</a>.</li>
  <li>V menu zvoľ <b>Rozšírenia → Apps Script</b>.</li>
  <li>Zmaž, čo tam je, vlož skript a ulož ho. <button class="hint" data-a="copyscript">Skopírovať skript</button></li>
  <li>Klikni na <b>Nasadiť → Nové nasadenie</b>, pri ozubenom koliesku vyber <b>Webová aplikácia</b>. Spustiť ako: <b>Ja</b>. Prístup má: <b>Ktokoľvek</b>.</li>
  <li>Povoľ prístup. Google upozorní, že aplikáciu neoveril, lebo je to tvoj vlastný skript: <b>Rozšírené → Prejsť na…</b></li>
  <li>Skopíruj adresu <b>Webová aplikácia</b> a vlož ju hore.</li></ol></div>` : ''}`);
}
// Zistí, či je už v tabuľke nový skript
async function checkScript() {
  const c = rep.conf(); if (!c || !rep.old()) return;
  const v = await rep.ping(c.id, c.nick), n = rep.conf();
  if (v < 2 || n?.id !== c.id) return;
  rep.enable(n.id, n.nick, v); await rep.flush(); if (location.hash === '#/zber') zber();
}
const copy = async (t, b) => { try { await navigator.clipboard.writeText(t); const o = b.textContent; b.textContent = 'Skopírované ✓'; setTimeout(() => { b.textContent = o; }, 2000); } catch { prompt('Skopíruj text:', t); } };

/* ---------- výsledok ---------- */
function result() {
  if (!S) return go(''); if (!S.done) return go('test');
  stopTimer(); hideTools(); app.className = '';
  const n = S.ids.length, good = S.ids.filter(i => isCorrect(QUESTIONS[i], S.ans[i])), T = {};
  for (const id of S.ids) { const q = QUESTIONS[id], t = T[q.topic] ??= { n: 0, ok: 0, name: SUBJECTS[q.subj].topics[q.topic] }; t.n++; if (good.includes(id)) t.ok++; }
  const many = Object.keys(T).length > 1;
  app.innerHTML = page([sec('skore', 'Výsledok'), many ? sec('temy', 'Podľa tém') : '', sec('riesenia', 'Riešenia')], `${crumbs(['Výsledok'])}<p class="over">Výsledok</p><h1>${S.title}</h1>`, `
  <div class="card tone" id="s-skore"><div class="score">${good.length} z ${n}</div><p>Úspešnosť ${pct(good.length, n)} %${S.timed ? ` · čas ${mmss(S.elapsed)}` : ''}</p>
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
  p === 'ucivo' ? learn(s, l) : p === 'zber' ? (zber(s, l), checkScript()) : r === 'test' ? test() : r === 'vysledok' ? result() : home(); scrollTo(0, 0);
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
  begin: () => { const o = next; dlg.close(); start({ ...o, mode: prefs.mode, timed: !!o.limit && prefs.timer }); },
  home: () => go(''), resume: () => go('test'), close: () => dlg.close(),
  cancel: () => openDlg(`<h3>Zrušiť rozpracovaný test?</h3><p>${S.title}: tvoje odpovede a poznámky sa vymažú a test sa nevyhodnotí.</p><div class="nav"><button data-a="close">Ponechať</button><button class="primary" data-a="drop">Zrušiť test</button></div>`), drop: cancel,
  random: d => { const s = SUBJECTS[d.s]; ask({ title: `${d.s === 'mat' ? 'Matematika' : 'Slovenčina'} – náhodný test`, ids: compose(d.s, QUESTIONS, s.topics, store.get('seen', {})), limit: s.minutes * 60 }); },
  model: d => { const t = MODEL[d.s][d.i]; ask({ title: `${d.s === 'mat' ? 'Matematika' : 'Slovenčina'} – vzorový test ${+d.i + 1}`, test: t.id, ids: t.ids, limit: SUBJECTS[d.s].minutes * 60 }); },
  topic: d => { const s = SUBJECTS[d.s]; ask({ title: s.topics[d.t], ids: pick(Object.values(QUESTIONS).filter(q => q.subj === d.s && q.topic === d.t), 10, store.get('seen', {})).map(q => q.id) }); },
  zapni: async (d, b) => {
    const nick = $('#znick').value.trim(), id = rep.parseId($('#zurl').value), m = $('#zmsg');
    if (!nick) { m.textContent = 'Napíš prezývku.'; return $('#znick').focus(); }
    if (!id) { m.textContent = 'Toto nie je správna adresa. Má sa začínať https://script.google.com/ a končiť /exec.'; return $('#zurl').focus(); }
    b.disabled = true; m.textContent = 'Skúšam spojenie…'; const ok = await rep.ping(id, nick);
    if (!m.isConnected) return; b.disabled = false;
    if (!ok) { m.textContent = 'Spojenie sa nepodarilo. Skontroluj internet, adresu a či má k aplikácii prístup „Ktokoľvek“.'; return; }
    rep.enable(id, nick, ok); go('zber');
  },
  unzber: () => { const n = rep.pending(); if (n && !confirm(`Neodoslané záznamy (${n}) sa stratia. Vypnúť?`)) return; rep.disable(); zber(); },
  bug: d => bugDlg(d.q), sendbug: d => sendBug(d.q),
  copylink: (d, b) => copy($('#slink').value, b),
  copyscript: async (d, b) => { try { const r = await fetch('zber/skript.gs?v=6'); if (!r.ok) throw 0; copy(await r.text(), b); } catch { b.textContent = 'Nepodarilo sa, skús znova'; } },
  learn: d => go('ucivo/' + d.s), lesson: d => go(`ucivo/${d.s}/${d.l}`), result: () => go('vysledok'),
  practice: d => { if (S && !S.done && answered() && !confirm(`Máš rozpracované: ${S.title}. Začať precvičovanie a rozpracované zahodiť?`)) return; const l = LESSONS.find(x => x.subj === d.s && x.id === d.l); start({ title: l.title, ids: pick(l.ids.map(i => QUESTIONS[i]), 10, store.get('seen', {})).map(q => q.id), mode: 'each', lesson: `${d.s}/${d.l}` }); },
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
  formulas: () => openDlg(FORMULAS + '<div class="nav"><button class="primary" data-a="close">Zavrieť</button></div>'),
  finish: () => { const m = S.ids.length - answered(); dlg.close(); openDlg(`<h3>Ukončiť test?</h3><p>${m ? `Bez odpovede ${plural(m, 'zostáva', 'zostávajú', 'zostáva')} ${m} ${plural(m, 'úloha', 'úlohy', 'úloh')}.` : 'Všetky úlohy máš zodpovedané.'} Po ukončení uvidíš výsledok a riešenia.</p><div class="nav"><button data-a="close">Pokračovať v teste</button><button class="primary" data-a="done">Ukončiť</button></div>`); },
  done: () => { dlg.close(); finish(); }
};
function changed() { const c = $('#chk'); if (c) c.disabled = isEmpty(S.ans[S.ids[S.i]]); const p = $('.prog i'); if (p) p.style.width = pct(answered(), S.ids.length) + '%'; }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act[b.dataset.a](b.dataset, b); });
document.addEventListener('input', e => { if (e.target.id === 'in') { S.ans[S.ids[S.i]] = e.target.value; save(); changed(); } });
document.addEventListener('keydown', e => {
  if (e.target.role === 'tab' && /^Arrow(Left|Right)$/.test(e.key)) { const k = Object.keys(TABS), i = k.indexOf(e.target.dataset.t) + (e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); return act.tab({ t: k[(i + k.length) % k.length] }); }
  if (e.key === 'Enter' && e.target.id === 'in') { e.preventDefault(); $('#chk') ? act.check() : $('[data-a=next]')?.click(); } });
document.addEventListener('change', e => {
  if (e.target.name === 'mode') prefs.mode = e.target.value;
  else if (e.target.id === 'timer') prefs.timer = e.target.checked;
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
rep.flush();
