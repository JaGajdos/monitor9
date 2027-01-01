import { SUBJECTS, QUESTIONS, CONTEXTS } from '../data/index.js?v=10';
import { answerText } from '../js/check.js';
import { dayNo, topic, LEVELS } from '../js/progress.js?v=11';
import { load, setBug, remove } from './api.js?v=2';
import * as m from './model.js?v=2';

const $ = s => document.querySelector(s), app = $('#app'), K = 'monitor9.admin';
// Všetko, čo prišlo od žiakov, musí prejsť cez esc()
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mem = { get: () => { try { return localStorage.getItem(K); } catch { return null; } }, set: v => { try { v ? localStorage.setItem(K, v) : localStorage.removeItem(K); } catch { /* bez ukladania */ } } };
let key = mem.get(), D = null, S = [], at = 0, period = 30, msg = '', note = '', all = false, del = null;

const pct = (a, b) => b ? Math.round(a / b * 100) + ' %' : '–';
const pl = (n, a, b, c) => `${n} ${n === 1 ? a : n >= 2 && n <= 4 ? b : c}`;
const tasks = n => pl(n, 'úloha', 'úlohy', 'úloh'), days = n => pl(n, 'deň', 'dni', 'dní');
const two = n => String(n).padStart(2, '0');
const date = t => { const d = new Date(t); return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`; };
const time = t => { const d = new Date(t), n = dayNo() - dayNo(d); return `${n === 0 ? 'dnes' : n === 1 ? 'včera' : date(t)} ${d.getHours()}:${two(d.getMinutes())}`; };
const dayName = n => { const d = new Date(n * 864e5); return `${['ne', 'po', 'ut', 'st', 'št', 'pi', 'so'][d.getUTCDay()]} ${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`; };
const since = () => period ? new Date(new Date().setHours(0, 0, 0, 0)).setDate(new Date().getDate() - period + 1) : 0;
const inP = a => a.filter(x => x.t >= since());
const topicName = k => { const [s, t] = k.split('/'); return SUBJECTS[s].topics[t]; };
const topicOf = x => { const q = QUESTIONS[x.id]; return q && `${q.subj}/${q.topic}`; };
const plain = h => String(h).replace(/<svg.*?<\/svg>/gs, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

/* ---------- časti stránky ---------- */
const TABS = { '': 'Žiaci', ulohy: 'Úlohy', chyby: 'Chyby' };
const openBugs = () => D.bugs.filter(b => !b.done).length;
const head = cur => `<nav class="tabs" aria-label="Sekcie">${Object.entries(TABS).map(([h, n]) => `<button data-go="${h}" aria-selected="${h === cur}" ${h === cur ? 'aria-current="page"' : ''}>${n}${h === 'chyby' && openBugs() ? ` (${openBugs()})` : ''}</button>`).join('')}</nav>`;
const periods = () => `<div class="per" role="group" aria-label="Obdobie">${[[7, '7 dní'], [30, '30 dní'], [0, 'Všetko']].map(([n, t]) => `<button data-per="${n}" aria-pressed="${period === n}">${t}</button>`).join('')}</div>`;
const tiles = a => `<div class="tiles">${a.map(([v, n]) => `<div><b>${v}</b><span>${n}</span></div>`).join('')}</div>`;
const empty = t => `<p class="muted">${t}</p>`;
function chart(answers) {
  const first = answers.length ? dayNo() - dayNo(new Date(Math.min(...answers.map(x => x.t)))) + 1 : 1;
  const B = m.byDay(answers, period || Math.min(60, Math.max(14, first))), max = Math.max(...B.map(x => x.n)), top = B.findLastIndex(x => x.n === max);
  const say = x => `${dayName(x.day)}: ${tasks(x.n)}${x.n ? `, správne ${x.ok} (${pct(x.ok, x.n)}), ${Math.round(x.sec / 60)} min` : ''}`;
  return `<h2>Úlohy po dňoch</h2>${max ? `<div class="card"><div class="cols">${B.map((x, i) => `<button data-say="${say(x)}" aria-label="${say(x)}">${i === top ? `<small>${x.n}</small>` : ''}<i style="height:${x.n / max * 85}%"></i></button>`).join('')}</div>
  <div class="axis"><span>${dayName(B[0].day)}</span><span>${dayName(B.at(-1).day)}</span></div><p class="read muted" role="status">Ťukni na stĺpec a uvidíš podrobnosti dňa.</p>
  <details class="plus"><summary>Zobraziť ako tabuľku</summary><div class="tw"><table><tr><th>Deň</th><th class="r">Úlohy</th><th class="r">Správne</th><th class="r">Úspešnosť</th><th class="r">Minúty</th></tr>${B.filter(x => x.n).reverse().map(x => `<tr><td>${dayName(x.day)}</td><td class="r">${x.n}</td><td class="r">${x.ok}</td><td class="r">${pct(x.ok, x.n)}</td><td class="r">${Math.round(x.sec / 60)}</td></tr>`).join('')}</table></div></details></div>` : empty('V tomto období nie sú žiadne odpovede.')}`;
}
function question(id) {
  const q = QUESTIONS[id]; if (!q) return empty(`Úloha ${esc(id)} už v aplikácii nie je.`);
  const c = q.ctx && CONTEXTS[q.ctx];
  return `${c ? `<details class="in"><summary>${c.title}</summary>${c.html}</details>` : ''}<div class="q">${q.q}</div>
  ${q.options ? `<ul class="why">${q.options.map((o, i) => `<li><b>${'ABCD'[i]}</b> ${o}</li>`).join('')}</ul>` : ''}<p>Správna odpoveď: <b>${answerText(q)}</b></p>`;
}
const qRow = (id, tag, cls, more) => `<details class="res"><summary><span class="n ${cls}">${tag}</span><span class="s">${QUESTIONS[id] ? plain(QUESTIONS[id].q) : esc(id)}</span></summary><p class="muted">${esc(id)}${QUESTIONS[id] ? ` · ${topicName(topicOf({ id }))}` : ''}</p>${question(id)}${more}</details>`;
const given = list => `<p>Nesprávne odpovede:</p><ul>${m.wrong(list).slice(0, 6).map(([a, n]) => `<li>${esc(a)}${n > 1 ? ` (${n}×)` : ''}</li>`).join('')}</ul>`;
const meter = (n, ok, all, note = '') => `<div class="meter"><span>${n}${note ? ` <span class="muted">${note}</span>` : ''}</span><span>${ok} z ${all} · ${pct(ok, all)}</span><div><i style="width:${ok / all * 100}%"></i></div></div>`;

/* ---------- stránky ---------- */
function home() {
  const A = inP(D.answers), t = m.sum(A), L = S.filter(s => s.last >= since()), act = L.filter(s => inP(s.answers).length);
  const idle = L.length - act.length;
  return `<h1>Prehľad</h1>${head('')}${periods()}${tiles([[act.length, 'žiaci s odpoveďami'], [t.n, 'zodpovedané úlohy'], [pct(t.ok, t.n), 'úspešnosť'], [t.min, 'minúty cvičenia']])}
  <div class="box rows"><span class="lab">Žiaci</span>${(all ? L : act).map(s => { const x = m.sum(inP(s.answers)), r = m.series(s); return `<button data-go="ziak/${esc(encodeURIComponent(s.id))}"><span><b>${esc(s.nick)}</b><small>${time(s.last)}${r ? ` · séria ${days(r)}` : ''}${Object.values(s.devices).map(d => ' · ' + esc(d.device)).slice(0, 2).join('')}</small></span><span class="num">${x.n ? `<b>${pct(x.ok, x.n)}</b><small>${tasks(x.n)}</small>` : '<small>bez odpovedí</small>'}</span></button>`; }).join('') || '<p class="muted" style="padding:0 15px">V tomto období nikto necvičil.</p>'}</div>
  ${idle ? `<label class="opt"><input type="checkbox" id="all" ${all ? 'checked' : ''}><span>Zobraziť aj bez odpovedí (${idle})</span></label>` : ''}${chart(A)}`;
}
function student(id) {
  const s = S.find(x => x.id === id); if (!s) return `<h1>Žiak sa nenašiel</h1>${head('')}`;
  const A = inP(s.answers), t = m.sum(A), T = inP(s.tests), r = m.series(s), pool = {};
  for (const q of Object.values(QUESTIONS)) (pool[`${q.subj}/${q.topic}`] ??= []).push(q);
  const G = m.group(A, topicOf).sort((a, b) => a.ok / a.n - b.ok / b.n), lvl = k => { const l = s.stav ? topic(s.stav, pool[k]).level : 0; return l ? LEVELS[l].toLowerCase() : ''; };
  // Posledný pokus bol nesprávny: to ešte treba dobrať
  const W = m.group(A, x => x.id).filter(g => !g.list[0].ok).sort((a, b) => (b.n - b.ok) - (a.n - a.ok) || b.list[0].t - a.list[0].t);
  return `<p class="crumbs"><a href="#/">Žiaci</a><i>&gt;</i><b>${esc(s.nick)}</b></p><h1>${esc(s.nick)}</h1><p class="muted">Naposledy ${time(s.last)}</p>${periods()}
  ${tiles([[t.n, 'zodpovedané úlohy'], [pct(t.ok, t.n), 'úspešnosť'], [t.min, 'minúty cvičenia'], ...(r === null ? [] : [[r, 'séria dní']])])}
  ${chart(A)}
  <h2>Témy od najslabšej</h2>${G.length ? `<div class="card">${G.map(g => meter(topicName(g.k), g.ok, g.n, lvl(g.k))).join('')}</div>` : empty('Zatiaľ nič.')}
  <h2>Testy a cvičenia</h2>${T.length ? T.slice(0, 50).map(x => { const L = s.answers.filter(a => a.key.startsWith(x.key + '/')).sort((a, b) => a.no - b.no); return `<details class="res"><summary><span class="n">${pct(x.ok, x.answered)}</span><span class="s">${esc(x.title)}</span></summary><p>${time(x.t0)} · správne ${x.ok} z ${x.answered}, úloh spolu ${x.n} · ${Math.round(x.sec / 60)} min · ${x.done ? 'dokončené' : 'nedokončené'}</p><p class="muted">Vyhodnotenie ${esc(x.mode)}</p><div class="tw"><table><tr><th>Úloha</th><th>Odpoveď žiaka</th><th>Správne</th></tr>${L.map(a => `<tr><td>${QUESTIONS[a.id] ? topicName(topicOf(a)) : ''}<br><span class="muted">č. ${a.no} · ${a.sec} s</span></td><td><span class="${a.ok ? 'vok' : 'vno'}">${a.ok ? '✓' : '✗'}</span> ${esc(a.a)}</td><td>${QUESTIONS[a.id] ? answerText(QUESTIONS[a.id]) : ''}</td></tr>`).join('')}</table></div><button class="danger" data-del="test" data-id="${esc(x.key)}" data-dev="${esc(x.dev)}">Zmazať tento test</button></details>`; }).join('') : empty('Zatiaľ nič.')}
  <h2>Čo ešte nevie (${W.length})</h2>${W.length ? `<p class="muted">Úlohy, pri ktorých bola posledná odpoveď nesprávna.</p>${W.slice(0, 40).map(g => qRow(g.k, `✗ ${g.n - g.ok}×`, 'vno', given(g.list))).join('')}${W.length > 40 ? empty(`Zobrazených je prvých 40 z ${W.length}.`) : ''}` : empty('Žiadne nevyriešené chyby.')}
  <h2>Otvorené návody</h2>${inP(s.lessons).length ? `<ul>${inP(s.lessons).slice(0, 30).map(l => `<li>${esc(l.title)} <span class="muted">${time(l.t)}</span></li>`).join('')}</ul>` : empty('Zatiaľ nič.')}
  <h2>Zariadenia a kód</h2><div class="card">${s.kod ? `<p>Kód na prenos postupu: <b>${esc(s.kod.slice(0, 5))}-${esc(s.kod.slice(5))}</b></p>` : ''}${Object.values(s.devices).map(d => `<p>${esc(d.device)}, ${esc(d.browser)}, displej ${esc(d.screen)}<br><span class="muted">naposledy ${time(d.t)}</span></p>`).join('')}</div>
  <p><button class="danger" data-del="ziak" data-id="${esc(s.id)}">Zmazať žiaka</button></p>`;
}
function questions() {
  const who = {}; for (const s of S) for (const a of s.answers) (who[a.id] ??= new Set()).add(s.id);
  const G = m.group(inP(D.answers), x => x.id).filter(g => g.ok < g.n).sort((a, b) => (b.n - b.ok) - (a.n - a.ok) || a.ok / a.n - b.ok / b.n), T = m.group(inP(D.answers), topicOf).sort((a, b) => a.ok / a.n - b.ok / b.n);
  return `<h1>Úlohy</h1>${head('ulohy')}${periods()}<h2>Témy od najslabšej</h2>${T.length ? `<div class="card">${T.map(g => meter(topicName(g.k), g.ok, g.n)).join('')}</div>` : empty('Zatiaľ nič.')}
  <h2>Úlohy s najviac chybami</h2><p class="muted">Ak viacerí dali rovnakú nesprávnu odpoveď, skontroluj aj samotnú úlohu.</p>${G.slice(0, 50).map(g => qRow(g.k, `✗ ${g.n - g.ok} z ${g.n}`, 'vno', `<p>Riešilo: ${pl(who[g.k].size, 'žiak', 'žiaci', 'žiakov')}</p>${given(g.list)}`)).join('') || empty('Zatiaľ nič.')}`;
}
function bugs() {
  const L = [...D.bugs].sort((a, b) => a.done - b.done || b.t - a.t);
  return `<h1>Nahlásené chyby</h1>${head('chyby')}${L.map(b => `<div class="card bugc ${b.done ? 'done' : ''}"><h3>${esc(b.why)}</h3><p class="muted">${esc(b.nick)} · ${time(b.t)} · ${esc(b.title)} · ${esc(b.device)}</p>${b.note ? `<p>„${esc(b.note)}“</p>` : ''}${b.a ? `<p>Odpoveď žiaka: <b>${esc(b.a)}</b></p>` : ''}
  <details class="plus"><summary>Úloha ${esc(b.id)}</summary>${question(b.id)}</details><label class="opt"><input type="checkbox" data-bug="${esc(b.key)}" ${b.done ? 'checked' : ''}><span>Vybavené</span></label><p role="status" class="vno"></p><button class="danger" data-del="chyba" data-id="${esc(b.key)}" data-dev="${esc(b.dev)}">Zmazať hlásenie</button></div>`).join('') || empty('Nikto zatiaľ nič nenahlásil.')}`;
}
const login = () => `<h1>Prehľad výsledkov</h1><div class="card stack" style="max-width:520px"><label>Prístupový kľúč<span class="ans wide"><input id="key" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false"></span></label><p id="lmsg" role="status">${msg}</p>
  <label class="opt"><input type="checkbox" id="keep" checked><span>Zapamätať v tomto prehliadači</span></label><div class="row"><button class="primary" data-do="login">Otvoriť</button></div>
  <p class="muted">Kľúč vypíše funkcia adminKluc v Apps Scripte tabuľky.</p></div>`;

/* ---------- mazanie ---------- */
const dlg = $('#dlg');
function ask({ del: what, id, dev }) {
  const undo = '<p class="muted">Vrátiť sa to dá iba v Google tabuľke cez Súbor → História verzií.</p>'; let title, text;
  if (what === 'ziak') {
    const s = S.find(x => x.id === id); if (!s) return;
    del = { what, pairs: Object.values(s.pairs), kod: s.kod, done: `Žiak „${s.nick}“ je zmazaný.` }; title = `Zmazať žiaka „${esc(s.nick)}“?`;
    text = `<p>Z tabuľky sa zmaže všetko, čo k nemu patrí, za celé obdobie:</p><ul><li>odpovede: ${s.answers.length}</li><li>testy a cvičenia: ${s.tests.length}</li><li>otvorené návody: ${s.lessons.length}</li><li>nahlásené chyby: ${s.bugs.length}</li><li>zariadenia${s.kod ? ' a postup uložený pod kódom' : ''}</li></ul><p>V jeho prehliadači postup ostane. Keď stránku znova otvorí, objaví sa tu opäť, ale bez zmazaných odpovedí.</p>`;
  } else if (what === 'test') {
    const x = D.tests.find(t => t.key === id && t.dev === dev); if (!x) return;
    del = { what, id, dev, done: 'Test je zmazaný.' }; title = 'Zmazať test?';
    text = `<p>${esc(x.title)}, ${esc(x.nick)}, ${time(x.t0)}. Zmaže sa aj s odpoveďami (${D.answers.filter(a => a.dev === dev && a.key.startsWith(id + '/')).length}).</p><p>Séria dní a mapa tém sa žiakovi nezmenia.</p>`;
  } else {
    const b = D.bugs.find(x => x.key === id && x.dev === dev); if (!b) return;
    del = { what, id, dev, done: 'Hlásenie je zmazané.' }; title = 'Zmazať hlásenie?'; text = `<p>${esc(b.why)}, ${esc(b.nick)}, ${time(b.t)}.</p>`;
  }
  dlg.innerHTML = `<h2 id="dt">${title}</h2>${text}${undo}<p id="dmsg" class="vno" role="status"></p><div class="row"><button data-do="cancel" autofocus>Zrušiť</button><button class="danger full" data-do="erase">Zmazať</button></div>`;
  dlg.showModal();
}
async function erase() {
  const out = $('#dmsg'), b = $('[data-do=erase]'); if (busy) { out.textContent = 'Údaje sa práve načítavajú. Skús to o chvíľu.'; return; }
  const { done, ...x } = del, k = key; busy = true; b.disabled = true; b.textContent = 'Mažem…'; out.textContent = '';
  let err = ''; try { await remove(k, x); } catch (e) { err = { old: 'Mazanie potrebuje verziu 6 skriptu. Nasaď ju zo súboru zber/skript.gs.', key: 'Kľúč už neplatí. Odhlás sa a zadaj nový.' }[e.message] ?? 'Zmazanie sa nepodarilo potvrdiť. Zavri toto okno a klikni na Obnoviť, uvidíš, či prebehlo.'; }
  busy = false; if (k !== key || !D) return;
  if (err) { out.textContent = err; b.disabled = false; b.textContent = 'Zmazať'; return; }
  D = m.remove(D, x); S = m.students(D); note = done; dlg.close();
  if (x.what === 'ziak') history.replaceState(null, '', '#/');
  render(true);
}

/* ---------- ovládanie ---------- */
function render(top = true) {
  const [p, id] = location.hash.slice(2).split('/');
  let page; try { page = decodeURIComponent(id ?? ''); } catch { page = ''; }
  $('#tool').innerHTML = D ? '<button data-do="reload">Obnoviť</button><button data-do="logout">Odhlásiť</button>' : '';
  app.innerHTML = `<div class="adm">${!key ? login() : !D ? `<p class="loading" role="status">${msg || 'Načítavam údaje z tabuľky…'}</p>${msg ? '<div class="row"><button class="primary" data-do="reload">Skúsiť znova</button><button data-do="logout">Zadať iný kľúč</button></div>' : ''}` : (note ? `<p class="note" role="status">${esc(note)}</p>` : '') + (p === 'ziak' ? student(page) : p === 'ulohy' ? questions() : p === 'chyby' ? bugs() : home()) + `<footer class="muted"><p>Údaje načítané ${time(at)}. ${esc(msg)}</p></footer>`}</div>`;
  if (top) scrollTo(0, 0);
}
const WHY = { key: 'Kľúč nesedí. Skontroluj ho.', old: 'V tabuľke je staršia verzia skriptu. Nasaď verziu 6 zo súboru zber/skript.gs.', net: 'Údaje sa nepodarilo načítať. Skontroluj pripojenie a skús to znova.' };
let busy = false;
async function reload() {
  if (busy || !key) return; busy = true; msg = ''; note = ''; const b = $('[data-do=reload]'); if (D && b) { b.disabled = true; b.textContent = 'Načítavam…'; } else render();
  const k = key;
  try { const d = await load(k); if (k === key) { D = d; D.answers = D.answers.filter(x => x.a !== ''); S = m.students(D); at = Date.now(); } }
  catch (e) { msg = WHY[e.message] ?? WHY.net; if (e.message === 'key') { key = null; mem.set(null); D = null; } }
  busy = false; render(false);
}
function enter() { const v = $('#key').value.trim(); if (!v) return $('#key').focus(); key = v; if ($('#keep').checked) mem.set(v); reload(); }
const todo = { login: enter, reload, erase, cancel: () => dlg.close(), logout: () => { key = null; D = null; S = []; msg = ''; mem.set(null); location.hash = '#/'; render(); } };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.do) todo[d.do](); else if (d.del) ask(d); else if (d.go !== undefined) location.hash = '#/' + d.go; else if (d.per) { period = +d.per; render(false); $(`[data-per="${d.per}"]`).focus({ preventScroll: true }); } else if (d.say) b.closest('.card').querySelector('.read').textContent = d.say;
});
document.addEventListener('pointerover', e => { const b = e.target.closest?.('[data-say]'); if (b) b.closest('.card').querySelector('.read').textContent = b.dataset.say; });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'key') enter(); });
document.addEventListener('change', async e => {
  const c = e.target; if (c.id === 'all') { all = c.checked; return render(false); }
  if (!c.dataset.bug) return;
  const b = D.bugs.find(x => x.key === c.dataset.bug), out = c.closest('.card').querySelector('[role=status]'); c.disabled = true; out.textContent = '';
  try { await setBug(key, b.key, c.checked); b.done = c.checked; render(false); } catch { c.checked = b.done; c.disabled = false; out.textContent = 'Zmenu sa nepodarilo uložiť. Skús to znova.'; }
});
addEventListener('hashchange', () => { note = ''; if (dlg.open) dlg.close(); render(); });
render(); reload();
