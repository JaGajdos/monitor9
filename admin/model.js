// Výpočty pre admin stránku. Čisté funkcie – používa ich stránka aj tests/verify.mjs.
import { dayNo, streak } from '../js/progress.js';

// Žiak je všetko, čo patrí k jednému kódu. Záznamy bez kódu (staršie zariadenia) sa delia podľa zariadenia a prezývky.
export function students(d) {
  const pair = {}, byDev = {}, S = {};
  for (const x of [...d.devices].sort((a, b) => a.t - b.t)) if (x.kod) { pair[x.dev + '/' + x.nick] = x.kod; byDev[x.dev] = x.kod; }
  const idOf = x => pair[x.dev + '/' + x.nick] ?? byDev[x.dev] ?? `${x.dev}/${x.nick}`;
  const at = x => { const id = idOf(x); const s = S[id] ??= { id, kod: byDev[x.dev] ? id : '', nick: x.nick, last: 0, answers: [], tests: [], lessons: [], bugs: [], devices: {}, stav: null, pairs: {} }; s.pairs[x.dev + '/' + x.nick] = [x.dev, x.nick]; if (x.t >= s.last) { s.last = x.t; s.nick = x.nick; } return s; };
  for (const k of ['answers', 'tests', 'lessons', 'bugs']) for (const x of d[k]) at(x)[k].push(x);
  for (const x of d.devices) { const s = at(x), o = s.devices[x.dev]; if (!o || x.t > o.t) s.devices[x.dev] = x; }
  for (const p of d.progress) {
    let s = S[p.kod];
    if (!s) { // zariadenie ešte svoj kód neposlalo: priradí sa, iba ak je to jednoznačné
      const c = Object.values(S).filter(x => !x.kod && x.nick === p.nick && Object.values(x.devices).some(v => v.device === p.device));
      if (c.length === 1 && d.progress.filter(x => x.nick === p.nick && x.device === p.device).length === 1) s = c[0];
      else if (!Object.keys(p.stav?.q ?? {}).length) continue;
      else s = S[p.kod] = { id: p.kod, nick: p.nick, last: p.t, answers: [], tests: [], lessons: [], bugs: [], devices: {}, pairs: {} };
    }
    s.kod = p.kod; s.stav = p.stav; s.nick = p.nick || s.nick; s.last = Math.max(s.last, p.t);
  }
  for (const s of Object.values(S)) for (const k of ['answers', 'tests', 'lessons', 'bugs']) s[k].sort((a, b) => b.t - a.t);
  return Object.values(S).sort((a, b) => b.last - a.last);
}
// Údaje bez zmazaných záznamov. x má tvar opísaný v api.js, pravidlá sú rovnaké ako v zmaz() v skript.gs.
export function remove(d, x) {
  const o = { ...d }, own = new Set((x.pairs ?? []).map(p => p.join('/'))), drop = (k, f) => { o[k] = d[k].filter(r => !f(r)); };
  if (x.what === 'ziak') { for (const k of ['answers', 'tests', 'lessons', 'bugs', 'devices']) drop(k, r => own.has(r.dev + '/' + r.nick)); drop('progress', r => !!x.kod && r.kod === x.kod); }
  if (x.what === 'test') { drop('answers', r => r.dev === x.dev && r.key.startsWith(x.id + '/')); drop('tests', r => r.dev === x.dev && r.key === x.id); }
  if (x.what === 'chyba') drop('bugs', r => r.dev === x.dev && r.key === x.id);
  return o;
}
export const sum = a => ({ n: a.length, ok: a.filter(x => x.ok).length, min: Math.round(a.reduce((s, x) => s + x.sec, 0) / 60) });
export const series = (s, today) => s.stav ? streak(s.stav, today) : null;
// Počty po dňoch za posledných n dní
export function byDay(answers, n, today = dayNo()) {
  const D = Array.from({ length: n }, (_, i) => ({ day: today - n + 1 + i, n: 0, ok: 0, sec: 0 }));
  for (const x of answers) { const e = D[dayNo(new Date(x.t)) - today + n - 1]; if (e) { e.n++; e.ok += x.ok; e.sec += x.sec; } }
  return D;
}
export function group(answers, keyOf) {
  const G = {}; for (const x of answers) { const k = keyOf(x); if (k === undefined) continue; const g = G[k] ??= { k, n: 0, ok: 0, list: [] }; g.n++; g.ok += x.ok; g.list.push(x); }
  return Object.values(G);
}
// Ktoré nesprávne odpovede sa pri úlohe opakujú
export const wrong = list => group(list.filter(x => !x.ok), x => x.a).sort((a, b) => b.n - a.n).map(g => [g.k, g.n]);
