import { table, bars } from '../js/figs.js';
const gap = '<span class="gap">________</span>';
// Banka úloh 3. Nové úlohy pridávaj na koniec, poradie určuje ich id. Pravidlá pre kľúče ukážok sú v sjlb.js.
export const sjld = { id: 'sjld', contexts: {
  a1: { title: 'Ukážka 1: Mosty zo špagiet', html: `<h3>Mosty zo špagiet</h3>
<p>Základná škola na Lipovej ulici pozýva žiakov 7. až 9. ročníka na siedmy ročník súťaže Mosty zo špagiet. Úlohou je postaviť čo najpevnejší most iba zo surových špagiet a lepidla. Súťaží sa vo dvojiciach 14. apríla v telocvični, stavať sa začína o 9.00.</p>
<p>Most musí preklenúť medzeru širokú 50 cm a nesmie vážiť viac ako 400 gramov. Na stavbu majú dvojice tri hodiny, potom lepidlo dve hodiny schne. Od 14.00 porota mosty zaťažuje. Závažia pridáva na stred mosta dovtedy, kým nepraskne. Vyhráva dvojica, ktorej most unesie najviac.</p>
<p><b>Minulý ročník:</b></p>
${table(['Dvojica', 'Hmotnosť mosta (g)', 'Nosnosť (kg)'], [['Ema a Filip', 380, 21], ['Nina a Oto', 290, 24], ['Adam a Lea', 410, 30], ['Sára a Ján', 350, 18]])}
<p>Adam a Lea vlani postavili najodolnejší most, porota ich však musela vyradiť. Prihlášky treba odovzdať do 31. marca pani učiteľke Kováčovej. Špagety aj lepidlo dostanú súťažiaci zadarmo, vlastné lepidlo je zakázané.</p>` },
  a2: { title: 'Ukážka 1: Poklad v zásuvke', html: `<h3>Poklad v zásuvke</h3>
<p>Žiaci deviatej A zisťovali, koľko nepoužívaných mobilov leží doma v zásuvkách. Oslovili 80 domácností v okolí školy. Iba osem z nich nemalo doma ani jeden starý prístroj.</p>
${bars(['0', '1', '2', '3', '4 a viac'], [8, 20, 28, 16, 8], { title: 'Počet domácností podľa počtu mobilov', max: 40, step: 10 })}
<p>„Starý telefón nie je odpad, ale surovina,“ vysvetľuje učiteľka chémie Zuzana Riečna. V prístroji sa nachádza meď, striebro aj nepatrné množstvo zlata. Keď skončí v obyčajnom koši, vzácne kovy sa stratia a jedovaté látky môžu znečistiť pôdu.</p>
<p>Ľudia najčastejšie hovorili, že si prístroj nechávajú pre istotu, keby sa nový pokazil. Niektorí sa báli, že sa niekto dostane k ich fotografiám. Žiaci preto pripravili leták o tom, ako údaje z telefónu vymazať, a pri vrátnici umiestnili zberný box. Za mesiac sa v ňom nazbieralo 63 mobilov.</p>` },
  b1: { title: 'Ukážka 2: Kamene, ktoré cestujú', html: `<h3>Kamene, ktoré cestujú</h3>
<p>V americkom Údolí smrti leží vyschnuté jazero s hladkým dnom. Sú na ňom roztrúsené kamene a za mnohými sa tiahne dlhá ryha, akoby ich niekto vliekol. Niektoré vážia vyše sto kilogramov. V okolí pritom niet stôp ľudí ani zvierat a pohyb kameňov dlho nikto nevidel.</p>
<p>Záhada lákala zvedavcov desiatky rokov. Jedni hovorili o silnom magnetickom poli, druhí o mimozemšťanoch. Vedci tušili, že za tým bude počasie, no chýbal im dôkaz. Preto na dno jazera umiestnili meteorologickú stanicu a vlastné kamene, do ktorých zabudovali prijímače GPS.</p>
<p>Odpoveď prišla v decembri 2013. Na dne jazera stála plytká voda, ktorá v noci zamrzla. Keď cez deň vyšlo slnko, tenký ľad popraskal na veľké kryhy. Slabý vietor ich tlačil vpred a kryhy posúvali kamene po klzkom blate. Šli tak pomaly, že z diaľky by si to človek ani nevšimol.</p>` },
  b2: { title: 'Ukážka 2: Nemám čas', html: `<h3>Nemám čas</h3>
<p>„Nemám čas.“ Túto vetu hovorím tak často, že by som si ju mohla dať vytlačiť na tričko. Nemám čas volať starkej, nemám čas na knihu, nemám čas na nič. Minulý týždeň som si však zo zvedavosti pozrela, koľko hodín denne strávim s telefónom. Štyri. To je polovica pracovného dňa môjho otca.</p>
<p>Kam sa tie hodiny podeli? Nepamätám si z nich takmer nič. Zato si presne pamätám popoludnie, keď vypadol prúd. S bratom sme hrali karty pri sviečke a smiali sa, až nás boleli bruchá. Trvalo to dve hodiny a mám ich v hlave dodnes.</p>
<p>Nechcem telefón vyhodiť do rieky. Píšem si v ňom s kamarátmi a učím sa s ním angličtinu. Myslím si však, že čas nie je niečo, čo máme alebo nemáme. Čas je niečo, čo si vyberáme. A tak som si na dnes vybrala starkú. Volala som jej hodinu. Na konci mi povedala: „Ďakujem, že si si našla čas.“</p>` },
  c1: { title: 'Ukážka 3: Z denníka nového žiaka', html: `<h3>Z denníka nového žiaka</h3>
<p><b>Pondelok.</b> Nová škola. Všetci sa poznajú, iba mňa nepozná nikto. Na obede som si sadol k oknu a tváril sa, že ma veľmi zaujíma parkovisko. Napočítal som sedemnásť áut.</p>
<p><b>Utorok.</b> Devätnásť áut. Dievča s červenými okuliarmi sa ma spýtalo, či je vedľa mňa voľné. Povedal som, že nie. Neviem prečo. Stolička vedľa mňa zostala prázdna a zízala na mňa celý obed.</p>
<p><b>Streda.</b> Pršalo. Moja nálada mala rovnakú farbu ako obloha. Mama sa ma večer spýtala, ako bolo. „Dobre,“ povedal som. Je to najkratšia lož, akú poznám.</p>
<p><b>Štvrtok.</b> Dievča s červenými okuliarmi sedelo pri okne skôr ako ja. „Dnes je ich dvadsaťjeden,“ povedalo a ukázalo na parkovisko. „V utorok som videla, ako pri tom pohybuješ perami. Ja zvyknem počítať okná.“ Sadol som si. Volá sa Tamara. Autá sme prestali počítať niekde pri dvanástom.</p>
<p><b>Piatok.</b> Mama sa ma spýtala, ako bolo. Rozprával som jej to celú večeru.</p>` },
  c2: { title: 'Ukážka 3: Jabloň pána Krajčíra', html: `<h3>Jabloň pána Krajčíra</h3>
<p>Keď v záhrade pána Krajčíra zaškrípala bránka, Riško zamrzol na konári. Vo vrecku mal štyri jablká a v hrdle balvan.</p>
<p>„Ktoré si si vybral?“ ozvalo sa zdola.</p>
<p>„Červené,“ zašepkal Riško.</p>
<p>„To je chyba. Červené sú krásne, ale kyslé ako pondelkové ráno. Najsladšie sú tie škaredé vzadu, čo majú fľaky.“ Starý pán sa oprel o palicu. „Ja už na rebrík nevyleziem. Tri roky mi hnijú na strome.“</p>
<p>Riško nevedel, či má ujsť, alebo sa ospravedlniť. Nakoniec natiahol ruku a odtrhol jedno fľakaté. Potom druhé. Keď zliezol, v tráve stál plný kôš a na lavičke dva hrnčeky čaju.</p>
<p>„Zlodej by mi zobral štyri jablká,“ povedal pán Krajčír. „Ty si mi ich priniesol štyridsať.“</p>
<p>Na druhý deň prišiel Riško zase. Cez bránku.</p>` },
  d1: { title: 'Báseň: Po daždi', html: `<h3>Po daždi</h3><p class="poem">Na ulici ustal dážď,
lampy otvorili oči.
Kaluž, čierna ako plášť,
mesiac v sebe ticho točí.

Posledný autobus zíva,
domov vezie prázdne miesta.
Iba vietor ešte spieva
uspávanku pre kus mesta.</p>` },
  d2: { title: 'Báseň: Škola v lete', html: `<h3>Škola v lete</h3><p class="poem">V triede spia už lavice,
tabuľa je celkom čistá.
Slnko hreje ulice,
krieda nové slová chystá.

Zvonec mlčí ako ryba,
prázdna chodba verne čaká.
Komu škola v lete chýba?
Stenám chýba vrava žiaka.</p>` }
}, questions: [
/* ---- a1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Prečo musela porota vlani vyradiť Adama a Leu?', options: ['Použili vlastné lepidlo.', 'Ich most uniesol najmenej.', 'Ich most bol príliš ťažký.', 'Odovzdali prihlášku po termíne.'], answer: 2,
  explain: 'Most smie vážiť najviac 400 gramov. V tabuľke má ich most 410 gramov, teda <b>viac, ako dovoľujú pravidlá</b>.',
  why: ['to sa o nich v ukážke nepíše.', 'uniesol naopak najviac, 30 kg.', , 'o neskorej prihláške ukážka nehovorí.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Ktorá dvojica vlani zvíťazila?', options: ['Nina a Oto', 'Ema a Filip', 'Adam a Lea', 'Sára a Ján'], answer: 0,
  explain: 'Rozhoduje nosnosť. Najviac uniesol most Adama a Ley, ale tí boli vyradení. Zo zvyšných dvojíc má najvyššiu nosnosť most <b>Niny a Ota</b>, 24 kg.' },
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Tento rok sa súťaž koná siedmy raz.', 'Súťažiaci si majú priniesť vlastné lepidlo.', 'Lepidlo na mostoch schne od 12.00 do 14.00.', 'Prihlásiť sa možno aj v marci.'], answer: 1,
  explain: 'V poslednej vete sa píše opak: lepidlo dostanú zadarmo a <b>vlastné lepidlo je zakázané</b>.',
  why: ['ide o siedmy ročník, tvrdenie je teda správne.', , 'stavia sa od 9.00 tri hodiny, potom dve hodiny schne, tvrdenie je teda správne.', 'prihlášky sa odovzdávajú do 31. marca, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'slova', ctx: 'a1', q: 'Ktorým slovom možno nahradiť vyznačené slovo tak, aby sa význam nezmenil?<blockquote>Most musí <mark>preklenúť</mark> medzeru širokú 50 cm.</blockquote>', options: ['zaplniť', 'odmerať', 'zmenšiť', 'premostiť'], answer: 3,
  explain: 'Preklenúť medzeru znamená viesť ponad ňu z jednej strany na druhú, teda <b>premostiť</b> ju.' },
{ type: 'choice', topic: 'tvary', ctx: 'a1', q: 'V ktorom páde je vyznačené spojenie?<blockquote>Most stavajú iba zo <mark>surových špagiet</mark>.</blockquote>', options: ['v genitíve', 'v datíve', 'v akuzatíve', 'v lokáli'], answer: 0,
  explain: 'Opýtame sa celou otázkou s predložkou: z koho? z čoho? – zo surových špagiet. Je to <b>genitív</b>.' },
{ type: 'text', topic: 'pravopis', ctx: 'a1', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>Na súťaž sa prihlásilo <b>45</b> dvojíc.</blockquote>', answer: ['štyridsaťpäť'],
  explain: 'Zložené číslovky od 21 do 99 píšeme spolu, desiatky pred jednotkami: <b>štyridsaťpäť</b>. V strede slova zostáva mäkké ť.' },
{ type: 'text', topic: 'slova', ctx: 'a1', q: 'Vypíš z druhého odseku ukážky podstatné meno, ktoré pomenúva skupinu ľudí hodnotiacich súťaž.', answer: ['porota'],
  explain: 'V odseku sa píše, že od 14.00 <b>porota</b> mosty zaťažuje. Porota je skupina ľudí, ktorá v súťaži rozhoduje o výsledku.' },
/* ---- a2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Koľko opýtaných domácností má doma aspoň tri nepoužívané mobily?', options: ['8', '16', '24', '52'], answer: 2,
  explain: 'Aspoň tri znamená tri alebo viac. Sčítame posledné dva stĺpce: 16 + 8 = <b>24</b> domácností.',
  why: ['to sú iba domácnosti so štyrmi a viac mobilmi.', 'to sú iba domácnosti s presne tromi mobilmi.', , 'v tomto súčte sú aj domácnosti s dvomi mobilmi.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Prečo žiaci pripravili leták?', options: ['Chceli predávať staré telefóny.', 'Niektorí ľudia sa báli o svoje súkromné údaje.', 'Pani učiteľka im za to sľúbila známku.', 'Ľudia nevedeli, kde škola stojí.'], answer: 1,
  explain: 'Niektorí ľudia sa báli, že sa niekto dostane k ich fotografiám. Leták <b>preto</b> vysvetľuje, ako údaje z telefónu vymazať.' },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Čo chcela učiteľka povedať vetou „Starý telefón nie je odpad, ale surovina“?', options: ['Starý telefón treba vždy opraviť.', 'Staré telefóny sú kvalitnejšie ako nové.', 'Telefóny sa vyrábajú iba z odpadu.', 'Zo starého telefónu sa dajú získať užitočné látky.'], answer: 3,
  explain: 'Surovina je látka, z ktorej sa niečo vyrába. Učiteľka hneď vysvetľuje, že v prístroji je meď, striebro aj zlato, ktoré sa dajú <b>znova využiť</b>.' },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Ktorá informácia sa v ukážke <b>nenachádza</b>?', options: ['koľko gramov zlata obsahuje jeden mobil', 'čo môže spôsobiť telefón vyhodený do koša', 'kde stojí zberný box', 'koľko mobilov sa vyzbieralo'], answer: 0,
  explain: 'V ukážke sa píše iba o „nepatrnom množstve zlata“, <b>presný údaj v nej nie je</b>.',
  why: [, 'môže sa znečistiť pôda, píše sa to v druhom odseku.', 'box je pri vrátnici.', 'za mesiac to bolo 63 mobilov.'] },
{ type: 'choice', topic: 'skladba', ctx: 'a2', q: 'Ktorým vetným členom je vyznačené slovo?<blockquote>Pri vrátnici umiestnili <mark>zberný</mark> box.</blockquote>', options: ['podmetom', 'predmetom', 'prívlastkom', 'príslovkovým určením'], answer: 2,
  explain: 'Pýtame sa od podstatného mena: aký box? – <b>zberný</b>. Slovo, ktoré bližšie určuje podstatné meno, je prívlastok.',
  why: ['podmet je nevyjadrený (oni, žiaci).', 'predmetom je slovo box: umiestnili koho? čo?', , 'príslovkovým určením miesta je pri vrátnici.'] },
{ type: 'text', topic: 'tvary', ctx: 'a2', q: `Doplň do vety slovo <b>kov</b> v správnom tvare množného čísla.<blockquote>V jednom telefóne je viacero vzácnych ${gap}.</blockquote>`, answer: ['kovov'],
  explain: 'Viacero koho? čoho? – genitív množného čísla: vzácnych <b>kovov</b>, podobne ako dubov (vzor dub).' },
{ type: 'text', topic: 'pravopis', ctx: 'a2', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Žiaci v__zvali susedov, aby v__brali zo zásuviek staré mob__ly.</blockquote>', words: ['vyzvali', 'vybrali', 'mobily'],
  explain: '<b>Vyzvali</b> a <b>vybrali</b> majú predponu vy-, tá sa vždy píše s ypsilonom. <b>Mobily</b> – slovo mobil nie je vybrané, preto bi, a v množnom čísle má koncovku -y ako duby.' },
/* ---- b1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Čo podľa zistenia vedcov uvádzalo kamene do pohybu?', options: ['silné magnetické pole', 'prudký prúd vody po daždi', 'ľadové kryhy, ktoré tlačil vietor', 'zvieratá, ktoré ich vliekli'], answer: 2,
  explain: 'Vysvetlenie je v treťom odseku: slabý vietor tlačil <b>kryhy tenkého ľadu</b> a tie posúvali kamene po klzkom blate.' },
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Vedci tušili správne vysvetlenie skôr, ako ho dokázali.', 'Pohybujúci sa kameň zanecháva na dne ryhu.', 'Na pohyb kameňov stačil slabý vietor.', 'Kamene sa pohli v noci, keď voda zamrzla.'], answer: 3,
  explain: 'V noci sa ľad iba vytvoril. Kamene sa pohli až <b>cez deň</b>, keď ho slnko rozlámalo na kryhy.',
  why: ['tušili, že za tým bude počasie, tvrdenie je teda správne.', 'píše sa o tom v prvom odseku, tvrdenie je teda správne.', 'v texte je slabý vietor, tvrdenie je teda správne.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Na čo slúžili prijímače GPS zabudované v kameňoch?', options: ['Mali zaznamenať, kedy a kam sa kameň pohol.', 'Mali kamene ohrievať, aby neprimrzli.', 'Mali turistom ukázať cestu k jazeru.', 'Mali merať teplotu a rýchlosť vetra.'], answer: 0,
  explain: 'GPS určuje polohu. Vedcom chýbal dôkaz o pohybe, prijímač im teda mal ukázať, <b>kedy a kam sa kameň posunul</b>. Počasie merala meteorologická stanica.' },
{ type: 'choice', topic: 'pravopis', ctx: 'b1', q: 'V ktorej možnosti sú vo vnútri vety správne napísané oba výrazy?', options: ['Údolie Smrti, americký národný park', 'Údolie smrti, americký národný park', 'údolie smrti, Americký národný park', 'Údolie smrti, Americký národný park'], answer: 1,
  explain: '<b>Údolie smrti</b> je vlastné meno, veľké je iba prvé písmeno, lebo smrť nie je vlastné meno. <b>Americký</b> je tu obyčajné prídavné meno od názvu krajiny, píšeme ho s malým písmenom.' },
{ type: 'choice', topic: 'literatura', ctx: 'b1', q: 'Prečo autor v druhom odseku spomína aj mimozemšťanov?', options: ['Sám verí, že kamene posunuli oni.', 'Chce čitateľa postrašiť.', 'Ukazuje, aké vysvetlenia si ľudia vymýšľali, kým chýbal dôkaz.', 'Prechádza od článku k rozprávke.'], answer: 2,
  explain: 'Autor vymenúva domnienky zvedavcov (magnetické pole, mimozemšťania) a proti nim stavia prácu vedcov. Záhada tak pôsobí <b>zaujímavejšie</b> a vidno, prečo bolo treba dôkaz.' },
{ type: 'text', topic: 'slova', ctx: 'b1', q: 'Vypíš z prvého odseku ukážky prídavné meno, ktoré má opačný význam ako slovo <b>drsný</b>.', answer: ['hladkým', 'hladký', 'hladké'],
  explain: 'V texte je jazero s <b>hladkým</b> dnom. Drsný – hladký sú antonymá.' },
{ type: 'text', topic: 'tvary', ctx: 'b1', q: 'Vypíš z nasledujúcej vety obe predložky.<blockquote>Po daždi vznikla na dne jazera plytká mláka.</blockquote>', words: ['po', 'na'],
  explain: 'Predložky stoja pred podstatným menom a určujú jeho pád: <b>po</b> daždi, <b>na</b> dne.' },
/* ---- b2 ---- */
{ type: 'choice', topic: 'literatura', ctx: 'b2', q: 'Ktorý slohový útvar predstavuje ukážka?', options: ['úvahu', 'správu', 'návod', 'životopis'], answer: 0,
  explain: 'Autorka si kladie otázku, premýšľa nad vlastnou skúsenosťou a prichádza k názoru, čo je čas. To sú znaky <b>úvahy</b>.',
  why: [, 'správa stručne informuje o udalosti a názor autora v nej nie je.', 'návod opisuje postup krok za krokom.', 'životopis podáva prehľad o živote človeka.'] },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Čo chce autorka ukázať spomienkou na popoludnie bez prúdu?', options: ['Bez elektriny sa nedá žiť.', 'Brat hrá karty lepšie ako ona.', 'V minulosti sa ľudia viac smiali.', 'Spoločný zážitok si pamätá lepšie ako hodiny s telefónom.'], answer: 3,
  explain: 'Stavia proti sebe hodiny s telefónom, z ktorých si nepamätá takmer nič, a dve hodiny s bratom, ktoré má „v hlave dodnes“. <b>Zážitok mal pre ňu väčšiu cenu.</b>' },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Ako treba rozumieť vete „Čas je niečo, čo si vyberáme“?', options: ['Každý si môže predĺžiť deň.', 'Sami rozhodujeme, čomu sa budeme venovať.', 'Čas si treba každé ráno zapísať.', 'Dospelí majú menej času ako deti.'], answer: 1,
  explain: 'Autorka má rovnako veľa hodín ako predtým, len sa rozhodla venovať jednu z nich starkej. Čas teda závisí od <b>našej voľby</b>.' },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Autorka má brata.', 'Telefón autorke pomáha pri učení.', 'Autorka sa rozhodla, že telefón prestane používať.', 'Starká bola za telefonát vďačná.'], answer: 2,
  explain: 'Autorka píše, že telefón <b>nechce vyhodiť do rieky</b>, a vymenúva, na čo jej slúži.',
  why: ['hrali spolu karty, tvrdenie je teda správne.', 'učí sa s ním angličtinu, tvrdenie je teda správne.', , 'poďakovala sa za čas, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'tvary', ctx: 'b2', q: 'Urči osobu a číslo vyznačeného slovesa.<blockquote><mark>Volala som</mark> jej hodinu.</blockquote>', options: ['1. osoba jednotného čísla', '3. osoba jednotného čísla', '2. osoba jednotného čísla', '1. osoba množného čísla'], answer: 0,
  explain: 'K slovesu doplníme zámeno: (ja) volala som. Je to <b>1. osoba jednotného čísla</b>, osobu prezrádza tvar <b>som</b>.',
  why: [, 'bolo by to: (ona) volala.', 'bolo by to: (ty) volala si.', 'bolo by to: (my) volali sme.'] },
{ type: 'text', topic: 'slova', ctx: 'b2', q: 'Vypíš z prvého odseku ukážky podstatné meno, ktoré znamená túžbu dozvedieť sa niečo nové.', answer: ['zvedavosti', 'zvedavosť'],
  explain: 'Autorka si pozrela čas s telefónom zo <b>zvedavosti</b>. Zvedavosť je túžba niečo zistiť alebo sa dozvedieť.' },
{ type: 'text', topic: 'skladba', ctx: 'b2', q: 'Vypíš z nasledujúcej vety prísudok.<blockquote>Minulý týždeň vypadol v celej dedine prúd.</blockquote>', answer: ['vypadol'],
  explain: 'Prísudok hovorí, čo robí alebo čo sa deje s podmetom. Čo sa stalo s prúdom? – <b>vypadol</b>. Podmetom je slovo prúd.' },
