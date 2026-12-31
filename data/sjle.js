import { bars } from '../js/figs.js';
const gap = '<span class="gap">________</span>';
// Banka úloh 4: typy úloh podľa analýz T9 2025 a 2026 (NIVaM), texty aj zadania sú vlastné. Nové úlohy pridávaj na koniec, poradie určuje ich id. Pravidlá pre kľúče ukážok sú v sjlb.js.
export const sjle = { id: 'sjle', contexts: {
  a1: { title: 'Ukážka 1: Míľniky na dvoch kolesách', html: `<h3>Míľniky na dvoch kolesách</h3>
<p><b>1817:</b> Nemecký vynálezca Karl Drais (1785 – 1851) predvádza drevený stroj s dvoma kolesami. Pedále nemá, jazdec sa odráža nohami od zeme. Kuriózny stroj vyvoláva smiech, no jazdec na ňom predbehne aj poštový voz.</p>
<p><b>60. roky 19. storočia:</b> V parížskej dielni Pierra Michauxa (1813 – 1883) pribúdajú k prednému kolesu pedále. Na dláždených cestách však stroj poriadne natriasa.</p>
<p><b>1885:</b> Angličan John Kemp Starley (1855 – 1901) predstavuje bicykel, ktorý má kolesá takmer rovnako veľké a zadné poháňa reťaz. Podobá sa na ten dnešný.</p>
<p><b>1888:</b> Škótsky zverolekár John Boyd Dunlop (1840 – 1921) si dáva patentovať pneumatiku. Vyrobil ju, aby sa jeho synovi na trojkolke jazdilo mäkšie. Vynález zjednodušuje jazdu a rýchlo sa rozširuje.</p>
<p><b>1903:</b> Koná sa prvý ročník pretekov Tour de France. Na štarte stojí 60 cyklistov, do cieľa ich príde 21.</p>
<p><b>2017:</b> Slovák Peter Sagan zvíťazil na majstrovstvách sveta v cestnej cyklistike v pretekoch mužov tretí rok po sebe. Pred ním to nedokázal nijaký muž.</p>` },
  a2: { title: 'Ukážka 1: Kam nám uteká voda', html: `<h3>Kam nám uteká voda</h3>
<p>Žiaci ôsmej B počas jedného týždňa zapisovali, koľko vody doma spotrebujú. Z údajov 24 rodín vypočítali, že jeden človek minie denne priemerne 104 litrov. Najviac ich prekvapilo, že na pitie a varenie z toho pripadá iba nepatrná časť.</p>
${bars(['hygiena', 'WC', 'pranie', 'riad', 'pitie'], [42, 30, 16, 12, 4], { title: 'Spotreba vody na osobu a deň (l)', max: 50, step: 10 })}
<p>Trieda potom pripravila stratégiu, ako spotrebu znížiť. Prvé pravidlo znie: pri čistení zubov zavri kohútik. Druhé: umývačku zapínaj, až keď je plná. Tretie sa týkalo priamo školy. V dielni kvapkal kohútik a pod ním sa za jediný deň naplnilo desaťlitrové vedro. Školník ho opravil ešte v to popoludnie.</p>
<p>O mesiac neskôr žiaci meranie zopakovali. Priemerná spotreba klesla na 91 litrov. „Nikto z nás sa neprestal umývať,“ smeje sa žiačka Laura. „Iba sme si začali všímať, kedy voda tečie zbytočne.“</p>` },
  b1: { title: 'Ukážka 2: Zamknutí medzi knihami', html: `<h3>Zamknutí medzi knihami</h3>
<p>Každý posledný piatok v mesiaci sa mestská knižnica v Lipovej zamkne zvnútra. Medzi regálmi zostane skupina detí, ktorá má hodinu na to, aby našla kľúč. Nepomôže sila ani rýchle nohy. Treba čítať. Na stole ležia iba nožnice, stará mapa a denník s vytrhnutou stranou.</p>
<p>Hru vymyslela knihovníčka Dana Veselá. „Chodili k nám asi tri deti týždenne a aj tie sa prišli najmä zohriať,“ spomína. Dnes je na hru poradovník a knižnica požičiava takmer dvakrát viac detských kníh ako predtým. Každý mesiac sa príbeh mení. V októbri deti hľadali strateného kapitána, v novembri pátrali, kto otrávil kráľovského kuchára.</p>
<p>Telefón pri hádankách nepomôže, odpovede sú ukryté v knihách na policiach. „Raz sme hľadali jediné slovo v hrubej detektívke a ja som sa do nej tak začítal, že som zabudol na čas,“ hovorí trinásťročný Marek. Do knižnice sa odvtedy vracia aj bez hry. Z dvadsiatich skupín našlo kľúč štrnásť. Ostatným odomkla knihovníčka a na rozlúčku im darovala záložku.</p>` },
  b2: { title: 'Ukážka 2: Lampáše v tráve', html: `<h3>Lampáše v tráve</h3>
<p>Volajú sa svätojánske mušky, no s muchami nemajú veľa spoločného. V skutočnosti sú to chrobáky. Najviac ich uvidíme koncom júna a v júli, keď sú noci teplé a vlhké.</p>
<p>Svetlo vzniká v zadnej časti ich tela pri chemickej reakcii. Na rozdiel od žiarovky pritom nevzniká takmer žiadne teplo, chrobák sa teda nemôže popáliť. Žltozelený svit slúži na dorozumievanie. Samička jedného z našich druhov nemá krídla. Vylezie na steblo trávy, rozsvieti sa a čaká. Samček lieta nad lúkou a hľadá jej svetielko. Celé rande sa odohráva potichu a po tme.</p>
<p>Larvy svetlušiek sú prekvapivo draví lovci. Živia sa slimákmi, ktoré bývajú oveľa väčšie ako ony. Dospelé chrobáky už takmer neprijímajú potravu a žijú iba krátko. O to viac im prekáža pouličné osvetlenie. V jeho žiare samček svetielko v tráve prehliadne. Kto chce svetluškám pomôcť, nech v lete nechá kúsok záhrady nepokosený a na noc v nej zhasne.</p>` },
  c1: { title: 'Ukážka 3: Oddelenie strát a nálezov', html: `<h3>Oddelenie strát a nálezov</h3>
<p>Na vesmírnej stanici Orion sa strácalo všetko. Preto tu zriadili oddelenie strát a nálezov. Pracoval v ňom pán Vlk, jediný človek medzi samými robotmi.</p>
<p>„Dobrý deň, prišla som si po tieň,“ ohlásilo sa dievča v skafandri.</p>
<p>„Aký bol?“ spýtal sa pán Vlk, akoby ho to vôbec neprekvapilo.</p>
<p>„Dlhý. Najmä navečer.“</p>
<p>„Kde ste ho videli naposledy?“</p>
<p>„Doma na Zemi, na dvore. Tu svietia lampy zo všetkých strán a po tieni ani stopy.“</p>
<p>Pán Vlk otvoril zásuvku číslo sedem. Ležali v nej tri dáždniky, vlnená rukavica a jeden smiech v pohári. „Tieň tu nemám,“ povedal. „Zato vám môžem požičať lampu. Jednu jedinú.“ Zhasol všetky svetlá na chodbe a zapálil ju dievčaťu za chrbtom.</p>
<p>Na stene sa zjavil tieň. Dlhý, trochu krivý, s dvoma vrkočmi.</p>
<p>„To je on!“ vykríklo dievča a zakývalo mu. Tieň zakýval naspäť.</p>
<p>„Podpíšte sa, prosím, že ste ho prevzali,“ povedal pán Vlk a rýchlo sa odvrátil. V zásuvke zrazu veľmi dlho hľadal vreckovku. Aj jemu chýbal jeden dvor.</p>` },
  c2: { title: 'Ukážka 3: Tma v starom mlyne', html: `<h3>Tma v starom mlyne</h3>
<p>Baterka zhasla presne vo chvíli, keď Tobiáš povedal, že jeho baterka nikdy nezhasne.</p>
<p>„Výborne,“ ozvala sa z tmy Júlia. „Máš ešte nejaké múdrosti?“</p>
<p>Stáli v pivnici starého mlyna a nevideli si ani na špičky topánok. Niekde kvapkala voda. Vtom niečo zašuchotalo.</p>
<p>„Potkan,“ zašepkal Tobiáš.</p>
<p>„Potkan je menší ako ty a bojí sa viac,“ povedala Júlia, hoci jej hlas znel tenšie ako obyčajne. „Drž sa steny. A počítaj kroky.“</p>
<p>„Načo?“</p>
<p>„Aby si nemal čas vymýšľať si potkany.“</p>
<p>Na tridsiatom druhom kroku nahmatal Tobiáš niečo chlpaté. Skríkol. Chlpaté niečo zamňaukalo a vybehlo hore schodmi, o ktorých dovtedy ani jeden z nich nevedel. Mačka sa pretiahla škárou vo dverách a dnu vpadol pás svetla.</p>
<p>Na dvore sa Tobiáš vystrel ako generál po vyhratej bitke. „Vedel som, že nás odtiaľ vyvediem.“</p>
<p>„Jasné,“ usmiala sa Júlia a podala mu baterku. „A nabudúce do nej daj nové batérie, generál.“</p>` },
  d1: { title: 'Báseň: Nočný vlak', html: `<h3>Nočný vlak</h3><p class="poem">Cez tmavé polia letí vlak,
v oknách má zlaté svetlá.
Na oblohe sa stratil mrak
a hviezda nad ním zlietla.

Vezie si nádej, smiech i strach
a kufre plné sveta.
Za stanicou len sadne prach
a v diaľke hvizd mu vzlieta.</p>` },
  d2: { title: 'Báseň: Most', html: `<h3>Most</h3><p class="poem">Starý most stojí bez slova,
má široký chrbát z kameňa.
Rieka sa pod ním túla znova
a nikdy nie je unavená.

Nesie nás z brehu na druhý breh,
nepýta si nič za to.
Raz naňho padá mäkký sneh,
raz slnko sype zlato.</p>` }
}, questions: [
/* ---- a1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Ktoré tvrdenie vyplýva z ukážky?', options: ['Prvý dvojkolesový stroj Karla Draisa mal pedále.', 'Bicykel s reťazou existoval skôr ako Tour de France.', 'Dunlop vyrobil pneumatiku pre pretekárov.', 'Peter Sagan bol majstrom sveta iba raz.'], answer: 1,
  explain: 'Bicykel s reťazou predstavil Starley v roku 1885, prvý ročník Tour de France sa konal až v roku 1903. <b>Bicykel s reťazou bol teda skôr.</b>',
  why: ['jazdec sa odrážal nohami, pedále pribudli až neskôr.', , 'Dunlop ju vyrobil pre svojho syna.', 'zvíťazil tretí rok po sebe.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Ktorá osobnosť mohla podľa údajov v ukážke zažiť prvý ročník Tour de France?', options: ['Karl Drais', 'Pierre Michaux', 'John Kemp Starley', 'John Boyd Dunlop'], answer: 3,
  explain: 'Preteky sa prvý raz konali v roku 1903. Z uvedených osobností vtedy žil iba <b>John Boyd Dunlop</b> (1840 – 1921).',
  why: ['zomrel v roku 1851.', 'zomrel v roku 1883.', 'zomrel v roku 1901, teda dva roky pred pretekmi.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Prvý ročník Tour de France dokončila viac ako polovica cyklistov.', 'Od predvedenia Draisovho stroja po patent na pneumatiku uplynulo viac ako 70 rokov.', 'Michauxov stroj mal pedále pri prednom kolese.', 'Dunlop sa živil liečením zvierat.'], answer: 0,
  explain: 'Zo 60 cyklistov prišlo do cieľa 21. Polovica je 30, preteky teda dokončila <b>menej ako polovica</b>.',
  why: [, '1888 − 1817 = 71, tvrdenie je teda správne.', 'píše sa to v druhom míľniku, tvrdenie je teda správne.', 'bol zverolekár, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'slova', ctx: 'a1', q: 'V ktorej možnosti sú vyznačené slová nahradené tak, aby sa význam vety nezmenil?<blockquote>Vynález <mark>zjednodušuje</mark> jazdu a <mark>rýchlo</mark> sa rozširuje.</blockquote>', options: ['urýchľuje – ľahko', 'skracuje – náhle', 'uľahčuje – v krátkom čase', 'spomaľuje – postupne'], answer: 2,
  explain: 'Zjednodušiť jazdu znamená <b>uľahčiť</b> ju. Rýchlo sa šíriť znamená šíriť sa <b>v krátkom čase</b>. Musia sedieť obe slová.' },
{ type: 'choice', topic: 'tvary', ctx: 'a1', q: 'Ktoré sloveso z ukážky má <b>nesprávne</b> uvedený neurčitok?', options: ['odráža sa – odrážať sa', 'zvíťazil – víťaziť', 'pribúdajú – pribúdať', 'nedokázal – nedokázať'], answer: 1,
  explain: 'Neurčitok musí zachovať predponu aj význam slovesa: zvíťazil – <b>zvíťaziť</b>. Víťaziť je iné sloveso, vyjadruje opakovaný alebo neskončený dej.' },
{ type: 'text', topic: 'slova', ctx: 'a1', q: 'Vypíš z ukážky prídavné meno cudzieho pôvodu, ktoré má podobný význam ako slová <b>zvláštny, čudný</b>.', answer: ['kuriózny'],
  explain: 'Draisov stroj sa v prvom míľniku označuje ako <b>kuriózny</b>, teda taký zvláštny, že ľuďom pripadal smiešny.' },
{ type: 'text', topic: 'pravopis', ctx: 'a1', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>Na štarte stojí <b>60</b> cyklistov.</blockquote>', answer: ['šesťdesiat'],
  explain: 'Číslovka sa skladá zo slov šesť a desiat. Mäkké ť zostáva aj uprostred slova: <b>šesťdesiat</b>.' },
/* ---- a2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Na ktoré dve činnosti spolu minie podľa grafu človek <b>menej</b> vody ako na splachovanie WC?', options: ['na hygienu a pitie', 'na hygienu a umývanie riadu', 'na pranie a hygienu', 'na pranie a umývanie riadu'], answer: 3,
  explain: 'Na WC pripadá 30 litrov. Pranie a riad sú spolu 16 + 12 = <b>28 litrov</b>, to je menej. V ostatných možnostiach je hygiena, na ktorú samu pripadá 42 litrov.' },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Ktoré tvrdenie je podľa ukážky pravdivé?', options: ['Žiaci merali spotrebu vody dvakrát.', 'Kohútik v dielni opravili žiaci.', 'Najmenej vody ide na umývanie riadu.', 'Spotreba klesla o 91 litrov.'], answer: 0,
  explain: 'Prvý raz merali počas jedného týždňa a o mesiac neskôr meranie <b>zopakovali</b>.',
  why: [, 'opravil ho školník.', 'najmenej ide na pitie, iba 4 litre.', 'klesla na 91 litrov, teda o 13 litrov.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Ktorá informácia sa v ukážke <b>nenachádza</b>?', options: ['koľko rodín sa zapojilo do merania', 'čo spôsobilo plytvanie v školskej dielni', 'koľko eur rodiny ušetrili', 'čo treba robiť pri čistení zubov'], answer: 2,
  explain: 'V ukážke sa píše, o koľko klesla spotreba v litroch. <b>O peniazoch sa v nej nehovorí.</b>',
  why: ['zapojilo sa 24 rodín.', 'bol to kvapkajúci kohútik.', , 'treba zavrieť kohútik.'] },
{ type: 'choice', topic: 'skladba', ctx: 'a2', q: 'Ktorá veta má rovnaký význam ako nasledujúca veta?<blockquote>Školník opravil kohútik, lebo kvapkal.</blockquote>', options: ['Školník opravil kohútik, hoci kvapkal.', 'Kohútik kvapkal, preto ho školník opravil.', 'Školník opravil kohútik, aby kvapkal.', 'Keď školník opravil kohútik, kvapkal.'], answer: 1,
  explain: 'Spojka lebo uvádza príčinu: kohútik kvapkal. Rovnaký vzťah vyjadruje <b>preto</b>, iba je vo vete najprv príčina a potom dôsledok.',
  why: ['hoci vyjadruje, že oprava bola v rozpore s očakávaním.', , 'aby vyjadruje cieľ. Kvapkanie však nebolo cieľom opravy.', 'z vety vyplýva, že kohútik kvapkal až po oprave.'] },
{ type: 'choice', topic: 'pravopis', ctx: 'a2', q: 'Slovo <b>stratégia</b> je prevzaté z cudzieho jazyka. V ktorej možnosti sú správne napísané obe prevzaté slová?', options: ['dyskusia, systém', 'týtul, fyzika', 'politika, gimnázium', 'analýza, kritický'], answer: 3,
  explain: 'Pravopis prevzatých slov si treba zapamätať: <b>analýza, kritický</b>.',
  why: ['správne je diskusia.', 'správne je titul.', 'správne je gymnázium.', ,] },
{ type: 'text', topic: 'slova', ctx: 'a2', q: 'Vypíš z ukážky zložené prídavné meno, ktoré znamená, že sa do nádoby zmestí desať litrov.', answer: ['desaťlitrové'],
  explain: 'Pod kohútikom sa naplnilo <b>desaťlitrové</b> vedro. Slovo vzniklo zložením slov desať a liter.' },
{ type: 'text', topic: 'tvary', ctx: 'a2', q: `Doplň do vety slovo <b>kohútik</b> v správnom tvare množného čísla.<blockquote>V škole vymenili päť starých ${gap}.</blockquote>`, answer: ['kohútikov'],
  explain: 'Po číslovke päť je genitív množného čísla: päť (koho? čoho?) <b>kohútikov</b>, podľa vzoru dub (päť dubov).' },
/* ---- b1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Ktoré tvrdenie je podľa ukážky pravdivé?', options: ['Hra sa koná každý piatok.', 'Príbeh hry je vždy rovnaký.', 'Niektorým skupinám sa kľúč nájsť nepodarilo.', 'Deti smú hľadať odpovede v telefóne.'], answer: 2,
  explain: 'Z dvadsiatich skupín našlo kľúč štrnásť. <b>Šesť skupín ho teda nenašlo</b>, tým odomkla knihovníčka.',
  why: ['koná sa iba v posledný piatok v mesiaci.', 'mení sa každý mesiac.', , 'odpovede sú iba v knihách.'] },
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Ktorý údaj je v ukážke uvedený <b>presne</b>?', options: ['koľko detských kníh knižnica požičala', 'koľko detí je v poradovníku', 'koľko strán má detektívka', 'koľko skupín našlo kľúč'], answer: 3,
  explain: 'V ukážke je presné číslo: kľúč našlo <b>štrnásť</b> skupín. O knihách sa píše iba „takmer dvakrát viac“, počet detí ani strán uvedený nie je.' },
{ type: 'choice', topic: 'literatura', ctx: 'b1', q: 'Na plagáte ku hre stálo:<blockquote>Kráľovský kuchár je mŕtvy. Na stole zostal nedopitý pohár a na dlážke stopa od čižmy. Kto z hostí klame? Vypočuj svedkov a odhaľ páchateľa!</blockquote>Prvky ktorého žánru plagát využíva?', options: ['detektívky', 'bájky', 'cestopisu', 'povesti'], answer: 0,
  explain: 'Zločin, stopy, výsluch svedkov a pátranie po páchateľovi sú typické znaky <b>detektívky</b>.' },
{ type: 'choice', topic: 'tvary', ctx: 'b1', q: 'Čo sa stane s významom vety, ak z nej vynecháme slovo <b>asi</b>?<blockquote>Chodili k nám asi tri deti týždenne.</blockquote>', options: ['Veta bude vyjadrovať pochybnosť.', 'Počet detí bude znieť ako presný údaj.', 'Veta sa zmení na otázku.', 'Význam vety sa vôbec nezmení.'], answer: 1,
  explain: 'Častica <b>asi</b> hovorí, že ide o odhad. Bez nej veta tvrdí, že detí bolo týždenne <b>presne tri</b>.' },
{ type: 'choice', topic: 'tvary', ctx: 'b1', q: 'Ktoré sloveso je v rovnakom spôsobe ako sloveso <b>vypočuj</b>?', options: ['príde', 'prišiel by', 'príď', 'prišiel'], answer: 2,
  explain: 'Vypočuj je rozkaz, teda rozkazovací spôsob. Rozkazom je aj <b>príď</b>.',
  why: ['oznamovací spôsob, budúci čas.', 'podmieňovací spôsob, prezrádza ho slovo by.', , 'oznamovací spôsob, minulý čas.'] },
{ type: 'text', topic: 'tvary', ctx: 'b1', q: 'Vypíš z poslednej vety prvého odseku ukážky pomnožné podstatné meno. Také slovo má iba tvary množného čísla, aj keď ide o jednu vec.', answer: ['nožnice'],
  explain: 'Povieme jedny <b>nožnice</b>, nie jedna nožnica. Mapa, stôl aj denník majú jednotné aj množné číslo.' },
{ type: 'text', topic: 'tvary', ctx: 'b1', q: `Doplň do vety prídavné meno <b>dobrý</b> v 2. stupni.<blockquote>Novembrový príbeh bol ešte ${gap} ako októbrový.</blockquote>`, answer: ['lepší'],
  explain: 'Prídavné meno dobrý sa stupňuje nepravidelne: dobrý – <b>lepší</b> – najlepší.' },
/* ---- b2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Prečo podľa ukážky prekáža svetluškám pouličné osvetlenie?', options: ['Samčeky pri ňom nenájdu samičky.', 'Lampy ich popália.', 'Vo svetle ich ľahšie ulovia vtáky.', 'Larvy pri ňom nenájdu slimáky.'], answer: 0,
  explain: 'Samička láka samčeka svetielkom v tráve. V žiare lampy ho samček <b>prehliadne</b>, takže sa nestretnú.' },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Svätojánske mušky patria medzi chrobáky.', 'Svetlušky vydávajú svetlo takmer bez tepla.', 'Dospelé svetlušky lovia slimáky.', 'Svetielko slúži na dorozumievanie.'], answer: 2,
  explain: 'Slimákmi sa živia <b>larvy</b>. Dospelé chrobáky už takmer neprijímajú potravu.',
  why: ['píše sa to v prvom odseku, tvrdenie je teda správne.', 'nevzniká takmer žiadne teplo, tvrdenie je teda správne.', , 'píše sa to v druhom odseku, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Čo by podľa ukážky najviac pomohlo svetluškám v záhrade?', options: ['častejšie kosenie trávnika', 'zberanie slimákov', 'viac záhradných lámp', 'vysoká tráva a tma v noci'], answer: 3,
  explain: 'Posledná veta radí nechať kúsok záhrady <b>nepokosený a na noc zhasnúť</b>. Bez slimákov by larvy nemali potravu.' },
{ type: 'choice', topic: 'tvary', ctx: 'b2', q: 'Ktorá otázka do rozhovoru s biologičkou je napísaná správne?', options: ['Pani doktorka, mohla by ste nám povedať, prečo svetlušky svietia?', 'Pani doktorka, mohli by ste nám povedať, prečo svetlušky svietia?', 'Pani doktorka mohli by ste nám povedať, prečo svetlušky svietia?', 'Pani doktorka, mohli by ste nám povedať prečo svetlušky svietia?'], answer: 1,
  explain: 'Pri vykaní je sloveso vždy v množnom čísle: <b>mohli by ste</b>. Oslovenie Pani doktorka aj vedľajšiu vetu so slovom prečo oddelíme čiarkou.',
  why: ['pri vykaní nehovoríme „mohla by ste“.', , 'chýba čiarka za oslovením.', 'chýba čiarka pred slovom prečo.'] },
{ type: 'choice', topic: 'literatura', ctx: 'b2', q: 'Kde by sme takýto text najskôr našli?', options: ['v časopise o prírode', 'v zbierke povestí', 'v návode na použitie lampy', 'v divadelnej hre'], answer: 0,
  explain: 'Ukážka vysvetľuje zaujímavé fakty o živočíchoch jazykom, ktorému rozumie každý. Taký text patrí do <b>časopisu o prírode</b>.' },
{ type: 'text', topic: 'tvary', ctx: 'b2', q: 'Vypíš z druhého odseku ukážky nesklonné podstatné meno. Také slovo má vo všetkých pádoch rovnaký tvar.', answer: ['rande'],
  explain: 'Slovo <b>rande</b> sa neskloňuje: bez rande, k rande, s rande. Podobne sa správa napríklad slovo menu.' },
{ type: 'text', topic: 'pravopis', ctx: 'b2', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Svetlušky ob__vajú vlhké lúky. V noci sa m__hajú medzi b__linami ako iskričky.</blockquote>', words: ['obývajú', 'mihajú', 'bylinami'],
  explain: '<b>Obývajú</b> je príbuzné s vybraným slovom bývať. <b>Bylina</b> je vybrané slovo po b. <b>Mihať sa</b> vybrané slovo nie je, píšeme mäkké i.' },
/* ---- c1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Prečo dievča na stanici nevidelo svoj tieň?', options: ['Na stanici bola úplná tma.', 'Tieň jej ukradli roboti.', 'Mala oblečený skafander.', 'Svetlo prichádzalo zo všetkých strán.'], answer: 3,
  explain: 'Dievča hovorí, že na stanici <b>svietia lampy zo všetkých strán</b>. Keď pán Vlk nechal svietiť iba jednu, tieň sa zjavil.' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Prečo pán Vlk na konci ukážky „veľmi dlho hľadal vreckovku“?', options: ['Bol neporiadny a zásuvka bola plná.', 'Bolo mu smutno za domovom a nechcel to ukázať.', 'Dievča si vypýtalo vreckovku.', 'Bol nahnevaný, že musí požičať lampu.'], answer: 1,
  explain: 'Rýchlo sa odvrátil a „aj jemu chýbal jeden dvor“, teda domov na Zemi. <b>Skrýval dojatie.</b> Autor to nehovorí priamo, treba to vyčítať zo súvislostí.' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Ktoré tvrdenie o pánovi Vlkovi je podľa ukážky <b>nesprávne</b>?', options: ['Bol jedným z robotov na stanici.', 'Nezvyčajná žiadosť ho nezaskočila.', 'Dievčaťu vykal.', 'Našiel spôsob, ako dievčaťu pomôcť.'], answer: 0,
  explain: 'Pán Vlk bol <b>jediný človek</b> medzi samými robotmi.',
  why: [, 'spýtal sa, „akoby ho to vôbec neprekvapilo“, tvrdenie je teda správne.', 'hovorí „kde ste ho videli“, tvrdenie je teda správne.', 'požičal jej lampu, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'literatura', ctx: 'c1', q: 'Podľa ktorej vety z ukážky spoznáme, že príbeh rozpráva rozprávač v 3. osobe?', options: ['„Kde ste ho videli naposledy?“', '„Tieň tu nemám.“', 'Pán Vlk otvoril zásuvku číslo sedem.', '„Zato vám môžem požičať lampu.“'], answer: 2,
  explain: 'Vety v úvodzovkách hovoria postavy. Rozprávač hovorí mimo úvodzoviek a o postave píše ako o niekom inom: (on) <b>otvoril zásuvku</b>.' },
{ type: 'choice', topic: 'tvary', ctx: 'c1', q: 'V ktorej možnosti je vyznačené slovo rovnakým slovným druhom ako vo vete?<blockquote>Aj <mark>jemu</mark> chýbal jeden dvor.</blockquote>', options: ['Tieň zakýval <mark>naspäť</mark>.', 'Ležali tam <mark>tri</mark> dáždniky.', 'Mal <mark>krivý</mark> tieň.', 'Dievča <mark>mu</mark> zakývalo.'], answer: 3,
  explain: 'Jemu zastupuje pána Vlka, je to zámeno. Zámenom je aj <b>mu</b>, zastupuje tieň.',
  why: ['naspäť je príslovka: kam?', 'tri je číslovka.', 'krivý je prídavné meno.', ,] },
{ type: 'text', topic: 'pravopis', ctx: 'c1', q: 'Vypíš z nasledujúcej vety slovo, v ktorom slabiku tvorí spoluhláska.<blockquote>Pán Vlk otvoril zásuvku s dáždnikmi.</blockquote>', answer: ['Vlk', 'vlk'],
  explain: 'V slove <b>Vlk</b> nie je nijaká samohláska, slabiku tvorí spoluhláska l. Podobne ju môže tvoriť aj r, napríklad v slove prst.' },
{ type: 'text', topic: 'pravopis', ctx: 'c1', q: `Doplň do vety prídavné meno utvorené od slova <b>vlk</b> v správnom tvare.<blockquote>V tme zažiarilo niekoľko párov ${gap} očí.</blockquote>`, answer: ['vlčích'],
  explain: 'Od názvov zvierat tvoríme prídavné mená podľa vzoru páví: vlčí. V genitíve množného čísla je koncovka -ích s mäkkým í: <b>vlčích</b> očí. Hláska k sa mení na č.' },
/* ---- c2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Vďaka komu alebo čomu našli deti cestu von?', options: ['vďaka mačke', 'vďaka novej baterke', 'vďaka potkanovi', 'vďaka mape mlyna'], answer: 0,
  explain: 'To chlpaté bola <b>mačka</b>. Vybehla hore schodmi, o ktorých deti nevedeli, a cez škáru vo dverách prišlo svetlo.' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Prečo Júlia prikázala Tobiášovi počítať kroky?', options: ['Chcela zistiť, aká dlhá je pivnica.', 'Potrebovala vedieť, kde sú schody.', 'Chcela, aby myslel na niečo iné ako na strach.', 'Chcela vyskúšať, či vie počítať.'], answer: 2,
  explain: 'Sama to vysvetlí: „Aby si nemal čas vymýšľať si potkany.“ Počítanie ho malo <b>odpútať od strachu</b>.' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Čo naznačuje autor slovami, že Júlii hlas „znel tenšie ako obyčajne“?', options: ['Júlia bola prechladnutá.', 'Júlia sa bála tiež, no nechcela to priznať.', 'Júlia napodobňovala myš.', 'Júlia bola ďaleko od Tobiáša.'], answer: 1,
  explain: 'Júlia hovorí odvážne slová, ale hlas ju prezrádza. Slovo hoci upozorňuje na tento rozpor: <b>aj ona mala strach</b>.' },
{ type: 'choice', topic: 'literatura', ctx: 'c2', q: 'Ktorý umelecký prostriedok je v spojení?<blockquote>Tobiáš sa vystrel ako generál po vyhratej bitke.</blockquote>', options: ['personifikácia', 'zdrobnenina', 'básnická otázka', 'prirovnanie'], answer: 3,
  explain: 'Tobiáš sa prirovnáva ku generálovi pomocou slova <b>ako</b>. Je to prirovnanie.' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'S akým postojom hovorí Júlia vetu „Máš ešte nejaké múdrosti?“', options: ['s obdivom', 'so záujmom o radu', 'posmešne', 'ospravedlňujúco'], answer: 2,
  explain: 'Baterka zhasla hneď po tom, čo sa Tobiáš chválil. Slovom múdrosti Júlia myslí opak, <b>robí si z neho žarty</b>. Hovoríme tomu irónia.' },
{ type: 'text', topic: 'pravopis', ctx: 'c2', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>V tmavej p__vnici zašuchotala m__š a Tobiáš hlasno v__kríkol.</blockquote>', words: ['pivnici', 'myš', 'vykríkol'],
  explain: '<b>Myš</b> je vybrané slovo po m. <b>Vykríkol</b> má predponu vy-. <b>Pivnica</b> súvisí so slovom pivo, nie je vybraná.' },
{ type: 'text', topic: 'slova', ctx: 'c2', q: 'Vypíš z ukážky slovo, ktoré má opačný význam ako slovo <b>hrubšie</b>.', answer: ['tenšie'],
  explain: 'Júlii hlas znel <b>tenšie</b> ako obyčajne. Tenko – tenšie je opakom hrubo – hrubšie.' },
/* ---- básne ---- */
{ type: 'choice', topic: 'literatura', ctx: 'd1', q: 'Čo vyjadruje verš „a kufre plné sveta“?', options: ['Vlak vezie iba cudzincov.', 'Cestujúci si vezú veci a zážitky z rôznych miest.', 'Vo vlaku je málo miesta.', 'Kufre sú vyrobené v zahraničí.'], answer: 1,
  explain: 'Svet sa do kufra nezmestí, výraz je obrazný. Básnik ním hovorí, že si ľudia v batožine vezú <b>kúsok miest, kde boli</b>.' },
{ type: 'text', topic: 'citanie', ctx: 'd1', q: 'Vypíš z druhej strofy tri podstatné mená, ktoré pomenúvajú, čo si vlak vezie okrem kufrov.', words: ['nádej', 'smiech', 'strach'],
  explain: 'Odpoveď je v prvom verši druhej strofy: vezie si <b>nádej, smiech i strach</b>. Vyjadrujú, čo ľudia vo vlaku prežívajú.' },
{ type: 'choice', topic: 'citanie', ctx: 'd2', q: 'Na ktoré slovo sa vzťahuje zámeno <b>naňho</b> v druhej strofe?', options: ['most', 'breh', 'sneh', 'chrbát'], answer: 0,
  explain: 'Celá druhá strofa hovorí o tom, kto nás nesie z brehu na breh a nič si za to nepýta. Je to <b>most</b>, sneh teda padá naňho.' },
{ type: 'text', topic: 'literatura', ctx: 'd2', q: 'Vypíš z druhej strofy slovo, ktorým básnik obrazne pomenúva slnečné svetlo.', answer: ['zlato'],
  explain: 'Slnko nesype skutočný kov. Svetlo sa farbou aj leskom podobá na <b>zlato</b>, preto ho tak básnik nazval. Je to metafora.' },
/* ---- samostatné: skladba ---- */
{ type: 'choice', topic: 'skladba', q: 'Prístavok bližšie vysvetľuje podstatné meno a oddeľuje sa čiarkami. V ktorej vete je oddelený správne?', options: ['Martin Benka významný slovenský maliar, sa narodil v Kostolišti.', 'Martin Benka, významný slovenský maliar sa narodil v Kostolišti.', 'Martin Benka, významný slovenský maliar, sa narodil v Kostolišti.', 'Martin Benka významný, slovenský maliar sa narodil v Kostolišti.'], answer: 2,
  explain: 'Prístavkom je celé spojenie „významný slovenský maliar“. Stojí uprostred vety, preto potrebuje <b>čiarku pred sebou aj za sebou</b>.' },
{ type: 'choice', topic: 'skladba', q: 'V ktorej možnosti idú vetné členy v rovnakom poradí ako v nasledujúcej vete?<blockquote>V nedeľu upiekla mama deťom koláč.</blockquote>', options: ['Susedovi požičal otec včera rebrík.', 'Včera poslala babka Eve list.', 'Dedko rozprával vnukom večer príbehy.', 'Ráno učiteľ rozdal žiakom testy.'], answer: 1,
  explain: 'Poradie je: príslovkové určenie času – prísudok – podmet – predmet (komu?) – predmet (čo?). Rovnako: <b>Včera – poslala – babka – Eve – list</b>.',
  why: ['začína sa predmetom: komu? susedovi.', , 'začína sa podmetom: kto? dedko.', 'podmet učiteľ stojí pred prísudkom, nie za ním.'] },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete je podmet vyjadrený zámenom?', options: ['Kúpila mu novú knihu.', 'Sused nám včera pomohol.', 'Stretli sme ho v meste.', 'Oni prídu až zajtra.'], answer: 3,
  explain: 'Na podmet sa pýtame kto? čo? Kto príde? – <b>oni</b>. Je to zámeno.',
  why: ['podmet (ona) je nevyjadrený, mu je predmet.', 'podmetom je podstatné meno sused.', 'podmet (my) je nevyjadrený, ho je predmet.', ,] },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete je správne oddelené oslovenie?', options: ['Viem, Katka, že to zvládneš.', 'Viem Katka, že to zvládneš.', 'Viem, Katka že to zvládneš.', 'Viem Katka že to zvládneš.'], answer: 0,
  explain: 'Oslovenie uprostred vety oddeľujeme čiarkami z oboch strán: <b>Viem, Katka, že to zvládneš.</b>' },
