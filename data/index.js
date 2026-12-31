import { mat1 } from './mat1.js'; import { mat2 } from './mat2.js'; import { mat3 } from './mat3.js';
import { sjl1 } from './sjl1.js'; import { sjl2 } from './sjl2.js'; import { sjl3 } from './sjl3.js';
import { matb } from './matb.js'; import { sjlb } from './sjlb.js';
import { matc } from './matc.js'; import { matd } from './matd.js'; import { sjlc } from './sjlc.js';
import { mate } from './mate.js'; import { matf } from './matf.js'; import { sjle } from './sjle.js'; import { sjld } from './sjld.js';
// Banka úloh pre vzorové testy (model.js), náhodný test a precvičovanie tém. Nový súbor s úlohami zaraď do bank.
export const SUBJECTS = {
  mat: { name: 'Matematika', minutes: 90, info: '15 úloh s číselnou odpoveďou, 15 úloh s výberom A – D',
    topics: { cisla: 'Čísla a zlomky', percenta: 'Percentá, pomer, úmernosť', vyrazy: 'Výrazy a rovnice', geometria: 'Rovinné útvary', telesa: 'Telesá', data: 'Tabuľky, grafy, priemer', kombi: 'Kombinatorika a pravdepodobnosť', logika: 'Logika' },
    bank: [mat1, mat2, mat3, matb, matc, matd, mate, matf] },
  sjl: { name: 'Slovenský jazyk a literatúra', minutes: 70, info: '20 úloh s výberom A – D, 10 úloh s krátkou odpoveďou',
    topics: { citanie: 'Čítanie s porozumením', pravopis: 'Pravopis a hlásky', slova: 'Význam a tvorba slov', tvary: 'Slovné druhy a tvary', skladba: 'Veta a čiarky', literatura: 'Literatúra a sloh' },
    bank: [sjl1, sjl2, sjl3, sjlb, sjlc, sjld, sjle] }
};
export const QUESTIONS = {}; export const CONTEXTS = {};
for (const [s, S] of Object.entries(SUBJECTS)) for (const t of S.bank) {
  for (const [k, c] of Object.entries(t.contexts)) CONTEXTS[t.id + '-' + k] = c;
  t.questions.forEach((q, i) => { q.id = `${t.id}-${i + 1}`; q.subj = s; if (q.ctx && !q.ctx.includes('-')) q.ctx = t.id + '-' + q.ctx; QUESTIONS[q.id] = q;
    q.fig = /<svg/.test(q.q + (q.options ?? []).join('') + (q.ctx ? CONTEXTS[q.ctx].html : '')); });
}