/* ---- c1 ---- */
{ type: 'choice', topic: 'literatura', ctx: 'c1', q: 'Podľa čoho spoznáme, že ukážka má formu denníka?', options: ['Vystupujú v nej žiaci.', 'Obsahuje priamu reč.', 'Odohráva sa v jedálni.', 'Pisateľ zapisuje vlastné zážitky podľa dní.'], answer: 3,
  explain: 'Denník tvoria záznamy zoradené podľa dní (pondelok, utorok…), v ktorých pisateľ v 1. osobe píše o tom, <b>čo sám prežil</b>.' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Prečo chlapec v pondelok počítal autá?', options: ['Chcel zakryť, že sedí sám.', 'Veľmi ho zaujímali autá.', 'Čakal na mamu, ktorá mala prísť autom.', 'Dostal takú domácu úlohu.'], answer: 0,
  explain: 'Píše, že sa <b>tváril</b>, že ho parkovisko zaujíma. Nikoho nepoznal a nechcel, aby bolo vidno, že je sám.' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Čo sa dozvedáme z viet: „Dobre,“ povedal som. Je to najkratšia lož, akú poznám.', options: ['Chlapec mame nikdy nehovorí pravdu.', 'Chlapec sa v ten deň v škole necítil dobre.', 'Chlapec dostal zlú známku.', 'Mama sa so synom nerada rozpráva.'], answer: 1,
  explain: 'Slovo <b>lož</b> prezrádza, že to v skutočnosti nebolo dobré. O nálade hovorí aj veta, že mala farbu daždivej oblohy.' },
{ type: 'choice', topic: 'literatura', ctx: 'c1', q: 'V ktorej vete je personifikácia?', options: ['Napočítal som sedemnásť áut.', 'Všetci sa poznajú, iba mňa nepozná nikto.', 'Stolička vedľa mňa zízala na mňa celý obed.', 'Dievča s červenými okuliarmi sedelo pri okne.'], answer: 2,
  explain: 'Zízať dokáže iba živá bytosť. Tu to robí <b>stolička</b>, vec teda dostala ľudskú schopnosť. To je personifikácia.' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Prečo chlapec a Tamara prestali vo štvrtok počítať autá?', options: ['Na parkovisku ich bolo iba dvanásť.', 'Pustili sa do rozhovoru.', 'Obed sa skončil.', 'Tamara začala počítať okná.'], answer: 1,
  explain: 'Ukážka to nehovorí priamo. Chlapec počítal autá, keď sedel sám. Teraz mal spoločnosť a v piatok mal toľko zážitkov, že o nich rozprával celú večeru. <b>Zaujal ich rozhovor.</b>',
  why: ['Tamara ich napočítala dvadsaťjeden.', , 'o konci obeda sa v ukážke nehovorí.', 'okná počítava inokedy, vo štvrtok počítali autá spolu.'] },
{ type: 'text', topic: 'tvary', ctx: 'c1', q: 'Vypíš z nasledujúcej vety obe prídavné mená.<blockquote>Dievča s červenými okuliarmi si včera sadlo na prázdnu stoličku.</blockquote>', words: ['červenými', 'prázdnu'],
  explain: 'Prídavné mená odpovedajú na otázky aký? aká? aké? S akými okuliarmi? – <b>červenými</b>. Na akú stoličku? – <b>prázdnu</b>.' },
{ type: 'text', topic: 'pravopis', ctx: 'c1', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Chlapec sa ukr__l za knihu a čakal, kým sa jedáleň v__prázdni. Tamara sa naňho m__lo usmiala.</blockquote>', words: ['ukryl', 'vyprázdni', 'milo'],
  explain: '<b>Ukryl</b> je príbuzné s vybraným slovom kryť. <b>Vyprázdni</b> má predponu vy-. <b>Milo</b> (láskavo) nie je vybrané slovo, píšeme mäkké i.' },
