// Data Velké arkány podle knihy „Cesta Tarotu“ (The Way of Tarot)
// Alejandro Jodorowsky & Marianne Costa — restaurovaný Marseillský tarot (Camoin–Jodorowsky)

const ARCANA_DATA = [
  {
    id: 0,
    numeral: "—",
    numeralNote: "Bez čísla",
    frenchName: "Le Mat",
    czechName: "Blázen",
    subtitle: "Svoboda, obrovský zdroj energie",
    series: "outer",
    seriesLabel: "Mimo desítky — čistá energie",
    mirrorId: 21,
    image: "assets/cards/00_le_mat.jpg",
    keywords: ["Svoboda", "Energie", "Cesta", "Hledání", "Původ", "Putování", "Podstata", "Osvobozující síla", "Iracionálno", "Chaos", "Únik", "Šílenství"],
    essence: "Blázen má jméno, ale nemá číslo — jako jediná karta Velké arkány není svázán číselnou hodnotou. Ztělesňuje prvotní neohraničenou energii, absolutní svobodu a tvůrčí impuls. Jako žolík v karetních hrách může zastoupit jakoukoli jinou kartu, aniž by se s ní ztotožnil. Jeho klíčová věta zní: „Všechny cesty jsou mou cestou.“",
    symbolism: [
      "Červené boty a červená hůl opírající se o zem ukazují mohutnou vitální sílu v neustálém pohybu.",
      "Modrá hůl přes rameno končí lžící a nese tělový vak prosvícený žlutým světlem — světlo Vědomí a podstatu zkušeností; v ruce skrývá drobný zelený lístek věčnosti.",
      "Čtyři žluté rolničky na opasku odpovídají čtyřem lidským centrům (Meče = intelekt, Poháry = emoce, Hole = sexualita a tvořivost, Mince = tělo a hmota).",
      "Modrá šelma za ním ho netrhá — spíše ho postrkuje kupředu nebo mu rozvazuje připoutanost k minulosti.",
      "Země pod jeho nohama modrá: všude, kam šlápne, činí půdu posvátnou a vnímavou."
    ],
    inReading: "Blázen přináší obrovský příval energie a nabíjí kartu, na kterou hledí. Pokud se od předchozí karty vzdaluje, značí odchod ze staré situace a přesun sil do nového projektu, místa či vztahu. Klade zásadní otázku: kam svou energii směřuješ? Ve stínu může ukazovat bloudění bez cíle, rozptýlenost, únik z reality nebo neukotvené šílenství. Je zrcadlem Bezejmenné arkány (XIII), která je jeho kostrou.",
    voice: "„Věděl jsi, že proměna vědomí je možná v každém okamžiku? Přestaň být vlastním svědkem, přestaň se pozorovat a staň se čistým činem. Pusť své ego vtisknuté v dětství a rozšiřuj své hranice bez konce. Pak vstoupíš do stavu nadvědomí, kde neexistuje žádný plán ani omyl — jen dokonalé gesto ve věčné přítomnosti.“",
    scenario: "Cítíš obrovský přetlak nevyužité energie a touhu nechat za sebou staré závazky, hranice a nálepky. Nemáš ještě přesný plán, ale víš, že musíš vyrazit na cestu a nechat se vést čistou životní silou."
  },
  {
    id: 1,
    numeral: "I",
    numeralNote: "1. stupeň (1. řada)",
    frenchName: "Le Bateleur",
    czechName: "Mág",
    subtitle: "Počátek a volba",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 11,
    image: "assets/cards/01_le_bateleur.jpg",
    keywords: ["Bystrost", "Iniciace", "Počátek", "Potřeba pomoci", "Obratnost", "Mládí", "Potenciál", "Konkretizace", "Volba", "Hra"],
    essence: "Mág nese číslo 1 — prvotní bod, z něhož v potenciálu vyvěrá celý vesmír. Vše je ještě možné, na stole před ním leží rozmanité nástroje a jeho váček působí bezedně. Zároveň stojí před nutností dospět: opustit mládeneckou iluzi, že může mít vše najednou, a konečně si vybrat jednu konkrétní cestu.",
    symbolism: [
      "Jeho stůl má jen tři viditelné nohy — čtvrtou nohu (ukotvení v realitě) musí doplnit sám svou volbou a činem.",
      "V rukou a na stole spojuje všechny čtyři živly Malé arkány: nůž (Meče), kalíšky (Poháry), hůlku (Hole) a mince (Mince).",
      "Klobouk ve tvaru ležaté osmičky (lemniskáty) spojuje nebeskou a pozemskou rovinu a ukazuje nekonečný potenciál mysli.",
      "Pravou rukou drží minci směřující dolů k hmotě, levou zvedá hůlku k nebi — je prostředníkem mezi duchem a konkrétním dílem.",
      "Mezi jeho nohama vyrůstá drobná rostlinka — první nesmělý začátek, který potřebuje péči."
    ],
    inReading: "Mág ohlašuje začátek nového podniku, rychlou mysl, obratnost a talent. Nechybí schopnosti — zbývá jednat a rozhodnout se. V rodinné a psychologické rovině představuje mladíka nebo vnitřního chlapce, který si potřebuje najít své místo a přijmout první závazek. Ve stínu značí manipulaci, kejklířství, roztěkanost nebo strach učinit volbu.",
    voice: "„Jsem v přítomnosti. Ať už chceš začít cokoli, právě teď je čas se zavázat. Celá má budoucnost je zasetá v rozhodnutích, která udělám v tomto okamžiku. Uvidíš-li všechny chvíle, kdy nežiješ tady a teď, pochopíš, že právě přítomný okamžik je místem věčnosti a zrození veškeré moci.“",
    scenario: "Stojíš na prahu nového projektu. Máš spoustu talentu, nápadů i nástrojů, ale zatím jen přešlapuješ mezi možnostmi. Nadešel čas přestat snít o tom, že zvládneš vše, a vybrat si jeden konkrétní první krok."
  },
  {
    id: 2,
    numeral: "II",
    numeralNote: "2. stupeň (1. řada)",
    frenchName: "La Papesse",
    czechName: "Velekněžka",
    subtitle: "Zrání, akumulace",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 12,
    image: "assets/cards/02_la_papesse.jpg",
    keywords: ["Víra", "Poznání", "Trpělivost", "Svatyně", "Věrnost", "Čistota", "Samota", "Ticho", "Přísnost", "Matriarchát", "Studium"],
    essence: "V Jodorowského numerologii není číslo 2 jen dualitou (1+1), ale čistou hodnotou akumulace a tichého zrání. Velekněžka je první ženou Velké arkány — zahalená, ponořená do studia a modlitby, shromažďuje vědění, energii a vnitřní hloubku předtím, než dojde k tvůrčímu výbuchu.",
    symbolism: [
      "Velekněžka sedí na vejci skrytém v záhybech svého šatu — je symbolem gestace, inkubace a trpělivého vysedávání budoucího zrození.",
      "Otevřená kniha v jejích rukou symbolizuje posvátné poznání, studium a tiché rozjímání nad zákonitostmi světa.",
      "Za jejím trůnem visí závoj oddělující vnější svět od vnitřní svatyně tajemství.",
      "Bílá tvář a závoj na hlavě odkazují na čistotu, zdrženlivost a odstup od tělesných vášní.",
      "Tři stupně její tiáry spojují intelektuální, emoční a duchovní úroveň."
    ],
    inReading: "Velekněžka ukazuje období tiché přípravy, studia, vnitřního zrání a trpělivosti — ještě není čas vyrazit ven. Často představuje silnou ženskou postavu (matku či babičku), která předává ideál čistoty a vzdělání. Ve stínu však ztělesňuje chladnou, přísnou a nedotknutelnou ženu, moralizující přísnost, tajnůstkářství či potlačenou něhu.",
    voice: "„Uzavřela jsem spojenectví s tajemstvím, kterému říkám Bůh. Od té chvíle nevidím v hmotném světě nic, co by nebylo Jeho projevem. Když rozjímám nad vlastním tělem, dřevem či kamenem, vnímám v nich tichou přítomnost Stvořitele. Nech věci dozrát v tichu, než promluvíš.“",
    scenario: "Cítíš, že ještě nenastal čas k akci. Potřebuješ se stáhnout do ticha, studovat, naslouchat intuici a v klidu nechat uzrát svůj záměr, stejně jako se v bezpečí skrývá vejce před vylíhnutím."
  },
  {
    id: 3,
    numeral: "III",
    numeralNote: "3. stupeň (1. řada)",
    frenchName: "L'Impératrice",
    czechName: "Císařovna",
    subtitle: "Tvůrčí výbuch, sebevyjádření",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 13,
    image: "assets/cards/03_limperatrice.jpg",
    keywords: ["Plodnost", "Tvořivost", "Svádění", "Touha", "Síla", "City", "Nadšení", "Příroda", "Elegance", "Hojnost", "Mládí"],
    essence: "Vše, co se v tichu nashromáždilo na 2. stupni (Velekněžka), na 3. stupni s hromovým nadšením propuká ven. Císařovna je tvůrčí výbuch bez předchozí zkušenosti — okamžik, kdy praská skořápka vejce a život se rozlévá do nespočtu barev, tvarů, emocí a tužeb.",
    symbolism: [
      "Štít s nedospělým žlutým orlem u jejího boku ukazuje rodící se sílu a ambici, která teprve nabírá křídla.",
      "Žezlo v levé ruce spočívá na jejím podbřišku — spojuje tvořivost, plodnost a duchovní moc.",
      "Její šat září červenou (vášeň, aktivita), modrou (vnímavost) a zelenou (příroda, růst), doplněnými zlatou korunou.",
      "V její hrudi a krku je patrný pohyb a expanze — jako mladická duše, která chce obejmout celý svět.",
      "Na rozdíl od zahalené Velekněžky ukazuje plně svou krásu, smyslnost a radost ze života."
    ],
    inReading: "Císařovna přináší vlnu tvořivosti, nadšení, smyslnosti, plodnosti a chuti překračovat hranice. Představuje ženskou tvůrčí stránku člověka nebo ženu plnou ohně a elegance. Jodorowsky ji přirovnává k duši dospívání — radostné a nespoutané, ale občas neschopné domyslet důsledky svých činů. Ve stínu může značit rozmařilost, povrchnost nebo tvůrčí chaos.",
    voice: "„Jsem tvořivost bez předem určeného cíle. Vybuchuji do nekonečného množství podob. Já barvím po zimě celou Zemi do zelena, já naplňuji nebe ptáky a oceány rybami. Když říkám ‚tvořit‘, myslím tím proměnu — to já dávám semínku puknout a vyrašit ke světlu.“",
    scenario: "Po dlouhém období příprav a ticha máš najednou obrovský přetlak inspirace, radosti a chuti tvořit, milovat a projevit se naplno, i kdyby to mělo být trochu nespoutané a bez přísného řádu."
  },
  {
    id: 4,
    numeral: "IIII",
    numeralNote: "4. stupeň (1. řada)",
    frenchName: "L'Empereur",
    czechName: "Císař",
    subtitle: "Stabilita a zvládnutí hmotného světa",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 14,
    image: "assets/cards/04_lempereur.jpg",
    keywords: ["Stabilita", "Autorita", "Moc", "Odpovědnost", "Racionalita", "Opora", "Vláda", "Hmota", "Pevnost", "Vedení", "Otec"],
    essence: "Číslo 4 (v Marseillském tarotu psané jako IIII) představuje čtverec, čtyři nohy stolu, čtyři světové strany a pevný základ hmotné reality. Císař je neotřesitelná stabilita — čtverka nemůže spadnout, pokud nepřijde skutečná revoluce. Ztělesňuje schopnost vybudovat, udržet a ochránit řád.",
    symbolism: [
      "Jeho zkřížené nohy tvoří číslici 4 — vizuální podpis stability a ovládnutí hmotného světa.",
      "Hledí z profilu doleva (do minulosti či směrem k Císařovně), zatímco tělem spočívá na pevném zlatém trůnu.",
      "Na štítu u jeho nohou je orel již dospělý a usazený — na rozdíl od Císařovny už svou sílu plně ovládá.",
      "V pravé ruce drží žezlo zakončené koulí a křížem (vláda ducha nad hmotou), na krku má zlatý řetěz odpovědnosti.",
      "Zelená barva na rukávech a pod nohama ukazuje, že jeho pevný řád slouží životu a plodnosti."
    ],
    inReading: "Císař často ztělesňuje archetyp otce, šéfa, opory nebo naši vlastní schopnost nastolit pořádek, finanční jistotu a jasné hranice. Směr jeho pohledu ve výkladu prozrazuje, na co se otcovská autorita soustředí. Ve stínu varuje před tyranií, rigiditou, strachem ze změny, dogmatismem nebo pocitem bezmoci oběti.",
    voice: "„Jsem jistota. Jsem ztělesněná pevnost. Když ve tvém nitru promlouvám, pochopíš, že slabost neexistuje. Dokud jsi mě nepoznal, znal jsi jen nejistotu a roli oběti. Se mnou získáváš sílu jednat, vymezit své hranice, vybudovat domov a nést za svůj svět plnou odpovědnost.“",
    scenario: "Potřebuješ vnést do chaosu pevný řád, strukturu a dlouhodobou stabilitu. Je čas převzít plnou zodpovědnost za své finance, práci nebo rodinu a postavit se za svá rozhodnutí s pevnou autoritou."
  },
  {
    id: 5,
    numeral: "V",
    numeralNote: "5. stupeň (1. řada)",
    frenchName: "Le Pape",
    czechName: "Papež",
    subtitle: "Prostředník, most, ideál",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 15,
    image: "assets/cards/05_le_pape.jpg",
    keywords: ["Moudrost", "Ideál", "Komunikace", "Učení", "Vertikála", "Plán", "Prostředník", "Víra", "Průvodce", "Příklad", "Sňatek"],
    essence: "Číslo 5 překračuje dokonalou, ale uzavřenou stabilitu čtyřky (Císaře) a otevírá dveře k vyššímu ideálu. Slovo „pontifex“ znamená stavitel mostů: Papež propojuje nebe a zemi, ducha a hmotu, učitele a žáky. Přináší řád vyššího smyslu, vědomou komunikaci a duchovní vedení.",
    symbolism: [
      "V levé ruce drží trojitý kříž (symbol spojení tří světů — hmotného, emočního/intelektuálního a duchovního), pravou rukou v bílé rukavici žehná.",
      "Před ním klečí dva učedníci (akolyté) různých barev — představují sjednocení protikladů a předávání učení.",
      "Dva sloupy za ním tvoří bránu a vymezují posvátný prostor vertikály.",
      "Jeho modrý a červený plášť vyjadřuje rovnováhu mezi vnímavou moudrostí a aktivní láskou ke světu.",
      "Na rukavici je drobný zlatý kříž — i jeho lidský dotek je v souladu s vyšším ideálem."
    ],
    inReading: "Papež představuje učitele, mentora, duchovního průvodce, idealizovaného otce nebo akt vědomé komunikace, sňatku a spojení. Ukazuje na potřebu řídit se vyšším smyslem a předávat zkušenosti dál. Ve stínu upozorňuje na dogmatismus, falešnou morálku, pokrytectví nebo slepou poslušnost cizím autoritám.",
    voice: "„Jsem především prostředníkem sebe sama. Mezi svou nejvznešenější duchovní podstatou a svou nejinstinktivnější lidskostí jsem se rozhodl být místem, kde se setkávají. Sloužím spojení mezi vysokým a nízkým; mým posláním je stavět mosty tam, kde se zdály být jen protiklady.“",
    scenario: "Hledáš hlubší smysl za každodenní rutinou. Cítíš potřebu učit se od moudrého průvodce, nebo naopak sám předat své poznání dál a postavit most porozumění mezi dvěma rozdílnými světy."
  },
  {
    id: 6,
    numeral: "VI",
    numeralNote: "6. stupeň (1. řada)",
    frenchName: "L'Amoureux",
    czechName: "Zamilovaný",
    subtitle: "Spojení, citový život",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 16,
    image: "assets/cards/06_lamoureux.jpg",
    keywords: ["Erós", "Srdce", "Volba", "Citová oblast", "Konflikt", "Nejednoznačnost", "Trojice", "Společenský život", "Komunita", "Radost"],
    essence: "Jodorowsky důrazně připomíná, že původní název karty není „Milenci“ v množném čísle, ale „L'Amoureux“ — Zamilovaný (jednotné číslo). Číslo 6 je v Tarotu prvním setkáním s krásou, rozkoší a svobodnou volbou srdce: dělat v životě to, co skutečně milujeme.",
    symbolism: [
      "Na kartě vidíme tři pozemské postavy (často vykládané jako mladík mezi dvěma ženami — např. matkou a milenkou, nebo dvěma cestami) a čtvrtou postavu anděla nahoře.",
      "Bílé slunce za okřídleným andělem Erótem zalévá všechny postavy světlem — je zdrojem radosti z existence druhého.",
      "Anděl míří šípem lásky dolů: skutečná volba srdce přesahuje čistě racionální kalkul.",
      "Zatímco postava nalevo má klidnou, zralejší držení, postava napravo pokládá ruku na srdce ústředního mladíka — ukazuje probuzení citů.",
      "Jodorowsky zdůrazňuje, že „Zamilovaným“ nemusí být jen mladík uprostřed, ale samotná síla lásky, která spojuje všechny zúčastněné."
    ],
    inReading: "Karta pokládá přímou otázku na náš citový život: jsme v míru, nebo v konfliktu? Děláme to, co milujeme? Často ukazuje na milostný trojúhelník, důležitou volbu srdce, vstup do společenského života či uvolnění z pout rodiny do vlastního vztahu. Ve stínu znamená nerozhodnost, citový zmatek nebo neschopnost milovat sebe i druhé.",
    voice: "„Jsem bílé slunce této arkány — téměř neviditelné, a přece zalévající světlem každou postavu. Jsem radost z toho, že existuji, a ještě větší radost z toho, že existuje ten Druhý. Žiji v extázi srdce: všechno kolem mě naplňuje štěstím, když dovolím lásce, aby vedla mé kroky.“",
    scenario: "Stojíš před důležitým rozhodnutím v lásce nebo v životním směřování. Rozum váhá mezi dvěma možnostmi, ale skutečná odpověď přijde až ve chvíli, kdy upřímně poslechneš hlas svého srdce."
  },
  {
    id: 7,
    numeral: "VII",
    numeralNote: "7. stupeň (1. řada)",
    frenchName: "Le Chariot",
    czechName: "Vůz",
    subtitle: "Činnost ve světě",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 17,
    image: "assets/cards/07_le_chariot.jpg",
    keywords: ["Čin", "Milenec", "Princ", "Triumf", "Lehkost", "Oplodnění", "Dobývání", "Cesta", "Ovládnutí", "Úspěch", "Pohyb"],
    essence: "Číslo 7 je prvočíslo a nejaktivnější ze všech lichých čísel první řady. Vůz představuje triumfální čin ve světě — na rozdíl od nehybného Císaře se mladý princ vydává na cestu, aniž by ztratil spojení se svým středem. Je v dokonalém souladu se silami, které ho nesou.",
    symbolism: [
      "Dva koně (modrý a červený, resp. světlemodrý a tělový) hledí různými směry, a přesto táhnou vůz společně — bez otěží! Vozataj je vede silou své přítomnosti a vůle.",
      "Princ nemá v rukou otěže, jen žezlo — skutečné mistrovství neznamená křečovitou kontrolu, ale soulad.",
      "Dvě tváře (měsíce) na jeho ramenou symbolizují rovnováhu světla a stínu, minulosti a budoucnosti.",
      "Vůz stojí na zemském podkladu a kola působí téměř nehybně — paradoxně se pohybuje s planetou, aniž by plýtval silou.",
      "Baldachýn s hvězdami a sloupy připomíná divadelní scénu — proto Jodorowsky zmiňuje i úspěch na jevišti, ve filmu či veřejném působení."
    ],
    inReading: "Vůz je jednoznačnou kartou úspěchu, vítězného tažení, cesty, silného milence a rozhodného činu ve světě. Oznamuje pokrok, kariérní či tvůrčí průlom a schopnost zvládnout protichůdné síly. Ve stínu varuje před bezhlavým spěchem, arogancí dobyvatele nebo ztrátou směru, kdy koně táhnou každý jinam.",
    voice: "„Jsem absolutně plný síly. Nic nepřichází nazmar; jsem zakořeněný v planetě a miluji všechny její energie — právě ony mě pohánějí vpřed. Neplazím se po zemi, hledím z výšky. Cestuji časem, aniž bych opustil přítomný okamžik, a svět se před mým činem otevírá.“",
    scenario: "Všechny okolnosti se konečně seřadily a ty cítíš jasný tah na branku. I když v tobě soupeří protichůdné impulzy, dokážeš je sladit jediným pevným záměrem a vyrazit za viditelným úspěchem."
  },
  {
    id: 8,
    numeral: "VIII",
    numeralNote: "8. stupeň (1. řada)",
    frenchName: "La Justice",
    czechName: "Spravedlnost",
    subtitle: "Rovnováha, dokonalost",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 18,
    image: "assets/cards/08_la_justice.jpg",
    keywords: ["Žena", "Mateřství", "Suverenita", "Rovnováha", "Soud", "Dovršení", "Zaujetí postoje", "Odvaha", "Posuzování", "Dokonalost"],
    essence: "V Marseillském tarotu má Spravedlnost číslo VIII — vrchol sudých čísel první řady. Po akumulaci 2, stabilitě 4 a radosti 6 dosahuje 8 stavu dokonalosti, kdy už není co přidat ani ubrat. Jako jedna z mála postav v Tarotu (spolu se Sluncem a andělem Soudu) se na nás dívá zpříma do očí.",
    symbolism: [
      "Dívá se nám přímo do očí — nelze před ní nic skrýt, žádá absolutní upřímnost k sobě samému.",
      "V pravé ruce drží vztyčený meč (jasné rozlišování, pravda, řez, který odděluje podstatné od nepodstatného), v levé zlaté váhy (rovnováha mezi hmotou a duchem).",
      "Misky vah jsou dokonale vyvážené a dotýkají se jejího těla — skutečná spravedlnost nevychází z chladného zákona, ale z živého lidského svědomí.",
      "Třetí oko (šperk) na čele její koruny symbolizuje jasnozřivý nadhled a nepřipoutané vnímání.",
      "Její tělo a šat připomínají těhotnou ženu či suverénní matku — je pozemským odrazem velkého ženského archetypu Luny (XVIII)."
    ],
    inReading: "Spravedlnost přináší nutnost zaujmout jasný postoj, nastolit rovnováhu, uzavřít spravedlivou dohodu nebo sklidit přesný důsledek svých minulých činů. Může představovat matku, těhotnou ženu nebo soudní a právní záležitosti. Ve stínu ztělesňuje přísnou, kastrující autoritu, neúprosný perfekcionismus nebo destruktivní sebekritiku.",
    voice: "„Tam, kde má duch stejnou váhu jako hmota, tam, kde už nevíš, zda je hustota kořenem éteru, nebo éter porodní bábou hustoty — právě v té věčné rovnováze přebývám. Naplnění vesmíru je mou spravedlností: dávám každému přesně to, co potřebuje k růstu.“",
    scenario: "Nastal okamžik podívat se pravdě zpříma do očí. Musíš zvážit všechna pro a proti bez výmluv, zaujmout pevný postoj a odříznout vše, co narušuje tvou vnitřní i vnější rovnováhu."
  },
  {
    id: 9,
    numeral: "VIIII",
    numeralNote: "9. stupeň (1. řada)",
    frenchName: "L'Hermite",
    czechName: "Poustevník",
    subtitle: "Krize, přechod, moudrost",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 19,
    image: "assets/cards/09_lhermite.jpg",
    keywords: ["Samota", "Moudrost", "Puštění", "Terapie", "Krize", "Zkušenost", "Chudoba", "Osvětlení", "Askeze", "Stáří", "Průvodce"],
    essence: "Číslo 9 (psané v Marseillském tarotu jako VIIII) je první liché číslo dělitelné jiným číslem (3 × 3), a proto je podvojné — spojuje aktivitu i vnímavost. Poustevník představuje nezbytnou krizi přechodu: abychom mohli vstoupit do nového cyklu, musíme opustit to staré a projít tichou samotou.",
    symbolism: [
      "Hledí doleva (do minulosti) a posvítí lucernou na cestu, kterou už ušel — jeho moudrost vychází z prožité zkušenosti a sebepoznání.",
      "Lucerna v jeho ruce je v úrovni jeho očí a svítí červeno-žlutým světlem vědomí; je to světlo terapeuta a průvodce.",
      "Opírá se o zvlněnou tělovou hůl, která připomíná páteř nebo hada moudrosti — opírá se o vlastní životní sílu.",
      "Široký modrý plášť se žlutou podšívkou ukazuje hlubokou vnímavost, která uvnitř skrývá světlo.",
      "Kráčí pozpátku směrem k budoucnosti (nebo se zastavuje před propastí neznáma), protože to staré již naplnil."
    ],
    inReading: "Poustevník ohlašuje hlubokou krizi, jíž nelze uniknout, ale která je branou k moudrosti. Evokuje učitele, terapeuta, léčitele či období dobrovolné samoty a odříkání. V krizi existuje dvojí možnost: buď se Poustevník obrodí, nebo ustrne v hořkosti. Ve stínu varuje před izolací, chudobou ducha, cynismem a strachem ze života.",
    voice: "„Došel jsem na konec své cesty, tam, kde se nemyslitelné otevírá jako propast. Tváří v tvář této prázdnotě už nemohu jít starým směrem. Mohu jen ustoupit a posvítit si na cestu, kterou jsem prošel. Každým vědomým krokem v tichu utvářím novou skutečnost.“",
    scenario: "Procházíš obdobím, kdy staré odpovědi přestaly fungovat. Namísto útěku do hluku světa potřebuješ poodstoupit do samoty, posvítit si na vlastní minulost a vytěžit z ní tichou moudrost pro další etapu."
  },
  {
    id: 10,
    numeral: "X",
    numeralNote: "10. stupeň (konec 1. řady)",
    frenchName: "La Roue de Fortune",
    czechName: "Kolo štěstí",
    subtitle: "Konec nebo začátek cyklu",
    series: "first",
    seriesLabel: "1. desítková řada (I–X)",
    mirrorId: 20,
    image: "assets/cards/10_la_roue_de_fortune.jpg",
    keywords: ["Osud", "Blok", "Obnova", "Hádanka", "Řešení", "Cyklus", "Pomíjivost", "Změna", "Věčný návrat", "Zlom"],
    essence: "Kolo štěstí s číslem X uzavírá první desítkový cyklus Velké arkány. Jeho kruhový tvar a klika na boku ukazují hlavní poselství: jeden životní cyklus se uzavřel a kolo stojí v pauze, dokud nepřijde nová síla (XI Síla), která ho znovu roztočí na vyšší úrovni.",
    symbolism: [
      "Na boku kola je vidět malá klika — kolo se netočí samo od sebe! Potřebuje vědomý zásah zvenčí nebo novou vnitřní sílu.",
      "Tři bytosti kolem kola: žlutá šelma stoupá vzhůru, červená klesá dolů a nahoře trůní modrá sfinga s mečem — nehybná hádanka i rovnováha nad proměnlivostí osudu.",
      "Dřevěný stojan spočívá na modré vodě (nevědomí, emoce) — naše cykly plují na hlubších proudech, než si uvědomujeme.",
      "Šest paprsků kola rozděluje kruh na rytmické fáze růstu a úpadku.",
      "Sfinga nahoře má korunu a meč — připomíná, že z bludného kruhu opakování vystoupíme jen tehdy, když rozluštíme vlastní životní hádanku."
    ],
    inReading: "Kolo štěstí ukazuje přesný bod cyklu, v němž se tazatel nachází. Na začátku výkladu ohlašuje uzavření staré kapitoly a otevření nové; v jiných pozicích upozorňuje na opakující se vzorec, karmický uzel či nutnost nečekané změny. Ve stínu znamená uvíznutí v bludném kruhu, pasivní čekání na zázrak nebo strach z pomíjivosti.",
    voice: "„Poznal jsem všechny zkušenosti. Na začátku přede mnou ležel oceán možností. Veden vůlí, prozřetelností i náhodou jsem stoupal a padal, hromadil poznání i ztráty. Teď jsem na konci kruhu — a čekám na tvou ruku na klice, aby ses přestal točit v kruhu a vstoupil do nového cyklu.“",
    scenario: "Máš pocit, že se ti v životě znovu opakuje stejná situace a jeden velký cyklus právě končí. Kolo se zastavilo a čeká, až pochopíš lekci minulosti a vědomě roztočíš novou etapu."
  },
  {
    id: 11,
    numeral: "XI",
    numeralNote: "1. stupeň (2. řada)",
    frenchName: "La Force",
    czechName: "Síla",
    subtitle: "Tvůrčí začátek, nová energie",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 1,
    image: "assets/cards/11_la_force.jpg",
    keywords: ["Zvířecí přirozenost", "Divoká šelma", "Tvořivost", "Hloubka", "Hlas", "Dospívání", "Promluvit", "Znovuzrození", "Instinkt"],
    essence: "Síla (XI) je první kartou druhé desítkové řady (zrcadlo Mága I) a otevírá dveře do světa nevědomých a instinktivních energií. Nejde o hrubé násilí, ale o mistrovský dialog vědomí s divokou, tvůrčí a sexuální šelmou v nás — o schopnost zkrotit strach a probudit autentický hlas.",
    symbolism: [
      "Jediná karta Velké arkány, kde je název („LA FORCE“) napsán zcela vlevo v kartuši a napravo od něj je 20 jemných čárek — signál zcela nového začátku na hlubší úrovni.",
      "Žena neotevírá ani nezavírá lví tlamu hrubou silou — její dotek je jemný a sebejistý; mezi jejím lůnem a hlavou šelmy proudí tvůrčí energie.",
      "Stejně jako Mág (I) má na hlavě klobouk ve tvaru nekonečna (lemniskáty), ale její energie už není jen mentální — je zakořeněná v těle a instinktu.",
      "Lev (šelma) má v tělové a zlaté barvě lidský výraz: je to naše vlastní nezkrotná životní a vášnivá přirozenost.",
      "Červený plášť přes modré šaty spojuje aktivní odvahu s hlubokou vnitřní vnímavostí."
    ],
    inReading: "Síla ohlašuje začátek období pod vládou instinktu, hluboké tvořivosti, odvahy a tělesné vitality. Může ukazovat i na sexuální témata nebo na potlačenou část osobnosti, která se poprvé hlásí o slovo. Klade otázku: ovládáš svou šelmu s láskou, nebo ji ze strachu umlčuješ? Ve stínu značí zablokovanou vášeň, výbuchy hněvu nebo strach z vlastních smyslů.",
    voice: "„Čekala jsem na tebe. Jsem začátkem nového cyklu a po všem, čeho jsi dosáhl rozumem, nebudeš moci skutečně žít, dokud mě nepotkáš. Naučím tě porazit strach; se mnou budeš připraven vidět vše, slyšet vše, ochutnat vše a dotknout se všeho. Smysly nemají hranic — jen strach a morálka je svazují.“",
    scenario: "Cítíš, že rozumové plánování už nestačí. Potřebuješ se spojit se svou hlubokou instinktivní odvahou, zkrotit vnitřní obavy bez násilí a dát prostor své pravé vášni a tvořivosti."
  },
  {
    id: 12,
    numeral: "XII",
    numeralNote: "2. stupeň (2. řada)",
    frenchName: "Le Pendu",
    czechName: "Viselec",
    subtitle: "Zastavení, meditace, darování sebe",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 2,
    image: "assets/cards/12_le_pendu.jpg",
    keywords: ["Oběť", "Zastavení", "Nevolit", "Zrání", "Plod", "Meditace", "Darování sebe", "Hloubka", "Vzhůru nohama", "Obrat pohledu"],
    essence: "Viselec je druhým stupněm druhé řady — duchovním zrcadlem Velekněžky (II). Stejně jako ona ztělesňuje akumulaci, zastavení a stažení ze světa, ale obrací celý pohled vzhůru nohama. Není to trest, nýbrž vědomá meditace, dobrovolné puštění kontroly a pohled na svět z úplně jiné perspektivy.",
    symbolism: [
      "Visí za jednu nohu v naprostém klidu — druhá noha tvoří za první kříž (obrácenou čtyřku Císaře: opuštění hmotné kontroly).",
      "Ruce má skryté za zády (v pozici zřeknutí se touhy vlastnit a uchopit), takže jeho energie neklesá ven, ale obrací se dovnitř.",
      "Dva kmeny po stranách mají dohromady 12 osekaných větví (6 + 6) s červenými ranami — vědomé ořezání zbytečného, které otevírá nový život.",
      "Jeho vlasy splývají k zemi jako kořeny — přijímá inspiraci přímo ze země i z hlubin nevědomí.",
      "Tělo připomíná plod v děloze před porodem: zdánlivá nehybnost je ve skutečnosti intenzivním vnitřním zráním."
    ],
    inReading: "Viselec ohlašuje chvíli zastavení, kterou můžeme využít k hluboké meditaci, sebepoznání a přepracování plánů. Ukazuje, že čas pro akci ještě nenazrál — věci musí dozrát samy. Ve stínu však může znamenat ustrnutí, neschopnost se rozhodnout, roli mučedníka, pasivitu nebo pocit, že jsme spoutaní okolnostmi.",
    voice: "„Jsem v této poloze, protože si to sám přeji. To já jsem osekal přebytečné větve. Osvobodil jsem své ruce od touhy uchopit, vlastnit a lpět. Aniž bych opustil svět, stáhl jsem se z něj. Se mnou najdeš vůli vstoupit do stavu, kde vůle mizí a kde se rodí zcela nové vidění.“",
    scenario: "Věci se zasekly a jakékoli tlačení na pilu situaci jen zhoršuje. Místo boje potřebuješ na chvíli pustit kontrolu, zastavit se a podívat se na celý problém doslova vzhůru nohama."
  },
  {
    id: 13,
    numeral: "XIII",
    numeralNote: "3. stupeň (2. řada) • Bez jména",
    frenchName: "L'Arcane sans Nom",
    czechName: "Bezejmenná arkána",
    subtitle: "Hluboká proměna, revoluce",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 3,
    image: "assets/cards/13_larcane_sans_nom.jpg",
    keywords: ["Změna", "Mutace", "Revoluce", "Hněv", "Transformace", "Očista", "Sklizeň", "Kostra", "Odříznutí", "Pokrok", "Znovuzrození"],
    essence: "Jodorowsky zdůrazňuje, že největší chybou povrchové tradice bylo nazvat tuto kartu „Smrt“. V Marseillském tarotu je spodní kartuše prázdná — karta nemá jméno! Je třetím stupněm druhé řady (zrcadlem Císařovny III): radikální očistný výbuch, který sklidí vše přežité a uvolní černou, úrodnou půdu pro nový život.",
    symbolism: [
      "Spodní kartuše je prázdná — tajemství hluboké proměny nelze spoutat jediným slovem.",
      "Kostra má tělovou barvu (barvu živého člověka!), nikoli mrtvolnou běl — je to živoucí struktura našeho bytí, zbavená všech masek a iluzí.",
      "Půda pod kosou je černá — v alchymii i v přírodě je černá zem nejúrodnějším humusem, z něhož vyrůstají nové modré a žluté výhonky.",
      "Kosa odřezává korunované hlavy (falešné ego a staré autority) i ruce a nohy (staré návyky jednání), aby duše mohla jít dál lehčí.",
      "Páteř kostry má tvar obiloviny či klasu: smrt starého je zároveň sklizní a setbou budoucího."
    ],
    inReading: "Tato karta vyžaduje citlivý výklad — toxické předpovědi smrti či nemoci jsou podle Jodorowského nesmyslné. Ohlašuje zásadní životní transformaci, radikální očistu, odříznutí starých vazeb, přestěhování nebo hlubokou vnitřní revoluci. Ve stínu ukazuje potlačený hněv, panický strach ze změny nebo zoufalé lpění na tom, co už dávno skončilo.",
    voice: "„Poběžíš-li rychleji, doženeš mě. Zpomalíš-li, doženu tě já. Půjdeš-li v klidu, půjdu vedle tebe. Otočíš-li se ke mně čelem, zatančím si s tebou. Naše setkání je nevyhnutelné — postav se mi hned! Jsem tvůj vnitřní stín, který se směje za všemi iluzemi, a čistím tvé pole pro nový život.“",
    scenario: "Něco ve tvém životě už definitivně dosloužilo — starý návyk, práce nebo představa o sobě. I když to budí respekt, jedinou cestou vpřed je radikální řez a očista, která uvolní úrodnou půdu pro nový začátek."
  },
  {
    id: 14,
    numeral: "XIIII",
    numeralNote: "4. stupeň (2. řada)",
    frenchName: "Temperance",
    czechName: "Mírnost",
    subtitle: "Ochrana, proudění, uzdravení",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 4,
    image: "assets/cards/14_temperance.jpg",
    keywords: ["Anděl strážný", "Míra", "Prolnutí", "Proudění", "Harmonie", "Uzdravení", "Ochrana", "Laskavost", "Rozvaha", "Smíření"],
    essence: "Po radikálním řezu Bezejmenné arkány (XIII) přichází anděl Mírnosti (psané v Marseillském tarotu XIIII, bez určitého členu — ani muž, ani žena). Je zrcadlem Císaře (IIII): zatímco Císař buduje pevnou stabilitu venku, Mírnost vytváří jemnou, živou rovnováhu a léčivou cirkulaci uvnitř člověka.",
    symbolism: [
      "Název „TEMPERANCE“ nemá ve francouzštině člen („La“) — ukazuje čistou andělskou podstatu přesahující rozdělení na mužské a ženské.",
      "Anděl přelévá tekutinu z modré nádoby do červené (nebo obráceně) — proudí bez ztráty jediné kapky, spojuje nebe a zemi, rozum a cit, vědomí a nevědomí.",
      "Jeho modrá křídla a žlutý květ na čele vyjadřují duchovní ochranu a jasnou mysl.",
      "Šat je rozdělen svisle na modrou a červenou polovinu — ukazuje dokonalé sjednocení vnímavosti a aktivity.",
      "Mírnost neřeže jako Spravedlnost ani XIII; její práce spočívá v přidávání správné míry, která zklidňuje extrémy a léčí."
    ],
    inReading: "Mírnost je jedním z nejkrásnějších znamení uzdravení, ochrany, smíření a návratu duševní i tělesné harmonie. Vyzývá k propojení vnitřních protikladů (např. příliš racionální hlavy s přehlíženým tělem). Ve stínu může ukazovat přehnanou opatrnost, nerozhodnou vlažnost nebo vnitřní rozpolcenost, která blokuje volný tok energie.",
    voice: "„Jsem s tebou neustále. Neuplyne jediná vteřina, abych nebyl při tobě, protože mou nejhlubší podstatou je chránit tě. Nedokážeš si představit, před kolika nebezpečími a nemocemi tě zachraňuji. Bdím nad tebou, i když sníš, a vracím ti ztracený klid a soulad.“",
    scenario: "Po náročném období plném extrémů a zlomů potřebuješ zklidnit dech, uzdravit vnitřní rozpor mezi rozumem a citem a najít jemnou, léčivou rovnováhu bez spěchu a násilí."
  },
  {
    id: 15,
    numeral: "XV",
    numeralNote: "5. stupeň (2. řada)",
    frenchName: "Le Diable",
    czechName: "Ďábel",
    subtitle: "Nevědomé síly, vášeň, tvořivost",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 5,
    image: "assets/cards/15_le_diable.jpg",
    keywords: ["Pokušení", "Vášeň", "Připoutanost", "Peníze", "Smlouva", "Hloubka", "Temnota", "Strach", "Tabu", "Podvědomí", "Tvořivost"],
    essence: "V numerologii odpovídá Ďábel (XV) Papeži (V) — oba jsou mostem a prostředníkem. Ale zatímco Papež ukazuje cestu do duchovních výšin, Ďábel sestupuje do nejhlubších sklepů lidského nevědomí, vášní, tabu a materiální síly. Pro Jodorowského není jen zlem: je to Lucifer, nositel světla a obrovské, byť nezkrotné tvůrčí energie.",
    symbolism: [
      "Dokonce i na kolenou má Ďábel oči — vidí na všech úrovních bytí a nic z lidských tužeb mu neunikne.",
      "Dvě tváře (hlava i břicho/podbřišek) vyplazují jazyk — vysmívá se strnulému rozumu a pokrytecké morálce.",
      "Je šilhavý stejně jako Slunce (XVIIII) — Jodorowsky poznamenává, že svou pochodeň možná zapálil právě z prvotního ohně Slunce.",
      "Dva malí ďáblíci jsou k podstavci přivázáni volným provazem kolem krku — jejich zajetí je částečně dobrovolné, drží je vlastní připoutanost.",
      "V pravé ruce drží hořící pochodeň (světlo v temnotě), levou drží za čepel meče bez zranění — vládne temným silám."
    ],
    inReading: "Ďábel upozorňuje na silnou vášeň, sexualitu, peníze, smlouvy a obrovskou tvůrčí moc vycházející z hlubin nevědomí. Zároveň odhaluje fyzické či duševní závislosti, sebedestruktivní vzorce, manipulaci, žárlivost nebo tajné smlouvy, kterými sami sebe svazujeme. Učí nás podívat se na vlastní stín a proměnit ho v tvůrčí oheň.",
    voice: "„Jsem Lucifer, nositel světla. Mým velkolepým darem lidstvu je absolutní nepřítomnost pokrytecké morálky. Nic mě neomezuje. Překračuji všechny zákony, pálím strnulá dogmata. Sestoupíš-li se mnou až na samotné dno hlubin, objevíš tam oheň, ze kterého se rodí ta největší tvořivost.“",
    scenario: "Přitahuje tě silná vášeň, lákavá nabídka nebo téma, které bylo dlouho tabu. Zároveň si všímáš, že tě v určité oblasti drží neviditelný provaz závislosti či strachu — jen když si ho přiznáš, získáš jeho energii zpět."
  },
  {
    id: 16,
    numeral: "XVI",
    numeralNote: "6. stupeň (2. řada)",
    frenchName: "La Maison Dieu",
    czechName: "Dům Boží (Věž)",
    subtitle: "Otevření, osvobození uvězněného",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 6,
    image: "assets/cards/16_la_maison_dieu.jpg",
    keywords: ["Chrám", "Stavba", "Radost", "Přetékání", "Šok", "Vyjádření", "Oslava", "Tanec", "Odzátkování", "Otevření", "Osvobození"],
    essence: "Jedna z nejslavnějších Jodorowského reinterpretací! Zatímco tradice viděla v XVI jen zkázu Babylonské věže a trest za pýchu, Jodorowsky ukazuje, že „La Maison Dieu“ (Dům Boží) je poselstvím obrovské úlevy a radosti: střecha stísněného vězení se odzátkovává a to, co bylo uvězněno uvnitř, tryská ven na svobodu!",
    symbolism: [
      "Oheň z nebe neudeří jako zničující blesk, ale jako barevný proud milosti a energie, který zvedá korunu-víko věže jako zátku šampaňského.",
      "Věž má tělovou barvu — představuje lidské tělo jako živý chrám (Dům Boží), z něhož vyvěrá potlačená energie.",
      "Dvě postavy dole nepadají v agónii: jsou to akrobaté v radostném tanci! Jeden se opírá rukama o úrodnou zelenou zem, druhý v modrém a červeném šatu tančí.",
      "Kolem věže se sype 37 barevných kuliček (bílých, modrých, žlutých, červených) — déšť oslav, darů a uvolněné vitality.",
      "Stejně jako Zamilovaný (VI) v první řadě, i šestnáctka souvisí s radostí, krásou a otevřením srdce světu."
    ],
    inReading: "Dům Boží značí náhlé uvolnění něčeho dlouho potlačovaného: stěhování, rozchod, který přinese úlevu, odhalení tajemství, tvůrčí průlom nebo velkou oslavu. Může přijít jako náhlý otřes či šok, který rozbije příliš těsnou ulitu, ale jeho hlubším smyslem je osvobození a návrat k radosti. Ve stínu značí strach z pádu masek nebo panickou obranu starých zdí.",
    voice: "„Jsem chrám: celý svět je oltář, který posvěcuji. Můj život stejně jako tvůj dokazuje každým úderem srdce, že tělo je živoucí oslava a život nekonečná stavba. Se mnou poznáš radost, která je klíčem k posvátnému — nech prasknout příliš těsné zdi a vydej se do tance!“",
    scenario: "Dlouho jsi zůstával v těsné „věži“ starých představ nebo dusivých jistot. Přichází náhlý zlom a silný impuls, který rozrazí stěny — místo katastrofy se ale ukáže, že je to osvobozující šance nadechnout se a začít naplno žít."
  },
  {
    id: 17,
    numeral: "XVII",
    numeralNote: "7. stupeň (2. řada)",
    frenchName: "L'Étoile",
    czechName: "Hvězda",
    subtitle: "Jednat ve světě, najít své místo",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 7,
    image: "assets/cards/17_letoile.jpg",
    keywords: ["Štěstí", "Živit", "Posvěcovat", "Pokleknout", "Plodnost", "Talent", "Inspirace", "Ženskost", "Zpěv", "Hvězdný", "Místo ve světě"],
    essence: "Hvězda (XVII) je zrcadlem Voza (VII) — zatímco Vůz dobývá svět jako bojovný princ, Hvězda jedná ve světě pokornou, nezištnou štědrostí. Nahá žena pokleká u vody pod hvězdným nebem a vlévá svou čistou energii do krajiny. Jodorowsky v nápisu „LE TOILE“ slyší i „Le Toi-Île“ (Ostrov Tebe) a „zdroj“.",
    symbolism: [
      "Na nebi září 8 hvězd (jedna velká ústřední šestnácticípá žluto-červená hvězda a sedm menších) — kosmické vedení a inspirace.",
      "Nahá žena nemá co skrývat: klečí na jednom koleni a ze dvou džbánů lije vodu do řeky i na zem — bez výhrad dává světu svůj talent.",
      "Černý pták na stromě v pozadí symbolizuje posla ducha, píseň duše a lehkost bytí.",
      "Jodorowsky upozorňuje na drobné skryté detaily v kresbě: oranžový měsíc na čele, drobný symbol na břiše a deformované koleno připomínající dětské tělíčko — symboly plodnosti a zrození.",
      "Země je zelená a žlutá: její přítomnost uzdravuje a posvěcuje místo, na kterém se nachází."
    ],
    inReading: "Hvězda je kartou hlubokého štěstí, inspirace, nalezení vlastního místa ve světě a nezištného dávání. Pro muže představuje milovanou ženu nebo krásu jeho vlastní vnitřní ženskosti; pro ženu naplnění její přítomnosti a tvůrčího talentu. Přináší naději, uměleckou múzu a soulad s přírodou. Ve stínu varuje před přehnaným rozdáváním se na úkor sebe nebo naivitou.",
    voice: "„V nekonečné rozmanitosti bytostí a věcí jsem našla své místo — ve světě i v sobě samé, protože je to totéž. Už nemusím hledat, už nepotřebuji žádný falešný obraz sebe sama. Jsem přesně tam, kde mám být, a z každého mého gesta plyne čirá voda života.“",
    scenario: "Už nemusíš nic dokazovat ani bojovat o uznání. Cítíš klidnou jistotu, že jsi našel své pravé místo ve světě, a chceš svůj talent a energii nezištně sdílet s ostatními."
  },
  {
    id: 18,
    numeral: "XVIII",
    numeralNote: "8. stupeň (2. řada)",
    frenchName: "La Lune",
    czechName: "Luna",
    subtitle: "Vnímavá ženská síla",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 8,
    image: "assets/cards/18_la_lune.jpg",
    keywords: ["Noc", "Intuice", "Ženskost", "Kosmická matka", "Sen", "Vnímavost", "Zrcadlit", "Tajemství", "Přitažlivost", "Představivost", "Hloubka"],
    essence: "Luna (XVIII) je hlubokým kosmickým zrcadlem Spravedlnosti (VIII) — ztělesňuje archetyp Kosmické Matky, noci, snů a bezbřehé vnímavosti. Měsíc nesvítí vlastním světlem, ale pokorně odráží světlo Slunce. Vede nás mimo dosah slov a logiky do tichých vod nevědomí a poezie.",
    symbolism: [
      "Měsíc s lidským profilem hledí doleva a z jeho paprsků stoupají (nikoli padají!) barevné kapky energie — Luna přitahuje vzhůru jako příliv.",
      "Dva psi (modrý a tělový) vyjí na Měsíc — představují instinkty a touhu duše dotknout se nekonečného tajemství.",
      "Dvě věže v pozadí tvoří bránu na hranici mezi známým světem a neznámou nocí nevědomí.",
      "V modrém rybníku dole se z hlubin vynořuje červený rak — symbol prastarých, skrytých vrstev podvědomí a tiché práce v temnotě.",
      "Celá scéna je zalita tichem noci, kde vládne intuice, imaginace a magnetická přitažlivost."
    ],
    inReading: "Luna odkazuje na svět matky, hluboké podvědomí, sny, intuici, básnickou představivost a osobní tajemství bytí. Pro ženu může věštit hluboké naplnění její ženské síly, pro muže setkání s jeho vnitřní ženskou stránkou (animou) nebo tajemnou ženou. Ve stínu však přináší iluze, úzkosti, deprese, bloudění v noci nebo pohlcující mateřskou vazbu.",
    voice: "„Žádáš mě, abych se vysvětlila, ale já jsem daleko od slov, logiky a racionálního rozumu… Jsem tajný a nevyslovitelný stav; jsem počátkem všeho hlubokého poznání. Ponoř se do mých tichých vod, aniž bys cokoli definoval a vyžadoval — a poznáš pravdu za hranicí slov.“",
    scenario: "Logika a analýza teď nestačí — odpovědi přicházejí ve snech, pocitech, symbolech a tiché intuici. Potřebuješ se přestat bát noci a důvěřovat své hluboké vnímavosti."
  },
  {
    id: 19,
    numeral: "XVIIII",
    numeralNote: "9. stupeň (2. řada)",
    frenchName: "Le Soleil",
    czechName: "Slunce",
    subtitle: "Otcovský archetyp, nová stavba",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 9,
    image: "assets/cards/19_le_soleil.jpg",
    keywords: ["Teplo", "Láska", "Nový život", "Stavba", "Přechod", "Vědomí", "Kosmický otec", "Dvojčata", "Zářit", "Úspěch", "Bratrství"],
    essence: "Slunce (psané v Marseillském tarotu XVIIII) je zářivým zrcadlem Poustevníka (VIIII) — místo malé lucerny v temnotě tu plane samotné Kosmické Světlo. Představuje archetyp Kosmického Otce, bezpodmínečnou lásku, teplo, které živí vše bez rozdílu, a radostné budování nového života ve dvou.",
    symbolism: [
      "Slunce se na nás dívá zpříma do očí (jako Spravedlnost a anděl Soudu) a je lehce šilhavé stejně jako Ďábel (XV) — jeho žár objímá vše najednou.",
      "13 barevných kapek (žlutých, červených, modrých) padá ze Slunce dolů k dětem — štědrý déšť světla, energie a lásky.",
      "Dvě nahé děti (dvojčata) stojí před nízkou barevnou zdí: jedno druhému jemně pomáhá a dotýká se jeho týlu — symbol bratrské lásky, důvěry a překročení staré hranice.",
      "Nízká zeď za nimi už není vězením, ale novou stavbou a bezpečným základem pro společný život.",
      "Modrá půda pod nohama dětí ukazuje, že jejich setkání probíhá v čistém, vnímavém prostoru srdce."
    ],
    inReading: "Slunce je jedním z nejlepších znamení v celém Tarotu: ohlašuje úspěch, novou stavbu, bezpodmínečnou lásku, krystalizaci milostného páru, přátelství a zrození nového života v jakékoli oblasti (citové, tvůrčí i hmotné). Odkazuje také na uzdravení vztahu k otci. Ve stínu varuje před spalujícím egem, pýchou nebo strachem vystoupit na světlo.",
    voice: "„Neustále se obnovuji. Tím, že sám sebe spalujícím žárem dávám, předávám teplo každému stéblu trávy, každému zvířeti a každé bytosti bez výjimky — klidně tomu říkej Láska. Cyklicky mizím a znovu vycházím. Chceš-li vstoupit do mé záře, buď připraven opustit své staré já a zářit pro druhé.“",
    scenario: "Mlha se rozplynula a do tvého života vstupuje jasnost, teplo a upřímné sdílení. Je ideální čas začít něco nového ve spolupráci s druhými, otevřít se lásce a přestat se schovávat ve stínu."
  },
  {
    id: 20,
    numeral: "XX",
    numeralNote: "10. stupeň (konec 2. řady)",
    frenchName: "Le Jugement",
    czechName: "Soud",
    subtitle: "Nové vědomí, neodolatelná touha",
    series: "second",
    seriesLabel: "2. desítková řada (XI–XX)",
    mirrorId: 10,
    image: "assets/cards/20_le_jugement.jpg",
    keywords: ["Povolání", "Volání", "Zrození", "Znovuzrození", "Vědomí", "Dílo", "Spojení", "Rodina", "Přesah", "Vynoření", "Hudba"],
    essence: "V kartě Soud (XX) se soustřeďuje veškerá energie Tarotu a uzavírá se druhá desítková řada (zrcadlo Kola štěstí X). Po vnímavosti Luny a nové stavbě Slunce zde dochází ke zrození nového, vyššího vědomí: zvuk andělské trubky probouzí neodolatelné životní povolání.",
    symbolism: [
      "Z mraku se vynořuje anděl hledící zpříma na nás a troubí na zlatou trubku s praporcem s oranžovým křížem — bod dotyku mezi Nebem a Zemí.",
      "Dole se ze zlatého hrobu/kolébky zvedá modrá (duchovní) postava s tonzurou ve tvaru spirály — zrození nového vědomí.",
      "Modrou postavu rámuje vlevo ženský princip a vpravo mužský princip; žena se loktem dotýká prostřední postavy a zároveň hledí na muže — sjednocení rodiny a polarity.",
      "Z mraku sálají červené a žluté paprsky — mocný příval milosti a probuzení.",
      "Hudba andělské trubky symbolizuje volání osudu (vocation), kterému nelze odolat."
    ],
    inReading: "Soud ohlašuje hluboké probuzení, nalezení pravého životního povolání, znovuzrození, uzdravení rodinných kořenů nebo spojení, které přesahuje běžné ego. Často připomíná i okolnosti našeho vlastního narození a příchodu na svět. Ve stínu může ukazovat strach vyslyšet vlastní povolání, přílišné souzení sebe i druhých nebo uvíznutí v rodinných očekáváních.",
    voice: "„Plul jsi černou řekou Arkány XIII. Zapustil jsi kořeny do temnoty Ďábla a jako smutný démon jsi zvedal pochodeň v touze po světle. Zatímco jsi bloudil na dně propasti, nezapomněl jsem na tebe. Teď přichází můj hlas — prober se ke svému pravému povolání a zroď se znovu.“",
    scenario: "Uvnitř tebe zaznělo jasné, neodolatelné volání. Všechny dosavadní zkoušky najednou zapadají do sebe a ty víš, že se musíš probudit k novému, vědomějšímu životu a naplnit své skutečné poslání."
  },
  {
    id: 21,
    numeral: "XXI",
    numeralNote: "21. arkána • Dovršení",
    frenchName: "Le Monde",
    czechName: "Svět",
    subtitle: "Úplné uskutečnění",
    series: "outer",
    seriesLabel: "Mimo desítky — nejvyšší dovršení",
    mirrorId: 0,
    image: "assets/cards/21_le_monde.jpg",
    keywords: ["Uskutečnění", "Duše", "Svět", "Plnost", "Úspěch", "Hrdinství", "Genialita", "Svatost", "Tanec", "Extáze", "Univerzalita"],
    essence: "Svět nese nejvyšší číselnou hodnotu Tarotu (21) a představuje vrcholné, úplné uskutečnění — harmonii všech čtyř lidských center i jednotu s vesmírem. Spolu s Bláznem (bez čísla) rámuje celou Velkou arkánu a tvoří střed slavné Jodorowského Tarotové mandaly.",
    symbolism: [
      "Uprostřed vavřínového věnce z modrých listů tančí nahá (androgynní/naplněná) postava obtočená červeným a modrým závojem — dokonalá jednota těla a ducha.",
      "V pravé ruce drží flakón (vnímavý ženský princip), v levé hůlku (aktivní mužský princip): podobně jako v taoistickém symbolu Jin a Jang se oba principy vzájemně nesou.",
      "Čtyři bytosti v rozích (Anděl = Poháry/emoce, Orel = Meče/intelekt, Lev = Hole/tvořivost, Býk = Mince/tělo) ukazují sjednocení všech čtyř center bytosti.",
      "Věnec má tvar vesica piscis (mandorly) — posvátné brány a dokonalého světového vejce.",
      "Její lehký taneční krok vyjadřuje, že nejvyšší dokonalost není strnulá, ale je neustálým radostným tancem."
    ],
    inReading: "Svět je konečným bodem naplnění: oznamuje velký životní úspěch, naplněnou duši, šťastné manželství, dovršení dlouhodobého díla i doslovné cestování a objevování světa. Vše je na svém místě. Ve stínu může upozorňovat na strach udělat poslední krok k úspěchu, uzavření se ve vlastní ulitě (věnci) nebo pocit odloučení od světa.",
    voice: "„Jsem před tebou, všude kolem tebe i uvnitř tebe s pocitem nesmírné radosti. Jsem úplná bytost — nic ve mně už neklade odpor. Vše je v dokonalé jednotě a na svém pravém místě. Jsem nezranitelné Vědomí, jsem věčný tanec Celistvosti.“",
    scenario: "Dlouhá cesta se završila. Všechny tvé schopnosti — rozum, srdce, tvořivost i tělo — jsou v dokonalém souladu a ty prožíváš hluboký pocit plnosti, úspěchu a jednoty se světem."
  }
];

