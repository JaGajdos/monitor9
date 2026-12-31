// Postup žiaka: denná päťka, séria dní a mapa tém. Čisté funkcie – používa ich aplikácia aj tests/verify.mjs.
// Stav: q[úloha] = [počet pokusov, posledný výsledok, čas v minútach], days[deň] = počet úloh, d5[deň] = správne v dennej päťke, best[test] = najlepší výsledok.
// Výsledok: 1 správne, 2 správne s nápovedou, 0 nesprávne, -1 neznámy (úloha z obdobia pred zavedením postupu)
import { shuffle } from './compose.js';

export const GOAL = 5; // toľko úloh treba, aby sa deň rátal do série
export const empty = () => ({ q: {}, days: {}, d5: {}, best: {} });
export const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

// Spojenie postupu z dvoch zariadení. Na poradí ani opakovaní nezáleží. Rovnaké pravidlá má spoj() v zber/skript.gs.
export function merge(a, b) {
  const o = empty();
  for (const s of [a, b]) {
    for (const [k, [n, r, t]] of Object.entries(s?.q ?? {})) {
      const p = o.q[k];
      o.q[k] = !p ? [n, r, t] : t > p[2] || (t === p[2] && r > p[1]) ? [Math.max(n, p[0]), r, t] : [Math.max(n, p[0]), p[1], p[2]];
    }
    for (const f of ['days', 'd5', 'best']) for (const [k, n] of Object.entries(s?.[f] ?? {})) o[f][k] = Math.max(o[f][k] ?? 0, n);
  }
  return o;
}
export function record(st, id, result, now = new Date()) {
  st.q[id] = [(st.q[id]?.[0] ?? 0) + 1, result, Math.floor(now / 6e4)];
  const d = dayNo(now); st.days[d] = (st.days[d] ?? 0) + 1;
}
export const seen = st => Object.fromEntries(Object.entries(st.q).map(([k, x]) => [k, x[0]]));

// Séria: počet dní s cvičením. Jeden vynechaný deň zo siedmich ju nepreruší, dnešok sa ako vynechaný neráta.
export function streak(st, today = dayNo()) {
  const on = d => (st.days[d] ?? 0) >= GOAL;
  let n = 0, miss = Infinity;
  for (let d = on(today) ? today : today - 1; ; d--) {
    if (on(d)) n++;
    else if (miss - d < 7) return n;
    else miss = d;
  }
}

// Úroveň témy z posledných 15 úloh: 0 nezačaté, 1 začínam, 2 ide mi to, 3 ovládam. Správne s nápovedou sa ráta ako nesprávne.
export const LEVELS = ['Ešte nezačaté', 'Začínam', 'Ide mi to', 'Ovládam'];
export function topic(st, pool) {
  const last = pool.map(q => st.q[q.id]).filter(x => x && x[1] >= 0).sort((a, b) => b[2] - a[2]).slice(0, 15);
  const n = last.length, ok = last.filter(x => x[1] === 1).length;
  return { n, ok, level: !n ? 0 : n >= 10 && ok / n >= .8 ? 3 : n >= 5 && ok / n >= .5 ? 2 : 1 };
}

// Denná päťka: prvá úloha je na rozbeh zo silnejšej polovice tém, ostatné z najslabších. Striedavo 3 + 2 z matematiky a slovenčiny.
export function daily(st, questions, contexts, now = new Date()) {
  const min = Math.floor(now / 6e4), T = {};
  // Dlhší text na čítanie sa dostane iba do témy čítanie, teda najviac jeden na deň
  const short = q => !q.ctx || contexts[q.ctx].html.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, '').length <= (q.topic === 'citanie' ? 1000 : 600);
  for (const q of Object.values(questions)) (T[q.subj + q.topic] ??= { subj: q.subj, all: [] }).all.push(q);
  const topics = Object.values(T).map(t => { const { n, ok } = topic(st, t.all); return { ...t, all: t.all.filter(short), s: (ok + 1) / (n + 2) + Math.random() * .1 }; }).filter(t => t.all.length).sort((a, b) => a.s - b.s);
  // Prednosť má staršia chyba, potom nová úloha; čo sa robilo za posledný deň, ide nakoniec
  const rank = q => { const x = st.q[q.id]; return !x ? 1 : min - x[2] < 1200 ? 100 + x[0] : x[1] === 0 || x[1] === 2 ? 0 : 1 + x[0]; };
  const take = pool => shuffle([...pool]).sort((a, b) => rank(a) - rank(b))[0];
  const left = dayNo(now) % 2 ? { mat: 3, sjl: 2 } : { mat: 2, sjl: 3 };
  const choice = t => t.all.filter(q => q.type === 'choice'), first = shuffle(topics.slice(topics.length >> 1).filter(t => choice(t).length))[0]; left[first.subj]--;
  const rest = topics.filter(t => t !== first && left[t.subj]-- > 0).map(t => take(t.all));
  return [take(choice(first)), ...shuffle(rest)].map(q => q.id);
}
