// Monitor 9 – zber výsledkov do tejto Google tabuľky.
// Vlož do Rozšírenia → Apps Script a nasaď ako webovú aplikáciu (Spustiť ako: ja, Prístup: ktokoľvek).
// Pred nasadením spusti v editore funkciu povolenie a potvrď prístup: od verzie 4 skript posiela aj e-mail s kódom žiaka.
// Skript pracuje iba s tabuľkou, v ktorej je vložený.

const KTO = ['Zariadenie', 'Prehliadač', 'Kód zariadenia'];
const STLPCE = {
  'Odpovede': ['Čas', 'Prezývka', 'Test', 'Vyhodnotenie', 'Predmet', 'Téma', 'Č.', 'Úloha', 'Zadanie', 'Odpoveď žiaka', 'Správna odpoveď', 'Správne', 'Sekundy', 'Kľúč', ...KTO],
  'Testy': ['Začiatok', 'Posledná aktivita', 'Prezývka', 'Test', 'Vyhodnotenie', 'Úloh', 'Zodpovedané', 'Správne', 'Úspešnosť', 'Minúty', 'Dokončený', 'Kľúč', ...KTO],
  'Návody': ['Čas', 'Prezývka', 'Predmet', 'Návod', 'Kľúč', ...KTO],
  'Chyby': ['Čas', 'Prezývka', 'Úloha', 'Predmet', 'Téma', 'Zadanie', 'Čo je zle', 'Poznámka', 'Odpoveď žiaka', 'Správna odpoveď', 'Test', 'Vybavené', 'Kľúč', ...KTO],
  'Zariadenia': ['Prvýkrát', 'Naposledy', 'Prezývka', 'Zariadenie', 'Prehliadač', 'Kód zariadenia', 'Displej', 'User agent', 'Kľúč', 'Kód žiaka'],
  'Postup': ['Naposledy', 'Prezývka', 'Kód', 'Vyriešené úlohy', 'Dni cvičenia', 'Zariadenie', 'Postup (JSON)']
};
const VERZIA = 6;
const STRANKA = 'https://jagajdos.github.io/monitor9/';
// Apostrof na začiatku zaručí, že sa text uloží ako text, nie ako vzorec alebo dátum
const text = (v, n) => "'" + String(v === undefined || v === null ? '' : v).slice(0, n || 200);
const cislo = v => Number(v) || 0;
const cas = v => new Date(cislo(v));

function doGet() { return ContentService.createTextOutput('Monitor 9: zber výsledkov je pripravený. Verzia skriptu: ' + VERZIA); }

