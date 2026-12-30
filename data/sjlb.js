import { table } from '../js/figs.js';
const gap = '<span class="gap">________</span>';
// Banka úloh pre náhodný test a precvičovanie tém. Nové úlohy pridávaj na koniec, poradie určuje ich id.
// Prvé písmeno kľúča ukážky je jej miesto v teste: a, b, c = ukážky 1 – 3 (vždy 5 úloh s výberom a 2 s krátkou odpoveďou), d = báseň (1 + 1).
export const sjlb = { id: 'sjlb', contexts: {
  a1: { title: 'Ukážka 1: Včely na streche školy', html: `<h3>Včely na streche školy</h3>
<p>Na streche základnej školy v Brezovej stoja od apríla tri úle. Stará sa o ne krúžok mladých včelárov, ktorý vedie učiteľ biológie Martin Hruška. V jednom úli žije v lete približne 50-tisíc včiel, v zime ich počet klesne asi na 10-tisíc. Mesto je pre včely prekvapivo dobrým miestom. V záhradách, parkoch a na balkónoch od marca do októbra stále niečo kvitne, kým na rozľahlých poliach kvitne len jedna plodina, a to iba krátko.</p>
<p>Keď včela nájde bohatý zdroj potravy, vráti sa do úľa a ostatným oznámi jeho polohu tancom. Smer a dĺžka pohybu prezrádzajú, kam a ako ďaleko majú letieť. Za celý život pritom jedna včela vyrobí len asi dvanástinu čajovej lyžičky medu.</p>
${table(['Mesiac', 'Vytočený med (kg)'], [['máj', 12], ['jún', 21], ['júl', 18], ['august', 6]])}
<p>Med si môžu žiaci a rodičia kúpiť v školskom bufete. Zo zárobku krúžok nakúpi ochranné kombinézy.</p>` },
  a2: { title: 'Ukážka 1: Beh okolo jazera', html: `<h3>Beh okolo jazera</h3>
<p>Mesto Jazernica pozýva na 8. ročník Behu okolo jazera. Podujatie sa uskutoční v sobotu 23. mája bez ohľadu na počasie. Prihlásiť sa treba cez internet do 20. mája, na mieste sa registrovať nedá. Štartovné čísla sa vydávajú pri lodenici od 8.00, najneskôr však pol hodiny pred štartom danej trate.</p>
${table(['Trať', 'Vek', 'Štart', 'Štartovné'], [['Rodinná, 1 km', 'bez obmedzenia', '9.30', 'zadarmo'], ['Žiacka, 3 km', '10 – 15 rokov', '10.00', '3 €'], ['Hlavná, 10 km', 'od 16 rokov', '11.00', '10 €']])}
<p>Bežci do 15 rokov potrebujú písomný súhlas rodiča. Na trati budú dve občerstvovacie stanice s vodou a ovocím. Prosíme účastníkov, aby si priniesli vlastný pohár, pretože jednorazové plastové poháre už nepoužívame. Psy môžu bežať iba na rodinnej trati a musia byť na vôdzke.</p>
<p>Víťazi jednotlivých tratí získajú drevenú medailu, ktorú vyrobili žiaci miestnej umeleckej školy. Celý výťažok z podujatia poputuje na vyčistenie brehov jazera.</p>` },
  b1: { title: 'Ukážka 2: Dedina, ktorá zhasína', html: `<h3>Dedina, ktorá zhasína</h3>
<p>Tmavá Hora má 640 obyvateľov a jednu zvláštnosť. Každú noc o jedenástej tu zhasne verejné osvetlenie. Nie je to porucha a nejde ani o peniaze. Obyvatelia si to sami odhlasovali, aby nad svojimi strechami opäť videli Mliečnu cestu.</p>
<p>„Keď som bol malý, hviezdy sme brali ako samozrejmosť,“ hovorí starosta Peter Vrábel. „Potom sme na každý stĺp zavesili silnú lampu a nebo zmizlo.“ Nápad zhasínať priniesla pred troma rokmi študentka Lucia Horná, ktorá pozoruje netopiere. Všimla si, že prílišné svetlo ich vyháňa z podkrovia kostola.</p>
<p>Nie všetci súhlasili hneď. Starší ľudia sa obávali zlodejov a úrazov. Obec preto na tri mesiace spustila skúšobnú prevádzku a pri schodoch nechala celú noc svietiť malé lampy namierené k zemi. Počet krádeží sa nezvýšil a netopiere sa vrátili. Dnes do obce prichádzajú pozorovatelia oblohy z celého Slovenska a miestny penzión má v auguste plno.</p>` },
  b2: { title: 'Ukážka 2: Jazyk, ktorým hovoria ruky', html: `<h3>Jazyk, ktorým hovoria ruky</h3>
<p>Barbora Kováčová má pätnásť rokov a ovláda štyri jazyky. Po slovensky hovorí doma s mamou, angličtinu a nemčinu sa učí v škole. Štvrtý jazyk nepočuť. Slovenský posunkový jazyk sa naučila kvôli mladšiemu bratovi Tomášovi, ktorý sa narodil nepočujúci.</p>
<p>Mnohí ľudia si myslia, že posunkový jazyk je na celom svete rovnaký. Nie je to pravda. Nepočujúci Slovák a nepočujúci Američan by si rozumeli len čiastočne, lebo každý posunkový jazyk má vlastné posunky aj vlastnú gramatiku. Dôležité nie sú iba ruky. Zdvihnuté obočie môže zmeniť oznámenie na otázku a výraz tváre má podobnú úlohu ako tón hlasu.</p>
<p>Barbora vedie od septembra v škole kurz pre spolužiakov. Na prvú hodinu prišli štyria, dnes ich chodí dvadsaťšesť. „Najťažšie nie je zapamätať si posunky, ale prestať sa hanbiť,“ smeje sa. Tomášovi sa vďaka kurzu na školskom dvore otvoril svet. Cez prestávky sa už nerozpráva iba so sestrou.</p>` },
  c1: { title: 'Ukážka 3: Zelený kabát', html: `<h3>Zelený kabát</h3>
<p>Ten kabát som kúpila v obchode s obnoseným oblečením za štyri eurá. Bol zelený ako fľaša a siahal mi po kolená. Až doma som vo vrecku nahmatala papierik.</p>
<p><i>Anna, kľúč je tam, kde vždy. Počkám ťa do siedmej. J.</i></p>
<p>„Starý odkaz,“ mykla plecami mama. „Vyhoď ho.“</p>
<p>Nevyhodila som ho. Celý večer mi ležal na stole a mlčal. Kto bola Anna? A dočkal sa jej J.?</p>
<p>Na druhý deň som sa vrátila do obchodu. Predavačka si nasadila okuliare, prečítala odkaz a zbledla. Potom sa posadila na debnu s topánkami.</p>
<p>„To je písmo môjho brata Jozefa,“ povedala napokon. „Anna je jeho žena. Ten kabát nosila, keď spolu začali chodiť.“</p>
<p>„A dočkal sa?“ vyhŕkla som.</p>
<p>Zasmiala sa. „Dočkal. Prišla o pol ôsmej. Odvtedy mešká už tridsaťjeden rokov.“</p>
<p>Kabát som jej chcela vrátiť, ale iba pokrútila hlavou. Papierik si však nechala. Keď som vychádzala, už držala v ruke telefón.</p>` },
  c2: { title: 'Ukážka 3: Kapitán', html: `<h3>Kapitán</h3>
<p>Pred finále nám tréner oznámil, že kapitánom bude Samo. Ten Samo, ktorý za celú sezónu nestrelil ani gól.</p>
<p>„To je vtip?“ zašepkal Viktor. Päť rokov som bol jeho najlepší kamarát a vedel som, že kapitánsku pásku už v duchu videl na svojom rukáve.</p>
<p>Samo si ju navliekol nešikovne ako rukavicu na nohu. Potom prešiel po šatni a každému niečo povedal. Brankárovi pripomenul, že súper strieľa k ľavej žrdi. Malému Filipovi zaviazal šnúrku. Pri Viktorovi sa zastavil. „Bez teba to nedáme,“ povedal.</p>
<p>V poslednej minúte bol stav jedna jedna. Lopta sa odrazila k Samovi. Pred ním stál už iba brankár a na tribúne sa postavil jeho otec. Stačilo vystreliť. Samo však zbadal, že Viktor stojí lepšie, a prihral mu.</p>
<p>Gól. Tribúna vybuchla. Viktor bežal s rozpaženými rukami cez celé ihrisko. Až pri striedačke zastal, vrátil sa a zdvihol Sama na plecia.</p>
<p>„Už vieš, prečo on?“ spýtal sa ma tréner.</p>
<p>Vedel som to od tej šnúrky.</p>` },
  d1: { title: 'Báseň: Ráno v meste', html: `<h3>Ráno v meste</h3><p class="poem">Električka cinká do ticha,
ulica sa ešte oblieka.
Pekáreň už teplom dýcha,
svetlo steká ako rieka.

Slnko, zlatá minca dňa,
kotúľa sa po streche.
Kto si ju dnes nájde, má
celé ráno v úsmeve.</p>` },
  d2: { title: 'Báseň: Môj tieň', html: `<h3>Môj tieň</h3><p class="poem">Na poludnie je môj tieň
drobček, čo sa nohy drží.
Večer, keď už hasne deň,
obrom je a v tráve leží.

Nemá ústa, nemá hlas,
všade so mnou verne chodí.
V tme sa stratí, ráno zas
pri nohách sa znovu zrodí.</p>` }
}, questions: [
/* ---- a1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Ktoré tvrdenie vyplýva z ukážky?', options: ['Úle postavili na školskom dvore.', 'V zime je v úli približne päťkrát menej včiel ako v lete.', 'Med zo školy sa predáva v obchodoch po celom meste.', 'Krúžok vedie rodič jedného zo žiakov.'], answer: 1,
  explain: 'V lete žije v úli asi 50-tisíc včiel, v zime asi 10-tisíc. 50 : 10 = 5, teda päťkrát menej.',
  why: ['úle stoja na streche školy.', , 'med sa predáva v školskom bufete.', 'krúžok vedie učiteľ biológie.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Ktoré tvrdenie zodpovedá údajom v tabuľke?', options: ['V máji vytočili viac medu ako v júli.', 'V auguste vytočili polovicu júlového množstva.', 'Najviac medu vytočili v júli.', 'V júni vytočili viac medu ako v máji a v auguste spolu.'], answer: 3,
  explain: 'V júni vytočili 21 kg. V máji a v auguste spolu 12 + 6 = 18 kg, čo je menej.',
  why: ['v máji to bolo 12 kg, v júli 18 kg.', '6 kg je tretina z 18 kg, nie polovica.', 'najviac medu bolo v júni, 21 kg.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'a1', q: 'Prečo je podľa ukážky mesto pre včely dobrým miestom?', options: ['Rastliny v ňom kvitnú postupne počas dlhého obdobia.', 'Je v ňom teplejšie ako na poliach.', 'Včely v ňom nemajú nijakých nepriateľov.', 'Na veľkej ploche v ňom kvitne jedna plodina.'], answer: 0,
  explain: 'V texte sa píše, že v záhradách, parkoch a na balkónoch od marca do októbra stále niečo kvitne. Včely tak majú potravu celé mesiace.',
  why: [, 'o teplote ukážka nehovorí.', 'o nepriateľoch včiel ukážka nehovorí.', 'to platí o poliach, nie o meste.'] },
{ type: 'choice', topic: 'slova', ctx: 'a1', q: 'Ktorým slovom možno nahradiť vyznačené slovo tak, aby sa význam nezmenil?<blockquote>…na <mark>rozľahlých</mark> poliach kvitne len jedna plodina…</blockquote>', options: ['úrodných', 'vzdialených', 'rozsiahlych', 'opustených'], answer: 2,
  explain: 'Rozľahlý znamená zaberajúci veľkú plochu, teda <b>rozsiahly</b>. Ostatné slová hovoria o inej vlastnosti polí.' },
{ type: 'choice', topic: 'tvary', ctx: 'a1', q: 'Ktoré podstatné meno sa skloňuje podľa vzoru žena?', options: ['miesto', 'lyžička', 'učiteľ', 'smer'], answer: 1,
  explain: 'Slovo <b>lyžička</b> je ženského rodu, končí sa na -a a pred ním je tvrdá spoluhláska k: bez lyžičky ako bez ženy.',
  why: ['vzor mesto (stredný rod).', , 'vzor chlap (mužský životný rod).', 'vzor dub (mužský neživotný rod).'] },
{ type: 'text', topic: 'slova', ctx: 'a1', q: 'Vypíš z prvého odseku ukážky podstatné meno, ktoré pomenúva ľudí chovajúcich včely.', answer: ['včelárov', 'včelári', 'včelár'],
  explain: 'Je to slovo <b>včelárov</b> (mladých včelárov). Vzniklo zo slova včela príponou -ár, ktorou sa tvoria názvy ľudí podľa činnosti, podobne ako rybár či lekár.' },
{ type: 'text', topic: 'pravopis', ctx: 'a1', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>Do včelárskeho krúžku chodí 19 žiakov.</blockquote>', answer: ['devätnásť'],
  explain: 'Správne je <b>devätnásť</b>: po v píšeme ä ako v slove deväť, ale t je tvrdé. Koncovka -násť má dlhé á a mäkké ť.' },
/* ---- a2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Dvanásťročná Nela pobeží žiacku trať. Dokedy najneskôr si musí vyzdvihnúť štartovné číslo?', options: ['do 8.00', 'do 9.00', 'do 9.30', 'do 10.00'], answer: 2,
  explain: 'Žiacka trať štartuje o 10.00 a čísla sa vydávajú najneskôr pol hodiny pred štartom, teda do <b>9.30</b>.',
  why: ['o 8.00 sa čísla začínajú vydávať.', 'to platí pre rodinnú trať, ktorá štartuje o 9.30.', , 'o 10.00 je už štart.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Ktoré tvrdenie je podľa ukážky pravdivé?', options: ['Kto sa neprihlási cez internet, nemôže sa prihlásiť ani v deň pretekov.', 'Ak bude pršať, podujatie sa zruší.', 'Šestnásťročný bežec môže súťažiť na žiackej trati.', 'Na hlavnej trati možno bežať so psom na vôdzke.'], answer: 0,
  explain: 'V texte sa píše, že sa treba prihlásiť cez internet a na mieste sa registrovať nedá.',
  why: [, 'podujatie sa koná bez ohľadu na počasie.', 'žiacka trať je pre vek 10 – 15 rokov.', 'psy môžu bežať iba na rodinnej trati.'] },
{ type: 'choice', topic: 'citanie', ctx: 'a2', q: 'Ktorá informácia sa v ukážke <b>nenachádza</b>?', options: ['dĺžka hlavnej trate', 'na čo sa použijú vybrané peniaze', 'kde sa vydávajú štartovné čísla', 'koľko bežcov organizátori očakávajú'], answer: 3,
  explain: 'O očakávanom počte bežcov sa v texte nepíše nič.',
  why: ['hlavná trať má 10 km.', 'peniaze pôjdu na vyčistenie brehov jazera.', 'čísla sa vydávajú pri lodenici.', ,] },
{ type: 'choice', topic: 'literatura', ctx: 'a2', q: 'Ktorý slohový útvar predstavuje ukážka?', options: ['charakteristiku', 'oznámenie', 'rozprávanie', 'životopis'], answer: 1,
  explain: 'Ukážka stručne a vecne informuje, čo, kde a kedy sa uskutoční a za akých podmienok. To sú znaky <b>oznámenia</b>.',
  why: ['charakteristika opisuje vlastnosti osoby.', , 'rozprávanie má dej a postavy.', 'životopis uvádza údaje o živote jednej osoby.'] },
{ type: 'choice', topic: 'skladba', ctx: 'a2', q: 'Prečo je v nasledujúcej vete čiarka?<blockquote>Prosíme účastníkov, aby si priniesli vlastný pohár.</blockquote>', options: ['Oddeľuje oslovenie.', 'Oddeľuje členy viacnásobného vetného člena.', 'Oddeľuje hlavnú vetu od vedľajšej.', 'Oddeľuje citoslovce.'], answer: 2,
  explain: 'V súvetí sú dva prísudky: prosíme – priniesli. Vedľajšia veta sa začína spojkou <b>aby</b> a od hlavnej ju oddeľuje čiarka.' },
{ type: 'text', topic: 'tvary', ctx: 'a2', q: `Doplň do vety slovo <b>dieťa</b> v správnom tvare.<blockquote>Na rodinnú trať sa prihlásilo sedemdesiat ${gap}.</blockquote>`, answer: ['detí'],
  explain: 'Po číslovke sedemdesiat nasleduje genitív množného čísla (bez koho?): <b>detí</b>. Na konci je dlhé í.' },
{ type: 'text', topic: 'slova', ctx: 'a2', q: 'Vypíš z posledného odseku ukážky podstatné meno, ktoré pomenúva získané peniaze.', answer: ['výťažok'],
  explain: 'Je to slovo <b>výťažok</b>, teda peniaze, ktoré podujatie prinieslo. Príbuzné je sloveso vyťažiť.' },
/* ---- b1 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Prečo sa v obci v noci zhasína?', options: ['Obec potrebuje ušetriť peniaze.', 'Osvetlenie je pokazené.', 'Rozhodol o tom sám starosta.', 'Obyvatelia chceli opäť vidieť hviezdnu oblohu.'], answer: 3,
  explain: 'Obyvatelia si zhasínanie odhlasovali, aby nad svojimi strechami opäť videli Mliečnu cestu.',
  why: ['text hovorí, že nejde o peniaze.', 'text hovorí, že to nie je porucha.', 'rozhodli o tom obyvatelia hlasovaním.', ,] },
{ type: 'choice', topic: 'citanie', ctx: 'b1', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Skúšobná prevádzka trvala tri roky.', 'Niektorí obyvatelia mali zo zhasínania obavy.', 'Počas skúšobnej prevádzky svietili pri schodoch malé lampy.', 'Netopiere žili v podkroví kostola.'], answer: 0,
  explain: 'Skúšobná prevádzka trvala <b>tri mesiace</b>. Pred troma rokmi priniesla Lucia Horná svoj nápad.',
  why: [, 'starší ľudia sa obávali zlodejov a úrazov, tvrdenie je teda správne.', 'obec ich tam nechala svietiť celú noc, tvrdenie je teda správne.', 'svetlo ich odtiaľ vyháňalo a potom sa vrátili, tvrdenie je teda správne.'] },
{ type: 'choice', topic: 'slova', ctx: 'b1', q: 'Čo znamenajú slová starostu „hviezdy sme brali ako samozrejmosť“?', options: ['Hviezdy sme dobre poznali podľa mien.', 'Zdalo sa nám bežné, že ich vidíme.', 'Hviezdy sme si nikdy nevšimli.', 'Na hviezdy sme sa pozerali každý večer.'], answer: 1,
  explain: 'Brať niečo ako samozrejmosť znamená považovať to za bežné a neuvažovať o tom, že by sme o to mohli prísť.' },
{ type: 'choice', topic: 'pravopis', ctx: 'b1', q: 'V ktorej možnosti sú vo vnútri vety správne napísané oba výrazy?', options: ['Slovenské obce, Nízke Tatry', 'slovenské obce, Nízke tatry', 'slovenské obce, Nízke Tatry', 'Slovenské obce, nízke Tatry'], answer: 2,
  explain: 'Prídavné meno <b>slovenské</b> nie je vlastným menom, píše sa s malým písmenom. V názve pohoria <b>Nízke Tatry</b> sa s veľkým písmenom píšu obe slová, lebo Tatry sú vlastným menom samy osebe.' },
{ type: 'choice', topic: 'literatura', ctx: 'b1', q: 'Na čo slúži v ukážke priama reč starostu?', options: ['Oživuje text osobnou spomienkou.', 'Vysvetľuje odborný pojem.', 'Opisuje, ako starosta vyzerá.', 'Vyvracia názor Lucie Hornej.'], answer: 0,
  explain: 'Starosta vlastnými slovami spomína na detstvo a na to, ako hviezdy zmizli. Čitateľ tak spozná skúsenosť konkrétneho človeka, nielen fakty.' },
{ type: 'text', topic: 'tvary', ctx: 'b1', q: 'Vypíš z nasledujúcej vety číslovku.<blockquote>Obec preto na tri mesiace spustila skúšobnú prevádzku.</blockquote>', answer: ['tri'],
  explain: 'Číslovka vyjadruje počet alebo poradie. Pýtame sa: na koľko mesiacov? Na <b>tri</b>.' },
{ type: 'text', topic: 'slova', ctx: 'b1', q: 'Vypíš z prvého odseku ukážky podstatné meno utvorené od prídavného mena príponou -osť.', answer: ['zvláštnosť'],
  explain: 'Z prídavného mena zvláštny vzniklo príponou -osť podstatné meno <b>zvláštnosť</b>. Podobne: rýchly – rýchlosť.' },
/* ---- b2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Ktoré tvrdenie je podľa ukážky pravdivé?', options: ['Posunkové jazyky majú vo všetkých krajinách rovnakú gramatiku.', 'Tomáš je starší ako Barbora.', 'Na kurz chodí dnes viac žiakov ako na začiatku.', 'Barbora sa posunkový jazyk naučila na školskom kurze.'], answer: 2,
  explain: 'Na prvú hodinu prišli štyria žiaci, dnes ich chodí dvadsaťšesť.',
  why: ['každý posunkový jazyk má vlastnú gramatiku.', 'Tomáš je jej mladší brat.', , 'kurz v škole sama vedie, jazyk sa naučila kvôli bratovi.'] },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Čo možno podľa ukážky v posunkovom jazyku vyjadriť zdvihnutým obočím?', options: ['že ide o otázku', 'že s niečím súhlasíme', 'že sa lúčime', 'že sme nerozumeli'], answer: 0,
  explain: 'V druhom odseku sa píše: Zdvihnuté obočie môže zmeniť oznámenie na <b>otázku</b>.' },
{ type: 'choice', topic: 'citanie', ctx: 'b2', q: 'Ako treba rozumieť vete „Tomášovi sa vďaka kurzu na školskom dvore otvoril svet“?', options: ['Tomáš začal lepšie počuť.', 'Tomáš odcestoval do zahraničia.', 'Školský dvor zväčšili.', 'Tomáš sa môže rozprávať s viacerými deťmi.'], answer: 3,
  explain: 'Ďalšia veta to vysvetľuje: cez prestávky sa už nerozpráva iba so sestrou. Spolužiaci sa naučili jeho jazyk.' },
{ type: 'choice', topic: 'tvary', ctx: 'b2', q: 'Ktoré sloveso z ukážky je v minulom čase?', options: ['hovorí', 'prišli', 'vedie', 'rozpráva'], answer: 1,
  explain: '<b>Prišli</b> hovorí o tom, čo sa už stalo (včera prišli). Ostatné slovesá sú v prítomnom čase (teraz hovorí, vedie, rozpráva).' },
{ type: 'choice', topic: 'slova', ctx: 'b2', q: 'Ktoré slovo má opačný význam ako slovo <b>čiastočne</b>?', options: ['sčasti', 'občas', 'úplne', 'ťažko'], answer: 2,
  explain: 'Čiastočne znamená nie celkom, iba do istej miery. Opakom je <b>úplne</b>.',
  why: ['má rovnaký význam, je to synonymum.', 'hovorí o čase, nie o miere.', , 'hovorí o náročnosti.'] },
{ type: 'text', topic: 'pravopis', ctx: 'b2', q: `Doplň do vety prídavné meno utvorené od názvu krajiny <b>Nemecko</b>.<blockquote>Barbora si do školy kúpila ${gap} slovník.</blockquote>`, answer: ['nemecký'],
  explain: 'Správne je <b>nemecký</b>: prídavné meno utvorené od názvu krajiny píšeme s malým písmenom a na konci má tvrdé ý ako vzor pekný.' },
{ type: 'text', topic: 'skladba', ctx: 'b2', q: 'Vypíš z nasledujúcej vety prísudok.<blockquote>Barbora vedie od septembra v škole kurz pre spolužiakov.</blockquote>', answer: ['vedie'],
  explain: 'Prísudok hovorí, čo robí podmet. Čo robí Barbora? <b>Vedie</b>. Slovo kurz je predmet (vedie koho, čo?).' },
/* ---- c1 ---- */
{ type: 'choice', topic: 'literatura', ctx: 'c1', q: 'Kto príbeh rozpráva?', options: ['predavačka v obchode', 'mama hlavnej postavy', 'nezúčastnený rozprávač v 3. osobe', 'postava, ktorá si kúpila kabát'], answer: 3,
  explain: 'Rozprávačka používa 1. osobu: kúpila som, vrátila som sa. Je to teda postava príbehu, ktorá si kabát kúpila.' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Ktoré tvrdenie vyplýva z ukážky?', options: ['Predavačka je Annina sestra.', 'Anna prišla neskôr, ako ju Jozef v odkaze žiadal.', 'Predavačka si kabát nechala.', 'Mama vedela, kto odkaz napísal.'], answer: 1,
  explain: 'Jozef napísal, že počká do siedmej. Anna prišla o pol ôsmej, teda o polhodinu neskôr.',
  why: ['predavačka je sestra Jozefa.', , 'nechala si iba papierik, kabát odmietla.', 'mama len povedala, že je to starý odkaz.'] },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Prečo predavačka po prečítaní odkazu zbledla?', options: ['Spoznala písmo svojho brata.', 'Zľakla sa, že bude musieť vrátiť peniaze.', 'Odkaz bol výhražný.', 'Spomenula si, že kabát predala omylom.'], answer: 0,
  explain: 'Hneď potom povie: „To je písmo môjho brata Jozefa.“ Odkaz ju prekvapil, lebo sa týkal jej vlastnej rodiny.' },
{ type: 'choice', topic: 'literatura', ctx: 'c1', q: 'Ktorý umelecký prostriedok je vo vete o odkaze „Celý večer mi ležal na stole a mlčal“?', options: ['prirovnanie', 'rým', 'personifikácia', 'zdrobnenina'], answer: 2,
  explain: 'Papier nevie hovoriť ani mlčať, to dokáže iba človek. Preniesť ľudskú vlastnosť na vec je <b>personifikácia</b> (zosobnenie).' },
{ type: 'choice', topic: 'citanie', ctx: 'c1', q: 'Ako myslela predavačka vetu „Odvtedy mešká už tridsaťjeden rokov“?', options: ['Jozef na Annu stále čaká.', 'Anna Jozefa pred rokmi opustila.', 'Predavačka chodí neskoro do práce.', 'Anna je s Jozefom dodnes a stále chodí neskoro.'], answer: 3,
  explain: 'Predavačka sa pri tom smeje. Anna je Jozefova žena, prišla, zostala s ním a meškanie je jej zvyk.' },
{ type: 'text', topic: 'slova', ctx: 'c1', q: 'Vypíš z prvého odseku ukážky prídavné meno, ktoré prezrádza, že oblečenie v obchode už niekto nosil.', answer: ['obnoseným', 'obnosené', 'obnosený'],
  explain: 'Je to slovo <b>obnoseným</b>. Súvisí so slovesom nosiť: obnosené oblečenie už niekto používal.' },
{ type: 'text', topic: 'pravopis', ctx: 'c1', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Anna b__vala neďaleko a Jozef ju vždy v__tal m__lým pohľadom.</blockquote>', words: ['bývala', 'vítal', 'milým'],
  explain: '<b>Bývala</b> – vybrané slovo bývať. <b>Vítal</b> – slovo vítať nepatrí medzi vybrané slová, píše sa s mäkkým í. <b>Milým</b> – milý (príjemný) nie je vybrané slovo.' },
/* ---- c2 ---- */
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Prečo tréner vybral za kapitána práve Sama?', options: ['Strelil v sezóne najviac gólov.', 'Všíma si ostatných a pomáha im.', 'Jeho otec trénera poprosil.', 'Viktor kapitánom byť nechcel.'], answer: 1,
  explain: 'Samo povzbudil Viktora, poradil brankárovi a zaviazal šnúrku Filipovi. Rozprávač hovorí, že dôvod pochopil práve od tej šnúrky.',
  why: ['za celú sezónu nestrelil ani gól.', , 'otec zápas iba sledoval.', 'Viktor kapitánom byť chcel.'] },
{ type: 'choice', topic: 'citanie', ctx: 'c2', q: 'Ktoré tvrdenie je podľa ukážky <b>nesprávne</b>?', options: ['Viktor dúfal, že bude kapitánom.', 'Samo poradil brankárovi.', 'Samov otec sledoval zápas.', 'Posledný gól strelil Samo.'], answer: 3,
  explain: 'Samo mohol vystreliť, ale prihral Viktorovi. Gól strelil <b>Viktor</b>.',
  why: ['kapitánsku pásku už v duchu videl na svojom rukáve, tvrdenie je teda správne.', 'pripomenul mu, kam súper strieľa, tvrdenie je teda správne.', 'postavil sa na tribúne, tvrdenie je teda správne.', ,] },
{ type: 'choice', topic: 'literatura', ctx: 'c2', q: 'Ktorý umelecký prostriedok je vo vete „Samo si ju navliekol nešikovne ako rukavicu na nohu“?', options: ['prirovnanie', 'personifikácia', 'rým', 'zdrobnenina'], answer: 0,
  explain: 'Dve veci sa porovnávajú pomocou slova <b>ako</b>. To je prirovnanie.' },
{ type: 'choice', topic: 'slova', ctx: 'c2', q: 'Čo znamená v ukážke veta „Tribúna vybuchla“?', options: ['Na tribúne vznikol požiar.', 'Diváci odišli z tribúny.', 'Diváci začali hlasno jasať.', 'Diváci sa na tribúne pohádali.'], answer: 2,
  explain: 'Slovo vybuchla je použité v prenesenom význame. Po góle sa na tribúne naraz ozval veľký krik a radosť.' },
{ type: 'choice', topic: 'literatura', ctx: 'c2', q: 'Ktorý moment je vyvrcholením príbehu?', options: ['Tréner oznamuje meno kapitána.', 'Samo prihráva Viktorovi v poslednej minúte.', 'Samo prechádza po šatni.', 'Tréner sa pýta rozprávača, či už rozumie.'], answer: 1,
  explain: 'Vyvrcholenie je najnapínavejšie miesto deja. Je posledná minúta, stav je nerozhodný a Samo sa musí rozhodnúť, či vystrelí, alebo prihrá.' },
{ type: 'text', topic: 'tvary', ctx: 'c2', q: 'Vypíš z nasledujúcej vety prídavné meno.<blockquote>Malému Filipovi zaviazal šnúrku.</blockquote>', answer: ['Malému', 'malému', 'malý'],
  explain: 'Pýtame sa: akému Filipovi? <b>Malému</b>. Prídavné meno vyjadruje vlastnosť podstatného mena.' },
{ type: 'text', topic: 'tvary', ctx: 'c2', q: `Doplň do vety slovo <b>hráč</b> v správnom tvare množného čísla.<blockquote>Tréner sa po zápase porozprával so všetkými ${gap}.</blockquote>`, answer: ['hráčmi'],
  explain: 'Predložka so sa spája s inštrumentálom (s kým?): so všetkými <b>hráčmi</b>.' },