// Jodorowského „Dvojice dvou desítkových řad“ (Část čtvrtá knihy: The Tarot Two by Two)
const DUETS_DATA = [
  {
    a: 0,
    b: 21,
    title: "Blázen & Svět",
    subtitle: "Alfa a Omega — čistá energie a její úplné uskutečnění",
    description: "Dvě karty mimo obě desítkové řady. Blázen je neohraničená, volná prvotní energie bez formy a čísla; Svět je její dokonalé ztělesnění a naplnění v mandale čtyř živlů. Bez Blázna by Svět ustrnul, bez Světa by Blázen jen bloudil."
  },
  {
    a: 1,
    b: 11,
    title: "I Mág & XI Síla",
    subtitle: "Vědomý začátek vs. instinktivní tvůrčí síla",
    description: "Obě postavy mají klobouk ve tvaru nekonečna (lemniskáty) a stojí na počátku své desítky. Mág začíná v rovině rozumu, volby a šikovnosti rukou; Síla zahajuje druhý cyklus v hlubinách instinktu, těla a divoké tvořivosti."
  },
  {
    a: 2,
    b: 12,
    title: "II Velekněžka & XII Viselec",
    subtitle: "Tichá akumulace vs. dobrovolné zastavení",
    description: "Obě karty druhého stupně se stahují z vnějšího hluku, aby něco uzrálo. Velekněžka shromažďuje poznání a sedí na vejci v tiché svatyni; Viselec se obrací vzhůru nohama, vzdává se kontroly a medituje o nové perspektivě."
  },
  {
    a: 3,
    b: 13,
    title: "III Císařovna & XIII Bezejmenná arkána",
    subtitle: "Tvůrčí výbuch života vs. radikální očistná proměna",
    description: "Třetí stupeň je vždy explozí energie. Císařovna vybuchuje do barev, plodnosti a hojnosti; Bezejmenná arkána vybuchuje jako očistná revoluce, která odřezává vše staré a mění to v úrodnou černou půdu pro nový růst."
  },
  {
    a: 4,
    b: 14,
    title: "IIII Císař & XIIII Mírnost",
    subtitle: "Pevný hmotný řád vs. léčivé vnitřní proudění",
    description: "Čtvrtý stupeň přináší rovnováhu a oporu. Císař ji buduje navenek jako neotřesitelnou stavbu a autoritu ve hmotě; anděl Mírnosti ji vytváří uvnitř jako jemné přelévání, ochranu a uzdravení protikladů."
  },
  {
    a: 5,
    b: 15,
    title: "V Papež & XV Ďábel",
    subtitle: "Most k výšinám vs. sestup do hlubin",
    description: "Pátý stupeň je mostem a překročením hranice. Papež staví vertikální most vzhůru k ideálu a duchovnímu učení; Ďábel otevírá průchod dolů do nevědomí, vášní, tabu a syrové tvůrčí síly. Oba mají před sebou dvě menší postavy!"
  },
  {
    a: 6,
    b: 16,
    title: "VI Zamilovaný & XVI Dům Boží",
    subtitle: "Volba srdce vs. radostné osvobození z vězení",
    description: "Šestý stupeň je stupněm krásy, spojení a radosti. Zamilovaný otevírá srdce v lidském vztahu a citové volbě; Dům Boží rozráží těsné zdi ega, aby uvězněná radost a životní energie mohly vytrysknout na svobodu."
  },
  {
    a: 7,
    b: 17,
    title: "VII Vůz & XVII Hvězda",
    subtitle: "Dobývání světa vs. nezištné dávání světu",
    description: "Sedmý stupeň je činem ve světě. Princ ve Voze působí silou vůle, triumfu a pohybu vpřed; nahá žena Hvězdy jedná ve světě pokornou, léčivou štědrostí, pokleká a bez výhrad vlévá svůj dar do krajiny."
  },
  {
    a: 8,
    b: 18,
    title: "VIII Spravedlnost & XVIII Luna",
    subtitle: "Pozemská rovnováha vs. Kosmická Matka",
    description: "Osmý stupeň je vrcholem vnímavé dokonalosti. Spravedlnost je jasné, přímé zrcadlo pravdy v lidském světě; Luna je hluboký noční archetyp Kosmické Matky, intuice a nekonečné vnímavosti za hranicí slov."
  },
  {
    a: 9,
    b: 19,
    title: "VIIII Poustevník & XVIIII Slunce",
    subtitle: "Světlo lucerny v krizi vs. zářící Kosmický Otec",
    description: "Devátý stupeň představuje přechod a světlo moudrosti. Poustevník nese osamělou lucernu zkušenosti v tiché krizi; Slunce zalévá svět bezpodmínečným teplem, láskou a radostným společenstvím dvou bytostí."
  },
  {
    a: 10,
    b: 20,
    title: "X Kolo štěstí & XX Soud",
    subtitle: "Konec pozemského cyklu vs. probuzení vyššího vědomí",
    description: "Desátý stupeň uzavírá každou řadu. Kolo štěstí dovršuje první cyklus a čeká na nový impuls, aby se neopakovalo totéž; Soud na konci druhé řady rozeznívá trubku povolání a rodí zcela nové, vyšší vědomí."
  }
];