function doPost(e) {
  const zamok = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.op === 'admin') return odpoved(Object.assign({ ok: true, v: VERZIA }, admin(d))); // iba číta, zápis žiakov nezdržiava
    zamok.waitLock(20000);
    if (d.op) return odpoved(Object.assign({ ok: true, v: VERZIA }, d.op === 'sync' ? uloz(d) : d.op === 'load' ? nacitaj(d) : d.op === 'mail' ? posli(d) : d.op === 'admin-chyba' ? vybavene(d) : d.op === 'admin-zmaz' ? zmaz(d) : { ok: false, error: 'neznáma operácia' }));
    const kto = [text(d.device, 60), text(d.browser, 40), text(d.dev, 12)], polozky = (d.items || []).slice(0, 60);
    const riadky = { 'Odpovede': [], 'Testy': [], 'Návody': [], 'Chyby': [], 'Zariadenia': [] };
    polozky.forEach(p => {
      const x = p.data || {}, k = text(p.key, 80), meno = text(p.nick || d.nick, 30);
      if (p.kind === 'q') riadky['Odpovede'].push([cas(x.t), meno, text(x.title), text(x.mode, 30), text(x.subj, 40), text(x.topic, 60), cislo(x.no), text(x.id, 20), text(x.q), text(x.a), text(x.c), x.ok ? 'áno' : 'nie', cislo(x.sec), k, ...kto]);
      if (p.kind === 't') riadky['Testy'].push([cas(x.t0), cas(x.t), meno, text(x.title), text(x.mode, 30), cislo(x.n), cislo(x.answered), cislo(x.ok), cislo(x.answered) ? cislo(x.ok) / cislo(x.answered) : 0, Math.round(cislo(x.sec) / 6) / 10, x.done ? 'áno' : 'nie', k, ...kto]);
      if (p.kind === 'l') riadky['Návody'].push([cas(x.t), meno, text(x.subj, 40), text(x.title), k, ...kto]);
      if (p.kind === 'e') riadky['Chyby'].push([cas(x.t), meno, text(x.id, 20), text(x.subj, 40), text(x.topic, 60), text(x.q), text(x.why, 60), text(x.note, 500), text(x.a), text(x.c), text(x.title), '', k, ...kto]);
      if (p.kind === 'u') riadky['Zariadenia'].push([cas(x.t0), cas(x.t), meno, ...kto, text(x.screen, 20), text(x.ua, 300), k, text(x.kod, 10)]);
    });
    Object.keys(riadky).forEach(n => zapis(n, riadky[n]));
    // Pri viacerých žiakoch naraz by prepočet po každej odpovedi zdržiaval, stačí raz za minútu
    const c = CacheService.getScriptCache();
    if (!c.get('prehlad')) { c.put('prehlad', '1', 60); prehlad(); }
    return odpoved({ ok: true, v: VERZIA });
  } catch (err) {
    return odpoved({ ok: false, error: String(err) });
  } finally {
    zamok.releaseLock();
  }
}
const odpoved = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