/* ---- básne ---- */
{ type: 'choice', topic: 'literatura', ctx: 'd1', q: 'Aký rým je v prvej strofe básne?', options: ['združený (aabb)', 'obkročný (abba)', 'striedavý (abab)', 'strofa sa nerýmuje'], answer: 2,
  explain: 'Rýmuje sa prvý verš s tretím (ticha – dýcha) a druhý so štvrtým (oblieka – rieka). Rýmy sa striedajú: <b>abab</b>.' },
{ type: 'text', topic: 'literatura', ctx: 'd1', q: 'Vypíš z prvej strofy básne celý verš, v ktorom je prirovnanie.', answer: ['svetlo steká ako rieka'],
  explain: 'Prirovnanie spoznáme podľa slova ako: <b>svetlo steká ako rieka</b>. Svetlo sa prirovnáva k rieke. Verš je jeden riadok básne.' },
{ type: 'choice', topic: 'literatura', ctx: 'd2', q: 'Prečo sa tieň v prvej strofe z drobčeka zmení na obra?', options: ['Dieťa počas dňa vyrástlo.', 'Večer je slnko nízko a tiene sú dlhé.', 'Dieťa sa tieňa začalo báť.', 'V tráve ležal niekto iný.'], answer: 1,
  explain: 'Na poludnie je slnko vysoko a tieň je krátky. Večer je slnko nízko nad obzorom a tieň sa predĺži. Básnik to vyjadril slovami drobček a obor.' },
{ type: 'text', topic: 'literatura', ctx: 'd2', q: 'Vypíš z prvej strofy básne slovo, ktorým je metaforicky pomenovaný krátky tieň.', answer: ['drobček'],
  explain: 'Krátky tieň na poludnie básnik nazval <b>drobček</b>, akoby bol malým dieťaťom, ktoré sa drží nohy.' },