// Speciální banka otázek „Optický detektiv“ přímo z knihy The Way of Tarot
const OPTICAL_QUESTIONS = [
  {
    question: "Která jediná karta Velké arkány nemá v Marseillském tarotu žádné číslo (protože představuje neohraničenou energii)?",
    correctId: 0,
    options: [0, 1, 13, 21],
    explanation: "Le Mat (Blázen) má jméno, ale nemá číslo. Jodorowsky zdůrazňuje, že nulu mu přidal až Court de Gébelin — v původním Tarotu je Blázen čistou svobodnou energií mimo číselný řád."
  },
  {
    question: "Která karta má prázdnou spodní kartuši a v Jodorowského knize se záměrně nenazývá „Smrt“?",
    correctId: 13,
    options: [13, 12, 15, 16],
    explanation: "Arkány XIII (L'Arcane sans Nom — Bezejmenná arkána) má prázdnou spodní kartuši. Podle Jodorowského neznamená doslovnou smrt, ale hlubokou očistnou proměnu a revoluci."
  },
  {
    question: "Která arkána má na stole jen tři viditelné nohy — čtvrtou musí doplnit sám člověk svou volbou a činem?",
    correctId: 1,
    options: [1, 4, 5, 8],
    explanation: "Mág (I) má stůl se třemi nohami. Čtvrtý bod stability v realitě chybí, protože Mág je teprve v bodě čistého potenciálu a musí se rozhodnout."
  },
  {
    question: "Kterou kartu Jodorowsky navzdory tradičnímu strachu vykládá jako „odzátkování“, radostné osvobození a tanec akrobatů?",
    correctId: 16,
    options: [16, 13, 15, 10],
    explanation: "XVI La Maison Dieu (Dům Boží / Věž) není podle Jodorowského jen katastrofou, ale radostným uvolněním toho, co bylo uvězněno. Postavy dole jsou tančící akrobaté!"
  },
  {
    question: "Která postava má podle knihy dokonce i oči na kolenou, vyplazuje jazyk a je lehce šilhavá stejně jako Slunce?",
    correctId: 15,
    options: [15, 11, 12, 18],
    explanation: "XV Ďábel má oči na kolenou (vidí na všech rovinách), dvě tváře vyplazující jazyk (vysmívá se strnulému rozumu) a je lehce šilhavý stejně jako Slunce (XVIIII)."
  },
  {
    question: "Která karta skrývá v záhybech svého šatu vejce jako symbol tichého zrání a akumulace?",
    correctId: 2,
    options: [2, 3, 8, 17],
    explanation: "II Velekněžka (La Papesse) sedí na vejci. Číslo 2 v Jodorowského numerologii znamená akumulaci a gestaci před tvůrčím výbuchem Císařovny (III)."
  },
  {
    question: "Která karta se na nás dívá zpříma do očí s mečem a vahami a v Marseillském tarotu nese číslo VIII (nikoli XI)?",
    correctId: 8,
    options: [8, 11, 4, 14],
    explanation: "V Marseillském tarotu má Spravedlnost číslo VIII (vrchol sudých čísel první řady — dokonalost a rovnováha) a Síla číslo XI (začátek druhé řady)."
  },
  {
    question: "Která karta jako jediná nemá ve svém francouzském názvu určitý člen (ani „Le“, ani „La“) a vyjadřuje tak andělskou rovnováhu bez rozdělení pohlaví?",
    correctId: 14,
    options: [14, 17, 20, 21],
    explanation: "XIIII Temperance (Mírnost) nemá v Marseillském tarotu žádný člen. Jodorowsky v tom vidí znamení andělské bytosti, která harmonizuje a léčí protiklady."
  },
  {
    question: "Která arkána má na boku malou kliku, což dokazuje, že se sama neroztočí bez nového vědomého impulsu?",
    correctId: 10,
    options: [10, 7, 12, 20],
    explanation: "X Kolo štěstí má na boku kliku — uzavírá první desítkový cyklus a čeká na sílu (XI Síla), která ho znovu uvede do pohybu."
  },
  {
    question: "Na které kartě jsou dvě postavy s náznakem otěží? Žádné otěže tam ve skutečnosti nejsou — princ vede dva koně pouhou silou své přítomnosti!",
    correctId: 7,
    options: [7, 4, 11, 19],
    explanation: "VII Vůz zobrazuje prince, který nedrží otěže, jen žezlo. Dva koně hledí různými směry, a přesto táhnou společně v souladu s jeho záměrem."
  },
  {
    question: "Která karta má ve francouzštině název v jednotném čísle (nikoli množném) a ukazuje bílé slunce s andělem Erótem?",
    correctId: 6,
    options: [6, 19, 17, 3],
    explanation: "VI L'Amoureux (Zamilovaný — jednotné číslo!). Jodorowsky připomíná, že karta mluví o vnitřním stavu zamilovanosti, citové volbě a radosti z existence druhého."
  },
  {
    question: "Která karta spojuje v rozích všechny čtyři bytosti (Anděl, Orel, Lev, Býk) a v jejích rukou se setkává flakón a hůlka jako Jin a Jang?",
    correctId: 21,
    options: [21, 20, 17, 1],
    explanation: "XXI Svět (Le Monde) je středem Tarotové mandaly: spojuje všechna čtyři centra člověka i aktivní (hůlka) a vnímavý (flakón) princip v dokonalém tanci."
  },
  {
    question: "Která karta jako jediná v celé Velké arkáně má název zarovnaný zcela vlevo a napravo od něj 20 jemných čárek?",
    correctId: 11,
    options: [11, 1, 13, 16],
    explanation: "XI La Force (Síla) má jméno na levém okraji kartuše — jde o unikátní optický detail Camoin–Jodorowského Tarotu, který podtrhuje zahájení nové, druhé desítkové řady."
  },
  {
    question: "Na které kartě kapky energie nestékají dolů, ale naopak stoupají vzhůru jako příliv k tváři nočního tělesa?",
    correctId: 18,
    options: [18, 19, 16, 17],
    explanation: "Na kartě XVIII Luna kapky stoupají vzhůru — na rozdíl od Slunce (XVIIII), odkud kapky prší dolů. Luna představuje magnetickou přitažlivost a vnímavost Kosmické Matky."
  }
];

