// Vzorové testy: pevne zostavené z banky úloh podľa špecifikácie T9 2027, žiadna úloha sa v nich neopakuje.
// 'b-9' pri matematike znamená matb-9. Poradie v riadku je poradie v teste.
const M = {
  mat: [
    'c-27 d-21 c-50 d-8 e-4 b-26 d-36 d-1 c-17 e-42 e-41 e-60 b-50 b-19 e-33 e-43 b-29 e-64 d-10 b-56 e-8 e-37 e-62 e-46 c-55 c-32 c-21 e-6 b-37 e-13',
    'c-19 d-5 b-42 b-43 e-9 e-52 c-20 c-58 e-36 e-25 e-2 e-27 e-34 e-50 e-12 c-38 d-6 e-56 b-64 e-31 b-45 c-63 c-8 b-23 c-48 e-39 d-4 e-15 b-30 b-21',
    'e-26 e-49 e-20 e-57 b-51 c-33 e-3 c-42 c-43 e-35 e-10 d-14 d-2 d-39 d-7 c-45 e-24 e-53 e-38 e-7 e-23 d-38 c-16 b-32 d-3 e-32 d-35 c-61 b-16 d-25',
    'e-11 b-59 d-26 d-24 d-11 e-51 d-17 e-44 c-51 c-34 b-12 e-18 d-16 e-1 c-59 c-5 d-9 c-37 e-55 d-12 c-7 e-30 d-40 c-47 e-61 d-27 c-15 e-29 e-54 e-21',
    'd-13 e-45 c-25 d-32 b-44 c-35 e-58 b-20 b-2 d-33 d-23 d-19 b-3 c-12 e-59 d-34 d-37 e-47 c-64 e-14 c-40 c-31 d-15 e-48 b-6 e-16 d-31 d-20 d-22 e-5'
  ],
  sjl: [
    'd-1 d-2 d-3 d-4 d-5 d-6 d-7 c-15 c-16 c-17 c-18 c-19 c-20 c-21 b-29 b-30 b-31 b-32 b-33 b-34 b-35 d-49 d-54 d-56 c-62 b-49 c-43 c-44 b-65 c-69',
    'b-1 b-2 b-3 b-4 b-5 b-6 b-7 d-15 d-16 d-17 d-18 d-19 d-20 d-21 c-29 c-30 c-31 c-32 c-33 c-34 c-35 b-50 c-52 d-58 d-61 d-50 d-43 d-44 c-65 d-67',
    'c-8 c-9 c-10 c-11 c-12 c-13 c-14 b-15 b-16 b-17 b-18 b-19 b-20 b-21 d-29 d-30 d-31 d-32 d-33 d-34 d-35 b-48 b-54 c-57 d-62 c-48 b-43 b-44 c-64 b-69',
    'd-8 d-9 d-10 d-11 d-12 d-13 d-14 c-22 c-23 c-24 c-25 c-26 c-27 c-28 b-36 b-37 b-38 b-39 b-40 b-41 b-42 d-51 c-53 c-56 b-62 d-48 b-45 b-46 d-66 b-70',
    'c-1 c-2 c-3 c-4 c-5 c-6 c-7 d-22 d-23 d-24 d-25 d-26 d-27 d-28 d-36 d-37 d-38 d-39 d-40 d-41 d-42 c-47 d-52 d-55 d-59 b-51 d-45 d-46 b-66 c-70'
  ]
};
export const MODEL = Object.fromEntries(Object.entries(M).map(([s, A]) => [s, A.map((t, i) => ({ id: `${s}v${i + 1}`, ids: t.split(' ').map(x => s + x) }))]));
