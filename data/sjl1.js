import { bars } from '../js/figs.js';
const gap = '<span class="gap">________</span>';
export const sjl1 = { id: 'sjl1', contexts: {
  a: { title: 'Ukážka 1: Koľko spíme?', html: `<h3>Koľko spíme?</h3>
<p>Redakcia školského časopisu Zvonček sa v novembri opýtala 120 žiakov druhého stupňa, kedy chodia počas školského týždňa spať a koľko hodín spia. Výsledky nás prekvapili. Kým piataci spia v priemere 9 hodín, deviataci iba 6,8 hodiny. Najčastejšou príčinou neskorého zaspávania nie je učenie, ale mobil. Až 78 opýtaných ho má v posteli pri sebe. Dotazník bol anonymný a žiaci ho vypĺňali elektronicky.</p>
<p>Školská psychologička radí odložiť telefón aspoň hodinu pred spaním. Modré svetlo displeja totiž oneskoruje tvorbu melatonínu, hormónu, ktorý telu oznamuje, že je čas na odpočinok. Užitočný je aj pravidelný režim. Kto cez víkend vyspáva do obeda, v pondelok vstáva oveľa ťažšie.</p>
${bars(['5.', '6.', '7.', '8.', '9.'], [9, 8.4, 7.9, 7.2, 6.8], { title: 'Priemerný spánok podľa ročníka (h)', max: 10, step: 2, dec: 1 })}` },
  b: { title: 'Ukážka 2: Druhá šanca pre pokazené veci', html: `<h3>Druhá šanca pre pokazené veci</h3>
<p>Každú prvú sobotu v mesiaci sa bývalá telocvičňa v Dolných Lúkach zmení na dielňu. Na dlhých stoloch sa rozsvietia lampy, zacvendžia skrutkovače a zapradie šijací stroj. Dobrovoľníci tu bezplatne opravujú to, čo by inak skončilo v kontajneri – od hriankovačov cez bicykle až po plyšové medvede s odtrhnutým uchom.</p>
<p>Nápad priniesla z Holandska učiteľka fyziky Jana Bielková, ktorá v Amsterdame navštívila podobné stretnutie. „Najprv nás bolo päť a prišlo sedem ľudí. Dnes máme dvadsaťdva opravárov a na jar sme museli zaviesť poradovník,“ spomína. Najstarším členom tímu je osemdesiatjedenročný hodinár pán Ferdinand, najmladšou je deviatačka Ema, ktorá sa pri ňom učí opravovať budíky.</p>
<p>Pravidlá sú jednoduché. Majiteľ pri oprave neodchádza na kávu, ale pomáha a učí sa. Náhradné diely si platí sám, práca je zadarmo. Vlani sa podarilo zachrániť 412 z 560 prinesených vecí. Na stene preto visí tabuľa s heslom: Vyhodiť vie každý, opraviť iba šikovný.</p>` },
  c: { title: 'Ukážka 3: Autobus číslo trinásť', html: `<h3>Autobus číslo trinásť</h3>
<p>Autobus zastal uprostred lesa, hoci tam nijaká zastávka nebola.</p>
<p>„Konečná,“ ohlásil šofér a vypol motor.</p>
<p>Oliver sa rozhliadol. Okrem neho sedela vo voze iba stará pani s košíkom na kolenách. Pokojne plietla a ani nezdvihla hlavu.</p>
<p>„Prepáčte, ja idem na Hlavnú stanicu,“ ozval sa Oliver. Hlas sa mu triasol ako list na osike.</p>
<p>„To hovorí každý,“ usmiala sa pani. „A potom vystúpia, kde treba.“</p>
<p>Dvere zasyčali. Dnu vkĺzol chlad a vôňa mokrého machu. Oliver si v duchu prehral celé ráno: hádku s otcom, buchnutie dverami, prvý autobus, ktorý prišiel. Vôbec sa nepozrel, kam ide. Teraz by dal všetko na svete za otcovo mrzuté „raňajky sú na stole“.</p>
<p>„Môžem sa vrátiť?“ spýtal sa ticho.</p>
<p>Šofér sa po prvý raz otočil. Mal unavené, láskavé oči. „Na tejto linke sa vracia iba ten, kto vie prečo.“</p>
<p>Oliver vytiahol telefón. Signál ukazoval jedinú čiarku. Stačila. Napísal otcovi štyri slová a stlačil odoslať.</p>
<p>Motor zapriadol. Stará pani odložila pletenie a prvý raz sa naňho pozrela. „No vidíš,“ povedala. „A šál bude do večera hotový.“</p>` },
  d: { title: 'Báseň: Listy od dažďa', html: `<h3>Listy od dažďa</h3><p class="poem">Dážď mi píše na okno
dlhé listy bez adresy.
Všetko vonku premoklo,
iba sen sa suší kdesi.

Ráno slnko, poštár zlatý,
roznesie ich do záhrad.
Lúka prezlečie si šaty,
príde vietor, kamarát.</p>` }
}, questions: [
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Ktoré tvrdenie vyplýva z ukážky?', options: ['Žiaci zaspávajú neskoro najmä preto, že sa dlho učia.', 'Viac ako polovica opýtaných má v posteli pri sebe mobil.', 'Psychologička odporúča nepoužívať mobil celý deň.', 'V prieskume odpovedali všetci žiaci školy.'], answer: 1,
  explain: 'Polovica zo 120 opýtaných je 60. Mobil má v posteli 78 žiakov, teda viac ako polovica.',
  why: ['v texte je opak: príčinou nie je učenie, ale mobil.', , 'radí ho odložiť hodinu pred spaním.', 'odpovedalo 120 žiakov druhého stupňa.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Medzi ktorými ročníkmi je podľa diagramu najväčší rozdiel v dĺžke spánku?', options: ['medzi 5. a 6. ročníkom', 'medzi 6. a 7. ročníkom', 'medzi 7. a 8. ročníkom', 'medzi 8. a 9. ročníkom'], answer: 2,
  explain: 'Odčítame susedné hodnoty: 9 − 8,4 = 0,6; 8,4 − 7,9 = 0,5; 7,9 − 7,2 = 0,7; 7,2 − 6,8 = 0,4. Najväčší rozdiel je 0,7 hodiny, medzi 7. a 8. ročníkom.' },
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Ktorá informácia sa v ukážke <b>nenachádza</b>?', options: ['meno školskej psychologičky', 'počet opýtaných žiakov', 'mesiac, v ktorom sa prieskum konal', 'spôsob vypĺňania dotazníka'], answer: 0,
  explain: 'Psychologička sa v texte spomína, ale jej meno uvedené nie je.',
  why: [, 'opýtaných bolo 120.', 'prieskum bol v novembri.', 'žiaci ho vypĺňali elektronicky.'] },
{ type: 'choice', topic: 'slova', ctx: 'a', q: 'Ktorým slovom možno nahradiť vyznačené slovo tak, aby sa význam vety nezmenil?<blockquote>Modré svetlo displeja <mark>oneskoruje</mark> tvorbu melatonínu.</blockquote>', options: ['urýchľuje', 'zastavuje', 'zosilňuje', 'odďaľuje'], answer: 3,
  explain: 'Oneskorovať znamená spôsobiť, že sa niečo stane neskôr, teda <b>odďaľovať</b>.',
  why: ['to je opačný význam.', 'zastavenie by znamenalo, že sa melatonín netvorí vôbec.', 'nehovorí sa o sile, ale o čase.', ,] },
{ type: 'choice', topic: 'tvary', ctx: 'a', q: 'Ktoré slovo z ukážky je rovnakým slovným druhom ako vyznačené slovo?<blockquote>…v pondelok vstáva oveľa <mark>ťažšie</mark>.</blockquote>', options: ['neskorého', 'elektronicky', 'anonymný', 'užitočný'], answer: 1,
  explain: 'Pýtame sa: Ako vstáva? Ťažšie. Je to príslovka. Rovnako: Ako dotazník vypĺňali? <b>Elektronicky</b>.',
  why: ['prídavné meno (akého zaspávania?).', , 'prídavné meno (aký dotazník?).', 'prídavné meno (aký režim?).'] },
{ type: 'text', topic: 'slova', ctx: 'a', q: 'Vypíš z druhého odseku ukážky odborný názov hormónu, ktorého význam je v texte priamo vysvetlený.', answer: ['melatonínu', 'melatonín'],
  explain: 'Za slovom <b>melatonínu</b> nasleduje vysvetlenie: hormón, ktorý telu oznamuje, že je čas na odpočinok.' },
{ type: 'text', topic: 'pravopis', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>Do súťaže sa prihlásilo 65 deviatakov.</blockquote>', ctx: 'a', answer: ['šesťdesiatpäť'],
  explain: 'Základné číslovky od 21 do 99 píšeme dovedna, jedným slovom: <b>šesťdesiatpäť</b>. Pozor na ť v slove šesť a na ä v slove päť.' },
{ type: 'choice', topic: 'citanie', ctx: 'b', q: 'Ktoré tvrdenie je podľa ukážky pravdivé?', options: ['Dielňa je otvorená každú sobotu.', 'Oprava elektrospotrebičov je spoplatnená.', 'Vlani sa nepodarilo opraviť viac ako sto vecí.', 'Najmladšia členka tímu opravuje bicykle.'], answer: 2,
  explain: 'Zachránili 412 z 560 vecí. Nepodarilo sa opraviť 560 − 412 = 148 vecí, a to je viac ako sto.',
  why: ['iba prvú sobotu v mesiaci.', 'práca je zadarmo, platia sa len náhradné diely.', , 'Ema sa učí opravovať budíky.'] },
{ type: 'choice', topic: 'citanie', ctx: 'b', q: 'Ktoré tvrdenie o Jane Bielkovej je <b>nesprávne</b>?', options: ['Vyučuje fyziku.', 'Inšpirovala sa v zahraničí.', 'Na začiatku bola v menšom tíme ako dnes.', 'Založila opravárenské stretnutia v Amsterdame.'], answer: 3,
  explain: 'V Amsterdame podobné stretnutie iba navštívila. Založila dielňu v Dolných Lúkach.',
  why: ['je učiteľkou fyziky.', 'nápad priniesla z Holandska.', 'začínali piati, dnes majú dvadsaťdva opravárov.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'b', q: 'Čo vyjadruje heslo na stene dielne?', options: ['Na opravu treba viac schopností ako na vyhodenie.', 'Opravovať smú iba vyučení remeselníci.', 'Každý človek raz niečo vyhodí omylom.', 'Kto veci vyhadzuje, je usilovný.'], answer: 0,
  explain: 'Heslo stavia proti sebe dve činnosti. Vyhodiť je ľahké a dokáže to každý, oprava si vyžaduje šikovnosť.',
  why: [, 'opravujú aj dobrovoľníci a deviatačka Ema.', 'o omyloch heslo nehovorí.', 'heslo chváli toho, kto opravuje.'] },
{ type: 'choice', topic: 'pravopis', ctx: 'b', q: 'V ktorej možnosti sú vo vnútri vety správne napísané všetky slovné spojenia?', options: ['návšteva Holandského mesta, amsterdamské ulice', 'návšteva holandského mesta, Amsterdamské ulice', 'návšteva holandského mesta, amsterdamské ulice', 'návšteva Holandského mesta, Amsterdamské ulice'], answer: 2,
  explain: 'Názvy Holandsko a Amsterdam píšeme s veľkým písmenom. Prídavné mená s príponou -ský, ktoré sme z nich utvorili, píšeme s malým: <b>holandský, amsterdamský</b>.' },
{ type: 'text', topic: 'slova', ctx: 'b', q: 'Vypíš z druhého odseku ukážky prídavné meno, ktoré vzniklo skladaním.', answer: ['osemdesiatjedenročný'],
  explain: 'Zložené slovo má aspoň dva slovné základy. <b>Osemdesiatjedenročný</b> vzniklo z číslovky osemdesiatjeden a slova rok.' },
{ type: 'text', topic: 'tvary', ctx: 'b', q: `Doplň do vety prídavné meno jednoduchý v 2. stupni.<blockquote>Tohtoročné pravidlá sú ešte ${gap} ako vlaňajšie.</blockquote>`, answer: ['jednoduchšie'],
  explain: 'Druhý stupeň tvoríme príponou -ší alebo -ejší: jednoduchý – jednoduchší. Pri množnom čísle (pravidlá) použijeme tvar <b>jednoduchšie</b>.' },
{ type: 'choice', topic: 'literatura', ctx: 'b', q: 'Ukážka 2 je', options: ['pracovný návod.', 'životopis.', 'rozprávka.', 'novinový článok.'], answer: 3,
  explain: 'Text prináša zaujímavosť zo života obce, uvádza fakty, čísla aj výrok účastníčky. To sú znaky <b>novinového článku</b>.',
  why: ['návod by uvádzal presné kroky opravy.', 'životopis by opisoval život jedného človeka.', 'chýbajú nadprirodzené postavy a boj dobra so zlom.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'c', q: 'Z ukážky vyplýva, že Oliver', options: ['linkou číslo trinásť cestuje pravidelne.', 'nastúpil do autobusu po hádke s otcom.', 'cestoval so svojou starou mamou.', 'mal s otcom dohodnuté stretnutie na stanici.'], answer: 1,
  explain: 'Oliver si v duchu prehráva ráno: hádku s otcom, buchnutie dverami a prvý autobus, ktorý prišiel.',
  why: ['ani sa nepozrel, kam autobus ide.', , 'pani s košíkom nepoznal.', 'o takej dohode sa v texte nehovorí.'] },
{ type: 'choice', topic: 'citanie', ctx: 'c', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Oliver nebol jediným cestujúcim.', 'Oliver ľutuje, čo sa ráno stalo.', 'Šofér na Olivera nahnevane kričí.', 'Oliver poslal otcovi správu.'], answer: 2,
  explain: 'Šofér má unavené, láskavé oči a hovorí pokojne. Hnev v texte nie je.',
  why: ['sedela tam aj stará pani.', 'dal by všetko za otcovo „raňajky sú na stole“.', , 'napísal mu štyri slová a stlačil odoslať.'] },
{ type: 'choice', topic: 'citanie', ctx: 'c', q: 'Ako treba rozumieť vete: „Na tejto linke sa vracia iba ten, kto vie prečo“?', options: ['Späť môže ísť iba ten, kto má cestovný lístok.', 'Šofér nepozná cestu späť.', 'Autobus premáva iba jedným smerom.', 'Vrátiť sa môže ten, kto pochopil, čo je preňho dôležité.'], answer: 3,
  explain: 'Autobus sa pohne až vtedy, keď si Oliver uvedomí svoju chybu a napíše otcovi. Veta má prenesený význam.',
  why: ['lístok sa v texte nespomína.', 'nič také z textu nevyplýva.', 'autobus sa na konci znova pohne.', ,] },
{ type: 'choice', topic: 'literatura', ctx: 'c', q: 'Ktorý umelecký prostriedok je vo vete „Hlas sa mu triasol ako list na osike“?', options: ['prirovnanie', 'personifikácia', 'zdrobnenina', 'epiteton'], answer: 0,
  explain: 'Triasť sa <b>ako</b> list: jedna vec sa pripodobňuje k druhej pomocou slova ako. To je prirovnanie.',
  why: [, 'personifikácia dáva ľudské vlastnosti neživým veciam.', 'zdrobnenina by bola napríklad lístoček.', 'epiteton je básnický prívlastok, napríklad zlatý hlas.'] },
{ type: 'choice', topic: 'tvary', ctx: 'c', q: 'Oliver sa chce slušne spýtať starej panej na cestu. V ktorej možnosti použil vykanie správne?', options: ['Bola by ste taká láskavá a poradila mi?', 'Boli by ste taký láskavý a poradili mi?', 'Bola by ste taká láskavá a poradili mi?', 'Boli by ste taká láskavá a poradili mi?'], answer: 3,
  explain: 'Pri vykaní je sloveso vždy v množnom čísle: <b>boli by ste, poradili</b>. Prídavné meno zostáva v jednotnom čísle a riadi sa rodom osoby: <b>láskavá</b>.',
  why: ['slovesá bola, poradila majú byť v množnom čísle.', 'láskavý je mužský rod.', 'sloveso bola má byť v množnom čísle.', ,] },
{ type: 'text', topic: 'pravopis', ctx: 'c', q: 'Vypíš z nasledujúcej vety slovo, v ktorom slabiku tvorí spoluhláska.<blockquote>Dnu vkĺzol chlad a vôňa mokrého machu.</blockquote>', answer: ['vkĺzol'],
  explain: 'Slovo rozdelíme na slabiky: <b>vkĺ-zol</b>. V prvej slabike nie je samohláska, tvorí ju dlhé ĺ. Slabikotvorné sú spoluhlásky l, ĺ, r, ŕ.' },
{ type: 'text', topic: 'pravopis', ctx: 'c', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Oliver sa zam__slel. Z lesa sa ozval sov__ hlas a medzi v__sokými stromami preletel tieň.</blockquote>', words: ['zamyslel', 'soví', 'vysokými'],
  explain: '<b>zamyslel</b> – príbuzné so slovom myslieť, vybrané slovo. <b>soví</b> – prídavné meno podľa vzoru páví. <b>vysokými</b> – vysoký je vybrané slovo.' },
{ type: 'choice', topic: 'skladba', q: 'Ktorá veta má správne napísané čiarky?', options: ['Bratislava, hlavné mesto Slovenska leží na Dunaji.', 'Bratislava hlavné mesto Slovenska, leží na Dunaji.', 'Bratislava, hlavné mesto Slovenska, leží na Dunaji.', 'Bratislava hlavné mesto Slovenska leží na Dunaji.'], answer: 2,
  explain: 'Spojenie „hlavné mesto Slovenska“ je prístavok, bližšie vysvetľuje slovo Bratislava. Prístavok oddeľujeme čiarkou <b>z oboch strán</b>.' },
{ type: 'choice', topic: 'literatura', q: 'Urči žáner, z ktorého pochádza nasledujúci text.<blockquote>Rytier z hradu nad riekou porušil sľub a skala sa pod ním rozostúpila. Odvtedy sa tomu miestu hovorí Rytierova skala a ľudia pod ňou za búrky počujú dupot koní.</blockquote>', options: ['bájka', 'povesť', 'hádanka', 'životopis'], answer: 1,
  explain: '<b>Povesť</b> sa viaže na konkrétne miesto alebo osobu a vysvetľuje napríklad vznik názvu. Pravdivý základ sa v nej mieša s vymysleným.',
  why: ['v bájke vystupujú zvieratá s ľudskými vlastnosťami a príbeh má ponaučenie.', , 'hádanka sa pýta a čaká odpoveď.', 'životopis uvádza overené údaje o živote.'] },
{ type: 'text', topic: 'pravopis', q: `Doplň do vety prídavné meno utvorené od názvu krajiny Grécko.<blockquote>Na obed sme si objednali ${gap} šalát.</blockquote>`, answer: ['grécky'],
  explain: 'Od slova Grécko utvoríme prídavné meno <b>grécky</b>. Píšeme ho s malým písmenom a na konci s krátkym y, lebo predchádzajúca slabika je dlhá (rytmický zákon).' },
{ type: 'text', topic: 'slova', q: 'Napíš zložené podstatné meno, ktoré pomenúva prístroj na meranie teploty. Použi slovo domáceho pôvodu.', answer: ['teplomer'],
  explain: 'Slová teplo a merať spojíme samohláskou o: <b>teplomer</b>.' },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete je vyznačené slovo zhodným prívlastkom?', options: ['Kniha <mark>otca</mark> leží na stole.', 'Náš dom je <mark>vysoký</mark>.', '<mark>Starý</mark> hodinár mlčal.', 'Cyril kráčal <mark>pomaly</mark>.'], answer: 2,
  explain: 'Zhodný prívlastok rozvíja podstatné meno a zhoduje sa s ním v rode, čísle a páde: <b>starý hodinár</b>, starého hodinára, starému hodinárovi.',
  why: ['nezhodný prívlastok: kniha otca, knihy otca, knihou otca. Slovo otca sa nemení.', 'je súčasťou prísudku (je vysoký).', , 'príslovkové určenie spôsobu (ako kráčal?).'] },
{ type: 'choice', topic: 'literatura', ctx: 'd', q: 'Aký rým je v druhej strofe básne?', options: ['združený (aabb)', 'striedavý (abab)', 'obkročný (abba)', 'verše sa nerýmujú'], answer: 1,
  explain: 'Rýmuje sa 1. verš s 3. (zlatý – šaty) a 2. verš so 4. (záhrad – kamarát). Rýmy sa striedajú, preto je to <b>striedavý rým</b>.' },
{ type: 'text', topic: 'literatura', ctx: 'd', q: 'Vypíš z básne dvojslovné pomenovanie, ktorým autor metaforicky nazval slnko.', answer: ['poštár zlatý', 'zlatý poštár'],
  explain: 'Slnko „roznáša listy“ od dažďa, preto ho báseň nazýva <b>poštár zlatý</b>. Metafora prenáša pomenovanie na základe podobnosti.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety slovo dievča v správnom tvare.<blockquote>V našej triede je pätnásť ${gap}.</blockquote>`, answer: ['dievčat', 'dievčeniec'],
  explain: 'Po číslovke pätnásť nasleduje genitív množného čísla: pätnásť <b>dievčat</b>. Správny je aj tvar dievčeniec.' },
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete je vyznačené slovo predložkou?', options: ['Kráčali sme <mark>okolo</mark> jazera.', 'Zvedavo sa obzeral <mark>okolo</mark>.', '<mark>Hore</mark> fúkal silný vietor.', 'Moji spolužiaci sedeli <mark>vpredu</mark>.'], answer: 0,
  explain: 'Predložka stojí pred podstatným menom a určuje jeho pád: <b>okolo</b> (koho? čoho?) jazera. V ostatných vetách slová samy odpovedajú na otázku kde, sú to príslovky.' }
] };