/* ---------- postup žiaka pod kódom ---------- */
// Kto pozná kód, dostane prezývku a postup. Odpovede ani údaje o zariadeniach sa nevracajú.
const jeKod = k => /^[A-Z0-9]{10}$/.test(String(k));
function najdi(kod) {
  if (!jeKod(kod)) throw new Error('zlý kód');
  const h = harok('Postup'), n = h.getLastRow(); if (n < 2) return null;
  const i = h.getRange(2, 3, n - 1, 1).getValues().findIndex(r => String(r[0]) === kod);
  if (i < 0) return null;
  const r = h.getRange(i + 2, 1, 1, STLPCE['Postup'].length).getValues()[0];
  let stav = {}; try { stav = JSON.parse(r[6]); } catch (err) { /* poškodený záznam sa nahradí */ }
  return { nick: String(r[1]), stav: spoj(stav, {}) };
}
function nacitaj(d) { const z = najdi(d.kod); return { nick: z ? z.nick : '', stav: z ? z.stav : null }; }
function uloz(d) {
  const z = najdi(d.kod), stav = spoj(d.stav, z ? z.stav : {}), json = JSON.stringify(stav);
  if (json.length > 49000) throw new Error('priveľa údajov'); // bunka unesie 50 000 znakov
  zapis('Postup', [[new Date(), text(d.nick, 30), text(d.kod, 10), Object.keys(stav.q).length, Object.keys(stav.days).filter(k => stav.days[k] >= 5).length, text(d.device, 60), text(json, 49000)]]);
  return { nick: String(d.nick || '').slice(0, 30), stav: stav };
}
// Rovnaké pravidlá ako merge() v js/progress.js. Prevezme iba čísla pod známymi názvami, nič iné sa do tabuľky nedostane.
function spoj(a, b) {
  const o = { q: {}, days: {}, d5: {}, best: {} }, cele = n => typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n >= -1 && n < 1e9;
  [a, b].forEach(s => {
    const q = (s && s.q) || {};
    Object.keys(q).forEach(k => {
      const x = q[k], p = o.q[k];
      if (!/^[a-z0-9]{2,8}-\d{1,3}$/.test(k) || !Array.isArray(x) || x.length !== 3 || !x.every(cele)) return;
      o.q[k] = !p ? x : x[2] > p[2] || (x[2] === p[2] && x[1] > p[1]) ? [Math.max(x[0], p[0]), x[1], x[2]] : [Math.max(x[0], p[0]), p[1], p[2]];
    });
    ['days', 'd5', 'best'].forEach(f => { const m = (s && s[f]) || {}; Object.keys(m).forEach(k => { if (/^[a-z0-9-]{1,12}$/.test(k) && cele(m[k])) o[f][k] = Math.max(o[f][k] || 0, m[k]); }); });
  });
  return o;
}
// E-mail má pevný text a pošle sa iba kód, ktorý v tabuľke existuje. Limity bránia zneužitiu verejnej adresy skriptu.
function posli(d) {
  const adresa = String(d.mail || '').trim().toLowerCase(), c = CacheService.getScriptCache(), p = PropertiesService.getScriptProperties();
  if (adresa.length > 100 || !/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(adresa)) return { ok: false, error: 'adresa' };
  if (!najdi(d.kod)) return { ok: false, error: 'kod' };
  const dnes = Utilities.formatDate(new Date(), 'Europe/Bratislava', 'yyyy-MM-dd'), den = JSON.parse(p.getProperty('maily') || '{}'), pocet = den.dnes === dnes ? den.pocet : 0;
  const k1 = 'mk' + d.kod, k2 = 'ma' + adresa, n1 = cislo(c.get(k1)), n2 = cislo(c.get(k2));
  if (pocet >= 50 || n1 >= 3 || n2 >= 3) return { ok: false, error: 'limit' };
  p.setProperty('maily', JSON.stringify({ dnes: dnes, pocet: pocet + 1 })); c.put(k1, String(n1 + 1), 21600); c.put(k2, String(n2 + 1), 21600);
  const kod = d.kod.slice(0, 5) + '-' + d.kod.slice(5);
  MailApp.sendEmail({ to: adresa, name: 'Monitor 9', subject: 'Monitor 9: tvoj kód ' + kod, body: 'Ahoj,\n\ntvoj kód v Monitore 9 je ' + kod + '.\n\nNa inom zariadení otvor tento odkaz a načíta sa ti celý postup:\n' + STRANKA + '#/kod/' + d.kod + '\n\nKód nikomu neposielaj, otvorí tvoj postup. Ak tento e-mail nečakáš, nič nemusíš robiť.\n' });
  return {};
}
// Spusti raz v editore pred nasadením: Google sa opýta na povolenie posielať e-maily. Nič neodošle.
function povolenie() { Logger.log('Hotovo, skript má povolenie. Dnes možno poslať ešte ' + MailApp.getRemainingDailyQuota() + ' e-mailov.'); }

