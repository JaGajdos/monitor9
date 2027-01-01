// Jediné miesto, ktoré vie, odkiaľ dáta prídu. Pri prechode na vlastný backend stačí vymeniť tento súbor.
//
// load(key) vráti objekt (časy sú v milisekundách od roku 1970):
//   answers:  [{ key: 'test/úloha', t, nick, title, mode, no, id, a, ok, sec, device, browser, dev }]
//   tests:    [{ key, t0, t, nick, title, mode, n, answered, ok, sec, done, device, browser, dev }]
//   lessons:  [{ t, nick, subj, title, dev }]
//   bugs:     [{ key, t, nick, id, why, note, a, title, done, device, browser, dev }]
//   devices:  [{ t0, t, nick, device, browser, dev, screen, kod }]
//   progress: [{ t, nick, kod, device, stav }]      stav je opísaný v js/progress.js
// setBug(key, id, done) označí nahlásenú chybu ako vybavenú.
// remove(key, x) natrvalo zmaže záznamy, x je jedno z:
//   { what: 'ziak', pairs: [[dev, nick]], kod }   { what: 'test', id, dev }   { what: 'chyba', id, dev }
// Pri chybe všetky funkcie vyhodia Error so správou 'key' (zlý kľúč), 'old' (stará verzia skriptu) alebo 'net'.
import { api } from '../js/report.js?v=12';

async function call(body, min = 5) {
  const r = await api(body);
  if (!r) throw Error('net');
  if (r.ok) return r;
  throw Error(r.error === 'kluc' ? 'key' : !(r.v >= min) ? 'old' : 'net');
}
export const load = async key => { const r = await call({ op: 'admin', kluc: key }); if (!r.answers) throw Error('old'); return r; };
export const setBug = (key, id, done) => call({ op: 'admin-chyba', kluc: key, id, done });
export const remove = (key, x) => call({ op: 'admin-zmaz', kluc: key, ...x }, 6);
