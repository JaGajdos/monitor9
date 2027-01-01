# Monitor 9

Cvičné testy na Testovanie 9 (monitor) z matematiky a slovenského jazyka a literatúry. Web funguje bez prihlásenia, na mobile aj na počítači.

- 10 vzorových testov po 30 úloh v štruktúre podľa špecifikácie T9 2027
- náhodný test: 30 úloh zo všetkých 743, v matematike vždy aspoň 12 s obrázkom, prednosť majú tie, ktoré žiak ešte nerobil
- pred každým testom sa volí vyhodnotenie (na konci alebo po každej otázke), meranie času a tréning s nápovedami
- učivo: 54 krátkych návodov, ako riešiť jednotlivé typy úloh, s precvičením
- voliteľný časovač (90 a 70 minút), precvičovanie podľa tém, opakovanie chýb
- pracovná plocha pri každej úlohe: papier na kreslenie aj písanie na klávesnici, pri matematike s kalkulačkou a vzorcami, ktoré sa dajú preniesť na papier
- povinná prezývka, výsledky a nahlásené chyby sa zbierajú do Google tabuľky autora, poznámky ostávajú v prehliadači žiaka

Úlohy sú pôvodné. Projekt nie je oficiálnym webom NIVaM. Oficiálne testy sú na [stránke NIVaM](https://www2.nucem.sk/sk/merania/narodne-merania/testovanie-9).

## Spustenie u seba

Netreba nič inštalovať ani zostavovať, stačí ľubovoľný statický server:

```
python -m http.server 8000
```

Potom otvor http://localhost:8000. Otvorenie súboru `index.html` dvojklikom nefunguje, prehliadač v tom režime nenačíta moduly.

## Úprava a pridanie úloh

Úlohy sú v priečinku `data/`. Nový súbor s úlohami treba zaradiť do `bank` v `data/index.js`.

Všetky súbory `data/mat*.js` a `sjl*.js` tvoria banku: jej úlohy sa objavujú vo vzorových a náhodných testoch a pri precvičovaní tém. Vzorové testy sú zoznamy úloh z banky v `data/model.js`. Stačí pridať úlohu na koniec zoznamu, náhodný test ju začne používať sám. Náhodný test skladá `js/compose.js`: matematika má z každej z 8 tém 3 alebo 4 úlohy, slovenčina 3 ukážky po 7 úloh, báseň s 2 úlohami a 7 samostatných úloh.

| Pole | Význam |
|---|---|
| `type` | `choice` (A – D), `number` (číslo) alebo `text` (krátka odpoveď) |
| `topic` | téma zo zoznamu v `data/index.js` |
| `ctx` | kľúč spoločnej ukážky alebo zadania z `contexts` |
| `answer` | poradie správnej možnosti od 0, číslo, alebo zoznam uznaných odpovedí |
| `words` | namiesto `answer`: slová, ktoré sa uznajú v ľubovoľnom poradí |
| `explain`, `why` | vysvetlenie riešenia a dôvod, prečo ostatné možnosti neplatia |

Návody sú v `data/learn.js`. Každá nová úloha musí byť priradená aspoň k jednému z nich, kontrola na to upozorní.

Každá úloha má krátku nápovedu v `data/hints-mat.js` alebo `data/hints-sjl.js`, v rovnakom poradí ako úlohy v súbore. Nápoveda naznačí postup, neprezradí odpoveď. Kontrola stráži, že nijaká nechýba.

Po každej úprave spusti kontrolu. Overí štruktúru testov a prepočíta výsledky z matematiky:

```
node tests/verify.mjs
```

Pri zmene matematickej úlohy uprav aj jej prepočet v `tests/verify.mjs`.

Písma Montserrat a Open Sans sú v priečinku `fonts/` pod licenciou SIL OFL. Po zmene zvýš číslo za `?v=` v `index.html` aj v importoch na začiatku `js/app.js`, aby prehliadače nepoužili starú verziu.

## Prezývka a zber výsledkov

Každý si pri prvom otvorení zadá prezývku. Odpovede, výsledky testov, otvorené návody, nahlásené chyby a údaje o zariadení sa posielajú do jednej Google tabuľky. Odosielanie rieši `js/report.js`, skript v tabuľke je `zber/skript.gs`. Bez internetu záznamy čakajú vo fronte v prehliadači.

- Identifikátor webovej aplikácie je v konštante `SHEET` v `js/report.js`. Je verejný a dá sa cezeň do tabuľky zapisovať. Čítať sa dá iba postup žiaka, a to len so znalosťou jeho kódu.
- Rovnaké prezývky rozlišuje náhodný kód zariadenia, ku ktorému sa zapíše aj typ zariadenia a prehliadač.
- Denná päťka, séria dní a mapa tém sa počítajú v `js/progress.js`. Postup je uložený v prehliadači a ako JSON v hárku Postup pod 10-znakovým kódom žiaka. Na inom zariadení sa načíta zadaním kódu (`#/kod`), postupy z viacerých zariadení sa spájajú.
- Kód sa dá poslať e-mailom z účtu vlastníka tabuľky (najviac 50 denne, 3 na jeden kód a adresu za 6 hodín). Adresa sa do tabuľky nezapisuje. Pred nasadením skriptu verzie 4 treba v editore raz spustiť funkciu `povolenie` a potvrdiť prístup.
- Prehľad pre vlastníka je na `/admin/`: žiaci, ich testy, slabé témy a chyby, najťažšie úlohy a nahlásené chyby. Žiaka, test aj hlásenie tam možno zmazať (skript verzie 6), pri žiakovi však ostane postup v jeho prehliadači a pri ďalšom otvorení stránky sa pošle znova. Otvára sa tajným kľúčom, ktorý v Apps Scripte vypíše funkcia `adminKluc` (`novyAdminKluc` ho zmení). Kľúč nepatrí do repozitára.
- Odkiaľ prehľad číta dáta, vie iba `admin/api.js`; je v ňom opísaný aj tvar dát. Pri prechode na vlastný backend sa vymení tento súbor (a `js/report.js` v časti pre žiakov).
- Po zmene skriptu ho treba v Apps Script znova nasadiť: Nasadiť → Spravovať nasadenia → Nová verzia.