/* ---- samostatné: veta ---- */
{ type: 'choice', topic: 'skladba', q: 'Ktorá veta má správne napísané čiarky?', options: ['Keď prestalo pršať vyšli sme na dvor.', 'Kúpila chlieb, maslo, a mlieko.', 'Môj brat, a sestra študujú v Košiciach.', 'Viem, že dnes prídeš neskoro.'], answer: 3,
  explain: 'Pred spojkou že sa začína vedľajšia veta, preto je tam čiarka.',
  why: ['čiarka chýba za slovom pršať, kde sa končí vedľajšia veta.', 'pred spojkou a pri vymenúvaní čiarka nepatrí.', 'dva podmety spojené spojkou a čiarkou neoddeľujeme.', ,] },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete je vyznačené slovo príslovkovým určením miesta?', options: ['Deti sa hrali <mark>vonku</mark>.', '<mark>Včera</mark> celý deň snežilo.', 'Zadanie si čítal <mark>pozorne</mark>.', 'Peter kúpil <mark>chlieb</mark>.'], answer: 0,
  explain: 'Príslovkové určenie miesta odpovedá na otázky kde? kam? odkiaľ? Kde sa hrali? <b>Vonku</b>.',
  why: [, 'kedy? – príslovkové určenie času.', 'ako? – príslovkové určenie spôsobu.', 'koho, čo? – predmet.'] },
{ type: 'choice', topic: 'skladba', q: 'Ktorá z viet je súvetie?', options: ['Po obede pôjdeme s celou triedou do kina.', 'Na stole ležali zošity, perá a pravítka.', 'Otec uvaril polievku a mama upiekla koláč.', 'Môj starší brat sa chce stať lekárom.'], answer: 2,
  explain: 'Súvetie má aspoň dva prísudky, každý vo vlastnej vete: otec <b>uvaril</b> – mama <b>upiekla</b>. Ostatné vety majú jeden prísudok.' },
{ type: 'choice', topic: 'skladba', q: 'Ktorá veta je jednočlenná?', options: ['Prišli sme neskoro.', 'Celú noc husto snežilo.', 'Vlak má meškanie.', 'Zajtra cestujem domov.'], answer: 1,
  explain: 'V jednočlennej vete nie je podmet a nedá sa ani doplniť. Kto snežil? Nikto. Slovesá prišli sme a cestujem majú nevyjadrený podmet my a ja, preto sú vety dvojčlenné.' },
{ type: 'choice', topic: 'skladba', q: 'V ktorej vete <b>chýba</b> čiarka?', options: ['Mama upiekla koláč aj chlieb.', 'Cestou domov sme stretli susedu.', 'Po daždi sa nad lesom ukázala dúha.', 'Janka podaj mi ten zošit.'], answer: 3,
  explain: 'Janka je oslovenie a oslovenie sa vždy oddeľuje čiarkou: <b>Janka, podaj mi ten zošit.</b>' },
