// Prezývka žiaka a odosielanie výsledkov do Google tabuľky (zber/skript.gs).
// SHEET je identifikátor nasadenej webovej aplikácie: časť adresy medzi /macros/s/ a /exec.
const SHEET = 'AKfycbxdkQC0wpRBjgrWR-VNUfi0-AKzR63bwfOpo3Fu3RNDCoOoVYJ2nYfxGBOzBxMXWGKj';
const U = 'monitor9.user', Q = 'monitor9.queue', MAX = 600;
// Keď prehliadač nedovolí ukladanie, údaje platia aspoň do zatvorenia stránky
const box = (() => { try { localStorage.setItem('monitor9.x', '1'); localStorage.removeItem('monitor9.x'); return localStorage; } catch { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, x) => { m[k] = x; }, removeItem: k => { delete m[k]; } }; } })();
const get = k => { try { return JSON.parse(box.getItem(k)); } catch { return null; } };
const set = (k, v) => { try { v ? box.setItem(k, JSON.stringify(v)) : box.removeItem(k); } catch { /* plné úložisko */ } };
const code = (n = 6) => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');

export const user = () => { const u = get(U); return u?.nick && u.dev ? u : null; };
// Kód zariadenia je náhodný a odlíši rovnaké prezývky na rovnakých mobiloch
// kod je dlhší kód žiaka: pod ním je v tabuľke uložený postup a dá sa načítať na inom zariadení
export function setNick(nick, kod) { const u = get(U); set(U, { nick, dev: u?.dev ?? code(), kod: kod ?? u?.kod ?? code(10).toUpperCase(), t0: u?.nick === nick ? u.t0 : Date.now() }); hello(); }

/* ---------- zariadenie a prehliadač ---------- */
const ua = navigator.userAgent, ver = r => ua.match(r)?.[1];
function browser() {
  for (const [n, r] of [['Edge', /Edg(?:A|iOS)?\/(\d+)/], ['Opera', /(?:OPR|OPT)\/(\d+)/], ['Samsung Internet', /SamsungBrowser\/(\d+)/], ['Firefox', /(?:Firefox|FxiOS)\/(\d+)/], ['Chrome', /(?:Chrome|CriOS)\/(\d+)/], ['Safari', /Version\/(\d+)[\d.]* .*Safari/]]) if (r.test(ua)) return `${n} ${ver(r)}`;
  return 'iný';
}
function system() {
  if (/iPhone/.test(ua)) return 'iPhone';
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iPad';
  if (/Android/.test(ua)) { const m = ver(/Android [\d.]+; ([^;)]+?)(?: Build|\)|;)/); return 'Android' + (m && !/^(K|Mobile|Tablet|rv:.*)$/.test(m) ? ' ' + m : ''); }
  return /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'Chromebook' : /Macintosh/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'iné';
}
let device = system();
// Chrome na Androide tají model v user agente, dá sa však zistiť samostatne
const ready = (async () => { try { const m = (await navigator.userAgentData?.getHighEntropyValues(['model']))?.model; if (m && device.startsWith('Android')) device = 'Android ' + m; } catch { /* nepodporované */ } })();
// Záznam o zariadení: pri zadaní prezývky a pri každom otvorení stránky
export async function hello() { await ready; const u = user(); if (!u) return; push('u', `${u.dev}/${u.nick}`, { t0: u.t0, t: Date.now(), screen: `${screen.width} × ${screen.height}`, ua, kod: u.kod }); flush(); }

/* ---------- fronta a odosielanie ---------- */
// Vráti odpoveď skriptu alebo null
export async function api(body, keepalive = false) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 30000);
  try {
    // Telo ako text/plain: prehliadač potom neposiela predbežnú požiadavku, ktorú Apps Script nepozná
    const r = await fetch(`https://script.google.com/macros/s/${SHEET}/exec`, { method: 'POST', body: JSON.stringify({ device, ...body }), credentials: 'omit', keepalive, signal: c.signal });
    return await r.json();
  } catch { return null; } finally { clearTimeout(t); }
}
const post = async (items, u, keepalive) => (await api({ nick: u.nick, dev: u.dev, device, browser: browser(), items }, keepalive))?.ok === true;
let busy = false, timer = 0, v = Date.now();
// Rovnaký kľúč nahradí staršiu neodoslanú verziu. Prezývka sa ukladá k záznamu, aby ju neskoršia zmena neprepísala.
export function push(kind, key, data) {
  const u = user(); if (!u) return;
  const q = get(Q) ?? {}; q[key] = { v: ++v, kind, nick: u.nick, data };
  for (const k of Object.keys(q).slice(0, -MAX)) delete q[k];
  set(Q, q);
}
export async function flush(keepalive = false) {
  const u = user(); if (!SHEET || !u || busy) return;
  const batch = Object.entries(get(Q) ?? {}).slice(0, 40); if (!batch.length) return;
  busy = true; clearTimeout(timer);
  const ok = await post(batch.map(([key, x]) => ({ key, kind: x.kind, nick: x.nick ?? u.nick, data: x.data })), u, keepalive);
  busy = false;
  if (!ok) { timer = setTimeout(flush, 45000 + Math.random() * 30000); return; }
  const q = get(Q) ?? {}; for (const [k, x] of batch) if (q[k]?.v === x.v) delete q[k];
  set(Q, Object.keys(q).length ? q : null); if (Object.keys(q).length) flush();
}
addEventListener('online', () => flush());

// Kto mal posielanie zapnuté v predošlej verzii, prezývku nezadáva znova
const old = get('monitor9.report'); if (old?.nick && !user()) setNick(old.nick);
if (old) set('monitor9.report', null);
// Kto používal stránku pred zavedením kódu, dostane ho teraz
if (user() && !user().kod) set(U, { ...get(U), kod: code(10).toUpperCase() });
