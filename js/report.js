// Nepovinné odosielanie výsledkov do Google tabuľky (zber/skript.gs). Zapína sa iba na konkrétnom zariadení cez #/zber.
const K = 'monitor9.report', Q = 'monitor9.queue';
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const set = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch { /* súkromný režim */ } };
const okId = id => /^[\w-]{20,200}$/.test(id ?? '');
// Z adresy webovej aplikácie vyberie jej identifikátor. Iná adresa ako script.google.com sa neprijme.
export const parseId = s => { const t = String(s ?? '').trim(), m = t.match(/^https:\/\/script\.google\.com\/[\w./-]*\bs\/([\w-]+)\/exec$/); return m && okId(m[1]) ? m[1] : okId(t) ? t : null; };
export const conf = () => { const c = get(K); return c && okId(c.id) && c.nick ? c : null; };
export const enable = (id, nick) => set(K, { id, nick });
export const disable = () => { set(K, null); set(Q, null); };
export const pending = () => Object.keys(get(Q) ?? {}).length;

async function post(id, nick, items, keepalive = false) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 30000);
  try {
    // Telo ako text/plain: prehliadač potom neposiela predbežnú požiadavku, ktorú Apps Script nepozná
    const r = await fetch(`https://script.google.com/macros/s/${id}/exec`, { method: 'POST', body: JSON.stringify({ nick, items }), credentials: 'omit', keepalive, signal: c.signal });
    return (await r.json()).ok === true;
  } catch { return false; } finally { clearTimeout(t); }
}
export const ping = (id, nick) => post(id, nick, []);

let busy = false, timer = 0, v = Date.now();
// Rovnaký kľúč nahradí staršiu neodoslanú verziu
export function push(kind, key, data) { if (!conf()) return; const q = get(Q) ?? {}; q[key] = { v: ++v, kind, data }; set(Q, q); }
export async function flush(keepalive = false) {
  const c = conf(); if (!c || busy) return;
  const batch = Object.entries(get(Q) ?? {}).slice(0, 40); if (!batch.length) return;
  busy = true; clearTimeout(timer);
  const ok = await post(c.id, c.nick, batch.map(([key, x]) => ({ key, kind: x.kind, data: x.data })), keepalive);
  busy = false;
  if (!ok) { timer = setTimeout(flush, 60000); return; }
  const q = get(Q) ?? {}; for (const [k, x] of batch) if (q[k]?.v === x.v) delete q[k];
  set(Q, Object.keys(q).length ? q : null); if (Object.keys(q).length) flush();
}
addEventListener('online', () => flush());