/* ---- c2 ---- */
{ type: 'choice', topic: 'slova', ctx: 'c2', q: 'Čo znamená v prvom odseku spojenie, že Riško mal „v hrdle balvan“?', options: ['Prehltol kus jablka.', 'Bolelo ho hrdlo.', 'Bol veľmi hladný.', 'Od strachu nemohol prehovoriť.'], answer: 3,
  explain: 'Balvan v hrdle je obrazné pomenovanie úzkosti. Riško kradol jablká a počul, že niekto prichádza, zľakol sa teda tak, že <b>takmer nevedel hovoriť</b>.' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Čo vyjadruje posledná veta ukážky „Cez bránku“?', options: ['Bránku pán Krajčír medzitým opravil.', 'Riško už neprišiel potajomky, ale ako hosť.', 'Riško zabudol, kde je diera v plote.', 'Pán Krajčír nebol doma.'], answer: 1,
  explain: 'Prvý raz sa Riško do záhrady vkradol. Teraz vošiel <b>otvorene, ako niekto, kto je vítaný</b>. Krátka veta tak ukazuje, čo sa medzi nimi zmenilo.' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Pán Krajčír chlapca prísne potrestal.', 'Pán Krajčír si už jablká sám neoberie.', 'Najkrajšie jablká neboli najsladšie.', 'Riško odtrhol viac jabĺk, ako mal pôvodne vo vrecku.'], answer: 0,
  explain: 'Pán Krajčír Riška nepotrestal. Poradil mu, ktoré jablká sú sladké, a <b>ponúkol mu čaj</b>.',
  why: [, 'na rebrík už nevylezie, tvrdenie je teda správne.', 'červené boli krásne, ale kyslé, tvrdenie je teda správne.', 'najprv mal štyri, nakoniec ich priniesol štyridsať, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'literatura', ctx: 'c2', q: 'Kto príbeh rozpráva?', options: ['Riško', 'pán Krajčír', 'rozprávač, ktorý v príbehu nevystupuje', 'Riškov kamarát'], answer: 2,
  explain: 'O Riškovi aj o pánovi Krajčírovi sa hovorí v 3. osobe (zašepkal, oprel sa) a rozprávač o sebe nič neprezrádza. <b>Stojí mimo príbehu.</b>' },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Prečo pán Krajčír hovorí: „Zlodej by mi zobral štyri jablká. Ty si mi ich priniesol štyridsať“?', options: ['Chce, aby mu Riško jablká zaplatil.', 'Hnevá sa, že Riško obral celý strom.', 'Pomýlil sa pri počítaní jabĺk.', 'Dáva najavo, že Riška za zlodeja nepovažuje.'], answer: 3,
  explain: 'Starý pán porovnáva, čo by urobil zlodej a čo urobil Riško. Chlapec mu nakoniec <b>pomohol, a tým svoju chybu napravil</b>.' },
{ type: 'text', topic: 'tvary', ctx: 'c2', q: 'Vypíš z nasledujúcej vety prídavné meno v 3. stupni.<blockquote>Najsladšie sú tie škaredé vzadu, čo majú fľaky.</blockquote>', answer: ['najsladšie'],
  explain: 'Tretí stupeň spoznáme podľa predpony naj-: sladké – sladšie – <b>najsladšie</b>. Slovo škaredé je v 1. stupni.' },
{ type: 'text', topic: 'slova', ctx: 'c2', q: 'Vypíš z ukážky podstatné meno, ktoré pomenúva človeka, ktorý kradne.', answer: ['zlodej'],
  explain: 'Pán Krajčír hovorí: „<b>Zlodej</b> by mi zobral štyri jablká.“' },
