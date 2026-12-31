import { fr } from '../js/figs.js';
// [názov, text na kopírovanie, zobrazenie (ak sa od textu líši)]
export const FORMULAS = [
  ['Rovinné útvary', [
    ['Štvorec, obvod', 'o = 4 · a'], ['Štvorec, obsah', 'S = a²'],
    ['Obdĺžnik, obvod', 'o = 2 · (a + b)'], ['Obdĺžnik, obsah', 'S = a · b'],
    ['Kosodĺžnik, obvod', 'o = 2 · (a + b)'], ['Kosodĺžnik, obsah', 'S = a · vₐ', 'S = a · v<sub>a</sub>'],
    ['Trojuholník, obvod', 'o = a + b + c'], ['Trojuholník, obsah', 'S = (a · vₐ) : 2', `S = ${fr('a · v<sub>a</sub>', '2')}`],
    ['Lichobežník, obvod', 'o = a + b + c + d'], ['Lichobežník, obsah', 'S = (a + c) · v : 2', `S = ${fr('(a + c) · v', '2')}`],
    ['Kruh, obvod', 'o = 2 · π · r'], ['Kruh, obvod z priemeru', 'o = π · d'], ['Kruh, obsah', 'S = π · r²']]],
  ['Telesá', [
    ['Kocka, objem', 'V = a³'], ['Kocka, povrch', 'S = 6 · a²'],
    ['Kváder, objem', 'V = a · b · c'], ['Kváder, povrch', 'S = 2 · (a · b + b · c + a · c)'],
    ['Hranol, objem', 'V = Sₚ · v', 'V = S<sub>p</sub> · v'], ['Hranol, povrch', 'S = 2 · Sₚ + Sₚₗ', 'S = 2 · S<sub>p</sub> + S<sub>pl</sub>']]],
  ['Trojuholník', [
    ['Pytagorova veta (c je prepona)', 'c² = a² + b²'], ['Súčet vnútorných uhlov', 'α + β + γ = 180°']]],
  ['Jednotky', [
    ['Hektár', '1 ha = 100 a = 10 000 m²'], ['Liter', '1 l = 1 dm³ = 1 000 cm³'], ['Meter kubický', '1 m³ = 1 000 l'], ['Tona', '1 t = 1 000 kg'], ['Hodina', '1 h = 60 min = 3 600 s']]]
];
