import { table, bars } from '../js/figs.js';
const gap = '<span class="gap">________</span>';
// Banka úloh 2. Nové úlohy pridávaj na koniec, poradie určuje ich id. Pravidlá pre kľúče ukážok sú v sjlb.js.
export const sjlc = { id: 'sjlc', contexts: {
  a1: { title: 'Ukážka 1: Zelená záhradka na parapete', html: `<h3>Zelená záhradka na parapete</h3>
<p>Mikrobylinky sú mladé rastlinky, ktoré sa zbierajú krátko po vyklíčení. Nepotrebujete záhradu ani drahé vybavenie, stačí plytká miska, vata alebo zemina a svetlé miesto pri okne.</p>
<p><b>Postup:</b> 1. Semená namočte na noc do vody. 2. Dno misky vystelte vlhkou vatou. 3. Semená husto rozsypte a jemne pritlačte. 4. Misku prikryte tanierom, kým semená nevyklíčia. 5. Potom tanier odložte a misku postavte na svetlo. 6. Vatu denne vlhčite rozprašovačom. Voda nesmie stáť na dne, inak rastlinky splesnivejú.</p>
${table(['Rastlina', 'Klíčenie (dni)', 'Zber (deň od siatia)', 'Chuť'], [['reďkovka', 2, 8, 'štipľavá'], ['hrach', 3, 12, 'sladká'], ['slnečnica', 3, 10, 'oriešková'], ['bazalka', 5, 20, 'korenistá']])}
<p>Rastlinky odstrihnite nožnicami tesne nad vatou a hneď zjedzte. Hodia sa na chlieb, do šalátu aj do polievky. Bazalku pred siatím nenamáčajte, jej semená by sa zlepili.</p>` },
  a2: { title: 'Ukážka 1: Čo robíme po škole', html: `<h3>Čo robíme po škole</h3>
<p>Žiacky parlament sa v januári pýtal 150 žiakov siedmeho až deviateho ročníka, ktorým činnostiam sa venujú aspoň raz do týždňa. Každý mohol označiť viac odpovedí. Prieskum pripravila deviatačka Hana Bieliková, ktorá výsledky predstavila aj učiteľom.</p>
${bars(['šport', 'hudba', 'čítanie', 'hry', 'práce*'], [62, 28, 36, 74, 50], { title: 'Podiel žiakov (%)', max: 80, step: 20 })}
<p class="muted">* pomoc s domácimi prácami</p>
<p>Najviac žiakov hráva počítačové hry, no väčšina z nich zároveň aj športuje. Prekvapením bolo čítanie. V rovnakom prieskume spred troch rokov ho označila iba štvrtina opýtaných. Podľa Hany za tým stojí nová školská knižnica, v ktorej si knihy vyberajú sami žiaci.</p>
<p>Parlament na základe výsledkov navrhol, aby bola telocvičňa v pondelok a v stredu otvorená do piatej. Riaditeľka s návrhom súhlasila, podmienkou je však dozor dospelej osoby.</p>` },
  b1: { title: 'Ukážka 2: Prečo mačka dopadne na labky', html: `<h3>Prečo mačka dopadne na labky</h3>
<p>Mačka sa pošmykne na plote, padá chrbtom nadol, a predsa sa zeme dotkne labkami. Ľudia tento kúsok obdivovali po stáročia, no vysvetliť ho dlho nevedeli.</p>
<p>Pomohla až fotografia. V roku 1894 francúzsky vedec Étienne-Jules Marey nasnímal padajúcu mačku prístrojom, ktorý urobil niekoľko záberov za sekundu. Na obrázkoch bolo vidieť, že zviera sa neodráža od ruky, ktorá ho pustila. Otáča sa samo vo vzduchu, a to po častiach. Najprv vytočí hlavu a prednú časť tela, až potom zadnú.</p>
<p>Umožňuje jej to mimoriadne pružná chrbtica. O tom, kde je hore a kde dole, ju informuje orgán rovnováhy ukrytý vo vnútornom uchu. Mačiatka sa túto schopnosť naučia využívať v prvých týždňoch života. Neznamená to však, že sa mačke pri páde nemôže nič stať. Pád z veľkej výšky ju môže vážne zraniť, a ak je naopak výška príliš malá, nemusí sa stihnúť otočiť. Okná na poschodí preto treba zabezpečiť sieťkou.</p>` },
  b2: { title: 'Ukážka 2: V jaskyni nie je ticho', html: `<h3>V jaskyni nie je ticho</h3>
<p><i>Rozhovor s jaskyniarkou Editou Krškovou</i></p>
<p><b>Pamätáte si na svoju prvú jaskyňu?</b><br>Akoby to bolo včera. Mala som jedenásť a otec ma vzal pod zem namiesto na futbal. Zhasol lampu a povedal: „Počúvaj.“ Myslela som si, že v jaskyni je ticho. Nie je. Kvapká, šumí, niekedy to znie, akoby hora dýchala.</p>
<p><b>Nebojíte sa?</b><br>Strach je dobrý radca. Kto sa nebojí, ten si nekontroluje lano. Horšia je panika, lebo tá nerozmýšľa. Preto nikdy nejdeme pod zem sami. Sme najmenej traja a každý má tri nezávislé zdroje svetla.</p>
<p><b>Čo vás dokáže nahnevať?</b><br>Odlomený kvapeľ. Kvaple rastú veľmi pomaly, niektoré iba o milimeter za desať rokov. A niekto si taký kvapeľ odnesie domov, položí na poličku a o týždeň naň sadá prach.</p>
<p><b>Čo by ste poradili mladým, ktorí chcú začať?</b><br>Nech nezačínajú sami a potajomky. V každom kraji pracuje jaskyniarsky klub, kde im požičajú prilbu a naučia ich viazať uzly. A nech si zvyknú na blato. To sa k jaskyniarstvu viaže pevnejšie ako lano.</p>` },
  c1: { title: 'Ukážka 3: Robot, ktorý nevedel klamať', html: `<h3>Robot, ktorý nevedel klamať</h3>
<p>Domáceho robota sme dostali v pondelok. V utorok už babka neznášala jeho úprimnosť.</p>
<p>„Chutí vám polievka?“ spýtala sa nás pri obede.</p>
<p>„Výborná,“ povedal otec a siahol po soľničke.</p>
<p>„Obsahuje dvakrát viac soli, ako je zdravé,“ ozval sa od dverí Robo. „A otec ju napriek tomu prisáľa.“</p>
<p>Babka odložila lyžicu. V kuchyni bolo zrazu počuť iba chladničku.</p>
<p>V stredu som Robovi vysvetľovala, že niekedy sa pravda nehovorí celá. „Aby ľudí nebolela,“ dodala som. Robo blikol modrým svetielkom. To znamenalo, že premýšľa. Blikal dlho.</p>
<p>Vo štvrtok prišla babka smutná. Zomrela jej priateľka z detstva a na pohrebe mala povedať pár slov. Napísala ich na lístok a čítala nám ich nahlas. Hlas sa jej lámal, pomiešala dva dátumy a jednu vetu prečítala dvakrát.</p>
<p>„Bolo to dobré?“ spýtala sa potichu.</p>
<p>Všetci sme sa pozreli na Roba. Modré svetielko bliklo raz, dvakrát.</p>
<p>„Bolo v tom všetko dôležité,“ povedal.</p>
<p>Babka ho prvý raz pohladila po plechovej hlave. A ja som pochopila, že neklamal.</p>` },
  c2: { title: 'Ukážka 3: Zvon v jazere', html: `<h3>Zvon v jazere</h3>
<p>Pod vrchom Strážnik, kde je dnes tmavé jazierko, stávala vraj kedysi dedinka Zvonica. Jej obyvatelia boli chudobní, no mali zvon, aký nemal široko-ďaleko nikto. Keď zazvonil, rozostúpili sa búrkové mračná.</p>
<p>Dopočul sa o ňom pán z neďalekého hradu. „Taký zvon patrí na hradnú vežu, nie do blata medzi chalupy,“ rozhodol a poslal poň dvanásť volov a tridsať vojakov.</p>
<p>Starý zvonár Matej ich nezastavoval. Iba položil dlaň na studený kov a zašepkal: „Zvoň tomu, kto ťa počúva, nie tomu, kto ťa vlastní.“</p>
<p>Keď voz schádzal z kopca, zvon sa sám od seba rozozvučal. Volom sa podlomili nohy, zem sa otvorila a zvon klesal hlbšie a hlbšie, kým sa nad ním nezavrela voda. Vojaci ušli. Pán hradu ešte v ten večer hľadel z veže na búrku, ktorá sa hnala priamo na jeho polia, a nebolo zvona, čo by ju rozohnal.</p>
<p>Zvonica dávno zanikla. Ľudia z okolia však tvrdia, že pred búrkou sa z jazierka ozýva tiché zvonenie. A kto ho začuje, stihne sa skryť.</p>` },
  d1: { title: 'Báseň: Starý zošit', html: `<h3>Starý zošit</h3><p class="poem">V zásuvke spí starý zošit,
stránky má už zožltnuté.
Písmená v ňom ako mravce
nesú slová zabudnuté.

Otvorím ho, zašepká mi,
čím som chcel byť v piatej triede:
kozmonautom, potápačom,
kapitánom na rakete.</p>` },
  d2: { title: 'Báseň: Zima', html: `<h3>Zima</h3><p class="poem">Zima šije biely plášť,
mráz jej nitky podáva.
Na poli a na lúkach
pod ním drieme otava.

Ticho padá sneh a sneh,
strechy nosia čiapky z vaty.
Iba vrabec na plote
chcel by tiež mať teplé šaty.</p>` }
}, questions: [
/* ---- a1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Čo treba urobiť hneď po tom, ako semená vyklíčia?', options: ['Namočiť ich na noc do vody.', 'Prikryť misku tanierom.', 'Odstrihnúť rastlinky nožnicami.', 'Odložiť tanier a dať misku na svetlo.'], answer: 3,
  explain: 'Krok 4 hovorí, že miska je prikrytá, kým semená nevyklíčia. Nasleduje krok 5: tanier odložiť a misku postaviť na svetlo.',
  why: ['to je prvý krok, ešte pred siatím.', 'miska má byť prikrytá do vyklíčenia, nie po ňom.', 'zber prichádza až po niekoľkých ďalších dňoch.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Samo zasial všetky štyri druhy naraz 1. marca. Ktorú rastlinu bude podľa tabuľky zbierať ako druhú v poradí?', options: ['slnečnicu', 'reďkovku', 'hrach', 'bazalku'], answer: 0,
  explain: 'Rozhoduje stĺpec Zber: reďkovka 8. deň, <b>slnečnica 10. deň</b>, hrach 12. deň, bazalka 20. deň.' },
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Mikrobylinky možno pestovať aj bez zeminy.', 'Semená bazalky treba pred siatím namočiť.', 'Priveľa vody na dne misky rastlinkám škodí.', 'Hrachové rastlinky majú sladkú chuť.'], answer: 1,
  explain: 'Posledná veta hovorí opak: bazalku pred siatím <b>nenamáčajte</b>, jej semená by sa zlepili.',
  why: ['stačí aj vata, tvrdenie je teda správne.', , 'rastlinky by splesniveli, tvrdenie je teda správne.', 'je to v tabuľke, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'literatura', ctx: 'a1', q: 'Ktorý slohový útvar predstavuje ukážka?', options: ['rozprávanie', 'správu', 'pracovný postup (návod)', 'charakteristiku'], answer: 2,
  explain: 'Text krok za krokom vysvetľuje, ako niečo urobiť, a používa rozkazovací spôsob (namočte, vystelte). To sú znaky <b>návodu</b>.' },
{ type: 'choice', topic: 'tvary', ctx: 'a1', q: 'V ktorom slovesnom spôsobe sú slovesá <b>namočte, rozsypte, prikryte</b>?', options: ['v rozkazovacom', 'v oznamovacom', 'v podmieňovacom', 'v neurčitku'], answer: 0,
  explain: 'Slovesá vyjadrujú pokyn pre čitateľa: (vy) namočte! Je to <b>rozkazovací spôsob</b>.',
  why: [, 'oznamovací by bol: namočíte.', 'podmieňovací by bol: namočili by ste.', 'neurčitok by bol: namočiť, a navyše to nie je slovesný spôsob.'] },
{ type: 'text', topic: 'slova', ctx: 'a1', q: 'Vypíš z prvého odseku ukážky prídavné meno, ktoré má opačný význam ako slovo <b>hlboká</b>.', answer: ['plytká'],
  explain: 'V texte je <b>plytká</b> miska, teda miska s nízkym okrajom. Hlboká – plytká sú antonymá.' },
{ type: 'text', topic: 'pravopis', ctx: 'a1', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Rastlinky sa v__tiahli za svetlom a m__ska bola čoskoro pln__čká zelene.</blockquote>', words: ['vytiahli', 'miska', 'plničká'],
  explain: '<b>Vytiahli</b> – predpona vy- sa vždy píše s ypsilonom. <b>Miska</b> – nie je vybrané slovo. <b>Plničká</b> – v prípone -ičký píšeme po n mäkké i.' },
/* ---- a2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Prečo je súčet percent v diagrame väčší ako 100?', options: ['Autori sa pri výpočte pomýlili.', 'Odpovedalo viac žiakov, ako parlament čakal.', 'Každý mohol označiť viac činností.', 'Diagram spája výsledky z dvoch rokov.'], answer: 2,
  explain: 'V prvom odseku sa píše, že každý mohol označiť viac odpovedí. Jeden žiak sa tak započítal napríklad do športu aj do hudby.' },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Koľko opýtaných žiakov pomáha aspoň raz do týždňa s domácimi prácami?', options: ['50', '75', '100', '150'], answer: 1,
  explain: 'V diagrame je 50 %, teda polovica zo 150 opýtaných: <b>75 žiakov</b>.',
  why: ['50 je počet percent, nie žiakov.', , 'to by boli dve tretiny opýtaných.', '150 je počet všetkých opýtaných.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Čím si Hana vysvetľuje, že žiaci čítajú viac ako pred tromi rokmi?', options: ['novou školskou knižnicou', 'povinným čítaním', 'dlhšie otvorenou telocvičňou', 'menším záujmom o hry'], answer: 0,
  explain: 'V texte sa píše: Podľa Hany za tým stojí nová školská knižnica, v ktorej si knihy vyberajú sami žiaci.' },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Ktorá podmienka musí byť splnená, aby bola telocvičňa otvorená dlhšie?', options: ['Žiaci musia zaplatiť vstupné.', 'Žiaci musia najprv navštíviť knižnicu.', 'Musí súhlasiť väčšina učiteľov.', 'Na žiakov musí dozerať dospelý.'], answer: 3,
  explain: 'Posledná veta ukážky: podmienkou je dozor dospelej osoby. Riaditeľka s návrhom už súhlasila.' },
{ type: 'choice', topic: 'slova', ctx: 'a2', q: 'Čo znamená vyznačené spojenie vo vete?<blockquote>Podľa Hany <mark>za tým stojí</mark> nová školská knižnica.</blockquote>', options: ['je to za budovou', 'stojí to veľa peňazí', 'je to príčina', 'bráni tomu'], answer: 2,
  explain: 'Spojenie je použité v prenesenom význame: stáť za niečím znamená <b>byť príčinou</b> niečoho.' },
{ type: 'text', topic: 'tvary', ctx: 'a2', q: 'Vypíš z nasledujúcej vety číslovku, ktorá označuje <b>najnižší</b> z ročníkov.<blockquote>Pýtali sme sa žiakov siedmeho až deviateho ročníka.</blockquote>', answer: ['siedmeho'],
  explain: 'Radové číslovky odpovedajú na otázku koľký? Vo vete sú dve, siedmeho a deviateho. Najnižší ročník označuje <b>siedmeho</b>.' },
{ type: 'text', topic: 'pravopis', ctx: 'a2', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>Šport označilo až 62 percent žiakov.</blockquote>', answer: ['šesťdesiatdva'],
  explain: 'Základné číslovky od 21 do 99 píšeme dovedna: <b>šesťdesiatdva</b>. Pozor na mäkké ť v slove šesť.' },
/* ---- b1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Čo dokázali fotografie z roku 1894?', options: ['že sa mačka odráža od ruky človeka', 'že sa mačka otáča vo vzduchu po častiach', 'že mačka vidí aj v tme', 'že sa mačka otáča vždy najprv zadnou časťou tela'], answer: 1,
  explain: 'Na záberoch bolo vidieť, že mačka najprv vytočí hlavu a prednú časť tela, až potom zadnú.',
  why: ['fotografie dokázali opak.', , 'o videní v tme sa v ukážke nehovorí.', 'poradie je opačné: najprv predná časť, potom zadná.'] },
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Ako mačka pri páde zistí, kde je hore a kde dole?', options: ['podľa pružnej chrbtice', 'podľa fúzov', 'podľa toho, kde vidí svetlo', 'podľa orgánu rovnováhy v uchu'], answer: 3,
  explain: 'V treťom odseku sa píše, že o smere ju informuje <b>orgán rovnováhy ukrytý vo vnútornom uchu</b>. Pružná chrbtica jej umožňuje otočiť sa.' },
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Prečo treba podľa ukážky okná na poschodí zabezpečiť sieťkou?', options: ['Mačka sa môže pri páde vážne zraniť.', 'Mačka by z okna ušla k susedom.', 'Mačka sa pri páde nikdy nestihne otočiť.', 'Cez okno by mohol dnu vletieť hmyz.'], answer: 0,
  explain: 'Text upozorňuje, že schopnosť otočiť sa mačku celkom neochráni. Pád z veľkej výšky ju môže vážne zraniť.' },
{ type: 'choice', topic: 'slova', ctx: 'b1', q: 'Ktorým slovom možno nahradiť vyznačené slovo tak, aby sa význam nezmenil?<blockquote>Umožňuje jej to <mark>mimoriadne</mark> pružná chrbtica.</blockquote>', options: ['občas', 'zdanlivo', 'neobyčajne', 'dostatočne'], answer: 2,
  explain: 'Mimoriadne znamená viac, ako je bežné, teda <b>neobyčajne</b>.',
  why: ['hovorí o čase, nie o miere.', 'znamená, že to tak iba vyzerá.', , 'znamená iba toľko, koľko treba, je to slabšie slovo.'] },
{ type: 'choice', topic: 'literatura', ctx: 'b1', q: 'Čo je hlavným cieľom ukážky?', options: ['pobaviť čitateľa vymysleným príbehom', 'zrozumiteľne vysvetliť zaujímavý jav', 'presvedčiť čitateľa, aby si kúpil mačku', 'opísať život francúzskeho vedca'], answer: 1,
  explain: 'Text uvádza fakty, vysvetľuje príčiny a používa odborné pojmy jednoducho. Je to populárno-náučný článok.' },
{ type: 'text', topic: 'tvary', ctx: 'b1', q: 'Vypíš z nasledujúcej vety všetky tri príslovky.<blockquote>Najprv vytočí hlavu, potom rýchlo otočí zadnú časť tela.</blockquote>', words: ['najprv', 'potom', 'rýchlo'],
  explain: 'Príslovky odpovedajú na otázky kedy? kde? ako? prečo? Kedy? <b>Najprv, potom</b>. Ako? <b>Rýchlo</b>.' },
{ type: 'text', topic: 'pravopis', ctx: 'b1', q: `Doplň do vety prídavné meno utvorené od názvu krajiny <b>Francúzsko</b>.<blockquote>Fotografie boli uložené vo ${gap} múzeu.</blockquote>`, answer: ['francúzskom'],
  explain: 'Vo vete je lokál (v akom múzeu?): vo <b>francúzskom</b>. Prídavné meno od názvu krajiny píšeme s malým písmenom a so skupinou -zsk-.' },
/* ---- b2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Čo je podľa jaskyniarky v jaskyni horšie ako strach?', options: ['panika', 'tma', 'blato', 'hluk'], answer: 0,
  explain: 'Edita Kršková hovorí: Horšia je <b>panika</b>, lebo tá nerozmýšľa. Strach naopak pokladá za dobrého radcu.' },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Ako treba rozumieť vete „Strach je dobrý radca“?', options: ['Kto sa bojí, nemá chodiť do jaskyne.', 'O strachu sa treba s niekým poradiť.', 'Strach núti človeka, aby bol opatrný.', 'Skúsený jaskyniar strach nepozná.'], answer: 2,
  explain: 'Vysvetľuje to ďalšia veta: Kto sa nebojí, ten si nekontroluje lano. Primeraný strach teda vedie k <b>opatrnosti</b>.' },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Koľko zdrojov svetla má pri sebe spolu najmenšia skupina, ktorá podľa ukážky ide pod zem?', options: ['tri', 'šesť', 'dvanásť', 'deväť'], answer: 3,
  explain: 'V skupine sú najmenej traja ľudia a každý má tri zdroje svetla: 3 · 3 = <b>9</b>.' },
{ type: 'choice', topic: 'literatura', ctx: 'b2', q: 'Podľa čoho spoznáme, že ukážka je rozhovor?', options: ['Vystupujú v nej vymyslené postavy.', 'Striedajú sa v nej otázky a odpovede.', 'Je rozdelená na strofy.', 'Opisuje postup práce po krokoch.'], answer: 1,
  explain: 'Rozhovor (interview) tvoria <b>otázky</b> novinára a <b>odpovede</b> opýtaného. V texte sú otázky odlíšené hrubým písmom.' },
{ type: 'choice', topic: 'tvary', ctx: 'b2', q: 'Ktorým slovným druhom je vyznačené slovo?<blockquote>Nech <mark>nezačínajú</mark> sami a potajomky.</blockquote>', options: ['slovesom', 'príslovkou', 'zámenom', 'časticou'], answer: 0,
  explain: 'Slovo vyjadruje činnosť (čo nerobia?) a dá sa časovať: nezačínam, nezačínaš, nezačínajú. Je to <b>sloveso</b>.' },
{ type: 'text', topic: 'slova', ctx: 'b2', q: 'Vypíš z odpovede na poslednú otázku príslovku, ktorá znamená „tak, aby o tom nikto nevedel“.', answer: ['potajomky'],
  explain: 'Je to príslovka <b>potajomky</b>, súvisí so slovom tajomstvo. Synonymom je tajne.' },
{ type: 'text', topic: 'skladba', ctx: 'b2', q: 'Vypíš z nasledujúcej vety podmet.<blockquote>V každom kraji pracuje jaskyniarsky klub.</blockquote>', answer: ['klub', 'jaskyniarsky klub'],
  explain: 'Kto, čo pracuje? <b>Klub</b>. Slovo jaskyniarsky je prívlastok, ktorý podmet bližšie určuje.' },
/* ---- c1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Prečo babka pri obede odložila lyžicu?', options: ['Polievka bola príliš horúca.', 'Pokazila sa chladnička.', 'Otec jej povedal, že polievka je zlá.', 'Dotkla sa jej Robova poznámka.'], answer: 3,
  explain: 'Robo pred všetkými povedal, že polievka je presolená, a prezradil aj otca. Nastalo trápne ticho, v ktorom bolo počuť iba chladničku.' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Čo sa Robo naučil?', options: ['Povedať pravdu tak, aby nezranila.', 'Klamať vždy, keď je niekto smutný.', 'Variť polievku s menším množstvom soli.', 'Nehovoriť s ľuďmi vôbec.'], answer: 0,
  explain: 'Robo babke nevymenoval chyby, ale vybral to podstatné: bolo v tom všetko dôležité. Bola to pravda, a rozprávačka preto hovorí, že neklamal.' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Modré svetielko znamenalo, že Robo premýšľa.', 'Babka mala hovoriť na pohrebe priateľky.', 'Robo pochválil babku, že sa nepomýlila.', 'Babka si Roba spočiatku neobľúbila.'], answer: 2,
  explain: 'Babka pomiešala dátumy a jednu vetu prečítala dvakrát. Robo o chybách pomlčal, <b>netvrdil</b>, že nijaké neurobila.',
  why: ['rozprávačka to priamo hovorí, tvrdenie je teda správne.', 'mala povedať pár slov, tvrdenie je teda správne.', , 'už v utorok neznášala jeho úprimnosť, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'literatura', ctx: 'c1', q: 'Čím autor vyjadril trápne ticho pri stole?', options: ['priamou rečou otca', 'vetou, že bolo počuť iba chladničku', 'opisom modrého svetielka', 'prirovnaním babky k robotovi'], answer: 1,
  explain: 'Chladničku bežne nevnímame. Ak ju zrazu počuť, znamená to, že všetci stíchli. Autor ticho nepomenoval priamo, ale ukázal ho.' },
{ type: 'choice', topic: 'literatura', ctx: 'c1', q: 'Podľa čoho možno ukážku zaradiť k vedecko-fantastickej literatúre?', options: ['Príbeh sa odohráva počas jedného týždňa.', 'Vystupuje v nej babka.', 'Príbeh má smutnú časť.', 'Jednou z postáv je mysliaci robot.'], answer: 3,
  explain: 'Vedecko-fantastická literatúra (sci-fi) pracuje s vymyslenými vynálezmi a technikou budúcnosti. Tu je to <b>robot</b>, ktorý premýšľa a chápe city.' },
{ type: 'text', topic: 'tvary', ctx: 'c1', q: 'Doplň do vety sloveso <b>povedať</b> v 1. osobe množného čísla budúceho času.<blockquote>Zajtra to babke ' + gap + ' spolu.</blockquote>', answer: ['povieme'],
  explain: 'My zajtra <b>povieme</b>. Sloveso povedať má v budúcom čase tvary poviem, povieš, povie, povieme, poviete, povedia.' },
{ type: 'text', topic: 'slova', ctx: 'c1', q: 'Vypíš z nasledujúcej vety zdrobneninu.<blockquote>Robo blikol modrým svetielkom a potom chvíľu mlčal pri okne.</blockquote>', answer: ['svetielkom', 'svetielko'],
  explain: 'Zo slova svetlo vznikla zdrobnenina svetielko, vo vete je v tvare <b>svetielkom</b>.' },
/* ---- c2 ---- */
{ type: 'choice', topic: 'literatura', ctx: 'c2', q: 'Podľa čoho možno ukážku zaradiť medzi povesti?', options: ['Vystupujú v nej hovoriace zvieratá.', 'Je napísaná vo veršoch.', 'Viaže sa na konkrétne miesto a vysvetľuje jeho pôvod.', 'Končí sa svadbou a hostinou.'], answer: 2,
  explain: 'Povesť vysvetľuje, ako vzniklo určité miesto, názov alebo udalosť. Tu je to <b>jazierko pod vrchom Strážnik</b>. Spája skutočné prvky s vymyslenými.' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Čím bol zvon pre obyvateľov Zvonice výnimočný?', options: ['Rozháňal búrkové mračná.', 'Bol vyrobený zo zlata.', 'Zvonil každý večer sám.', 'Privolával dážď na polia.'], answer: 0,
  explain: 'V prvom odseku sa píše: Keď zazvonil, rozostúpili sa búrkové mračná.' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Ako bol pán hradu za svoju chamtivosť potrestaný?', options: ['Prepadol sa pod zem aj so zvonom.', 'Búrka zasiahla jeho polia a nemal ju kto rozohnať.', 'Vojaci mu ukradli hrad.', 'Musel sa stať zvonárom.'], answer: 1,
  explain: 'Pán zvon pre seba nezískal a pripravil oň aj dedinu. Večer sa na jeho polia hnala búrka a <b>nebolo zvona, čo by ju rozohnal</b>.' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Ako treba rozumieť slovám zvonára „Zvoň tomu, kto ťa počúva, nie tomu, kto ťa vlastní“?', options: ['Zvon má zvoniť iba na hrade.', 'Zvon nemá zvoniť nikomu.', 'Zvon patrí tomu, kto zaň zaplatí.', 'Zvon má slúžiť ľuďom, ktorí si ho vážia.'], answer: 3,
  explain: 'Zvonár stavia proti sebe dedinčanov, ktorí zvon počúvajú, a pána, ktorý ho chce iba vlastniť. Zvon má pomáhať tým, pre ktorých má význam.' },
{ type: 'choice', topic: 'skladba', ctx: 'c2', q: 'Ktorým vetným členom je vyznačené slovo?<blockquote>Starý zvonár položil <mark>dlaň</mark> na studený kov.</blockquote>', options: ['predmetom', 'podmetom', 'prísudkom', 'prívlastkom'], answer: 0,
  explain: 'Zvonár položil koho, čo? <b>Dlaň</b>. Na túto otázku odpovedá predmet. Podmetom je zvonár (kto položil?).' },
{ type: 'text', topic: 'slova', ctx: 'c2', q: 'Vypíš z tretieho odseku ukážky podstatné meno, ktoré pomenúva človeka podľa jeho práce.', answer: ['zvonár'],
  explain: 'Je to slovo <b>zvonár</b>, teda človek, ktorý sa stará o zvon. Vzniklo príponou -ár zo slova zvon.' },
{ type: 'text', topic: 'pravopis', ctx: 'c2', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Ob__vatelia Zvonice smútili za zvonom, ktorý sa so s__lným rachotom prepadol do hlb__n jazera.</blockquote>', words: ['obyvatelia', 'silným', 'hlbín'],
  explain: '<b>Obyvatelia</b> – príbuzné s vybranými slovami byť, bývať. <b>Silným</b> – slovo sila nie je vybrané slovo. <b>Hlbín</b> – od slova hlbina, po b tu píšeme mäkké í.' },
/* ---- básne ---- */
{ type: 'choice', topic: 'literatura', ctx: 'd1', q: 'O čom hovorí druhá strofa básne?', options: ['o cestách do vesmíru', 'o detských snoch o povolaní', 'o tom, ako sa vyrába zošit', 'o strachu z piatej triedy'], answer: 1,
  explain: 'V zošite je napísané, čím chcel byť hovoriaci v piatej triede: kozmonautom, potápačom, kapitánom. Sú to jeho <b>detské sny</b>.' },
{ type: 'text', topic: 'literatura', ctx: 'd1', q: 'K čomu sú v prvej strofe prirovnané písmená? Vypíš jedno slovo tak, ako je v básni.', answer: ['mravce'],
  explain: 'Verš znie: Písmená v ňom ako <b>mravce</b>. Drobné čierne písmená v riadkoch pripomínajú rad mravcov.' },
{ type: 'choice', topic: 'literatura', ctx: 'd2', q: 'Ktorý umelecký prostriedok je vo verši „Zima šije biely plášť“?', options: ['prirovnanie', 'zdrobnenina', 'personifikácia', 'rečnícka otázka'], answer: 2,
  explain: 'Šiť dokáže iba človek. Zima tu dostala ľudskú schopnosť, ide teda o <b>personifikáciu</b>.' },
{ type: 'text', topic: 'literatura', ctx: 'd2', q: 'Vypíš z druhej strofy básne metaforu, ktorou je pomenovaný sneh na strechách. Napíš tri slová.', answer: ['čiapky z vaty'],
  explain: 'Sneh na strechách básnik nazval <b>čiapky z vaty</b>. Podobá sa im bielou farbou, mäkkosťou aj tým, že leží navrchu.' },
/* ---- samostatné: veta ---- */
{ type: 'choice', topic: 'skladba', q: 'Ktorá veta má správne napísané čiarky?', options: ['Chlapec, ktorý sedí pri okne, je môj bratranec.', 'Chlapec, ktorý sedí pri okne je môj bratranec.', 'Chlapec ktorý sedí pri okne, je môj bratranec.', 'Chlapec ktorý sedí pri okne je môj bratranec.'], answer: 0,
  explain: 'Vedľajšia veta <b>ktorý sedí pri okne</b> je vložená do hlavnej vety, preto ju čiarky oddeľujú z oboch strán.' },
{ type: 'choice', topic: 'skladba', q: 'Za ktorou vetou má byť namiesto bodky otáznik?', options: ['Neviem, kedy príde vlak.', 'Kedy príde vlak do Žiliny.', 'Spýtal sa, kedy príde vlak.', 'Povedz mi, kedy príde vlak.'], answer: 1,
  explain: 'Priamo sa pýtame iba vo vete <b>Kedy príde vlak do Žiliny?</b> Ostatné sú súvetia s nepriamou otázkou. Ich hlavná veta oznamuje alebo prikazuje, preto sa končia bodkou.' },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete je viacnásobný podmet?', options: ['Kúpili sme jablká, hrušky a slivky.', 'Starý vysoký dub vyvrátil vietor.', 'Mama ráno varila a upratovala.', 'Peter, Jana a Michal nacvičujú divadlo.'], answer: 3,
  explain: 'Kto nacvičuje? <b>Peter, Jana a Michal</b>. Podmet tvorí viac rovnocenných slov.',
  why: ['viacnásobný je predmet (kúpili sme čo?).', 'podmetom je iba slovo vietor.', 'podmet je jeden (mama), dva sú prísudky.', ,] },
{ type: 'choice', topic: 'skladba', q: 'Ktorou spojkou treba spojiť vety, aby súvetie vyjadrovalo príčinu?<blockquote>Zostali sme doma, … vonku silno pršalo.</blockquote>', options: ['hoci', 'aby', 'lebo', 'alebo'], answer: 2,
  explain: 'Prečo sme zostali doma? <b>Lebo</b> pršalo. Táto spojka uvádza príčinu.',
  why: ['vyjadruje, že sa niečo stalo napriek prekážke.', 'vyjadruje účel.', , 'vyjadruje výber z možností.'] },
{ type: 'choice', topic: 'skladba', q: 'V ktorej možnosti je správne zapísaná priama reč?', options: ['„Prídem zajtra“, povedala Eva.', '„Prídem zajtra,“ povedala Eva.', '„Prídem zajtra.“ povedala Eva.', '„Prídem zajtra“ povedala Eva.'], answer: 1,
  explain: 'Ak po priamej reči nasleduje uvádzacia veta, píšeme čiarku <b>pred</b> hornými úvodzovkami a uvádzaciu vetu začíname malým písmenom.' },
/* ---- literatúra ---- */
{ type: 'choice', topic: 'literatura', q: 'V ktorej možnosti je prirovnanie?', options: ['potok si hundre popod nos', 'strieborný mesiac', 'pracuje ako včela', 'domčúrik na kopčeku'], answer: 2,
  explain: 'Prirovnanie porovnáva dve veci, najčastejšie slovom ako: <b>pracuje ako včela</b>, teda veľmi usilovne.',
  why: ['personifikácia, potok robí to, čo človek.', 'metaforické prídavné meno, nič sa neporovnáva slovom ako.', , 'zdrobneniny.'] },
{ type: 'choice', topic: 'literatura', q: 'Urči žáner nasledujúceho textu.<blockquote>– Prečo si dal hodinky do mrazničky?<br>– Aby sa mi zastavil čas prázdnin.</blockquote>', options: ['vtip', 'povesť', 'bájka', 'príslovie'], answer: 0,
  explain: 'Krátky text s nečakanou pointou, ktorý má rozosmiať, je <b>vtip</b> (anekdota).',
  why: [, 'povesť sa viaže na miesto alebo historickú udalosť.', 'v bájke vystupujú zvieratá a má ponaučenie.', 'príslovie je ustálená veta s radou alebo skúsenosťou.'] },
{ type: 'choice', topic: 'literatura', q: 'Ako sa nazýva text, ktorým sa v divadelnej hre hercom a režisérovi naznačuje, čo majú robiť, napríklad <i>(vstane a odíde)</i>?', options: ['strofa', 'refrén', 'monológ', 'scénická poznámka'], answer: 3,
  explain: '<b>Scénická poznámka</b> sa na javisku nehovorí. Opisuje pohyb, tón hlasu, scénu či zvuky.',
  why: ['strofa je časť básne.', 'refrén je opakujúca sa časť piesne alebo básne.', 'monológ je dlhšia reč jednej postavy.', ,] },
/* ---- pravopis ---- */
{ type: 'text', topic: 'pravopis', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Starý ml__n stál pri potoku, kde sa v noci ozýval v__r a na brehu rástol v__nič.</blockquote>', words: ['mlyn', 'výr', 'vinič'],
  explain: '<b>Mlyn</b> – vybrané slovo. <b>Výr</b> – vybrané slovo, je to veľká sova; vír s mäkkým í je krútiaca sa voda, ten sa však neozýva v noci ako vták. <b>Vinič</b> – nie je vybrané slovo.' },
{ type: 'text', topic: 'pravopis', q: `Doplň do vety prídavné meno utvorené od názvu krajiny <b>Česko</b>.<blockquote>V kine dávali ${gap} rozprávku s titulkami.</blockquote>`, answer: ['českú'],
  explain: 'Akú rozprávku? <b>Českú</b>. Píšeme malé písmeno, lebo ide o prídavné meno, a na konci dlhé ú.' },
{ type: 'text', topic: 'pravopis', q: 'Oprav pravopisnú chybu. Napíš správne iba chybné slovo.<blockquote>Zajtra pôjdeme do kina z mojou sestrou.</blockquote>', answer: ['s'],
  explain: 'S kým pôjdeme? S inštrumentálom sa spája predložka <b>s</b>: s mojou sestrou. Predložka z sa spája s genitívom: z kina, zo školy. Vo výslovnosti rozdiel nepočuť.' },
{ type: 'text', topic: 'pravopis', q: 'Oprav pravopisnú chybu. Napíš správne iba chybné slovo.<blockquote>Naši susedia majú štyroch veselý chlapcov.</blockquote>', answer: ['veselých'],
  explain: 'Koho majú? Akých chlapcov? <b>Veselých</b>. Prídavné meno musí byť v rovnakom páde a čísle ako podstatné meno chlapcov.' },
/* ---- význam a tvorba slov ---- */
{ type: 'text', topic: 'slova', q: 'Vypíš z nasledujúcej vety slovo, ktoré <b>nepatrí</b> medzi príbuzné slová s koreňom -les-.<blockquote>Lesník kráčal lesnou cestou popri zalesnenom svahu a niesol lesklú píšťalku.</blockquote>', answer: ['lesklú', 'lesklá', 'lesklý'],
  explain: 'Lesník, lesnou a zalesnenom súvisia so slovom les. <b>Lesklú</b> súvisí so slovom lesk, podobnosť je iba náhodná.' },
{ type: 'text', topic: 'slova', q: `Doplň do frazeologizmu názov zvieraťa. Celé spojenie znamená „kúpiť niečo bez toho, aby sme si to pozreli“.<blockquote>kúpiť ${gap} vo vreci</blockquote>`, answer: ['mačku'],
  explain: 'Ustálené spojenie znie kúpiť <b>mačku</b> vo vreci. Kto kupuje naslepo, môže byť nepríjemne prekvapený.' },
{ type: 'text', topic: 'slova', q: 'Napíš jedno slovo, ktoré má oba tieto významy.<blockquote>1. ozdoba na hlave kráľa<br>2. horná časť stromu s konármi a listami</blockquote>', answer: ['koruna'],
  explain: 'Oba významy má slovo <b>koruna</b>. Slovám s viacerými významami hovoríme viacvýznamové. Koruna stromu sa tak volá preto, že je na jeho vrchu ako koruna na hlave.' },
{ type: 'text', topic: 'slova', q: `Nahraď slovné spojenie jedným podstatným menom.<blockquote>bežec, ktorý beží preteky dlhé približne 42 kilometrov = ${gap}</blockquote>`, answer: ['maratónec'],
  explain: 'Beh dlhý približne 42 kilometrov sa volá maratón a jeho účastník je <b>maratónec</b>. Slovo vzniklo príponou -ec.' },
/* ---- tvary: krátka odpoveď ---- */
{ type: 'text', topic: 'tvary', q: `Doplň do vety slovo <b>oko</b> v správnom tvare množného čísla. Ide o časť tváre.<blockquote>Pozrela sa na mňa veľkými ${gap}.</blockquote>`, answer: ['očami'],
  explain: 'Ak ide o orgán zraku, množné číslo je oči, s <b>očami</b>. Tvar okami by patril okám na pančuche alebo na sieti.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety zámeno <b>ja</b> v správnom tvare.<blockquote>Poď so ${gap} do obchodu.</blockquote>`, answer: ['mnou'],
  explain: 'S kým? So <b>mnou</b>. Je to inštrumentál osobného zámena ja.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety príslovku <b>vysoko</b> v 2. stupni.<blockquote>Orol lietal ${gap} ako ostatné vtáky.</blockquote>`, answer: ['vyššie'],
  explain: 'Príslovka sa stupňuje: vysoko – <b>vyššie</b> – najvyššie. V 2. stupni sú dve š.' },
{ type: 'text', topic: 'tvary', q: 'Vypíš z nasledujúcej vety citoslovce.<blockquote>Hop, a žaba zmizla v hlbokej vode!</blockquote>', answer: ['hop'],
  explain: 'Citoslovcia napodobňujú zvuky alebo vyjadrujú city a rýchly dej. Tu je to slovo <b>hop</b>.' },
/* ---- tvary: výber ---- */
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete je sloveso v budúcom čase?', options: ['Práve píšem list starkej.', 'List som napísal včera.', 'Večer napíšem list starkej.', 'Napíš list starkej!'], answer: 2,
  explain: '<b>Napíšem</b> hovorí o tom, čo sa ešte len stane (večer).',
  why: ['prítomný čas.', 'minulý čas.', , 'rozkazovací spôsob, čas sa pri ňom neurčuje.'] },
{ type: 'choice', topic: 'tvary', q: 'V ktorom páde je vyznačené slovo?<blockquote>Darček som dal <mark>bratovi</mark>.</blockquote>', options: ['v datíve', 'v genitíve', 'v akuzatíve', 'v inštrumentáli'], answer: 0,
  explain: 'Komu, čomu som dal darček? Bratovi. Na otázku komu? čomu? odpovedá <b>datív</b>.' },
{ type: 'choice', topic: 'tvary', q: 'V ktorej možnosti je správny tvar slova?', options: ['s piatimi kamarátmy', 's piatimi kamarátmi', 's piatymi kamarátmi', 's piatymi kamarátmy'], answer: 1,
  explain: 'V inštrumentáli množného čísla má podstatné meno vždy koncovku <b>-mi</b> alebo -ami s mäkkým i. Základná číslovka päť má tvar <b>piatimi</b>. Tvar piatymi patrí radovej číslovke piaty.' },
{ type: 'choice', topic: 'tvary', q: 'Ktoré podstatné meno je pomnožné, teda má iba tvary množného čísla?', options: ['stromy', 'knihy', 'deti', 'nožnice'], answer: 3,
  explain: 'Jedny aj viaceré <b>nožnice</b> majú rovnaký tvar, jednotné číslo sa nepoužíva. Podobne nohavice, okuliare, dvere.',
  why: ['jeden strom.', 'jedna kniha.', 'jedno dieťa.', ,] }
] };