/* ---- básne ---- */
{ type: 'choice', topic: 'literatura', ctx: 'd1', q: 'Ako treba rozumieť veršom „Posledný autobus zíva, domov vezie prázdne miesta“?', options: ['Autobus má pokazené dvere.', 'Je neskoro večer a autobusom takmer nikto necestuje.', 'Vodič autobusu pri šoférovaní zaspal.', 'Autobus vezie nové sedadlá.'], answer: 1,
  explain: 'Zívanie patrí k únave a neskorej hodine, prázdne miesta znamenajú, že v autobuse nie sú cestujúci. Autobus je tu <b>personifikovaný</b>, správa sa ako unavený človek.' },
{ type: 'text', topic: 'literatura', ctx: 'd1', q: 'K čomu je v prvej strofe básne prirovnaná kaluž? Vypíš jedno slovo tak, ako je v básni.', answer: ['plášť'],
  explain: 'Verš znie: Kaluž, čierna ako <b>plášť</b>. Prirovnanie spoznáme podľa slova ako.' },
{ type: 'choice', topic: 'literatura', ctx: 'd2', q: 'V ktorom verši básne je prirovnanie?', options: ['V triede spia už lavice', 'Slnko hreje ulice', 'Zvonec mlčí ako ryba', 'Komu škola v lete chýba?'], answer: 2,
  explain: 'Prirovnanie spoznáme podľa slova <b>ako</b>: zvonec mlčí ako ryba. V možnosti A je personifikácia (lavice spia), možnosť D je otázka.' },
{ type: 'text', topic: 'literatura', ctx: 'd2', q: 'Vypíš z prvej strofy básne podstatné meno, ktorému básnik pripísal schopnosť spať.', answer: ['lavice'],
  explain: 'Verš znie: V triede spia už <b>lavice</b>. Spať dokážu iba živé bytosti, je to personifikácia.' },
