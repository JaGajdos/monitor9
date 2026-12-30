import { table } from '../js/figs.js';
const gap = '<span class="gap">________</span>';
export const sjl2 = { id: 'sjl2', contexts: {
  a: { title: 'Ukážka 1: Letný vedecký tábor Kométa', html: `<h3>Letný vedecký tábor Kométa</h3>
<p>Pre zvedavcov od 12 do 15 rokov<br>Miesto: hvezdáreň pri obci Lipnica</p>
${table(['Turnus', 'Termín', 'Téma', 'Voľné miesta'], [['I.', '5. – 10. júla', 'Raketové inžinierstvo', '0'], ['II.', '12. – 17. júla', 'Nočná obloha', '14'], ['III.', '19. – 24. júla', 'Chémia v kuchyni', '3'], ['IV.', '26. – 31. júla', 'Roboty a kódy', '21']])}
<p><b>Cena:</b> 190 €, súrodenec má zľavu 20 %. V cene je ubytovanie, strava päťkrát denne, materiál na pokusy a výlet do jaskyne.</p>
<p><b>Prihlášky:</b> elektronicky do 31. mája.</p>
<p><b>Čo si zbaliť:</b> spací vak, pevnú obuv, zápisník a baterku s červeným svetlom. Červené svetlo neoslňuje, takže oči zostanú prispôsobené tme.</p>
<p><b>Mobil:</b> je povolený iba v čase osobného voľna (16.00 – 17.00).</p>` },
  b: { title: 'Ukážka 2: Pesnička, ktorá nechce odísť', html: `<h3>Pesnička, ktorá nechce odísť</h3>
<p>Ráno ste v rozhlase začuli refrén a o tretej popoludní vám stále znie v hlave? Nie ste sami. Odborníci tento jav nazývajú ušný červ, pomenovanie pochádza z nemeckého slova Ohrwurm. S nijakým živočíchom, našťastie, nesúvisí. Ide o krátky úryvok melódie, ktorý sa v mysli samovoľne opakuje ako zaseknutá platňa.</p>
<p>Najľahšie sa uchytia skladby s jednoduchou, svižnou melódiou, v ktorej sa niečo opakuje, no zároveň nás niečím prekvapí. Pomáha im aj to, že ich počúvame často. Ušný červ nás navštívi najmä vtedy, keď mozog nemá veľa práce: pri umývaní riadu, v sprche či cestou autobusom.</p>
<p>Ako sa ho zbaviť? Potláčať ho násilím sa neoplatí, zvyčajne sa vráti ešte dotieravejší. Niekomu pomôže vypočuť si skladbu až do konca, inému lúštenie krížovky. Britskí vedci dokonca zistili, že úlohu môže zohrať aj obyčajná žuvačka: kto žuje, ten si melódiu v duchu ťažšie prespevuje.</p>` },
  c: { title: 'Ukážka 3: Gusto', html: `<h3>Gusto</h3>
<p>Keď sme starkej kúpili robotický vysávač, tvárila sa, akoby sme jej do obývačky priviedli krokodíla.</p>
<p>„A čo to žerie?“ spýtala sa podozrievavo.</p>
<p>„Omrvinky, starká,“ vysvetlil som jej.</p>
<p>Prvý deň ho zamkla v komore. Druhý deň mu dala meno Gusto. Tretí deň som ju pristihol, ako mu pod stôl zámerne sype strúhanku. „Chudák, celý deň nič nejedol,“ šepla mi.</p>
<p>O týždeň sa Gusto zasekol pod gaučom a žalostne pípal. Starká zburcovala celý panelák. Sused Milan doniesol zdvihák, pani Horváthová baterku a ja som sa plazil po koberci ako partizán. Keď sme ho vyslobodili, starká ho utrela handričkou, dala ho do nabíjačky a vyhlásila, že po takom šoku potrebuje oddych. Nám naliala malinovku.</p>
<p>Až vtedy som si všimol, že pri stole sedíme štyria. Od dedkovej smrti tam nesedával nikto. Starká krájala bábovku, rozprávala, smiala sa a omrvinky padali na zem, kam sa im zachcelo.</p>
<p>„Vidíš,“ povedala mi, keď všetci odišli. „Šikovný je. Za jeden deň dal do poriadku celý dom.“</p>
<p>Vysávač pritom od obeda stál v nabíjačke.</p>` },
  d: { title: 'Báseň: Na stanici', html: `<h3>Na stanici</h3><p class="poem">Kufre driemu na peróne,
hodiny si šepkajú.
Vlak, ten starý had, sa pohne
a koľaje zaspievajú.</p>` }
}, questions: [
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Ktoré tvrdenie vyplýva z ukážky?', options: ['Tábor je určený všetkým žiakom základnej školy.', 'Na prvý turnus sa už nedá prihlásiť.', 'Mobil je v tábore úplne zakázaný.', 'Výlet do jaskyne sa platí osobitne.'], answer: 1,
  explain: 'V tabuľke má prvý turnus 0 voľných miest, je teda obsadený.',
  why: ['iba deťom od 12 do 15 rokov.', , 'je povolený od 16.00 do 17.00.', 'výlet je zahrnutý v cene.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Štyria kamaráti chcú ísť do tábora spolu. Do 17. júla sú na futbalovom sústredení. Ktorý turnus si môžu vybrať?', options: ['iba II.', 'iba III.', 'III. alebo IV.', 'iba IV.'], answer: 3,
  explain: 'Po 17. júli sa konajú turnusy III. a IV. V treťom sú však iba 3 voľné miesta, štyria kamaráti sa doň nezmestia. Zostáva <b>IV. turnus</b>.',
  why: ['druhý turnus sa kryje so sústredením.', 'v treťom sú len 3 miesta.', 'v treťom sú len 3 miesta.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Prečo si majú účastníci priniesť baterku práve s červeným svetlom?', options: ['Dlhšie vydrží svietiť.', 'Plaší lesné zvieratá.', 'Neruší zrak, ktorý si zvykol na tmu.', 'Je lacnejšia ako obyčajná.'], answer: 2,
  explain: 'V texte stojí: „Červené svetlo neoslňuje, takže oči zostanú prispôsobené tme.“ Ostatné dôvody text neuvádza.' },
{ type: 'choice', topic: 'citanie', ctx: 'a', q: 'Na ktorú otázku rodiča text <b>neodpovedá</b>?', options: ['Kto bude viesť pokusy?', 'Dokedy treba poslať prihlášku?', 'Koľkokrát denne deti dostanú jesť?', 'Akú zľavu má súrodenec?'], answer: 0,
  explain: 'O vedúcich ani lektoroch sa v texte nič nepíše.',
  why: [, 'do 31. mája.', 'päťkrát denne.', '20 %.'] },
{ type: 'choice', topic: 'tvary', ctx: 'a', q: 'V ktorej možnosti je slovné spojenie v správnom tvare?', options: ['so spacími vakmi', 'na nočných oblohoch', 'bez pevnej obuvy', 'k vedeckím táborom'], answer: 0,
  explain: 'Vak má v inštrumentáli množného čísla tvar vakmi a prídavné meno spací má tvar spacími: <b>so spacími vakmi</b>.',
  why: [, 'správne je na nočných oblohách (vzor žena).', 'správne je bez pevnej obuvi (vzor kosť).', 'správne je k vedeckým táborom (vzor pekný).'] },
{ type: 'text', topic: 'pravopis', ctx: 'a', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>V druhom turnuse je ešte 14 miest.</blockquote>', answer: ['štrnásť'],
  explain: 'Správny zápis je <b>štrnásť</b>, hoci je príbuzný so slovom štyri. Pozor na dlhé á a mäkké ť.' },
{ type: 'text', topic: 'tvary', ctx: 'a', q: 'Vypíš z časti Čo si zbaliť sloveso v 3. osobe množného čísla.', answer: ['zostanú'],
  explain: 'Oči (ony) <b>zostanú</b>, to je 3. osoba množného čísla. Slovesá zbaliť (neurčitok) a neoslňuje (3. osoba jednotného čísla) nevyhovujú.' },
{ type: 'choice', topic: 'citanie', ctx: 'b', q: 'Ktoré tvrdenie je podľa ukážky pravdivé?', options: ['Ušný červ je drobný parazit.', 'Ušný červ sa objavuje najmä pri náročnej duševnej práci.', 'Pomenovanie ušný červ má pôvod v nemčine.', 'V hlave sa uchytia iba smutné skladby.'], answer: 2,
  explain: 'V prvom odseku sa píše, že pomenovanie pochádza z nemeckého slova Ohrwurm.',
  why: ['so živočíchom nesúvisí, ide o melódiu.', 'naopak, keď mozog nemá veľa práce.', , 'najľahšie sa uchytia jednoduché a svižné melódie.'] },
{ type: 'choice', topic: 'citanie', ctx: 'b', q: 'Ktorá rada je v súlade s ukážkou?', options: ['Snaž sa na pesničku zo všetkých síl nemyslieť.', 'Vylúšti si krížovku.', 'Choď sa osprchovať.', 'Umy riad.'], answer: 1,
  explain: 'Text spomína lúštenie krížovky ako jeden zo spôsobov, ktoré môžu pomôcť.',
  why: ['potláčať ho násilím sa neoplatí.', , 'v sprche sa ušný červ objavuje najčastejšie.', 'pri umývaní riadu nemá mozog veľa práce, a to ušnému červovi vyhovuje.'] },
{ type: 'choice', topic: 'slova', ctx: 'b', q: 'Čo znamená prirovnanie „opakuje sa ako zaseknutá platňa“?', options: ['hrá čoraz tichšie', 'hrá veľmi rýchlo', 'náhle prestane hrať', 'stále dookola hrá to isté'], answer: 3,
  explain: 'Keď sa ihla na poškodenej gramofónovej platni zasekne, prehráva sa <b>stále ten istý kúsok</b> skladby.' },
{ type: 'choice', topic: 'slova', ctx: 'b', q: 'Ktoré spojenie má rovnaký význam ako slovo samovoľne vo vete z ukážky?<blockquote>…ktorý sa v mysli <mark>samovoľne</mark> opakuje…</blockquote>', options: ['bez nášho úmyslu', 'veľmi hlasno', 's veľkou námahou', 'na naše želanie'], answer: 0,
  explain: 'Samovoľne znamená samo od seba, teda <b>bez nášho úmyslu</b>.',
  why: [, 'slovo nehovorí o hlasitosti.', 'deje sa to bez námahy.', 'to je opačný význam.'] },
{ type: 'text', topic: 'tvary', ctx: 'b', q: 'Vypíš z posledného odseku ukážky prídavné meno v 2. stupni.', answer: ['dotieravejší'],
  explain: 'Aký sa vráti? <b>Dotieravejší</b> (dotieravý – dotieravejší – najdotieravejší). Slovo ťažšie je príslovka, lebo odpovedá na otázku ako.' },
{ type: 'text', topic: 'tvary', ctx: 'b', q: 'Napíš neurčitok slovesa „žuje“ z poslednej vety ukážky.', answer: ['žuť'],
  explain: 'Žuje – neurčitok je <b>žuť</b>, podobne ako pľuje – pľuť. (Sloveso žuvať má tvar žuva.)' },
{ type: 'choice', topic: 'tvary', ctx: 'b', q: 'Ktoré z týchto slov z druhého odseku ukážky je príslovkou?', options: ['svižnou', 'často', 'práce', 'nás'], answer: 1,
  explain: 'Ako často ich počúvame? <b>Často</b>. Príslovka je neohybná a rozvíja sloveso.',
  why: ['prídavné meno (akou melódiou?).', , 'podstatné meno (práca).', 'osobné zámeno.'] },
{ type: 'choice', topic: 'literatura', ctx: 'c', q: 'Kto príbeh rozpráva?', options: ['starká', 'sused Milan', 'vnuk, ktorý v príbehu sám vystupuje', 'rozprávač, ktorý v príbehu nevystupuje'], answer: 2,
  explain: 'Rozprávač hovorí v 1. osobe: „vysvetlil som jej“, „ja som sa plazil“. Je to <b>postava príbehu</b>. Starkú oslovuje „starká“ a spomína dedka.' },
{ type: 'choice', topic: 'citanie', ctx: 'c', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Starká spočiatku vysávaču nedôverovala.', 'Starká sa k vysávaču správala ako k zvieraťu.', 'Susedia prišli starkej pomôcť.', 'Starká si so susedmi pravidelne sadala k stolu.'], answer: 3,
  explain: 'V texte stojí, že od dedkovej smrti pri stole <b>nesedával nikto</b>.',
  why: ['pýtala sa podozrievavo a zamkla ho v komore.', 'dala mu meno a sypala mu strúhanku.', 'Milan priniesol zdvihák a pani Horváthová baterku.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'c', q: 'Čo mala starká na mysli, keď povedala: „Za jeden deň dal do poriadku celý dom“?', options: ['Vysávač dôkladne povysával všetky izby.', 'Vysávač k nej priviedol ľudí a zahnal jej samotu.', 'Susedia jej upratali byt.', 'Vysávač opravil sused Milan.'], answer: 1,
  explain: 'Vysávač stál v nabíjačke a omrvinky boli na zemi, nešlo teda o upratovanie. Do poriadku sa dali <b>vzťahy a nálada</b>: starká sa smiala a mala spoločnosť.',
  why: ['od obeda stál v nabíjačke.', , 'susedia pomáhali iba s vysávačom.', 'oprava sa v texte nespomína.'] },
{ type: 'choice', topic: 'literatura', ctx: 'c', q: 'Prečo pôsobí humorne veta: „Chudák, celý deň nič nejedol“?', options: ['Starká hovorí o prístroji ako o živej bytosti.', 'Starká je sama hladná.', 'Starká sa vysmieva vnukovi.', 'Starká opakuje, čo povedal sused.'], answer: 0,
  explain: 'Vysávač nemôže byť hladný. Vtip vzniká z toho, že starká berie vetu o „žraní omrviniek“ doslova a stará sa oň ako o zvieratko.' },
{ type: 'choice', topic: 'tvary', ctx: 'c', q: 'Ktoré podstatné meno z ukážky sa skloňuje podľa vzoru kosť?', options: ['handrička', 'krokodíl', 'smrť', 'stôl'], answer: 2,
  explain: 'Smrť je ženského rodu, zakončená na spoluhlásku a v genitíve má -i: bez <b>smrti</b> ako bez kosti.',
  why: ['vzor žena.', 'zvieracie podstatné meno, v jednotnom čísle vzor chlap.', , 'vzor dub.'] },
{ type: 'text', topic: 'tvary', ctx: 'c', q: 'Vypíš z nasledujúcej vety príslovku.<blockquote>O týždeň sa Gusto zasekol pod gaučom a žalostne pípal.</blockquote>', answer: ['žalostne'],
  explain: 'Ako pípal? <b>Žalostne</b>. Spojenie „o týždeň“ tiež vyjadruje okolnosť, ale tvorí ho predložka a podstatné meno.' },
{ type: 'text', topic: 'pravopis', ctx: 'c', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Starká položila na stôl m__sku s jahodami, nas__tený sused odmietol ďalší kúsok bábovky a Gusto sa dob__jal.</blockquote>', words: ['misku', 'nasýtený', 'dobíjal'],
  explain: '<b>misku</b> – misa a miska nie sú vybrané slová. <b>nasýtený</b> – od vybraného slova sýty. <b>dobíjal</b> – od slovesa biť (nabiť batériu), to nie je vybrané slovo.' },
{ type: 'choice', topic: 'skladba', q: 'Ktorá veta má správne napísané čiarky?', options: ['Keď prišla domov zistila, že nemá kľúče.', 'Keď prišla domov, zistila že nemá kľúče.', 'Keď prišla domov zistila že nemá kľúče.', 'Keď prišla domov, zistila, že nemá kľúče.'], answer: 3,
  explain: 'Súvetie má tri vety: Keď prišla domov / zistila / že nemá kľúče. Čiarka patrí na <b>každú hranicu</b> medzi hlavnou a vedľajšou vetou.' },
{ type: 'choice', topic: 'literatura', q: 'Urči žáner nasledujúceho textu.<blockquote>Straka sa chválila, že pozná všetky piesne lesa. „Tak zaspievaj ako slávik,“ poprosil ju ježko. Straka zaškriekala a rýchlo odletela. „Kto tvrdí, že vie všetko, nevie nič poriadne,“ zamrmlal ježko.</blockquote>', options: ['bájka', 'povesť', 'balada', 'hádanka'], answer: 0,
  explain: 'V <b>bájke</b> vystupujú zvieratá, ktoré konajú ako ľudia, a z príbehu vyplýva ponaučenie. Tu ho vysloví ježko.',
  why: [, 'povesť sa viaže na miesto alebo osobu.', 'balada je veršovaná, má pochmúrny dej a tragický koniec.', 'hádanka čaká na uhádnutie odpovede.'] },
{ type: 'text', topic: 'pravopis', q: `Doplň do vety prídavné meno utvorené od názvu krajiny Nórsko.<blockquote>Polárnici si obliekli hrubé ${gap} svetre.</blockquote>`, answer: ['nórske'],
  explain: 'Od slova Nórsko je prídavné meno nórsky, v množnom čísle <b>nórske</b> svetre. Píšeme ho s malým písmenom.' },
{ type: 'text', topic: 'slova', q: 'Vypíš z nasledujúcej vety obe slová, ktoré majú navzájom opačný význam.<blockquote>Kto odíde z domu skoro, nemusí sa ponáhľať ako ten, kto odíde neskoro.</blockquote>', words: ['skoro', 'neskoro'],
  explain: 'Slová s opačným významom sú antonymá: <b>skoro – neskoro</b>.' },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete je nevyjadrený podmet?', options: ['Vonku celý deň pršalo.', 'Vrátili sa až večer.', 'Babička piekla koláče.', 'Na stole ležal list.'], answer: 1,
  explain: 'Vieme sa spýtať: Kto sa vrátil? <b>Oni</b>. Podmet vo vete nie je napísaný, ale poznáme ho z tvaru slovesa.',
  why: ['to je jednočlenná veta, nedá sa spýtať „kto pršal?“.', , 'podmet je babička.', 'podmet je list.'] },
{ type: 'choice', topic: 'literatura', ctx: 'd', q: 'Ktorý umelecký prostriedok je vo verši „Kufre driemu na peróne“?', options: ['prirovnanie', 'zdrobnenina', 'personifikácia', 'zvukomaľba'], answer: 2,
  explain: 'Kufre sú neživé, ale driemu ako ľudia. Prenášanie ľudských vlastností na neživé veci je <b>personifikácia</b>.',
  why: ['chýba slovo ako.', 'nijaké slovo tu nie je zdrobnené.', , 'zvukomaľba napodobňuje zvuky, napríklad bum alebo cvendžať.'] },
{ type: 'text', topic: 'literatura', ctx: 'd', q: 'Vypíš z básne spojenie prídavného a podstatného mena, ktorým je metaforicky pomenovaný vlak.', answer: ['starý had'],
  explain: 'Vlak je dlhý a kľukatí sa po koľajach, preto ho báseň nazýva <b>starý had</b>.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety slovo učiteľ v správnom tvare množného čísla.<blockquote>Na stretnutí sme spomínali na našich bývalých ${gap}.</blockquote>`, answer: ['učiteľov'],
  explain: 'Spomínali sme (na koho? na čo?), to je akuzatív množného čísla: na <b>učiteľov</b>.' },
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete vyznačená častica vyjadruje, že si hovoriaci <b>nie je istý</b>?', options: ['<mark>Určite</mark> prídem.', '<mark>Azda</mark> prídem.', '<mark>Veru</mark> prídem.', '<mark>Samozrejme</mark>, prídem.'], answer: 1,
  explain: '<b>Azda</b> znamená možno. Ostatné častice vyjadrujú istotu.' }
] };