/* ---- samostatné: literatúra ---- */
{ type: 'choice', topic: 'literatura', q: 'Obchod s lampami má reklamný slogan:<blockquote>Kto druhému lampu kúpi, sám si na cestu posvieti.</blockquote>Z ktorého príslovia slogan vychádza?', options: ['Kto sa pýta, nezblúdi.', 'Komu sa nelení, tomu sa zelení.', 'Kto druhému jamu kope, sám do nej spadne.', 'Kto neskoro chodí, sám sebe škodí.'], answer: 2,
  explain: 'Slogan má rovnakú stavbu: Kto druhému … , sám … . Z príslovia <b>Kto druhému jamu kope, sám do nej spadne</b> vymenil slová a zmenil zlý skutok na dobrý.' },
{ type: 'choice', topic: 'literatura', q: 'Ako nazývame prvé verejné uvedenie divadelnej hry?', options: ['repríza', 'derniéra', 'generálka', 'premiéra'], answer: 3,
  explain: 'Prvé predstavenie pre divákov je <b>premiéra</b>.',
  why: ['repríza je každé ďalšie predstavenie po premiére.', 'derniéra je posledné predstavenie.', 'generálka je posledná skúška pred premiérou.', ,] },
{ type: 'choice', topic: 'literatura', q: 'Z ktorého žánru je ukážka?<blockquote>Keď boh búrky zbadal, že ľudia zabudli na jeho obety, udrel zlatým kladivom do oblakov. Odvtedy ľudia vedia, prečo hrmí.</blockquote>', options: ['z bájky', 'z báje', 'z anekdoty', 'z balady'], answer: 1,
  explain: 'V ukážke vystupuje boh a príbeh vysvetľuje prírodný jav, hrmenie. To sú znaky <b>báje</b>.',
  why: ['v bájke konajú zvieratá ako ľudia a na konci je ponaučenie.', , 'anekdota je krátky vtipný príbeh.', 'balada je báseň s tragickým koncom.'] },