/* ---------- admin stránka (admin/) ---------- */
// Spusti v editore: vypíše tajný kľúč, ktorým sa otvára admin stránka. Kto ho má, vidí údaje všetkých žiakov.
function adminKluc() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('adminKluc')) p.setProperty('adminKluc', Utilities.getUuid().replace(/-/g, ''));
  Logger.log('Kľúč na admin stránku: ' + p.getProperty('adminKluc'));
}
// Spusti, ak sa kľúč dostal k niekomu cudziemu: starý prestane platiť.
function novyAdminKluc() { PropertiesService.getScriptProperties().deleteProperty('adminKluc'); adminKluc(); }
const smie = d => { const k = PropertiesService.getScriptProperties().getProperty('adminKluc'); return !!k && String(d.kluc || '') === k; };
function admin(d) {
  if (!smie(d)) return { ok: false, error: 'kluc' };
  const ms = v => new Date(v).getTime() || 0;
  // Stĺpce sa hľadajú podľa názvu z STLPCE, f dostane funkciu r('Názov stĺpca')
  const data = (nazov, f) => {
    const h = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nazov), n = h ? h.getLastRow() : 0, s = STLPCE[nazov], od = Math.max(2, n - 19999);
    return n < 2 ? [] : h.getRange(od, 1, n - od + 1, s.length).getValues().map(x => f(k => x[s.indexOf(k)]));
  };
  const kto = r => ({ nick: String(r('Prezývka')), device: String(r('Zariadenie')), browser: String(r('Prehliadač')), dev: String(r('Kód zariadenia')) });
  return {
    answers: data('Odpovede', r => Object.assign(kto(r), { key: String(r('Kľúč')), t: ms(r('Čas')), title: String(r('Test')), mode: String(r('Vyhodnotenie')), no: cislo(r('Č.')), id: String(r('Úloha')), a: String(r('Odpoveď žiaka')), ok: r('Správne') === 'áno', sec: cislo(r('Sekundy')) })),
    tests: data('Testy', r => Object.assign(kto(r), { key: String(r('Kľúč')), t0: ms(r('Začiatok')), t: ms(r('Posledná aktivita')), title: String(r('Test')), mode: String(r('Vyhodnotenie')), n: cislo(r('Úloh')), answered: cislo(r('Zodpovedané')), ok: cislo(r('Správne')), sec: Math.round(cislo(r('Minúty')) * 60), done: r('Dokončený') === 'áno' })),
    lessons: data('Návody', r => Object.assign(kto(r), { t: ms(r('Čas')), subj: String(r('Predmet')), title: String(r('Návod')) })),
    bugs: data('Chyby', r => Object.assign(kto(r), { key: String(r('Kľúč')), t: ms(r('Čas')), id: String(r('Úloha')), why: String(r('Čo je zle')), note: String(r('Poznámka')), a: String(r('Odpoveď žiaka')), title: String(r('Test')), done: r('Vybavené') !== '' })),
    devices: data('Zariadenia', r => Object.assign(kto(r), { t0: ms(r('Prvýkrát')), t: ms(r('Naposledy')), screen: String(r('Displej')), kod: String(r('Kód žiaka')) })),
    progress: data('Postup', r => { let stav = null; try { stav = JSON.parse(r('Postup (JSON)')); } catch (err) { /* poškodený záznam */ } return { t: ms(r('Naposledy')), nick: String(r('Prezývka')), kod: String(r('Kód')), device: String(r('Zariadenie')), stav: stav }; })
  };
}
function vybavene(d) {
  if (!smie(d)) return { ok: false, error: 'kluc' };
  const h = harok('Chyby'), s = STLPCE['Chyby'], n = h.getLastRow(), i = n < 2 ? -1 : h.getRange(2, s.indexOf('Kľúč') + 1, n - 1, 1).getValues().findIndex(r => String(r[0]) === String(d.id));
  if (i < 0) return { ok: false, error: 'chyba sa nenašla' };
  h.getRange(i + 2, s.indexOf('Vybavené') + 1).setValue(d.done ? 'áno' : '');
  return {};
}