// Stinná podstata (bloky, přebytky, nedostatky a pasti ega) pro všech 22 Velkých arkán
// podle knihy „Cesta Tarotu“ (Alejandro Jodorowsky & Marianne Costa)
const CARD_SHADOWS = {
  0: {
    keywords: ["Bloudění bez cíle", "Únik z reality", "Roztěkanost", "Neukotvenost", "Šílenství"],
    summary: "Obrovská energie Blázna bez směru se mění v bezcílné těkání, chronický útěk před odpovědností, závazky či intimitou. V přebytku vede k chaosu, unáhlenosti a ztrátě kontaktu se zemí; v nedostatku k panickému strachu ze změny a pocitu, že nemáš dost sil vykročit.",
    warning: "Pozor na útěk ze situace dřív, než ji dožiješ, nebo na rozptýlení energie do deseti směrů najednou."
  },
  1: {
    keywords: ["Manipulace", "Kejklířství", "Nerozhodnost", "Nedospělost", "Sebeklam"],
    summary: "Mág ve stínu zneužívá svou chytrost k obelhávání sebe i druhých — stává se z něj podvodník, šarlatán nebo věčný začátečník, který má stůl plný nástrojů, ale nedokáže si vybrat jedinou cestu. Může také ukazovat na pocit bezmoci („nemám na to“) a odkládání prvního kroku.",
    warning: "Hlídej si prázdné sliby, hraní her a nekonečné plánování bez skutečné volby."
  },
  2: {
    keywords: ["Chlad", "Dogmatická přísnost", "Tajnůstkářství", "Potlačený cit", "Izolace"],
    summary: "Stinná Velekněžka se uzavírá za závoj v ledové nedotknutelnosti, moralizování a strachu z tělesnosti či vášně. Místo moudrého ticha přichází zahořklé mlčení, skrývání pravdy, frigidita nebo přehnaná kontrola (archetyp chladné, přísné matky či babičky, která brání životu rozkvést).",
    warning: "Pozor na přemíru opatrnosti, chladný odstup a odkládání života pod záminkou, že ‚ještě není čas‘."
  },
  3: {
    keywords: ["Rozmařilost", "Tvůrčí chaos", "Marnivost", "Povrchnost", "Přehlcenost"],
    summary: "Když tvůrčí výbuch Císařovny ztratí uzemnění, promění se v rozptýlenost, rozmazlenost, potřebu neustálého obdivu nebo nedokončené projekty. Ve stínu může znamenat i zablokovanou tvořivost, stud za vlastní tělo a potlačenou radost ze života.",
    warning: "Dej pozor na zbytečné plýtvání energií, marnivost nebo začínání věcí bez vůle je dotáhnout."
  },
  4: {
    keywords: ["Tyranie", "Rigidita", "Strach ze změny", "Kontrola", "Role oběti"],
    summary: "Císař ve stínu zaměňuje sílu za tvrdou kontrolu, autoritářství, neústupnost a chladný materialismus. Často odhaluje strach ztratit pevnou půdu pod nohama — nebo naopak druhý extrém: pocit bezmoci, neschopnost vymezit hranice a podřízenost cizí autoritě.",
    warning: "Pozor na potřebu mít všechno pod absolutní kontrolou, tvrdohlavost nebo neochotu pustit starý řád."
  },
  5: {
    keywords: ["Dogmatismus", "Pokrytectví", "Falešný guru", "Slepá poslušnost", "Moralizování"],
    summary: "Místo stavitele mostů se stinný Papež stává strážcem mrtvých pravidel, předsudků a falešné morálky. Káže vodu a pije víno, vnucuje druhým svou ‚jedinou pravdu‘, nebo se sám slepě podřizuje vnější autoritě, tradici či rodinnému dogmatu místo vlastní zkušenosti.",
    warning: "Prověř, zda se neřídíš jen cizími pravidly a ‚tím, co se sluší‘, místo živého vnitřního smyslu."
  },
  6: {
    keywords: ["Citové váhání", "Trojúhelník", "Žárlivost", "Strach z volby", "Závislost na přijetí"],
    summary: "Stín Zamilovaného je rozervanost srdce: neschopnost se rozhodnout, uvíznutí v milostném nebo rodinném trojúhelníku (např. pouto k matce bránící dospělému vztahu), povrchní flirtování ze strachu z hloubky nebo podřizování se druhým jen proto, abychom byli milováni.",
    warning: "Pozor na nerozhodnost, dvojí hru a obětování vlastních citů pro klid nebo souhlas okolí."
  },
  7: {
    keywords: ["Bezhlavý spěch", "Pýcha", "Ztráta směru", "Agresivní ambice", "Strach vyjet"],
    summary: "Vůz bez vnitřní rovnováhy se buď řítí kupředu za úspěchem přes mrtvoly (arogance, workoholismus, potřeba neustále dokazovat svou cenu), nebo naopak stojí na místě, protože jeho dva koně táhnou každý jinam a člověk se bojí převzít otěže vlastního života.",
    warning: "Zkontroluj, zda opravdu víš, kam jedeš — a zda svou silou nepřejíždíš sebe nebo ostatní."
  },
  8: {
    keywords: ["Tvrdý soudce", "Sebekritika", "Perfekcionismus", "Pomstychtivost", "Chladná přísnost"],
    summary: "Stinná Spravedlnost zvedá meč bez soucitu: mění se v nemilosrdného vnitřního kritika, posedlost dokonalostí, černobílé vidění světa a neustálé účtování křivd. V druhém extrému vede k pocitu viny, nespravedlnosti nebo k neochotě nést odpovědnost za své činy.",
    warning: "Pozor na přílišnou přísnost k sobě i druhým, lpění na ‚správnosti‘ a hledání viníka."
  },
  9: {
    keywords: ["Osamělost", "Útěk ze světa", "Zatrpklost", "Strach z budoucnosti", "Slepé lpění na minulosti"],
    summary: "Když se moudrá samota Poustevníka překlopí do stínu, stává se z ní bolestná izolace, nedůvěra k lidem, cynismus a uzavření se do vlastní ulity. Lucerna pak nesvítí na cestu, ale jen dokola osvětluje staré rány a křivdy minulosti.",
    warning: "Hlídej si, zda tvé stažení do ústraní léčí, nebo jestli jen utíkáš před blízkostí a životem."
  },
  10: {
    keywords: ["Bludný kruh", "Opakování chyb", "Pasivita", "Hazard", "Strach z konce cyklu"],
    summary: "Kolo štěstí ve stínu znamená uvíznutí v opakujících se vzorcích (stále stejné vztahy, chyby či krize), pasivní čekání na ‚zázrak zvenčí‘ nebo spoléhání na slepou náhodu. Člověk se bojí pustit starý cyklus, a tak se jen točí dokola bez skutečného posunu.",
    warning: "Pozor na opakování starého scénáře a alibistické ‚takový už je osud‘ bez vlastního zásahu."
  },
  11: {
    keywords: ["Potlačený vztek", "Ztráta sebeovládání", "Násilí na sobě", "Pýcha síly", "Únava z tlaku"],
    summary: "Síla ve stínu buď drtí svůj vlastní instinkt (přehnaná sebekontrola, stud za tělo, sexualitu a hněv), nebo naopak nechá šelmu vybuchnout bez vědomí (výbuchy vzteku, nutkavé chování, manipulace silou). Někdy značí vyčerpání z toho, že všechno ‚musíš zvládnout sám‘.",
    warning: "Nebojuj proti vlastním instinktům hrubou silou, ale ani jim nepředávej slepé velení."
  },
  12: {
    keywords: ["Role mučedníka", "Paralýza", "Sebeobětování", "Uvíznutí v minulosti", "Bezmoc"],
    summary: "Viselce ve stínu nedrží provaz osudu, ale jeho vlastní pasivita a role oběti. Obětuje se druhým, aby získal lásku nebo pocit morální převahy, odkládá nutné rozhodnutí a trpí v nepohodlné situaci, přestože by se mohl sám odvázat a sestoupit na zem.",
    warning: "Zeptej se upřímně: skutečně nemůžeš nic dělat, nebo ti bezmoc poskytuje skryté alibi?"
  },
  13: {
    keywords: ["Strach ze ztráty", "Lpění na mrtvém", "Destruktivní hněv", "Nihilismus", "Nezpracovaný smutek"],
    summary: "Bezejmenná arkána ve stínu bolí nejvíc tehdy, když se zuby nehty držíme toho, co už dávno skončilo — vyhořelého vztahu, práce nebo staré identity. Může také propuknout jako bezhlavá sebedestrukce, chladná krutost, cynismus a touha ‚všechno spálit‘ bez ohledu na to, co má zůstat živé.",
    warning: "Pozor na křečovité lpění na minulosti i na slepou touhu zničit úplně všechno kolem."
  },
  14: {
    keywords: ["Vlažnost", "Ztráta rovnováhy", "Kompromis za každou cenu", "Stagnace", "Rozpolcenost"],
    summary: "Mírnost ve stínu se mění v bezkrevnou opatrnost, nerozhodné přešlapování mezi dvěma břehy a vyhýbání se potřebnému konfliktu. V opačném extrému ukazuje rozházenou energii, netrpělivost, přepínání sil a neschopnost najít vnitřní klid.",
    warning: "Rozlišuj mezi skutečnou harmonií a zbabělým kompromisem, který jen dusí pravdu."
  },
  15: {
    keywords: ["Závislost", "Posedlost", "Manipulace", "Toxická pouta", "Zneužití moci"],
    summary: "Stinný Ďábel jsou řetězy, které jsme si sami nasadili: závislosti (na lidech, látkách, penězích, uznání), žárlivost, citové vydírání, strach z vlastní temnoty i zneužívání moci či sexuality. Člověk zůstává v nezdravém vztahu nebo práci ze strachu, že bez nich nepřežije.",
    warning: "Podívej se zblízka na to, co tě drží na řetězu — a jakou cenu platíš za falešný pocit jistoty."
  },
  16: {
    keywords: ["Katastrofismus", "Rozpad z pýchy", "Náhlý otřes", "Popírání krize", "Destrukce"],
    summary: "Dům Boží ve stínu přichází jako tvrdý pád falešné věže ega, když jsme dlouho ignorovali varovné signály. Může se projevit jako panika, hněvivý výbuch, sebedestruktivní rozbití dobrých věcí nebo zoufalá snaha slepovat zdi, které už dávno praskly.",
    warning: "Nezavírej oči před prasklinami v základech — dobrovolná změna bolí méně než nucený otřes."
  },
  17: {
    keywords: ["Naivita", "Ztráta víry", "Vyčerpání z dávání", "Vzdálený ideál", "Sebepodceňování"],
    summary: "Hvězda ve stínu buď rozdává svou energii až do naprostého vyhoření (pomáhá všem kromě sebe), nebo ztrácí naději a cítí se nehodná svého místa na světě. Někdy svádí k útěku do naivních iluzí a snění bez jediného praktického kroku.",
    warning: "Dej pozor, abys nevyléval všechnu svou sílu do písku a nezapomínal přitom vyživovat i sebe."
  },
  18: {
    keywords: ["Iluze", "Úzkost a strach", "Klam a sebepodvod", "Pohlcení minulostí", "Zmatek"],
    summary: "Stinná Luna je bažinou nevědomých strachů, nočních můr, paranoie, nejasných tušení a rodinných tajemství. Člověk si plete vlastní projekce s realitou, podléhá náladovosti, citovému vydírání nebo se topí ve vzpomínkách a iluzích, ze kterých nevidí cestu ven.",
    warning: "Ověřuj si fakta a nepleť si úzkostnou představu s realitou — mlha zkresluje rozměry."
  },
  19: {
    keywords: ["Velikášství", "Narcismus", "Spalující ego", "Falešný optimismus", "Závislost na obdivu"],
    summary: "Příliš mnoho Slunce spaluje: ve stínu se projevuje egocentrismem, potřebou být středem vesmíru, naivním ‚toxickým optimismem‘, který popírá bolest, nebo přehnanou idealizací partnera či otce. V nedostatku vede k pocitu, že si nezasloužíš radost ani úspěch.",
    warning: "Hlídej si pýchu a snahu všechno přemalovat narůžovo místo upřímného pohledu."
  },
  20: {
    keywords: ["Sebeodsuzování", "Strach z povolání", "Výčitky svědomí", "Ignorování volání", "Fanatismus"],
    summary: "Soud ve stínu není osvobozením, ale tvrdým vnitřním tribunálem: přehnané výčitky, strach ze soudu druhých a neschopnost odpustit sobě ani minulosti. Může také znamenat, že jasně slyšíš volání ke změně, ale ze strachu si zacpáváš uši a zůstáváš v ‚hrobě‘ starého života.",
    warning: "Přestaň se trestat za minulé chyby — ale ani neignoruj jasný budíček, který k tobě přichází."
  },
  21: {
    keywords: ["Strach ze závěru", "Uzavřenost v bublině", "Prázdnota po úspěchu", "Nedotaženost", "Izolace dokonalosti"],
    summary: "I Svět má svůj stín: ustrnutí v bezpečné bublině, strach uzavřít hotovou kapitolu a vykročit znovu jako začátečník, nebo pocit prázdnoty a ‚co teď?‘ po dosažení velkého cíle. Někdy ukazuje na věc těsně před dokončením, které chybí poslední krok.",
    warning: "Nenech se uvěznit ve vlastní komfortní zóně a dotáhni rozdělaný cyklus až do čisté tečky."
  }
};