/* ---- samostatné: pravopis ---- */
{ type: 'text', topic: 'pravopis', q: `Doplň do vety prídavné meno utvorené od názvu krajiny <b>Dánsko</b>.<blockquote>K čaju nám ponúkli ${gap} maslové sušienky.</blockquote>`, answer: ['dánske'],
  explain: 'Prídavné mená od názvov krajín píšeme s malým začiatočným písmenom. Aké sušienky? – <b>dánske</b>, tvar sa zhoduje s podstatným menom.' },
{ type: 'text', topic: 'pravopis', q: 'Napíš číslovku z nasledujúcej vety slovom v správnom tvare.<blockquote>Kuchárka upiekla koláče s <b>8</b> druhmi ovocia.</blockquote>', answer: ['ôsmimi'],
  explain: 'S kým? s čím? – inštrumentál: s <b>ôsmimi</b> druhmi. Na začiatku slova je ô a v koncovke mäkké i.' },
{ type: 'text', topic: 'pravopis', q: 'Oprav pravopisnú chybu. Napíš správne iba chybné slovo.<blockquote>Chlapci sa vrátili z výletu unavení, ale spokojný.</blockquote>', answer: ['spokojní'],
  explain: 'Slovo sa vzťahuje na chlapcov. V množnom čísle mužských osôb má prídavné meno koncovku -í: chlapci boli unavení a <b>spokojní</b>.' },
{ type: 'text', topic: 'pravopis', q: `Doplň do vety slovné spojenie <b>múdry delfín</b> v správnom tvare množného čísla.<blockquote>Turisti z lode s úžasom sledovali ${gap}.</blockquote>`, answer: ['múdre delfíny'],
  explain: 'Sledovali koho? čo? – akuzatív množného čísla. Slovo delfín sa v množnom čísle skloňuje podľa vzoru dub: <b>múdre delfíny</b>, s tvrdým y.' },