/* ---- samostatné: veta a čiarky ---- */
{ type: 'choice', topic: 'skladba', q: 'Ktorá veta má správne napísané čiarky?', options: ['Zavolaj mi, keď prídeš domov.', 'Zdá sa že bude pršať.', 'Kúpil som chlieb, mlieko, a syr.', 'Môj brat, išiel do obchodu.'], answer: 0,
  explain: 'Vedľajšiu vetu so spojkou <b>keď</b> oddeľujeme čiarkou: Zavolaj mi, keď prídeš domov.',
  why: [, 'pred spojkou že chýba čiarka.', 'pred spojkou a sa v obyčajnom vymenúvaní čiarka nepíše.', 'podmet od prísudku čiarkou neoddeľujeme.'] },
{ type: 'choice', topic: 'skladba', q: 'Ktorá veta je želacia?', options: ['Zatvor okno!', 'Kedy sa začínajú prázdniny?', 'Zajtra sa začínajú prázdniny.', 'Keby už boli prázdniny!'], answer: 3,
  explain: 'Želacia veta vyjadruje, čo by sme si priali: <b>Keby už boli prázdniny!</b>',
  why: ['je rozkazovacia, niekomu niečo prikazuje.', 'je opytovacia.', 'je oznamovacia.', ,] },
{ type: 'choice', topic: 'skladba', q: 'Ktorá z viet je jednoduchá veta, nie súvetie?', options: ['Prestalo pršať a vyšlo slnko.', 'Po dlhom daždi sa konečne ukázalo slnko.', 'Keď prestalo pršať, vyšlo slnko.', 'Tešili sme sa, že vyšlo slnko.'], answer: 1,
  explain: 'Rozhoduje počet slovies v určitom tvare. V druhej vete je iba jedno (<b>ukázalo sa</b>), v ostatných sú vždy dve.' },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete je vyznačené slovo príslovkovým určením času?', options: ['<mark>Doma</mark> nikto nebol.', 'Kúpila som <mark>chlieb</mark>.', '<mark>Zajtra</mark> pôjdeme na výlet.', 'Otec kráčal <mark>rýchlo</mark>.'], answer: 2,
  explain: 'Na príslovkové určenie času sa pýtame kedy? Kedy pôjdeme na výlet? – <b>zajtra</b>.',
  why: ['odpovedá na otázku kde?, je to určenie miesta.', 'odpovedá na otázku koho? čo?, je to predmet.', , 'odpovedá na otázku ako?, je to určenie spôsobu.'] },
{ type: 'choice', topic: 'skladba', q: `Ktorá spojka patrí do súvetia?<blockquote>Veľmi sa ponáhľal, ${gap} autobus už nestihol.</blockquote>`, options: ['ale', 'lebo', 'aby', 'keď'], answer: 0,
  explain: 'Druhá veta hovorí opak toho, čo by sme po prvej čakali. Takýto protiklad vyjadruje spojka <b>ale</b>.',
  why: [, 'vyjadruje príčinu.', 'vyjadruje účel.', 'vyjadruje čas.'] },