/* ---- literatúra ---- */
{ type: 'choice', topic: 'literatura', q: 'Urči žáner, z ktorého pochádza nasledujúci text.<blockquote>Kde bolo, tam bolo, žil raz kráľ a mal tri dcéry. Najmladšiu uniesol deväťhlavý drak a kráľ sľúbil polovicu kráľovstva tomu, kto ju vyslobodí.</blockquote>', options: ['rozprávka', 'bájka', 'povesť', 'balada'], answer: 0,
  explain: 'Ustálený začiatok, číslo tri, nadprirodzená bytosť a sľúbená polovica kráľovstva sú typické znaky <b>rozprávky</b>.',
  why: [, 'v bájke vystupujú zvieratá s ľudskými vlastnosťami a má ponaučenie.', 'povesť sa viaže na skutočné miesto, osobu alebo udalosť.', 'balada je báseň s pochmúrnym dejom a tragickým koncom.'] },
{ type: 'choice', topic: 'literatura', q: 'V ktorej možnosti je personifikácia?', options: ['oči ako dva uhlíky', 'zelená jarná tráva', 'vietor si spieva v komíne', 'domček, stromček, chodníček'], answer: 2,
  explain: 'Vietor nemôže spievať, to robí človek. Vietor tu dostal ľudskú vlastnosť, a to je personifikácia.',
  why: ['prirovnanie, spoznáš ho podľa slova ako.', 'obyčajné pomenovanie vlastností.', , 'zdrobneniny.'] },
{ type: 'choice', topic: 'literatura', q: 'Čo patrí do štruktúrovaného životopisu, ktorý posielame so žiadosťou o prijatie do práce?', options: ['priama reč a zápletka', 'prehľad vzdelania a skúseností', 'rýmy a strofy', 'opis nálady v prírode'], answer: 1,
  explain: 'Štruktúrovaný životopis je úradný text. Prehľadne a vecne uvádza osobné údaje, <b>vzdelanie, skúsenosti</b> a schopnosti.' },