/* ---- samostatné: slová ---- */
{ type: 'text', topic: 'slova', q: `Vytvor jedno zložené podstatné meno.<blockquote>prístroj, ktorý meria počet krokov = ${gap}</blockquote>`, answer: ['krokomer'],
  explain: 'Spojíme základ slova krok a slovesa merať, medzi ne vložíme o: krok-o-mer, <b>krokomer</b>. Rovnako vznikol teplomer.' },
{ type: 'text', topic: 'slova', q: 'Napíš podstatné meno cudzieho pôvodu, ktoré pomenúva človeka s opačným pohľadom na svet, ako má <b>optimista</b>.', answer: ['pesimista'],
  explain: 'Optimista čaká dobrý koniec, <b>pesimista</b> čaká to horšie. Obe slová sú cudzieho pôvodu a píšu sa s mäkkým i.' },
{ type: 'text', topic: 'slova', q: 'Napíš jedno slovo, ktoré má oba tieto významy.<blockquote>1. pohyblivý orgán v ústach<br>2. slovenčina alebo angličtina</blockquote>', answer: ['jazyk'],
  explain: 'Je to viacvýznamové slovo <b>jazyk</b>. Významy spája to, že jazykom v ústach tvoríme reč.' },
{ type: 'text', topic: 'slova', q: `Doplň do frazeologizmu chýbajúce slovo. Celé spojenie znamená „vzdať sa, stratiť odvahu pokračovať“.<blockquote>hodiť ${gap} do žita</blockquote>`, answer: ['flintu'],
  explain: 'Hovoríme hodiť <b>flintu</b> do žita. Obraz pochádza od vojaka, ktorý odhodil zbraň a prestal bojovať.' },