/* ---- samostatné: literatúra ---- */
{ type: 'choice', topic: 'literatura', q: 'Urči žáner nasledujúceho textu.<blockquote>Zuby má, a nehryzie. Čo je to? (hrebeň)</blockquote>', options: ['príslovie', 'povesť', 'hádanka', 'bájka'], answer: 2,
  explain: 'Text opisuje vec tak, aby sme museli uhádnuť, čo to je. To je <b>hádanka</b>.' },
{ type: 'choice', topic: 'literatura', q: 'V ktorej možnosti je básnický prívlastok (epiteton)?', options: ['zamatová noc', 'školská taška', 'drevený stôl', 'písací stroj'], answer: 0,
  explain: 'Noc nie je naozaj zo zamatu, prídavné meno ju iba <b>obrazne a citovo ozvláštňuje</b>. Ostatné prídavné mená vyjadrujú skutočnú vlastnosť alebo účel.' },
{ type: 'choice', topic: 'literatura', q: 'Ktorý text treba napísať úradným (administratívnym) štýlom?', options: ['zápis do vlastného denníka', 'pohľadnicu starkej z tábora', 'správu kamarátovi o zmene stretnutia', 'žiadosť riaditeľke školy o uvoľnenie z vyučovania'], answer: 3,
  explain: '<b>Žiadosť</b> patrí k úradným písomnostiam. Má ustálenú podobu, úradné oslovenie, dátum aj podpis. Ostatné texty sú súkromné.' },