// Zmaže žiaka (ziak), jeden test s odpoveďami (test) alebo nahlásenú chybu (chyba). Opakované zmazanie nič nepokazí.
// Žiaka určujú dvojice [kód zariadenia, prezývka] a jeho kód. Rovnaké pravidlá má remove() v admin/model.js.
function zmaz(d) {
  if (!smie(d)) return { ok: false, error: 'kluc' };
  const id = String(d.id || ''), dev = String(d.dev || ''), kod = String(d.kod || ''), kto = {};
  (Array.isArray(d.pairs) ? d.pairs : []).forEach(p => { kto[p[0] + '/' + p[1]] = true; });
  const jeho = r => kto[r('Kód zariadenia') + '/' + r('Prezývka')] === true, kluc = f => r => String(r('Kód zariadenia')) === dev && f(String(r('Kľúč')));
  let plan;
  if (d.what === 'ziak' && (Object.keys(kto).length || jeKod(kod))) plan = [['Odpovede', jeho], ['Testy', jeho], ['Návody', jeho], ['Chyby', jeho], ['Zariadenia', jeho], ['Postup', r => jeKod(kod) && String(r('Kód')) === kod]];
  else if (d.what === 'test' && id) plan = [['Odpovede', kluc(k => k.indexOf(id + '/') === 0)], ['Testy', kluc(k => k === id)]];
  else if (d.what === 'chyba' && id) plan = [['Chyby', kluc(k => k === id)]];
  else return { ok: false, error: 'nie je jasné, čo zmazať' };
  const pocet = plan.reduce((n, p) => n + zmazRiadky(p[0], p[1]), 0);
  if (pocet) { SpreadsheetApp.flush(); prehlad(); }
  return { pocet: pocet };
}
function zmazRiadky(nazov, sedi) {
  const h = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nazov), n = h ? h.getLastRow() : 0, s = STLPCE[nazov];
  if (n < 2) return 0;
  const von = [];
  h.getRange(2, 1, n - 1, s.length).getValues().forEach((x, i) => { if (sedi(k => x[s.indexOf(k)])) von.push(i + 2); });
  if (!von.length) return 0;
  // Hárok si zachová veľkosť (Google nedovolí zmazať všetky riadky pod hlavičkou). Maže sa odspodu, súvislé úseky naraz.
  h.insertRowsAfter(h.getMaxRows(), von.length);
  for (let j = von.length - 1; j >= 0;) { let i = j; while (i > 0 && von[i - 1] === von[i] - 1) i--; h.deleteRows(von[i], j - i + 1); j = i - 1; }
  return von.length;
}

function harok(nazov) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName(nazov);
  if (!h) {
    h = ss.insertSheet(nazov, ss.getSheets().length);
    h.getRange(1, 1, 1, STLPCE[nazov].length).setValues([STLPCE[nazov]]).setFontWeight('bold');
    h.setFrozenRows(1);
  } else {
    // Hárok zo staršej verzie skriptu: doplní chýbajúce stĺpce, riadky ostanú
    const s = STLPCE[nazov].length;
    if (h.getRange(1, s).getValues()[0][0] === '') h.getRange(1, 1, 1, s).setValues([STLPCE[nazov]]).setFontWeight('bold');
  }
  return h;
}
// Riadok s rovnakým kľúčom prepíše (žiak zmenil odpoveď), inak pridá nový
function zapis(nazov, riadky) {
  if (!riadky.length) return;
  const h = harok(nazov), kl = STLPCE[nazov].indexOf(nazov === 'Postup' ? 'Kód' : 'Kľúč');
  const s = STLPCE[nazov].length, n = h.getLastRow(), kde = {};
  if (n > 1) h.getRange(2, kl + 1, n - 1, 1).getValues().forEach((r, i) => { kde[r[0]] = i + 2; });
  const nove = [];
  riadky.forEach(r => {
    const k = r[kl].slice(1);
    if (kde[k] > 0) h.getRange(kde[k], 1, 1, s).setValues([r]);
    else if (kde[k] < 0) nove[-kde[k] - 1] = r;
    else { nove.push(r); kde[k] = -nove.length; }
  });
  const miesto = n + nove.length - h.getMaxRows();
  if (miesto > 0) h.insertRowsAfter(h.getMaxRows(), miesto + 200);
  if (nove.length) h.getRange(n + 1, 1, nove.length, s).setValues(nove);
  h.getRange(2, 1, h.getLastRow() - 1, nazov === 'Testy' || nazov === 'Zariadenia' ? 2 : 1).setNumberFormat('d.M.yyyy H:mm');
  if (nazov === 'Testy') h.getRange(2, 9, h.getLastRow() - 1, 1).setNumberFormat('0%');
}

