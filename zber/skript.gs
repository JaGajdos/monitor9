// Monitor 9 – zber výsledkov do tejto Google tabuľky.
// Vlož do Rozšírenia → Apps Script a nasaď ako webovú aplikáciu (Spustiť ako: ja, Prístup: ktokoľvek).
// Skript pracuje iba s tabuľkou, v ktorej je vložený.

const KTO = ['Zariadenie', 'Prehliadač', 'Kód zariadenia'];
const STLPCE = {
  'Odpovede': ['Čas', 'Prezývka', 'Test', 'Vyhodnotenie', 'Predmet', 'Téma', 'Č.', 'Úloha', 'Zadanie', 'Odpoveď žiaka', 'Správna odpoveď', 'Správne', 'Sekundy', 'Kľúč', ...KTO],
  'Testy': ['Začiatok', 'Posledná aktivita', 'Prezývka', 'Test', 'Vyhodnotenie', 'Úloh', 'Zodpovedané', 'Správne', 'Úspešnosť', 'Minúty', 'Dokončený', 'Kľúč', ...KTO],
  'Návody': ['Čas', 'Prezývka', 'Predmet', 'Návod', 'Kľúč', ...KTO],
  'Chyby': ['Čas', 'Prezývka', 'Úloha', 'Predmet', 'Téma', 'Zadanie', 'Čo je zle', 'Poznámka', 'Odpoveď žiaka', 'Správna odpoveď', 'Test', 'Vybavené', 'Kľúč', ...KTO],
  'Zariadenia': ['Prvýkrát', 'Naposledy', 'Prezývka', 'Zariadenie', 'Prehliadač', 'Kód zariadenia', 'Displej', 'User agent', 'Kľúč']
};
const VERZIA = 3;
// Apostrof na začiatku zaručí, že sa text uloží ako text, nie ako vzorec alebo dátum
const text = (v, n) => "'" + String(v === undefined || v === null ? '' : v).slice(0, n || 200);
const cislo = v => Number(v) || 0;
const cas = v => new Date(cislo(v));

function doGet() { return ContentService.createTextOutput('Monitor 9: zber výsledkov je pripravený. Verzia skriptu: ' + VERZIA); }

function doPost(e) {
  const zamok = LockService.getScriptLock();
  try {
    zamok.waitLock(20000);
    const d = JSON.parse(e.postData.contents), kto = [text(d.device, 60), text(d.browser, 40), text(d.dev, 12)], polozky = (d.items || []).slice(0, 60);
    const riadky = { 'Odpovede': [], 'Testy': [], 'Návody': [], 'Chyby': [], 'Zariadenia': [] };
    polozky.forEach(p => {
      const x = p.data || {}, k = text(p.key, 80), meno = text(p.nick || d.nick, 30);
      if (p.kind === 'q') riadky['Odpovede'].push([cas(x.t), meno, text(x.title), text(x.mode, 30), text(x.subj, 40), text(x.topic, 60), cislo(x.no), text(x.id, 20), text(x.q), text(x.a), text(x.c), x.ok ? 'áno' : 'nie', cislo(x.sec), k, ...kto]);
      if (p.kind === 't') riadky['Testy'].push([cas(x.t0), cas(x.t), meno, text(x.title), text(x.mode, 30), cislo(x.n), cislo(x.answered), cislo(x.ok), cislo(x.answered) ? cislo(x.ok) / cislo(x.answered) : 0, Math.round(cislo(x.sec) / 6) / 10, x.done ? 'áno' : 'nie', k, ...kto]);
      if (p.kind === 'l') riadky['Návody'].push([cas(x.t), meno, text(x.subj, 40), text(x.title), k, ...kto]);
      if (p.kind === 'e') riadky['Chyby'].push([cas(x.t), meno, text(x.id, 20), text(x.subj, 40), text(x.topic, 60), text(x.q), text(x.why, 60), text(x.note, 500), text(x.a), text(x.c), text(x.title), '', k, ...kto]);
      if (p.kind === 'u') riadky['Zariadenia'].push([cas(x.t0), cas(x.t), meno, ...kto, text(x.screen, 20), text(x.ua, 300), k]);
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
  const h = harok(nazov), kl = STLPCE[nazov].indexOf('Kľúč');
  const s = STLPCE[nazov].length, n = h.getLastRow(), kde = {};
  if (n > 1) h.getRange(2, kl + 1, n - 1, 1).getValues().forEach((r, i) => { kde[r[0]] = i + 2; });
  const nove = [];
  riadky.forEach(r => {
    const k = r[kl].slice(1);
    if (kde[k] > 0) h.getRange(kde[k], 1, 1, s).setValues([r]);
    else if (kde[k] < 0) nove[-kde[k] - 1] = r;
    else { nove.push(r); kde[k] = -nove.length; }
  });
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