/* ---- samostatné: pravopis ---- */
{ type: 'text', topic: 'pravopis', q: `Doplň do vety prídavné meno utvorené od názvu krajiny <b>Fínsko</b>.<blockquote>V chate nás privítal ${gap} sprievodca.</blockquote>`, answer: ['fínsky'],
  explain: 'Prídavné mená od názvov krajín píšeme s malým začiatočným písmenom: <b>fínsky</b>. Koncovka -ý (pekný) sa po dlhej slabike fín- skracuje na -y.' },
{ type: 'text', topic: 'pravopis', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Na lúke sa pásla kob__la so svetlou hr__vou a v tráve sa skr__val zajac.</blockquote>', words: ['kobyla', 'hrivou', 'skrýval'],
  explain: '<b>Kobyla</b> je vybrané slovo po b. <b>Hriva</b> vybrané slovo nie je. <b>Skrýval</b> je príbuzné s vybraným slovom kryť, a slabika je dlhá.' },
{ type: 'text', topic: 'pravopis', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>Našu školu navštevuje <b>240</b> žiakov.</blockquote>', answer: ['dvestoštyridsať'],
  explain: 'Zložené číslovky, v ktorých ide stovka pred desiatkou, píšeme spolu: <b>dvestoštyridsať</b>.' },
{ type: 'text', topic: 'pravopis', q: 'Oprav pravopisnú chybu. Napíš správne iba chybné slovo.<blockquote>Dobrý priatelia si vždy pomôžu.</blockquote>', answer: ['Dobrí', 'dobrí'],
  explain: 'Ide o viac priateľov. Prídavné meno pri mužských osobách v množnom čísle má v nominatíve koncovku -í: <b>dobrí</b> priatelia, ako pekní chlapci.' },
