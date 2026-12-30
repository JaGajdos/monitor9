// Kontrola obsahu: node tests/verify.mjs
import assert from 'node:assert/strict';
import { SUBJECTS, CONTEXTS } from '../data/index.js';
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
    r(22 - .9), Math.ceil(r(26 * 1.1 / 2.2)), 40 / .08, perms([...'EACBD']).filter(p => { const i = c => p.indexOf(c); return i('E') < i('A') && i('C') === i('A') + 1 && i('A') < i('B') && i('D') === 4; }).map(p => ({ C: 'Cyril' })[p[2]]).join(), dice.filter(s => s >= 10).length === 6 && '>1<|>6<', 2400 * 36 / 360, r(960 * .15 / 2400 * 100), Math.max(...range(-20, 20).filter(x => 4 * (x - 1) < 2 * x + 9)), 'kosoštvorec', 140 - Math.hypot(60, 80), 9, 2 * Math.min(20, 21) + Math.min(45, 40), 12 * 25 * .85 + 600, '10.50', 'nepršalo']
};
const strip = s => s.replace(/<svg.*?<\/svg>/gs, ' ').replace(/<[^>]+>/g, ' ');
const num = s => parseFloat(strip(s).replace(/−/g, '-').replace(/(\d) (?=\d{3})/g, '$1').replace(',', '.'));
let n = 0; const seen = new Set();
for (const [k, S] of Object.entries(SUBJECTS)) for (const t of S.tests) {
  assert.equal(t.questions.length, 30, t.id);
  const by = f => t.questions.filter(f).length;
  assert.equal(by(q => q.type === 'choice'), k === 'mat' ? 15 : 20, t.id + ' výber');
  if (k === 'sjl') for (const c of 'abc') assert.equal(by(q => q.ctx === `${t.id}-${c}`), 7, t.id + c);
  const L = [0, 0, 0, 0];
  t.questions.forEach((q, i) => {
    const w = q.id; n++;
    assert(!seen.has(q.q + q.options), w + ' duplicita'); seen.add(q.q + q.options);
    assert(S.topics[q.topic], w + ' téma'); assert(q.explain?.length > 30, w + ' vysvetlenie');
    if (q.ctx) assert(CONTEXTS[q.ctx], w + ' ukážka');
    if (q.type === 'choice') { L[q.answer]++; assert.equal(new Set(q.options).size, 4, w); if (q.why) { assert.equal(q.why.length, 4, w); assert(!q.why[q.answer], w + ' zdôvodnenie pri správnej'); assert.equal(q.why.filter(Boolean).length, 3, w); } }
    else assert(isCorrect(q, q.type === 'number' ? String(q.answer).replace('.', ',') : q.words ? q.words.join(', ') : q.answer[0]), w);
    if (/^Vypíš/.test(q.q)) { const src = strip(q.q + (q.ctx ? CONTEXTS[q.ctx].html : '')).replace(/\s+/g, ' '); for (const a of q.words ?? [q.answer[0]]) assert(src.includes(a), `${w}: „${a}“ nie je v texte`); }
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
for (const [e, v] of [['2+3×4', 14], ['(2+3)×4', 20], ['0,1+0,2', .3], ['√(9+16)', 5], ['√16²', 16], ['−5²', -25], ['12÷−4', -3], ['2(3+1)', 8], ['3,14×0,7×500', 1099], ['10−4−3', 3], ['100÷4÷5', 5], ['(2+3', 5]]) assert.equal(evaluate(e), v, e);
for (const e of ['5÷0', '2+', '√−4', '√(1−2)', '3)', '']) assert.throws(() => evaluate(e), e);
assert.equal(show(1 / 3), '0,3333333333'); assert.equal(show(-2.5), '−2,5'); assert.equal(show(1e12), '1000000000000');
console.log('OK,', n, 'úloh');
