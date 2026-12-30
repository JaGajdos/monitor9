import { table } from '../js/figs.js';
const gap = '<span class="gap">________</span>';
export const sjl3 = { id: 'sjl3', contexts: {
  a: { title: 'Ukážka 1: Školská knižnica v číslach', html: `<h3>Školská knižnica v číslach</h3>
<p>Za minulý školský rok si žiaci našej školy požičali 1 640 kníh, o 240 viac ako rok predtým. Najvyťaženejší bol december, keď knižnica vyhlásila výzvu Kniha namiesto perníka. Najmenej návštevníkov prišlo v júni.</p>
${table(['Druh knihy', 'Počet výpožičiek'], [['fantasy', 520], ['komiksy', 430], ['dobrodružné knihy', 310], ['detektívky', 210], ['náučné knihy', 130], ['poézia', 40]])}
<p>Novinkou je požičiavanie naslepo. Kniha je zabalená v papieri a na obale sú iba tri slová, ktoré ju vystihujú. Túto možnosť využilo 96 čitateľov a len štyria vrátili knihu neprečítanú.</p>
<p>Knižnicu vedie pani Soňa Krátka a pri výpožičkách jej pomáhajú deviataci. Od septembra bude otvorená aj v utorok popoludní.</p>` },
  b: { title: 'Ukážka 2: Ostrov, kde sa rozpráva pískaním', html: `<h3>Ostrov, kde sa rozpráva pískaním</h3>
<p>Na Gomere, jednom z menších Kanárskych ostrovov, vás môže zaskočiť zvláštny rozhovor. Z jedného svahu rokliny sa ozve prenikavé zapískanie, z druhého príde odpoveď. Nie sú to vtáky. Miestni si práve dohodli, kto prinesie na večeru chlieb.</p>
<p>Pískaný jazyk silbo vznikol z praktickej potreby. Ostrov je rozbrázdený hlbokými roklinami a cesta na susedný svah mohla trvať aj niekoľko hodín. Hlas sa v takej krajine stratí, zato pískanie doletí aj na vzdialenosť niekoľkých kilometrov. Silbo pritom nie je tajný kód ani zoznam signálov. Nahrádza hlásky španielčiny tónmi rôznej výšky a dĺžky, takže sa ním dá povedať prakticky čokoľvek.</p>
<p>S príchodom ciest a telefónov sa silbo takmer vytratilo. Starší ľudia ho prestávali používať a mladí ho považovali za prežitok. Zachránila ho škola. Od roku 1999 sa ho na Gomere povinne učia deti a o desať rokov neskôr ho organizácia UNESCO zapísala do zoznamu nehmotného kultúrneho dedičstva.</p>` },
  c: { title: 'Ukážka 3: Hodina na predaj', html: `<h3>Hodina na predaj</h3>
<p><i>Hodinárska dielňa. Na stenách visia desiatky hodín, každé ukazujú iný čas. Vojde LEO, je zadýchaný.</i></p>
<p>LEO: Dobrý deň! Potrebujem kúpiť hodinu.</p>
<p>MAJSTERKA <i>(nezdvihne hlavu od práce)</i>: Hodiny. Hovorí sa hodiny.</p>
<p>LEO: Nie, hodinu. Jednu. Zajtra píšem skúšky a chýba mi presne hodina na učenie.</p>
<p>MAJSTERKA: Aha. A čo ponúkaš?</p>
<p>LEO <i>(vysype na stôl mince)</i>: Dvadsať eur. A štyridsať centov.</p>
<p>MAJSTERKA <i>(prvý raz sa usmeje a posunie mince späť)</i>: Čas sa za peniaze nekupuje. Vymieňa sa. Čo si dnes robil od tretej do štvrtej?</p>
<p>LEO <i>(zaváha)</i>: Pozeral som videá o tom, ako si lepšie zorganizovať čas.</p>
<p><i>Všetky hodiny na stenách sa rozozvučia, akoby sa smiali.</i></p>
<p>MAJSTERKA: Vidíš, tu ju máš. <i>(Podá mu škatuľku.)</i> Len ju zajtra znova nestrať.</p>
<p>LEO <i>(otvorí škatuľku)</i>: Ale veď je prázdna!</p>
<p>MAJSTERKA: To je na čase to najlepšie. Naplníš ju, čím chceš.</p>
<p><i>Svetlo zhasne. Počuť už len tikanie.</i></p>` },
  d: { title: 'Báseň: November', html: `<h3>November</h3><p class="poem">November má kabát z hmly,
v každom vrecku mokré lístie.
Vtáky mu už odleteli,
na jar vrátia sa mu iste.</p>` }
}, questions: [
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Ktoré tvrdenie vyplýva z ukážky?', options: ['Predminulý školský rok si žiaci požičali 1 400 kníh.', 'V júni bola knižnica zatvorená.', 'Knihy naslepo si požičiavali iba deviataci.', 'Knižnica je dnes otvorená aj v utorok popoludní.'], answer: 0,
  explain: 'Minulý rok to bolo 1 640 kníh, o 240 viac ako rok predtým: 1 640 − 240 = <b>1 400</b>.',
  why: [, 'v júni prišlo iba najmenej návštevníkov.', 'deviataci pomáhajú pri výpožičkách, naslepo si mohol požičať ktokoľvek.', 'v utorok bude otvorená až od septembra.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Ktoré tvrdenie zodpovedá tabuľke?', options: ['Fantasy tvorila viac ako polovicu výpožičiek.', 'Detektívky sa požičiavali častejšie ako dobrodružné knihy.', 'Komiksov si žiaci požičali viac ako dobrodružných kníh a poézie spolu.', 'Najmenej sa požičiavali náučné knihy.'], answer: 2,
  explain: 'Dobrodružné knihy a poézia majú spolu 310 + 40 = 350 výpožičiek, komiksy 430.',
  why: ['polovica z 1 640 je 820, fantasy má 520.', '210 je menej ako 310.', , 'najmenej sa požičiavala poézia.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'V čom spočíva „požičiavanie naslepo“?', options: ['Knihy sú vytlačené slepeckým písmom.', 'Čitateľ vopred nevie, ktorú knihu si požičal.', 'Knihu vyberie pani knihovníčka podľa známok.', 'Čitateľ si knihu môže nechať.'], answer: 1,
  explain: 'Kniha je zabalená a na obale sú iba tri slová. Čitateľ teda <b>nevidí jej názov ani autora</b>.' },
{ type: 'choice', topic: 'literatura', ctx: 'a', q: 'Ktorá trojica slov by sa najviac hodila na obal detektívky?', options: ['drak – meč – kúzlo', 'verš – rým – nálada', 'planéta – hviezda – ďalekohľad', 'stopa – alibi – páchateľ'], answer: 3,
  explain: 'V <b>detektívke</b> sa vyšetruje zločin: hľadajú sa stopy, overuje sa alibi a odhalí sa páchateľ.',
  why: ['to sa hodí na fantasy.', 'to sa hodí na poéziu.', 'to sa hodí na náučnú knihu o vesmíre.', ,] },
{ type: 'choice', topic: 'tvary', ctx: 'a', q: 'V ktorej možnosti je 3. stupeň prídavného mena utvorený správne?', options: ['najkrajšejší', 'najvyšší', 'najľahkejší', 'najdobrejší'], answer: 1,
  explain: 'Vysoký – vyšší – <b>najvyšší</b>.',
  why: ['správne je najkrajší.', , 'správne je najľahší.', 'dobrý sa stupňuje nepravidelne: lepší, najlepší.'] },
{ type: 'text', topic: 'pravopis', ctx: 'a', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>Túto možnosť využilo 96 čitateľov.</blockquote>', answer: ['deväťdesiatšesť'],
  explain: 'Číslovku píšeme jedným slovom: <b>deväťdesiatšesť</b>. Pozor na ä a ť v slove deväť a na ť v slove šesť.' },
{ type: 'text', topic: 'slova', ctx: 'a', q: 'Vypíš z časti o požičiavaní naslepo slovo s predponou ne-.', answer: ['neprečítanú', 'neprečítaná'],
  explain: 'Štyria vrátili knihu <b>neprečítanú</b>. Predpona ne- mení význam na opačný: prečítaná – neprečítaná.' },
{ type: 'choice', topic: 'citanie', ctx: 'b', q: 'Ktoré tvrdenie je podľa ukážky pravdivé?', options: ['Silbo nemá so španielčinou nič spoločné.', 'Silbom sa dá vyjadriť iba niekoľko signálov.', 'UNESCO zapísalo silbo do zoznamu v roku 2009.', 'Silbo dnes ovládajú iba starí ľudia.'], answer: 2,
  explain: 'Od roku 1999 sa silbo učí v školách a o desať rokov neskôr, teda v roku <b>2009</b>, ho zapísalo UNESCO.',
  why: ['nahrádza hlásky španielčiny.', 'dá sa ním povedať prakticky čokoľvek.', , 'povinne sa ho učia deti.'] },
{ type: 'choice', topic: 'citanie', ctx: 'b', q: 'Čo bolo hlavným dôvodom vzniku pískaného jazyka?', options: ['snaha utajiť rozhovory pred cudzincami', 'krajina, v ktorej sa ťažko prekonávali vzdialenosti', 'napodobňovanie vtáčieho spevu', 'nedostatok škôl na ostrove'], answer: 1,
  explain: 'Ostrov rozdeľujú hlboké rokliny, cesta na susedný svah trvala hodiny a hlas by sa stratil. Pískanie doletelo ďaleko.',
  why: ['text hovorí, že to nie je tajný kód.', , 'vtáky sa spomínajú iba v súvislosti s tým, ako rozhovor znie.', 'to sa v texte nepíše.'] },
{ type: 'choice', topic: 'slova', ctx: 'b', q: 'Čo znamená slovo „prežitok“ v poslednom odseku?', options: ['silný zážitok', 'spôsob obživy', 'vzácna pamiatka', 'zastaraná vec'], answer: 3,
  explain: '<b>Prežitok</b> je niečo zastarané, čo sa do súčasnosti nehodí. Mladí preto silbo nechceli používať.',
  why: ['podobne znie zážitok, má však iný význam.', 'to je živobytie.', 'mladí si silbo vtedy nevážili.', ,] },
{ type: 'choice', topic: 'pravopis', ctx: 'b', q: 'V ktorej možnosti sú vo vnútri vety správne napísané oba výrazy?', options: ['Kanárske ostrovy, španielsky jazyk', 'Kanárske Ostrovy, španielsky jazyk', 'kanárske ostrovy, Španielsky jazyk', 'Kanárske ostrovy, Španielsky jazyk'], answer: 0,
  explain: 'Vo viacslovnom zemepisnom názve píšeme veľké písmeno na začiatku: <b>Kanárske ostrovy</b>. Slovo ostrovy je všeobecné, preto je malé. Prídavné meno <b>španielsky</b> nie je vlastným menom.' },
{ type: 'text', topic: 'slova', ctx: 'b', q: 'Vypíš z prvého odseku ukážky podstatné meno utvorené od slovesa príponou -nie.', answer: ['zapískanie'],
  explain: 'Od slovesa zapískať je utvorené podstatné meno <b>zapískanie</b>. Je stredného rodu, vzor vysvedčenie.' },
{ type: 'text', topic: 'skladba', ctx: 'b', q: 'Vypíš z nasledujúcej vety podmet bez prívlastku (jedno slovo).<blockquote>Pred zánikom ho zachránila miestna škola.</blockquote>', answer: ['škola'],
  explain: 'Kto? Čo ho zachránila? <b>Škola</b>. Podmet je v nominatíve a nemusí stáť na začiatku vety. Slovo miestna je jeho prívlastok, ho je predmet.' },
{ type: 'choice', topic: 'literatura', ctx: 'b', q: 'Čo je hlavným cieľom ukážky 2?', options: ['pobaviť čitateľa vymysleným príbehom', 'informovať o zaujímavom jave', 'presvedčiť čitateľa, aby si kúpil zájazd', 'naučiť čitateľa pískať krok za krokom'], answer: 1,
  explain: 'Text uvádza fakty: kde sa silbo používa, ako vzniklo a ako ho zachránili. Je to vecný text, ktorý <b>informuje</b>.' },
{ type: 'choice', topic: 'literatura', ctx: 'c', q: 'Ku ktorému literárnemu druhu patrí ukážka 3?', options: ['k lyrike', 'k epike', 'k dráme', 'k publicistike'], answer: 2,
  explain: 'Text je určený na javisko. Tvoria ho repliky postáv a poznámky pre hercov, chýba rozprávač. To sú znaky <b>drámy</b>.',
  why: ['lyrika vyjadruje pocity, nemá dej.', 'v epike dej rozpráva rozprávač.', , 'publicistika sú novinové texty, nie literárny druh.'] },
{ type: 'choice', topic: 'literatura', ctx: 'c', q: 'Na čo slúžia texty písané šikmým písmom?', options: ['Hovoria hercom a režisérovi, ako má scéna vyzerať.', 'Sú to repliky, ktoré hovoria postavy nahlas.', 'Vysvetľujú význam cudzích slov.', 'Prezrádzajú, ako sa hra skončí.'], answer: 0,
  explain: 'Sú to <b>scénické poznámky</b>. Opisujú prostredie, pohyb a výraz postáv. Na javisku ich nikto nehovorí.' },
{ type: 'choice', topic: 'citanie', ctx: 'c', q: 'Prečo majsterka dala Leovi prázdnu škatuľku?', options: ['Chcela ho oklamať a zarobiť na ňom.', 'Zabudla do nej vložiť hodiny.', 'Chcela, aby odišiel a nerušil ju.', 'Ukázala mu, že sám rozhoduje, ako využije svoj čas.'], answer: 3,
  explain: 'Kľúčová je veta: „Naplníš ju, čím chceš.“ Prázdna škatuľka znázorňuje <b>voľný čas</b>, ktorého náplň si vyberá každý sám.',
  why: ['mince mu vrátila.', 'na otázku o prázdnej škatuľke mala pripravenú odpoveď.', 'venuje sa mu a radí mu.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'c', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Leo sa obáva, že sa nestihne naučiť.', 'Majsterka si Leove peniaze nechala.', 'Leo popoludní stratil hodinu pri videách.', 'Dej sa odohráva v dielni.'], answer: 1,
  explain: 'Majsterka posunula mince späť a povedala, že čas sa za peniaze nekupuje.',
  why: ['chýba mu hodina na učenie.', , 'od tretej do štvrtej pozeral videá.', 'uvádza to prvá scénická poznámka.'] },
{ type: 'choice', topic: 'literatura', ctx: 'c', q: 'V čom je Leova odpoveď o videách komická?', options: ['Premárnil čas radami, ako čas nepremárniť.', 'Nevie, koľko je hodín.', 'Klame, lebo videá nepozeral.', 'Nerozumie otázke majsterky.'], answer: 0,
  explain: 'Leo robil presný opak toho, čo sa z videí učil. Na takomto protiklade je založená <b>irónia</b> situácie.' },
{ type: 'text', topic: 'tvary', ctx: 'c', q: `Doplň sloveso vymeniť v rozkazovacom spôsobe v 2. osobe množného čísla.<blockquote>Majsterka sa obrátila k divákom: „${gap} hodinu vysedávania za hodinu pohybu!“</blockquote>`, answer: ['vymeňte'],
  explain: 'Ty vymeň, vy <b>vymeňte</b>. Mäkčeň na ň zostáva aj pred príponou -te.' },
{ type: 'text', topic: 'pravopis', ctx: 'c', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Leo si um__l tvár studenou vodou, vypol hlučn__ telefón a až do večera sa uč__l.</blockquote>', words: ['umyl', 'hlučný', 'učil'],
  explain: '<b>umyl</b> – od vybraného slova umývať, myť. <b>hlučný</b> – prídavné meno podľa vzoru pekný. <b>učil</b> – po mäkkej spoluhláske č píšeme i.' },
{ type: 'choice', topic: 'skladba', q: 'Ktorá veta má správne napísané čiarky?', options: ['Myslím že máš Peter, pravdu.', 'Myslím, že máš Peter pravdu.', 'Myslím, že máš, Peter, pravdu.', 'Myslím že máš, Peter, pravdu.'], answer: 2,
  explain: 'Prvá čiarka oddeľuje vedľajšiu vetu so spojkou že. Oslovenie <b>Peter</b> stojí uprostred vety, preto ho oddeľujeme čiarkou z oboch strán.' },
{ type: 'choice', topic: 'literatura', q: 'V ktorej možnosti je príslovie?', options: ['Mám zuby, a nehryziem. Čo som?', 'Eniki, beniki, kliki, bé.', 'Kto druhému jamu kope, sám do nej spadne.', 'Kde bolo, tam bolo, žil raz jeden kráľ.'], answer: 2,
  explain: '<b>Príslovie</b> je krátka ustálená veta, ktorá obsahuje ponaučenie. Tu nás varuje pred škodením iným.',
  why: ['hádanka (hrebeň).', 'vyčítanka.', , 'typický začiatok rozprávky.'] },
{ type: 'text', topic: 'pravopis', q: `Doplň do vety prídavné meno utvorené od názvu krajiny Švajčiarsko.<blockquote>Dedko zdedil presné ${gap} hodinky.</blockquote>`, answer: ['švajčiarske'],
  explain: 'Od slova Švajčiarsko je prídavné meno švajčiarsky, v množnom čísle <b>švajčiarske</b> hodinky. Píšeme ho s malým písmenom.' },
{ type: 'text', topic: 'slova', q: `Nahraď vyznačené slová jedným zloženým prídavným menom.<blockquote>dievčatko, ktoré má <mark>modré oči</mark> = ${gap} dievčatko</blockquote>`, answer: ['modrooké'],
  explain: 'Slová modrý a oko spojíme samohláskou o: modr-o-oký. Dievčatko je stredného rodu, preto <b>modrooké</b>. Obe o zostávajú.' },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete je vyznačené slovo predmetom?', options: ['<mark>Vietor</mark> silno fúkal.', 'Večer čítam <mark>knihu</mark>.', 'Prišiel <mark>neskoro</mark>.', 'Kúpili <mark>nové</mark> auto.'], answer: 1,
  explain: 'Predmet dopĺňa sloveso a pýtame sa naň pádovou otázkou: čítam (koho? čo?) <b>knihu</b>.',
  why: ['podmet (kto? čo?).', , 'príslovkové určenie času (kedy?).', 'zhodný prívlastok (aké auto?).'] },
{ type: 'choice', topic: 'literatura', ctx: 'd', q: 'Čo vyjadruje verš „November má kabát z hmly“?', options: ['V novembri krajinu zahaľuje hmla.', 'V novembri si treba kúpiť kabát.', 'November je najchladnejší mesiac.', 'V novembri sa hmla stráca.'], answer: 0,
  explain: 'Básnik si november predstavuje ako osobu. Hmla obklopuje krajinu tak, ako kabát zakrýva človeka.' },
{ type: 'text', topic: 'tvary', ctx: 'd', q: 'Vypíš z básne hromadné podstatné meno.', answer: ['lístie'],
  explain: 'Hromadné podstatné meno pomenúva v jednotnom čísle väčší počet vecí ako celok: <b>lístie</b> = veľa listov.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety slovo priateľ v správnom tvare.<blockquote>Na výlet som išiel s dvoma ${gap}.</blockquote>`, answer: ['priateľmi'],
  explain: 'S kým? S čím? To je inštrumentál množného čísla: s dvoma <b>priateľmi</b>. Mäkčeň na ľ zostáva.' },
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete je vyznačené slovo zámenom?', options: ['Celé <mark>dva</mark> dni pršalo.', '<mark>Včera</mark> sme boli v kine.', 'Zavolal som, <mark>ale</mark> bolo ticho.', 'Na otázku neodpovedal <mark>nikto</mark>.'], answer: 3,
  explain: '<b>Nikto</b> zastupuje podstatné meno (žiadny človek), je to zámeno.',
  why: ['číslovka.', 'príslovka.', 'spojka.', ,] }
] };