/* ---- pravopis ---- */
{ type: 'text', topic: 'pravopis', q: `Doplň do vety prídavné meno utvorené od názvu krajiny <b>Turecko</b>.<blockquote>V obývačke mali veľký ${gap} koberec.</blockquote>`, answer: ['turecký'],
  explain: 'Správne je <b>turecký</b>: malé písmeno, lebo ide o prídavné meno, a na konci tvrdé ý ako vzor pekný.' },
{ type: 'text', topic: 'pravopis', q: 'Napíš všetky tri neúplné slová so správne doplnenými i/í/y/ý.<blockquote>Nové l__že položil om__lom na schody a rozb__l si pri páde koleno.</blockquote>', words: ['lyže', 'omylom', 'rozbil'],
  explain: '<b>Lyže</b> – vybrané slovo. <b>Omylom</b> – príbuzné s vybraným slovom mýliť sa. <b>Rozbil</b> – od slovesa biť (udierať), píše sa mäkké i. Vybrané slovo byť znamená existovať.' },
{ type: 'text', topic: 'pravopis', q: 'Napíš číslovku z nasledujúcej vety slovom pravopisne správne.<blockquote>Na koncert prišlo 500 ľudí.</blockquote>', answer: ['päťsto'],
  explain: 'Píšeme <b>päťsto</b>, dovedna, s ä a s mäkkým ť, lebo číslovka je zložená zo slov päť a sto.' },
{ type: 'text', topic: 'pravopis', q: `Doplň do vety prídavné meno utvorené od názvu mesta <b>Praha</b>.<blockquote>Na raňajky si kúpili ${gap} šunku.</blockquote>`, answer: ['pražskú'],
  explain: 'Pri tvorení sa mení h na ž: Praha – <b>pražský</b>. Vo vete treba tvar pražskú (akú šunku?), s malým písmenom a s dlhým ú na konci.' },
