import { fr, table } from '../js/figs.js';
export const FORMULAS = `<h3>Prehľad vzťahov</h3>
${table(['Útvar', 'Obvod', 'Obsah'], [
  ['Štvorec', 'o = 4 · a', 'S = a²'],
  ['Obdĺžnik', 'o = 2 · (a + b)', 'S = a · b'],
  ['Kosodĺžnik', 'o = 2 · (a + b)', 'S = a · v<sub>a</sub>'],
  ['Trojuholník', 'o = a + b + c', `S = ${fr('a · v<sub>a</sub>', '2')}`],
  ['Lichobežník', 'o = a + b + c + d', `S = ${fr('(a + c) · v', '2')}`],
  ['Kruh', 'o = 2 · π · r = π · d', 'S = π · r²']])}
${table(['Teleso', 'Objem', 'Povrch'], [
  ['Kocka', 'V = a³', 'S = 6 · a²'],
  ['Kváder', 'V = a · b · c', 'S = 2 · (ab + bc + ac)'],
  ['Hranol', 'V = S<sub>p</sub> · v', 'S = 2 · S<sub>p</sub> + S<sub>pl</sub>']])}
<p>Pravouhlý trojuholník: c² = a² + b² (c je prepona)<br>Súčet uhlov v trojuholníku: 180°</p>
<p>1 ha = 100 a = 10 000 m²<br>1 l = 1 dm³ = 1 000 cm³, 1 m³ = 1 000 l<br>1 t = 1 000 kg, 1 h = 60 min = 3 600 s</p>`;