/* ---- samostatné: tvary, krátka odpoveď ---- */
{ type: 'text', topic: 'tvary', q: 'Vypíš z nasledujúcej vety príslovku. Je to slovo, ktoré sa neskloňuje ani nečasuje a má vlastný význam.<blockquote>Moja sestra kreslí majstrovsky a zbiera staré komiksy.</blockquote>', answer: ['majstrovsky'],
  explain: 'Ako kreslí? – <b>majstrovsky</b>. Príslovky na -sky majú na konci krátke y, prídavné meno by bolo majstrovský. Spojka a vlastný význam nemá.' },
{ type: 'text', topic: 'tvary', q: 'Vypíš z nasledujúcej vety privlastňovacie prídavné meno.<blockquote>V otcovej dielni visí starý drevený rebrík.</blockquote>', answer: ['otcovej'],
  explain: 'Privlastňovacie prídavné meno hovorí, komu niečo patrí. Čia dielňa? – <b>otcova</b>, v ukážkovej vete v tvare otcovej. Slová starý a drevený odpovedajú na otázku aký?' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety slovo <b>noc</b> v správnom tvare množného čísla.<blockquote>Pre búrku som nespal päť ${gap}.</blockquote>`, answer: ['nocí'],
  explain: 'Päť (koho? čoho?) – genitív množného čísla: päť <b>nocí</b>. Koncovka je dlhé mäkké í.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety sloveso <b>byť</b> v minulom čase tak, aby bolo vykanie správne.<blockquote>Pani riaditeľka, ${gap} ste včera v divadle?</blockquote>`, answer: ['boli'],
  explain: 'Pri vykaní používame množné číslo, aj keď hovoríme s jedným človekom: <b>boli</b> ste. Tvar „bola ste“ je nesprávny.' },
