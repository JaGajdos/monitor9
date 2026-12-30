// Vyhodnocovanie odpovedí. Čisté funkcie – používa ich aplikácia aj tests/verify.mjs.
export const parseNum = s => {
  const t = String(s ?? '').replace(/[\s\u00a0]/g, '').replace(/[−–]/g, '-').replace(',', '.')
    .replace(/(€|%|°C?|[a-zA-Z]+[²³]?)$/, '');
  return /^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t) ? parseFloat(t) : NaN;
};
const clean = s => String(s ?? '').normalize('NFC').replace(/^[\s„“”"'.,;]+|[\s„“”"'.,;!?]+$/g, '').replace(/\s+/g, ' ');
const words = s => String(s ?? '').normalize('NFC').toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);
const lowFirst = s => s.charAt(0).toLowerCase() + s.slice(1);
// Veľké začiatočné písmeno sa uzná, chýbajúce veľké písmeno vlastného mena nie.
const same = (given, acc) => given === acc || lowFirst(given) === acc;

// Pri odpovedi z viacerých slov sa spojka „a“ medzi nimi neráta
const list = s => words(s).filter(w => w !== 'a');

export const isEmpty = a => a === undefined || a === null || String(a).trim() === '';
export function isCorrect(q, a) {
  if (isEmpty(a)) return false;
  if (q.type === 'choice') return Number(a) === q.answer;
  if (q.type === 'number') return Math.abs(parseNum(a) - q.answer) < 1e-9;
  if (q.words) {
    const g = list(a);
    return g.length === q.words.length && [...g].sort().join() === [...q.words].sort().join();
  }
  return q.answer.some(x => same(clean(a), x));
}
const fold = s => words(s).join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/y/g, 'i');
// Správne slovo, ale chyba v pravopise
export const isNear = (q, a) => q.type === 'text' && !isEmpty(a) && !isCorrect(q, a) &&
  (q.words ? list(a).map(fold).sort().join() === q.words.map(fold).sort().join() : q.answer.some(x => fold(x) === fold(a)));
export const fmt = n => String(n).replace('.', ',').replace('-', '−');
export const answerText = q => q.type === 'choice' ? 'ABCD'[q.answer]
  : q.type === 'number' ? fmt(q.answer) + (q.unit ? ' ' + q.unit : '') : q.words ? q.words.join(', ') : q.answer[0];