/* ---- význam a tvorba slov ---- */
{ type: 'text', topic: 'slova', q: `Doplň posledné slovo známeho príslovia.<blockquote>Bez práce nie sú ${gap}.</blockquote>`, answer: ['koláče'],
  explain: 'Príslovie znie: Bez práce nie sú <b>koláče</b>. Hovorí, že kto chce niečo získať, musí sa o to pričiniť.' },
{ type: 'text', topic: 'slova', q: `Nahraď slovné spojenie jedným zloženým prídavným menom.<blockquote>stolček, ktorý má tri nohy = ${gap} stolček</blockquote>`, answer: ['trojnohý'],
  explain: 'Spojením základov tri (troj-) a noha vznikne zložené slovo <b>trojnohý</b>.' },
{ type: 'text', topic: 'slova', q: 'Vypíš z nasledujúcej vety obe slová, ktoré majú navzájom opačný význam.<blockquote>Kopec vyzeral z auta nízky, no pešo sa nám zdal veľmi vysoký.</blockquote>', words: ['nízky', 'vysoký'],
  explain: 'Slová s opačným významom sú antonymá. Tu je to dvojica <b>nízky – vysoký</b>.' },
{ type: 'text', topic: 'slova', q: 'Vypíš z nasledujúcej vety zdrobneninu.<blockquote>Na okne stál veľký kvetináč a v ňom rástol jediný kvietok.</blockquote>', answer: ['kvietok'],
  explain: 'Zdrobnenina pomenúva niečo malé alebo milé. Zo slova kvet vznikla príponou -ok zdrobnenina <b>kvietok</b>.' },