/* ---- samostatné: slová ---- */
{ type: 'text', topic: 'slova', q: `Nahraď slovné spojenie jedným zloženým prídavným menom.<blockquote>dub, ktorý má sto rokov = ${gap} dub</blockquote>`, answer: ['storočný'],
  explain: 'Spojíme číslovku sto a základ slova rok: <b>storočný</b>. Slovo vzniklo skladaním.' },
{ type: 'text', topic: 'slova', q: 'Napíš podstatné meno domáceho pôvodu, ktoré má rovnaký význam ako slovo <b>export</b>. Je to opak slova dovoz.', answer: ['vývoz'],
  explain: 'Export je predaj tovaru do zahraničia, po slovensky <b>vývoz</b>. Opakom je import, teda dovoz.' },
{ type: 'text', topic: 'slova', q: `Doplň do frazeologizmu názov časti tela. Celé spojenie znamená „byť nešikovný“.<blockquote>mať obe ${gap} ľavé</blockquote>`, answer: ['ruky'],
  explain: 'O nešikovnom človeku hovoríme, že má obe <b>ruky</b> ľavé, lebo pravákovi ide ľavou rukou všetko horšie.' },
{ type: 'text', topic: 'slova', q: 'Napíš jedno slovo, ktoré má oba tieto významy.<blockquote>1. časť tela, ktorou počujeme<br>2. časť hrnčeka, za ktorú ho držíme</blockquote>', answer: ['ucho'],
  explain: 'Je to viacvýznamové slovo <b>ucho</b>. Líši sa množné číslo: uši na hlave, uchá na hrncoch.' },
/* ---- samostatné: tvary, krátka odpoveď ---- */
{ type: 'text', topic: 'tvary', q: `Doplň do vety slovo <b>kôň</b> v správnom tvare množného čísla.<blockquote>Gazda prišiel na lúku s tromi ${gap}.</blockquote>`, answer: ['koňmi'],
  explain: 'S kým? s čím? – inštrumentál množného čísla: s tromi <b>koňmi</b>. Dvojhláska ô sa v tomto tvare mení na o.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety sloveso <b>ísť</b> v minulom čase.<blockquote>Dievčatá včera ${gap} do kina pešo.</blockquote>`, answer: ['išli', 'šli'],
  explain: 'Minulý čas slovesa ísť je išiel, išla, išlo, v množnom čísle vždy <b>išli</b> (správne je aj šli). V množnom čísle píšeme mäkké i pre všetky rody.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety zámeno <b>my</b> v správnom tvare.<blockquote>Bez ${gap} by ste ten zápas nevyhrali.</blockquote>`, answer: ['nás'],
  explain: 'Bez koho? bez čoho? – genitív zámena my je <b>nás</b>.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety prídavné meno <b>zlý</b> v 2. stupni.<blockquote>Dnešné počasie je ešte ${gap} ako včerajšie.</blockquote>`, answer: ['horšie'],
  explain: 'Prídavné meno zlý sa stupňuje nepravidelne: zlý – horší – najhorší. Počasie je stredného rodu: <b>horšie</b>.' },
/* ---- samostatné: tvary, výber ---- */
{ type: 'choice', topic: 'tvary', q: 'Ktoré podstatné meno je ženského rodu?', options: ['oheň', 'pieseň', 'peň', 'jeleň'], answer: 1,
  explain: 'Pomôže ukazovacie zámeno: <b>tá pieseň</b>, ale ten oheň, ten peň, ten jeleň.' },
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete je vyznačené slovo príslovkou?', options: ['Našiel si nový <mark>domov</mark>.', 'Prišli sme <mark>neskorým</mark> vlakom.', 'Mačka spí <mark>pod</mark> stolom.', 'Vrátil sa <mark>domov</mark> až večer.'], answer: 3,
  explain: 'V poslednej vete sa pýtame kam? – <b>domov</b>. Slovo sa neohýba a určuje sloveso, je to príslovka.',
  why: ['aký domov? – nový. Tu je domov podstatné meno.', 'akým vlakom? – neskorým. Je to prídavné meno.', 'pod stojí pred podstatným menom, je to predložka.', ,] },
{ type: 'choice', topic: 'tvary', q: 'Ktoré podstatné meno sa skloňuje podľa vzoru <b>hrdina</b>?', options: ['učiteľ', 'futbal', 'futbalista', 'žiak'], answer: 2,
  explain: 'Podľa vzoru hrdina sa skloňujú mužské životné podstatné mená zakončené na -a: <b>futbalista</b>, bez futbalistu, ako bez hrdinu.',
  why: ['vzor chlap (bez učiteľa ako bez chlapa).', 'vzor dub, je neživotné.', , 'vzor chlap (bez žiaka ako bez chlapa).'] },
{ type: 'choice', topic: 'tvary', q: 'Ktoré sloveso je v 2. osobe množného čísla?', options: ['píšeš', 'píšete', 'píšu', 'píšeme'], answer: 1,
  explain: 'Druhá osoba množného čísla patrí k zámenu vy: (vy) <b>píšete</b>.',
  why: ['(ty) píšeš je jednotné číslo.', , '(oni) píšu je 3. osoba.', '(my) píšeme je 1. osoba.'] }
] };
