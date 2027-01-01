// Kontrola obsahu: node tests/verify.mjs
import assert from 'node:assert/strict';
import { SUBJECTS, CONTEXTS, QUESTIONS } from '../data/index.js';
import { LESSONS } from '../data/learn.js';
import { MODEL } from '../data/model.js';
import { compose } from '../js/compose.js';
import { evaluate, show } from '../js/calc.js';
import { isCorrect, isNear, parseNum } from '../js/check.js';
const shoe = p => Math.abs(p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0)) / 2;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const first = (f, a = 1, b = 5000) => range(a, b).find(f);
const r = (x, d = 6) => +x.toFixed(d), pi = 3.14;
const perms = a => a.length ? a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])) : [[]];
const dice = range(1, 6).flatMap(a => range(1, 6).map(b => a + b));
// Nezávislý prepočet: číslo = výsledok, reťazec = text, ktorý musí byť v správnej možnosti
const X = {
  mat1: [4 * -2 - 15 + 2, r(68 / .85), 180 - 48 - (180 - 117), r(.7 * pi * 500), 45 / 5 * 3, shoe([[1, 3], [3, 1], [5, 3], [4, 3], [4, 6], [2, 6], [2, 3]]), 14 / 2 * 8, 5 * 84 - 4 * 82, first(n => n % 8 + n % 12 + n % 18 === 0), (60 - 24) / 4, r(4.55 / 350 * 200), 330 / 1200 * 100, 1250 - 1200, first(x => 5 * (x - 2) === 3 * x + 8), 15 + 40 + 24,
    96 - 60, 36 / .25, '>1<|>2<', 'Hana je z Popradu', '>2<|>11<', '−2,7', '5a − 7', 120 * .3, 'Uhlopriečky', r(Math.sqrt(2.5 ** 2 - .7 ** 2)), range(0, 63).filter(n => [n % 4, (n >> 2) % 4, n >> 4].filter(c => c === 0 || c === 3).length === 2).length, r(8 + 11 - 12), first(m => m > 250 && 1200 + 8 * (m - 250) > 1800), r(6.4 * .5 / 4 * 60), range(100, 999).filter(n => n % 2 === 0 && new Set(String(n)).size === 3 && /^[1-5]+$/.test(n)).length],
  mat2: [12 - 3 - 5, 210 / 70 * 60 - 140, r(420 * .55 / 3), Math.floor(99 / 3), 180 - 35 - 70, range(1, 20).filter(n => 20 % n === 0).length * 5, 80 * 35 * 35 / 1000, 5600 / 2800, 1800 / 90, first(x => 2 * x + 1 === 3 * (x - 4)), r(pi * 7), 60 / 25, 15 / 25 * 100, r(10 - 1.5 * 1.6 - .8 * 3.2), Math.max(...range(1, 36).filter(d => 84 % d + 60 % d + 36 % d === 0)),
    45, 14 / 35 * 60, r(150 * 1.2 * .8), 'násobkom čísla 4', '8.A', r(2.4 * 1.6 / 2 * 3), r(3.84 + 12 + 7.2), first(h => 3 * h + 3 * (2 * h / 3) === 1500), 15, 25 + 13 + 9 + Math.hypot(9, 12), 5, [1, 2, 3].reduce(n => n % 4 ? 3 * n + 1 : n / 2, 28), '3,5 l', 'aspoň jeden', 'Obchod D'],
  mat3: [2 * -7 - 12, 20 / 125 * 100, 100, r(160 + pi * 50), 54 * 2 / 3, shoe([[2, 0], [5, 2], [3, 5], [0, 3]]), 350 / 7 * 2, 6 * 19 - 70, first(n => n % 6 === 3 && n % 8 === 3, 31, 59), r(21 / 1.4 * 2.5), 3010 / 7, 465 * 4 + 155 * 6, first(x => 7 * x - 4 === 101) * 3, Math.sqrt(150 / 6) ** 3, range(0, 124).filter(n => { const a = n % 5, b = Math.floor(n / 5) % 5, c = Math.floor(n / 25); return a !== b && b !== c; }).length,
    r(22 - .9), Math.ceil(r(26 * 1.1 / 2.2)), 40 / .08, perms([...'EACBD']).filter(p => { const i = c => p.indexOf(c); return i('E') < i('A') && i('C') === i('A') + 1 && i('A') < i('B') && i('D') === 4; }).map(p => ({ C: 'Cyril' })[p[2]]).join(), dice.filter(s => s >= 10).length === 6 && '>1<|>6<', 2400 * 36 / 360, r(960 * .15 / 2400 * 100), Math.max(...range(-20, 20).filter(x => 4 * (x - 1) < 2 * x + 9)), 'kosoštvorec', 140 - Math.hypot(60, 80), 9, 2 * Math.min(20, 21) + Math.min(45, 40), 12 * 25 * .85 + 600, '10.50', 'nepršalo'],
  matb: [-6 * (2 - 5) - 4 ** 2 / 2, 35 / (1 / 4 / 2), first(n => (1234 + n) % 9 === 0), r(7.2 / .45), '−0,205', '1,5 · 10⁸', Math.max(...range(1, 132).filter(d => 180 % d + 132 % d === 0)), '>1<|>2<',
    r(1800 * 1.03), r(.6 / .12), 350000 / 25000, 1700 / 17 * 2, 3 * 8 / 4, 'o 25 %', 15 / 5 * 9, 150 / 1.25,
    first(x => 3 * x + 2 * x === 60), first(n => n + n - 1 + n - 2 === 96), first(x => 2 * x + 1.5 * (40 - x) === 71, 0, 40), 9 + 24, '4x + 6', '>o<|>2<|− b', '2x + 9 = 5', '4(3a − 2)',
    21 + Math.hypot(9, 12), 14 * 6 / 8, 180 / 9 * 4, 4 * Math.sqrt(196), '4 cm, 7 cm, 10 cm', r(100 - pi * 25), 180 - 65, 6,
    25 * 10 * 1.6 / 80, 48 + 24 * 15, (96 / 12) ** 3, 8 * 6 * 4, 3500, 360 / 45, 3 ** 3, 18 / 3 * 2,
    75 - 56, r(65 * 3.2), 65 / 5, (10 * 162 + 15 * 172) / 25, 'aprílom a májom', 360 * .3, 6 / 20 * 100, 60 / 4,
    3 * 4 * 2, perms([1, 2, 3, 4, 5]).length, r(.35 * 20), range(10, 99).filter(n => n % 2 && Math.floor(n / 10) % 2).length, 'deliteľ čísla 6', range(0, 7).filter(n => [n & 1, n & 2, n & 4].filter(Boolean).length === 1).length === 3 && '>3<|>8<', 3 * 4, 12 / 200 * 100,
    [1, 2, 3, 4, 5, 6, 7].reduce((a, b) => a + b, 3), 4, 17 + 14 - (28 - 5), 120 / 8 + 1, ['streda', 'štvrtok', 'piatok', 'sobota', 'nedeľa', 'pondelok', 'utorok'][100 % 7], 'najviac dvaja',
    ['Adam', 'Boris', 'Cyril'].find(x => [x === 'Boris', x !== 'Boris', x !== 'Cyril'].filter(Boolean).length === 1), range(1, 999).every(n => n % 3 === 0 || n % 6 !== 0) && 'nie je deliteľné tromi, nie je deliteľné ani šiestimi'],
  matc: [Math.round(48762 / 100) * 100 - Math.round(48762 / 1000) * 1000, 6 / .75, first(d => (4702 + 10 * d) % 12 === 0, 0, 9), 7 - 5 - 8, 'aria-label="2 lomeno 5"|; 0,45; <span class="fr" role="math" aria-label="1 lomeno 2"', r(.09), 'medzi 7 a 8', '(−3) · (−5) · 2',
    r(40 * 1.23), r(.6 / 4 * 14), 15 * 2 / 1.5, 15 / 250 * 100, 360 / 9 * 4, 'o ' + r(100 - 100 * .8 * .9) + ' %', 2000 * .005, 'rýchlosť vlaku',
    first(x => 7 - 2 * (x + 3) === -9), first(x => 3 * x - 7 === x + 15), first(k => 4 * k + 2 * (20 - k) === 56), 6 * .25 - 2 + 1, '2,5 + 0,8n', '3x + 3', [3, 4, 5, 10].find(x => !(2 * x - 1 > 5)), 'každé číslo',
    10 * Math.sqrt(13 ** 2 - 25) / 2, 20 * 5 / 2, r(62.8 / 6.28), 360 - 85 - 110 - 95, 5 * 15, '[−2; −3]', shoe([[0, 4], [6, 4], [2, 0]]), '5 cm, 12 cm, 13 cm',
    6 * 2.5 ** 2, 4500 / 300, 4 * 19, 27 - 8, 'útvar 3', 540 / 15, 'osminu', 2 * (30 + 10) + 2 * (20 + 10) + 40,
    (-4 - 1 + 2 + 0 - 2) / 5, 200 - 140, 160 / 500 * 100, 7 * 5 - 6 * 4.5, 120 * 1.5 + ' €', 1800 * .25, 'novembri', (60 + 180) / 3,
    range(100, 999).filter(n => [...String(n)].sort().join('') === '012').length, first(n => (4 + n) / (10 + n) === .6), 4 ** 3, 36, range(0, 35).filter(n => n % 6 === Math.floor(n / 6)).length === 6 && '>1<|>6<', 'deliteľné siedmimi', 5 * 4 / 2, `>${range(1, 30).filter(n => n % 4 === 0).length}<|>30<`,
    16 - 1, first(d => (d - 1) + 3 >= 10), first(n => 2 * n + 2 === 26), 2 * 7, 'nie je členom', perms(['Ela', 'Dano', 'Fero', 'Gita']).filter(p => p[0] === 'Ela' && p[1] === 'Dano' && p[2] === 'Fero').map(p => p[3]).join(), 54 * 3, 'iba pomaranče'],
  matd: [r(-3 * 2 / 5), -6 + 9, '>3<|>8<', 'častí: 6, vyfarbené: 4', 650 * 3 / 5, 8 / 25 * 100, 40 / 8 * 5, 8 * 20000 / 1e5, 45 / 3, r(14 / .35 - 14),
    first(x => 3 * x + 2 === x + 8), '6x + 1', (17 + 4) / 3, first(x => 5 + x + x + 8 === 31), '3x + 15', 2 * (24 + 8), r(4 * pi * 10 / 2), 48 + 62, 144 - 2 * 12, 'rovnoramenný lichobežník',
    3 * 2 * 3 - 12, 'vzadu ľavý"', 6 * 4 * 3, (30 * 40 + 30 * 20) * 100 / 1000, 50 * 40 * 12 / 1000, 800 - 730, '6.A', 4, 'od 9. do 12.', 'bus 50 %, pešo 25 %, auto 25 %',
    '>3<|>8<', 2 * 3 + 1, 10, 'vyfarbené guľôčky: 3, prázdne guľôčky: 3', 3, 1 + 4 * 10, 'doprava hore', '20 žiakov', 24 - 5 - 8, 3],
  mate: [r(3 / 4 * 16 - 2.5 / .5), r(2 * .25 - -3 * .25), range(1, 36).filter(d => 36 % d === 0).length, 56 / 8 * 5, '−0,65', '>11<|>8<', `2 h ${r(.4 * 60)} min`, 'Štvorčekov: 16, vyfarbené: 4',
    r((45 - 36) / 45 * 100), 25 - r(25 * .12), r(6.5 * 340 / 100), 10 / 4 * 7, r((1.5 - .6) / (10 / 60)), 100 / 40 * 100, 5e5 / 2 === 250000 && '1 : 250 000', 240 / 3 / 2 * 5 * 3,
    first(x => 3 * (x + 5) === 2 * (2 * x - 1)), first(x => 2 * (x + x + 2) === 36), 2 * first(x => x + 2 * x + 2 * x - 10 === 100) - 10, 2 * first(x => x + 2 * x + x + 20 === 180), '5x²', '>F − 32<|>1,8<', '3x − 1 ≥ 5', '5a − 4',
    8 * 5 + 8 * 3 / 2, 4 * Math.hypot(6, 8), (180 - (90 - 60)) / 2, r(pi * 36 / 4), shoe([[1, 1], [4, 0], [5, 3], [2, 4]]), '1, 4; 2, 3; 1, 4; 1, 2, 3, 4', 6 * 3 / 2, 16 * 3 === 8 * 6 && 2 * (16 + 3) > 2 * (8 + 6) && 'Obsah sa nezmení, obvod sa zväčší',
    (3 + 1 + 2) * 2 ** 3, 2 * (10 * 4 + 10 * 3 + 4 * 3), 6 * 8 / 2 * 5, r(120 * 80 * .15), '2, 1, 3"', 'D', (10 / 2) ** 3, Math.sqrt(200 / 8),
    3 * 2 + 5, 6 / 8 * 100, (6 + 2 + 5 + 3 + 3 + 5 + 2 + 6) / 2, (10 * 1 + 8 * 2 + 2 * 3) / 25, 72 * 120 / 360, `o ${(200 - 160) / 160 * 100} %`, 'v stredu', (3 * 10 + 6) / 3,
    [3, 5, 6, 8].flatMap(a => [3, 5, 6, 8].filter(b => b !== a).map(b => 10 * a + b)).filter(n => n > 50).length, 4 * 3 / 2, 8 * 7, [2, 3, 5, 6, 9, 10, 12, 15, 21, 24].filter(n => n % 3 === 0).length * 10, `>${[...'MATEMATIKA'].filter(c => c === 'A').length}<|>10<`, '>1<|>12<', (3 * 2) / (5 * 4) === .3 && '>3<|>10<', perms([...'MODS']).filter(p => 'MO'.includes(p[0])).length,
    3 + 14 * 2, range(1, 8).reduce(([a, b]) => [b, a + b], [1, 1])[1], range(1, 120).join('').length, 9 - 1 - (9 - 2 - 4), 'Hugo', 'dolný ľavý, stred: prázdny', perms(['pes', 'mačka', 'rybičky']).filter(p => p[0] === 'rybičky' && p[1] !== 'mačka').map(p => ['Ivan', 'Jozef', 'Karol'][p.indexOf('mačka')]).join(), 'Každý športovec je plavec'],
  matf: [first(n => n % 6 + n % 10 + n % 4 === 0), 1050 / 7 * 2, [564].map(n => n % 3 ? n + 7 : n / 3).map(n => n % 4 ? n * 2 : n - 10)[0], r(23.9 + 18.6), 361000000 === 3.61 * 10 ** 8 && '3,61 · 10⁸', [-2.9, -2.7, -2.5, -2.1].every(a => 3 * a + 6 < 0 && !(a + 2 > 0) && !(1 - a < 0) && !(-a < 2)) && '3a + 6 &lt;',
    r(54 / .12), 12000 / (1800 / 6 * 5), r(10 * 43 / 100), Math.max(...[298, 345, 359, 369].filter(c => c <= 300 * 1.2)) === 359 && 'za 359 €', '4,5 cm – ' + 4.5 * 20 + ' km', 480 / 4 / 3 * 8,
    4 * (-1 - 2) - 3, first(d => d + 30 === 3 * (d + 4)), Math.abs(.2 * (5 * 3 - 4) - (.4 * 3 + 1)) < 1e-9 && 100 - 45, `${18 - 12 / 3 * 2}a + 5`, 8 / 2, `${1 - 3 + 5}x + ${6 + 2 - 3}`,
    180 - 60 - (180 - 130 - 20 + 25), r(pi * 8 / 16), Math.sqrt(2600 ** 2 - 2400 ** 2), 2 * (8 + 5) - 1.5, shoe([[3, 0], [5, 2], [5, 4], [3, 3], [1, 4], [1, 2]]), `o ${2400 + 1000 - 2600} m`, 8 * 5 - 6 * 3, 'T1 a T3', 13 + 13 + 6,
    r(6 * 3 * 1.2 * 1000 / 120 / 60), 2 * (6 * 4 + 6 * 6 + 4 * 6), 2 * (20 + 60 + 48) - 2 * (12 + 36 + 48), 'výšku ' + [[1, 1, 1], [3, 1, 0], [0, 2, 1]].map(c => Math.max(...c)).join(', '), Math.floor(2000 / (pi * 16 * 10)), r(1.2 + 2 * 2.2 * .9),
    (5 * 14 - 22 - 12) / 4, (9 + 12) / 40 * 100, [[1, 8], [1, 14], [2, 12], [2, 22], [3, 18], [4, 16], [4, 26], [5, 24], [5, 28], [6, 18]].filter(([h, b]) => h >= 4 && b > 20).length * 10, r(2.5 * 10.6) === 26.5 && 2 * 5.3 === 10.6 && 'Obe', 66 / 50 > 1.3 && 'v šachu', r((100 - 35 - 27.5 - 22.5) / 100 * 120),
    2 * 4 * (3 + 1), perms([...'MOab']).filter(p => Math.abs(p.indexOf('M') - p.indexOf('O')) === 1).length, first(n => 6 / (15 - n) === .6), 3 / 10 * 100, `>${range(1, 10).filter(n => n % 2 === 0 || n % 3 === 0).length}<|>10<`, 2 * 3 * 3,
    12 ** 2 - 10 ** 2, first(n => n * 140 >= 2000), range(2, 9).reduce(n => n[1] % 2 ? [n[0] * 2, n[1] + 1] : [n[0] + 1, n[1] + 1], [3, 2])[0], 'šalát a džús', `${(1.5 + 7 * .8).toFixed(2)} € až ${(7 * 1.5 + .8).toFixed(2)} €`.replace(/\./g, ','), 40 * 45 / 60 === 30 && 'v štvrtok o 8.00',
    perms([1, 2, 3, 4]).filter(([K, L, M, N]) => K + L === 5 && L + M === 3 && K > N).map(([K, L, M, N]) => K === L + N && M * N === 6 && L % 2 && N % 2 && K * L <= M * N).join() === 'true' && 'K · L je viac']
};
const strip = s => s.replace(/<svg.*?<\/svg>/gs, ' ').replace(/<[^>]+>/g, ' ');
const num = s => parseFloat(strip(s).replace(/−/g, '-').replace(/(\d) (?=\d{3})/g, '$1').replace(',', '.'));
let n = 0; const seen = new Set();
for (const [k, S] of Object.entries(SUBJECTS)) for (const t of S.bank) {
  const bank = !/\d$/.test(t.id); // mat1 – sjl3 sú zostavené ako celé testy po 30 úloh
  if (!bank) assert.equal(t.questions.length, 30, t.id); else if (k === 'mat') assert.equal(X[t.id].length, t.questions.length);
  const by = f => t.questions.filter(f).length;
  if (!bank) assert.equal(by(q => q.type === 'choice'), k === 'mat' ? 15 : 20, t.id + ' výber');
  if (k === 'sjl' && !bank) for (const c of 'abc') assert.equal(by(q => q.ctx === `${t.id}-${c}`), 7, t.id + c);
  const L = [0, 0, 0, 0];
  t.questions.forEach((q, i) => {
    const w = q.id; n++;
    assert(!seen.has(q.q + q.options), w + ' duplicita'); seen.add(q.q + q.options);
    assert(S.topics[q.topic], w + ' téma'); assert(q.explain?.length > 30, w + ' vysvetlenie');
    if (q.ctx) assert(CONTEXTS[q.ctx], w + ' ukážka');
    if (q.type === 'choice') { L[q.answer]++; assert.equal(new Set(q.options).size, 4, w); if (q.why) { assert.equal(q.why.length, 4, w); assert(!q.why[q.answer], w + ' zdôvodnenie pri správnej'); assert.equal(q.why.filter(Boolean).length, 3, w); } }
    else assert(isCorrect(q, q.type === 'number' ? String(q.answer).replace('.', ',') : q.words ? q.words.join(', ') : q.answer[0]), w);
    if (/^Vypíš/.test(q.q)) { const src = strip(q.q + (q.ctx ? CONTEXTS[q.ctx].html : '')).replace(/\s+/g, ' '); for (const a of q.words ?? [q.answer[0]]) assert(src.toLowerCase().includes(a.toLowerCase()), `${w}: „${a}“ nie je v texte`); }
    if (k === 'mat') {
      const x = X[t.id][i];
      if (q.type === 'number') assert(Math.abs(q.answer - x) < 1e-6, `${w}: ${q.answer} ≠ ${x}`);
      else if (typeof x === 'number') { assert(Math.abs(num(q.options[q.answer]) - x) < 1e-6, `${w}: ${q.options[q.answer]} ≠ ${x}`); }
      else for (const p of x.split('|')) assert(q.options[q.answer].includes(p), w);
    }
  });
  console.log(t.id, 'A B C D =', L.join(' '), '| témy:', Object.keys(S.topics).map(x => x + ' ' + by(q => q.topic === x)).join(', '));
}
assert.equal(parseNum('1,10'), 1.1); assert.equal(parseNum('−21 '), -21); assert.equal(parseNum('2 790 €'), 2790); assert.equal(parseNum('98 l'), 98); assert(Number.isNaN(parseNum('abc'))); assert(Number.isNaN(parseNum('3/4')));
const T = (answer, a) => isCorrect({ type: 'text', answer }, a);
assert(T(['žuť'], ' Žuť. ')); assert(!T(['žuť'], 'zut')); assert(!T(['grécky'], 'grécki')); assert(isNear({ type: 'text', answer: ['grécky'] }, 'grecki')); assert(!T(['Piešťan'], 'piešťan'));
assert(isCorrect({ type: 'text', words: ['umyl', 'hlučný', 'učil'] }, 'Učil – umyl hlučný')); assert(!isCorrect({ type: 'text', words: ['umyl', 'hlučný', 'učil'] }, 'umyl učil'));
assert(isCorrect({ type: 'text', words: ['nízky', 'vysoký'] }, 'vysoký a nízky'));
for (const [e, v] of [['2+3×4', 14], ['(2+3)×4', 20], ['0,1+0,2', .3], ['√(9+16)', 5], ['√16²', 16], ['−5²', -25], ['12÷−4', -3], ['2(3+1)', 8], ['3,14×0,7×500', 1099], ['10−4−3', 3], ['100÷4÷5', 5], ['(2+3', 5]]) assert.equal(evaluate(e), v, e);
for (const e of ['5÷0', '2+', '√−4', '√(1−2)', '3)', '']) assert.throws(() => evaluate(e), e);
assert.equal(show(1 / 3), '0,3333333333'); assert.equal(show(-2.5), '−2,5'); assert.equal(show(1e12), '1000000000000');
// Učivo: každá úloha má návod, každý návod má aspoň 3 úlohy zo svojho predmetu a ostáva krátky
const cov = new Set(), len = s => strip(s).split(/\s+/).filter(Boolean).length;
for (const l of LESSONS) {
  assert(SUBJECTS[l.subj].topics[l.topic], l.id); assert(l.ids.length >= 3, l.id + ' málo úloh'); assert.equal(new Set(l.ids).size, l.ids.length, l.id + ' opakovaná úloha');
  l.ids.forEach(i => { assert(QUESTIONS[i], l.id + ' ' + i); cov.add(i); }); assert(l.steps.length >= 3 && l.steps.length <= 4, l.id + ' kroky');
  const w = len([l.sum, ...l.steps, l.ex, l.sol, l.trap].join(' ')); assert(w <= 125, `${l.id}: ${w} slov`);
}
assert.equal(new Set(LESSONS.map(l => l.subj + l.id)).size, LESSONS.length);
const none = Object.keys(QUESTIONS).filter(i => !cov.has(i)); assert(!none.length, 'bez návodu: ' + none);
console.log('návodov', LESSONS.length, '| slov priemerne', Math.round(LESSONS.reduce((s, l) => s + len([l.sum, ...l.steps, l.ex, l.sol, l.trap].join(' ')), 0) / LESSONS.length));
// Vzorové testy: rovnaká stavba ako skutočný test, žiadna úloha sa neopakuje
for (const [k, S] of Object.entries(SUBJECTS)) {
  const all = MODEL[k].flatMap(t => t.ids);
  assert.equal(MODEL[k].length, 5); assert.equal(new Set(all).size, 150, k + ' opakovaná úloha vo vzorových testoch'); assert(all.every(i => QUESTIONS[i]?.subj === k));
  for (const t of MODEL[k]) {
    const Q = t.ids.map(i => QUESTIONS[i]), by = f => Q.filter(f).length; assert.equal(Q.length, 30, t.id); assert.equal(by(q => q.type === 'choice'), k === 'mat' ? 15 : 20, t.id);
    if (k === 'mat') { assert(Q.slice(0, 15).every(q => q.type === 'number')); assert(by(q => q.fig) >= 14, t.id + ' obrázky'); for (const x of Object.keys(S.topics)) assert([3, 4].includes(by(q => q.topic === x)), t.id + x); }
    else for (const [a, b, s] of [[0, 7, 'a'], [7, 14, 'b'], [14, 21, 'c'], [26, 28, 'd']]) assert(new Set(Q.slice(a, b).map(q => q.ctx)).size === 1 && Q[a].ctx.split('-')[1][0] === s, t.id + s);
    console.log(t.id, 'nových', by(q => /^(mate|sjld)-/.test(q.id)), 's obrázkom', by(q => q.fig), 'A B C D =', [0, 1, 2, 3].map(a => by(q => q.type === 'choice' && q.answer === a)).join(' '));
  }
}
// Náhodné testy
for (const [k, S] of Object.entries(SUBJECTS)) {
  const seen = {}, used = new Set(); let firstRepeat = 0, figs = 0;
  for (let i = 1; i <= 400; i++) {
    const ids = compose(k, QUESTIONS, S.topics, i <= 200 ? seen : {}), Q = ids.map(x => QUESTIONS[x]);
    assert.equal(new Set(ids).size, 30, k + ' náhodný test má 30 rôznych úloh'); assert(Q.every(q => q.subj === k));
    assert.equal(Q.filter(q => q.type === 'choice').length, k === 'mat' ? 15 : 20);
    if (k === 'mat') { assert(Q.slice(0, 15).every(q => q.type === 'number')); const f = Q.filter(q => q.fig).length; assert(f >= 12, 'obrázky ' + f); figs += f; for (const t of Object.keys(S.topics)) assert([3, 4].includes(Q.filter(q => q.topic === t).length), t); }
    else { for (const [a, b, s] of [[0, 7, 'a'], [7, 14, 'b'], [14, 21, 'c'], [26, 28, 'd']]) assert(new Set(Q.slice(a, b).map(q => q.ctx)).size === 1 && Q[a].ctx.split('-')[1][0] === s, 'ukážka ' + s); assert.equal(Q.filter(q => q.ctx).length, 23); }
    const c = Q.map(q => q.ctx).filter((x, j, a) => x && x !== a[j - 1]); if (k === 'sjl') assert.equal(new Set(c).size, c.length);
    if (!firstRepeat && ids.some(x => used.has(x))) firstRepeat = i;
    ids.forEach(x => { used.add(x); if (i <= 200) seen[x] = (seen[x] ?? 0) + 1; });
  }
  assert(Object.values(QUESTIONS).filter(q => q.subj === k).every(q => used.has(q.id)), k + ': každá úloha sa niekedy vyberie');
  console.log(k, 'prvé opakovanie úlohy v náhodnom teste č.', firstRepeat, k === 'mat' ? '| s obrázkom priemerne ' + figs / 400 : '');
}
// Nápovedy: každá úloha má jednu, krátku a bez správnej odpovede
{
  const H = { ...(await import('../data/hints-mat.js')).default, ...(await import('../data/hints-sjl.js')).default }, count = {}, plain = h => String(h).replace(/<svg.*?<\/svg>/gs, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  for (const q of Object.values(QUESTIONS)) {
    const [f, i] = q.id.split('-'), h = H[f]?.[i - 1]; count[f] = (count[f] ?? 0) + 1; assert(h && h.length <= 125, 'nápoveda ' + q.id);
    const right = q.type === 'choice' ? [q.options[q.answer]] : q.words ?? (Array.isArray(q.answer) ? q.answer : [String(q.answer).replace('.', ',')]);
    for (const a of right.map(plain).filter(Boolean)) assert(!new RegExp('(?<![\\p{L}\\d,])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\d]|,\\d)', 'u').test(h.toLowerCase()), 'nápoveda prezrádza odpoveď ' + q.id);
  }
  for (const f in H) assert.equal(H[f].length, count[f], 'počet nápovedí ' + f);
}
// Postup: spájanie, séria, úrovne tém a denná päťka
{
  const pg = await import('../js/progress.js'), D = 20000, days = a => ({ days: Object.fromEntries(a.map(d => [D - d, 5])) });
  const a = pg.empty(), b = pg.empty(), at = m => new Date(m * 6e4);
  pg.record(a, 'mat1-1', 0, at(100)); pg.record(b, 'mat1-1', 1, at(200)); pg.record(b, 'mat1-2', 2, at(150)); a.best.m1 = 12; b.best.m1 = 9;
  const m = pg.merge(a, b); assert.deepEqual(m, pg.merge(b, a)); assert.deepEqual(pg.merge(m, a), m); assert.deepEqual(m.q['mat1-1'], [1, 1, 200]); assert.equal(m.best.m1, 12);
  for (const [list, want] of [[[], 0], [[0], 1], [[1], 1], [[2], 1], [[3], 0], [[0, 1, 2], 3], [[0, 2, 3], 3], [[0, 2, 4], 2], [[0, 3], 1], [[0, 2, 3, 4, 5, 6, 7, 9, 10], 9], [[1, 2, 3], 3], [[0, 2, 3, 4, 5, 6, 8], 6]]) assert.equal(pg.streak(days(list), D), want, 'séria ' + list);
  assert.equal(pg.streak({ days: { [D]: 4 } }, D), 0);
  const pool = Array.from({ length: 30 }, (_, i) => ({ id: 'x-' + i })), st = (...r) => ({ q: Object.fromEntries(r.map((x, i) => ['x-' + i, [1, x, i]])) }), lv = (...r) => pg.topic(st(...r), pool).level, rep = (n, x) => Array(n).fill(x);
  assert.deepEqual([lv(), lv(-1), lv(1), lv(1, 1, 1, 0, 0), lv(...rep(9, 1)), lv(...rep(10, 1)), lv(...rep(10, 2)), lv(...rep(3, 0), ...rep(8, 1)), lv(...rep(10, 0), ...rep(15, 1))], [0, 0, 1, 2, 2, 3, 1, 2, 3]);
  const S = pg.empty(), used = new Set(), weak = Object.values(QUESTIONS).filter(q => q.topic === 'percenta'); let w = 0;
  for (const q of Object.values(QUESTIONS)) pg.record(S, q.id, weak.includes(q) || Math.random() < .1 ? 0 : 1, at(1000));
  for (let i = 0; i < 300; i++) {
    const now = new Date(Date.UTC(2027, 0, 1 + i, 12)), ids = pg.daily(i < 150 ? S : pg.empty(), QUESTIONS, CONTEXTS, now), Q = ids.map(x => QUESTIONS[x]);
    assert.equal(new Set(ids).size, 5); assert.equal(new Set(Q.map(q => q.subj + q.topic)).size, 5); assert([2, 3].includes(Q.filter(q => q.subj === 'mat').length)); assert.equal(Q[0].type, 'choice');
    if (i < 150) w += Q.some(q => q.topic === 'percenta'); ids.forEach(x => used.add(x));
  }
  assert.equal(w, 150, 'najslabšia téma je v každej dennej päťke');
  const T = pg.empty(); let again = 0; for (let i = 0; i < 40; i++) { const now = new Date(Date.UTC(2027, 0, 1 + i, 12)); for (const x of pg.daily(T, QUESTIONS, CONTEXTS, now)) { if (T.q[x]) again++; pg.record(T, x, 1, now); } }
  assert.equal(again, 0, 'pri správnych odpovediach sa za 40 dní nič neopakuje'); console.log('denná päťka: rôznych úloh', used.size);
}
// Admin stránka: priradenie záznamov k žiakom
{
  const m = await import('../admin/model.js'), dev = (dev, nick, kod, t, device = 'iPhone') => ({ dev, nick, kod, t, t0: t, device, browser: 'x', screen: '' }), an = (dev, nick, t, ok = true, a = 'A') => ({ key: 's/1', dev, nick, t, ok, a, sec: 30, id: 'mat1-1' });
  const base = { tests: [], lessons: [], bugs: [] }, full = { q: { 'mat1-1': [1, 1, 1] }, days: {} };
  // dve zariadenia s jedným kódom = jeden žiak, rovnaká prezývka bez kódu = iný žiak, premenovanie na tom istom zariadení ostáva
  const S = m.students({ ...base, devices: [dev('d1', 'Kubo', 'K1', 10), dev('d2', 'Jakub', 'K1', 20), dev('d3', 'Kubo', '', 5)], answers: [an('d1', 'Kubo', 11), an('d1', 'Kubko', 3), an('d2', 'Jakub', 21, false), an('d3', 'Kubo', 6)], progress: [{ t: 22, nick: 'Jakub', kod: 'K1', device: 'iPhone', stav: full }] });
  assert.deepEqual(S.map(s => [s.id, s.nick, s.answers.length, Object.keys(s.devices).length, s.last]), [['K1', 'Jakub', 3, 2, 22], ['d3/Kubo', 'Kubo', 1, 1, 6]]);
  // kód zo staršej verzie appky sa priradí podľa prezývky a zariadenia, iba ak je to jednoznačné
  const old = p => m.students({ ...base, devices: [dev('d1', 'Ina', '', 1), dev('d2', 'Eva', '', 1), dev('d3', 'Eva', '', 1)], answers: [], progress: p });
  const P = (nick, kod) => ({ t: 9, nick, kod, device: 'iPhone', stav: full });
  assert.deepEqual(old([P('Ina', 'K2')]).map(s => s.kod).sort(), ['', '', 'K2']); assert.equal(old([P('Eva', 'K3')]).length, 4);
  const now = Date.now(); assert.deepEqual(m.byDay([an('d', 'x', now), an('d', 'x', now - 864e5, false), an('d', 'x', now - 9 * 864e5)], 3).map(x => [x.n, x.ok]), [[0, 0], [1, 0], [1, 1]]);
  // mazanie: celý žiak so všetkými zariadeniami, jeden test, jedno hlásenie; ostatní ostanú
  { const d = { devices: [dev('d1', 'Kubo', 'K1', 10), dev('d1', 'Kubko', 'K1', 4), dev('d2', 'Kubo', 'K1', 20), dev('d3', 'Kubo', '', 5)], answers: [an('d1', 'Kubko', 3), an('d2', 'Kubo', 21), { ...an('d2', 'Kubo', 22), key: 's/10' }, { ...an('d2', 'Kubo', 23), key: 's1/1' }, an('d3', 'Kubo', 6)], tests: [{ key: 's', dev: 'd2', nick: 'Kubo', t: 22 }, { key: 's', dev: 'd3', nick: 'Kubo', t: 6 }], lessons: [], bugs: [{ key: 'e1', dev: 'd3', nick: 'Kubo', t: 6 }, { key: 'e2', dev: 'd3', nick: 'Kubo', t: 6 }], progress: [P('Kubo', 'K1'), P('Ina', 'K2')] };
    const s = m.students(d).find(x => x.id === 'K1'), z = m.remove(d, { what: 'ziak', pairs: Object.values(s.pairs), kod: s.kod });
    assert.deepEqual([z.devices.length, z.answers.length, z.tests.length, z.bugs.length, z.progress.length], [1, 1, 1, 2, 1]); assert.deepEqual(m.students(z).map(x => x.id).sort(), ['K2', 'd3/Kubo']);
    const t = m.remove(d, { what: 'test', id: 's', dev: 'd2' }); assert.deepEqual([t.answers.length, t.tests.length, t.progress.length], [3, 1, 2]); assert.deepEqual(m.remove(d, { what: 'chyba', id: 'e1', dev: 'd3' }).bugs.map(b => b.key), ['e2']); }
  assert.deepEqual(m.wrong([an('d', 'x', 1, false, 'B'), an('d', 'x', 1, false, 'C'), an('d', 'x', 1, false, 'C'), an('d', 'x', 1)]), [['C', 2], ['B', 1]]);
}
console.log('OK,', n, 'úloh');
