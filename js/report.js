// Nepovinné odosielanie výsledkov do Google tabuľky (zber/skript.gs). Zapína sa iba na konkrétnom zariadení cez #/zber.
const K = 'monitor9.report', Q = 'monitor9.queue';
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const set = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch { /* súkromný režim */ } };
const okId = id => /^[\w-]{20,200}$/.test(id ?? '');
// Z adresy webovej aplikácie vyberie jej identifikátor. Iná adresa ako script.google.com sa neprijme.
export const parseId = s => { const t = String(s ?? '').trim(), m = t.match(/^https:\/\/script\.google\.com\/[\w./-]*\bs\/([\w-]+)\/exec$/); return m && okId(m[1]) ? m[1] : okId(t) ? t : null; };
export const conf = () => { const c = get(K); return c && okId(c.id) && c.nick ? c : null; };
// v = verzia skriptu v tabuľke; nahlásené chyby (e) prijíma až verzia 2
export const enable = (id, nick, v = 1) => set(K, { id, nick, v });
export const old = () => { const c = conf(); return !!c && !(c.v >= 2); };
export const disable = () => { set(K, null); set(Q, null); };
export const pending = () => Object.keys(get(Q) ?? {}).length;

async function post(id, nick, items, keepalive = false) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 30000);
  try {
    // Telo ako text/plain: prehliadač potom neposiela predbežnú požiadavku, ktorú Apps Script nepozná
    const r = await fetch(`https://script.google.com/macros/s/${id}/exec`, { method: 'POST', body: JSON.stringify({ nick, items }), credentials: 'omit', keepalive, signal: c.signal });
    const d = await r.json(); return d.ok === true ? Number(d.v) || 1 : 0;
  } catch { return 0; } finally { clearTimeout(t); }
}
// Vráti verziu skriptu, pri neúspechu 0
export const ping = (id, nick) => post(id, nick, []);

let busy = false, timer = 0, v = Date.now();
// Rovnaký kľúč nahradí staršiu neodoslanú verziu
export function push(kind, key, data) { if (!conf()) return; const q = get(Q) ?? {}; q[key] = { v: ++v, kind, data }; set(Q, q); }
export async function flush(keepalive = false) {
  const c = conf(); if (!c || busy) return;
  const batch = Object.entries(get(Q) ?? {}).sort((a, b) => (a[1].kind === 'e') - (b[1].kind === 'e')).slice(0, 40); if (!batch.length) return;
  busy = true; clearTimeout(timer);
  const ok = await post(c.id, c.nick, batch.map(([key, x]) => ({ key, kind: x.kind, data: x.data })), keepalive);
  busy = false;
  if (!ok) { timer = setTimeout(flush, 60000); return; }
  const now = conf(); if (now && now.id === c.id && now.v !== ok) set(K, { ...now, v: ok });
  // Starý skript nahlásené chyby nepozná a zahodil by ich, preto počkajú na jeho aktualizáciu
  const q = get(Q) ?? {}; for (const [k, x] of batch) if (q[k]?.v === x.v && (ok >= 2 || x.kind !== 'e')) delete q[k];
  set(Q, Object.keys(q).length ? q : null); if (Object.values(q).some(x => ok >= 2 || x.kind !== 'e')) flush();
}
addEventListener('online', () => flush());
