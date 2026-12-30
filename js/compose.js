// Skladanie náhodných testov. Čisté funkcie – používa ich aplikácia aj tests/verify.mjs.
export const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Náhodný výber, prednosť majú úlohy, ktoré žiak robil najmenejkrát
export const pick = (pool, n, seen = {}) => shuffle([...pool]).sort((a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0)).slice(0, n);
// Úlohy s tým istým zadaním dá k sebe
const group = a => { const o = [...new Set(a.map(q => q.ctx ?? q.id))]; return a.sort((x, y) => o.indexOf(x.ctx ?? x.id) - o.indexOf(y.ctx ?? y.id)); };

// Matematika: 15 číselných + 15 s výberom, z každej z 8 tém 3 alebo 4 úlohy, spolu 12 – 15 s obrázkom
function mat(all, topics, seen) {
  const num = [], cho = [];
  shuffle(Object.keys(topics)).forEach((t, i) => {
    const take = (type, n, to) => to.push(...pick(all.filter(q => q.topic === t && q.type === type), n, seen));
    take('number', i === 0 ? 1 : 2, num); take('choice', i === 1 ? 1 : 2, cho);
  });
  // Časť úloh vymení za úlohy s obrázkom z tej istej témy a toho istého typu
  const goal = 12 + Math.floor(Math.random() * 4), used = new Set([...num, ...cho].map(q => q.id));
  const swaps = () => [num, cho].flatMap(list => list.flatMap((q, i) => q.fig ? [] : pick(all.filter(x => x.fig && !used.has(x.id) && x.topic === q.topic && x.type === q.type), 1, seen).map(x => ({ list, i, x, id: x.id }))));
  while ([...num, ...cho].filter(q => q.fig).length < goal) { const [s] = pick(swaps(), 1, seen); if (!s) break; used.add(s.id); s.list[s.i] = s.x; }
  return [...group(shuffle(num)), ...group(shuffle(cho))];
}
// Slovenčina: 3 ukážky po 7 úloh a 9 samostatných úloh ako na monitore (vrátane dvoch k básni)
function sjl(all, seen) {
  const block = slot => {
    const B = {}; for (const q of all) if (q.ctx?.split('-')[1][0] === slot) (B[q.ctx] ??= []).push(q);
    const sum = b => b.reduce((s, q) => s + (seen[q.id] ?? 0), 0) / b.length;
    return shuffle(Object.values(B)).sort((a, b) => sum(a) - sum(b))[0];
  };
  const free = (topic, type, n = 1) => pick(all.filter(q => !q.ctx && q.topic === topic && q.type === type), n, seen);
  const [s1, s2] = free('skladba', 'choice', 2);
  return [...block('a'), ...block('b'), ...block('c'), s1, ...free('literatura', 'choice'), ...free('pravopis', 'text'), ...free('slova', 'text'), s2, ...block('d'), ...free('tvary', 'text'), ...free('tvary', 'choice')];
}
export const compose = (subj, questions, topics, seen = {}) => {
  const all = Object.values(questions).filter(q => q.subj === subj);
  return (subj === 'mat' ? mat(all, topics, seen) : sjl(all, seen)).map(q => q.id);
};