// Súhrn sa prepočíta pri zápise (najviac raz za minútu), pri otvorení tabuľky a cez menu Monitor 9.
// Rovnaké prezývky na rôznych zariadeniach sa počítajú zvlášť.
function prehlad() {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), data = n => { const h = harok(n), r = h.getLastRow(); return r > 1 ? h.getRange(2, 1, r - 1, STLPCE[n].length).getValues() : []; };
  const odp = data('Odpovede').filter(r => r[9] !== ''), testy = data('Testy');
  const ziak = (meno, zar, kod) => kod ? meno + ' · ' + zar + ' · ' + kod : String(meno), zo = r => ziak(r[1], r[14], r[16]), zt = r => ziak(r[2], r[12], r[14]);
  const skupiny = (klucom) => { const m = {}; odp.forEach(r => { const k = klucom(r), key = JSON.stringify(k), g = m[key] || (m[key] = { k: k, n: 0, ok: 0, sek: 0, posl: 0, r: r }); g.n++; if (r[11] === 'áno') g.ok++; g.sek += cislo(r[12]); g.posl = Math.max(g.posl, new Date(r[0]).getTime()); }); return Object.keys(m).map(x => m[x]); };
  const min = s => Math.round(s / 6) / 10, zona = ss.getSpreadsheetTimeZone();
  const bloky = [
    ['Celkovo', ['Žiak', 'Začaté testy', 'Dokončené testy', 'Úlohy', 'Správne', 'Úspešnosť', 'Minúty', 'Posledná aktivita'],
      skupiny(r => [zo(r)]).sort((a, b) => b.posl - a.posl).map(g => { const t = testy.filter(x => zt(x) === g.k[0]); return [text(g.k[0]), t.length, t.filter(x => x[10] === 'áno').length, g.n, g.ok, g.ok / g.n, min(g.sek), new Date(g.posl)]; }), 6, 8],
    ['Po dňoch', ['Žiak', 'Deň', 'Úlohy', 'Správne', 'Úspešnosť', 'Minúty'],
      skupiny(r => [zo(r), Utilities.formatDate(new Date(r[0]), zona, 'yyyy-MM-dd')]).sort((a, b) => a.k[1] < b.k[1] ? 1 : -1).slice(0, 300).map(g => [text(g.k[0]), text(g.k[1]), g.n, g.ok, g.ok / g.n, min(g.sek)]), 5],
    ['Témy od najslabšej', ['Žiak', 'Predmet', 'Téma', 'Úlohy', 'Správne', 'Úspešnosť'],
      skupiny(r => [zo(r), r[4], r[5]]).sort((a, b) => a.ok / a.n - b.ok / b.n).map(g => [text(g.k[0]), text(g.k[1]), text(g.k[2]), g.n, g.ok, g.ok / g.n]), 6],
    ['Úlohy s najviac chybami', ['Žiak', 'Úloha', 'Zadanie', 'Pokusy', 'Chyby'],
      skupiny(r => [zo(r), r[7]]).filter(g => g.ok < g.n).sort((a, b) => (b.n - b.ok) - (a.n - a.ok) || b.posl - a.posl).slice(0, 100).map(g => [text(g.k[0]), text(g.k[1]), text(g.r[8]), g.n, g.n - g.ok])]
  ];
  let h = ss.getSheetByName('Prehľad');
  if (!h) h = ss.insertSheet('Prehľad', 0);
  h.clear();
  let y = 1;
  bloky.forEach(b => {
    h.getRange(y, 1).setValue(b[0]).setFontWeight('bold').setFontSize(13);
    h.getRange(y + 1, 1, 1, b[1].length).setValues([b[1]]).setFontWeight('bold');
    if (b[2].length) {
      h.getRange(y + 2, 1, b[2].length, b[1].length).setValues(b[2]);
      if (b[3]) h.getRange(y + 2, b[3], b[2].length, 1).setNumberFormat('0%');
      if (b[4]) h.getRange(y + 2, b[4], b[2].length, 1).setNumberFormat('d.M.yyyy H:mm');
    }
    y += b[2].length + 4;
  });
}
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Monitor 9').addItem('Obnoviť prehľad', 'prehlad').addToUi();
  prehlad();
}