/* ---- tvary: krátka odpoveď ---- */
{ type: 'text', topic: 'tvary', q: `Doplň do vety slovo <b>ruka</b> v správnom tvare množného čísla.<blockquote>Babka nám mávala oboma ${gap}.</blockquote>`, answer: ['rukami'],
  explain: 'Pýtame sa: čím mávala? Je to inštrumentál množného čísla: <b>rukami</b>, podľa vzoru žena (ženami).' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety prídavné meno <b>dobrý</b> v 3. stupni.<blockquote>Je to náš ${gap} výsledok v celej sezóne.</blockquote>`, answer: ['najlepší'],
  explain: 'Slovo dobrý sa stupňuje nepravidelne: dobrý – lepší – <b>najlepší</b>.' },
{ type: 'text', topic: 'tvary', q: `Doplň do vety sloveso <b>niesť</b> v minulom čase.<blockquote>Chlapci včera ${gap} ťažké tašky až na tretie poschodie.</blockquote>`, answer: ['niesli'],
  explain: 'Chlapci (oni) včera <b>niesli</b>. V minulom čase je v množnom čísle vždy mäkké i: niesli, robili, boli.' },
{ type: 'text', topic: 'tvary', q: 'Vypíš z nasledujúcej vety zámeno.<blockquote>Včera stretol Marek pred kinom tvoju sesternicu.</blockquote>', answer: ['tvoju'],
  explain: 'Zámeno <b>tvoju</b> vyjadruje, komu niekto alebo niečo patrí (čiu sesternicu?). Je to privlastňovacie zámeno.' },
/* ---- tvary: výber ---- */
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete je vyznačené slovo spojkou?', options: ['Sadol si <mark>vedľa</mark> mňa.', 'Prišiel, <mark>lebo</mark> to sľúbil.', '<mark>Možno</mark> to stihneme.', 'Bežal <mark>rýchlo</mark>.'], answer: 1,
  explain: 'Spojka spája slová alebo vety. <b>Lebo</b> spája vety prišiel – sľúbil.',
  why: ['predložka, stojí pred zámenom v genitíve.', , 'častica, vyjadruje neistotu.', 'príslovka, bežal ako?'] },
{ type: 'choice', topic: 'tvary', q: 'Ktoré podstatné meno sa skloňuje podľa vzoru ulica?', options: ['ruža', 'škola', 'radosť', 'dlaň'], answer: 0,
  explain: 'Slovo <b>ruža</b> je ženského rodu, končí sa na -a a pred ním je mäkká spoluhláska ž: bez ruže ako bez ulice.',
  why: [, 'vzor žena, pred -a je obojaká spoluhláska l (bez školy).', 'vzor kosť (bez radosti).', 'dlaň je sama vzorom (bez dlane).'] },
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete je číslovka použitá správne?', options: ['Pred školou čakali dva chlapci.', 'Pred školou čakali dve chlapci.', 'Pred školou čakali dvaja chlapci.', 'Pred školou čakali dvoch chlapci.'], answer: 2,
  explain: 'Pri podstatných menách mužského životného rodu, ktoré pomenúvajú osoby, používame tvar <b>dvaja</b>: dvaja chlapci. Dva patrí k neživotným (dva stromy), dve k ženskému a strednému rodu (dve dievčatá).' },
{ type: 'choice', topic: 'tvary', q: 'V ktorej vete je sloveso v podmieňovacom spôsobe?', options: ['Pomôž mi s úlohou!', 'Zajtra ti pomôžem.', 'Včera mi sestra pomohla.', 'Rád by som ti pomohol.'], answer: 3,
  explain: 'Podmieňovací spôsob spoznáme podľa slova <b>by</b>: pomohol by som.',
  why: ['rozkazovací spôsob.', 'oznamovací spôsob, budúci čas.', 'oznamovací spôsob, minulý čas.', ,] }
] };
