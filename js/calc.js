// Výpočet výrazu z kalkulačky. Bez eval; zámerne nepozná premenné ani rovnice.
export function evaluate(src) {
  const s = src.replace(/\s/g, '').replace(/,/g, '.'); let i = 0;
  const bad = () => { throw new Error('zápis'); };
  const sum = () => { let v = prod(); while (s[i] === '+' || s[i] === '−') v = s[i++] === '+' ? v + prod() : v - prod(); return v; };
  const prod = () => {
    let v = unary();
    for (;;) {
      if (s[i] === '×') { i++; v *= unary(); }
      else if (s[i] === '÷') { i++; const d = unary(); if (d === 0) bad(); v /= d; }
      else if (s[i] === '(' || s[i] === '√') v *= power();
      else return v;
    }
  };
  const unary = () => s[i] === '−' ? (i++, -unary()) : power();
  const power = () => { let v = atom(); while (s[i] === '²') { i++; v *= v; } return v; };
  const atom = () => {
    if (s[i] === '√') { i++; const v = atom(); if (v < 0) bad(); return Math.sqrt(v); }
    if (s[i] === '(') { i++; const v = sum(); if (i < s.length && s[i++] !== ')') bad(); return v; }
    const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); if (!m) bad(); i += m[0].length; return parseFloat(m[0]);
  };
  const v = sum(); if (i < s.length || !Number.isFinite(v)) bad();
  return +v.toPrecision(12);
}
export const show = v => {
  let t = String(+v.toPrecision(10));
  if (t.includes('e')) t = Math.abs(v) < 1 ? v.toFixed(12).replace(/\.?0+$/, '') : v.toLocaleString('en', { useGrouping: false, maximumFractionDigits: 0 });
  return t.replace('-', '−').replace('.', ',');
};