/* ---- samostatné: tvary, výber ---- */
{ type: 'choice', topic: 'tvary', q: `Ktorú časticu treba doplniť, aby veta vyjadrovala neistotu?<blockquote>Vlak ${gap} príde načas.</blockquote>`, options: ['určite', 'samozrejme', 'možno', 'naozaj'], answer: 2,
  explain: '<b>Možno</b> znamená, že si nie sme istí. Ostatné tri častice naopak vyjadrujú istotu.' },
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete je vyznačené slovo <b>predložkou</b>?', options: ['Sedela som <mark>vedľa</mark> brata.', 'Teta býva hneď <mark>vedľa</mark>.', 'Zaparkovali vo <mark>vedľajšej</mark> ulici.', 'Počkaj ma <mark>vonku</mark>.'], answer: 0,
  explain: 'Predložka stojí pred podstatným menom alebo zámenom a určuje jeho pád: <b>vedľa</b> (koho? čoho?) brata.',
  why: [, 'kde býva? – vedľa. Tu je to príslovka, nič po nej nenasleduje.', 'vedľajšej je prídavné meno.', 'vonku je príslovka.'] },
{ type: 'choice', topic: 'tvary', q: 'Ktoré podstatné meno je pomnožné, teda má iba tvary množného čísla?', options: ['ulice', 'opice', 'lavice', 'nohavice'], answer: 3,
  explain: 'Hovoríme jedny <b>nohavice</b>. Ostatné slová majú aj jednotné číslo: ulica, opica, lavica.' },
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete možno na vynechané miesto doplniť <b>iba podstatné meno</b>?', options: ['Jej kabát je príliš ________.', 'Dievča s dlhou ________ sa usmialo.', 'Autobus šiel veľmi ________.', 'Večer budeme ________.'], answer: 1,
  explain: 'Po predložke s a prídavnom mene dlhou chýba slovo na otázku s kým? s čím?, napríklad s dlhou <b>sukňou</b>.',
  why: ['doplníme prídavné meno: veľký.', , 'doplníme príslovku: rýchlo.', 'doplníme sloveso v neurčitku: čítať.'] }
] };
