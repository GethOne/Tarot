// Optický jazyk Marseillského tarotu podle 1. části knihy „Cesta Tarotu“
// (Alejandro Jodorowsky & Marianne Costa): 11 barev, pravidla orientace, směry pohledů a 4 centra

const ELEVEN_COLORS = [
  {
    id: "white",
    name: "Bílá",
    en: "White",
    hex: "#ffffff",
    border: "#c9b99b",
    realm: "Zenit Nebes",
    polarity: "Obsahuje všechny barvy",
    positive: "Čistota, extáze, nesmrtelnost, božská dokonalost a jasnost.",
    negative: "Smrtelný chlad, egoismus, odtrženost od lidského tepla.",
    note: "Na vrcholu Nebes; z bílé se rodí azurová a žlutá. Vyskytuje se jako pozadí všech karet, bílý závoj Velekněžky či bílé slunce Zamilovaného.",
    cardIds: [2, 5, 6, 17, 19, 21]
  },
  {
    id: "azure",
    name: "Azurová (světle modrá)",
    en: "Azure / Light Blue",
    hex: "#7ec8e3",
    border: "#52a3c2",
    realm: "Nebe",
    polarity: "Vnímavá (nebeská)",
    positive: "Vnímavost k nebeským a duchovním silám, čistota mysli, přijetí milosti.",
    negative: "Závislost na otci, pasivní nehybnost, útěk do oblak.",
    note: "Půda pod nohama Blázna, nebeský věnec Světa, duchovní postava vstávající v Soudu či voda v Hvězdě.",
    cardIds: [0, 7, 14, 15, 17, 18, 20, 21]
  },
  {
    id: "deep_blue",
    name: "Tmavě modrá",
    en: "Deep Blue",
    hex: "#1c5d99",
    border: "#13416c",
    realm: "Nebe / Intuice",
    polarity: "Vnímavá (pozemská)",
    positive: "Hluboká intuice, vnímavost k pozemským silám, vnitřní moudrost a hloubka.",
    negative: "Despotismus, tyranie, strnulé lpění na tradici.",
    note: "Plášť Poustevníka, šaty Císařovny, Síly a Mírnosti, modrý rybník Luny a nohavice Viselce.",
    cardIds: [1, 2, 3, 4, 8, 9, 11, 12, 14, 18]
  },
  {
    id: "light_yellow",
    name: "Světle žlutá",
    en: "Light Yellow",
    hex: "#f7dc4f",
    border: "#c8a91e",
    realm: "Nebe / Světlo",
    polarity: "Aktivní inteligence",
    positive: "Jasnozřivost, vědomí, aktivní inteligence, světlo poznání a vědomá přítomnost.",
    negative: "Vyprahlost, krutost, suchý rozum bez citu.",
    note: "Zlaté koruny, žezla, klobouk Blázna, zářící Slunce a velká Hvězda.",
    cardIds: [0, 3, 4, 5, 8, 10, 17, 19, 20]
  },
  {
    id: "deep_yellow",
    name: "Tmavě žlutá / Oranžová",
    en: "Deep Yellow / Orange",
    hex: "#e39526",
    border: "#b36f12",
    realm: "Země / Vitalita",
    polarity: "Vnímavá inteligence",
    positive: "Vnímavá inteligence, vitální růst, teplo a zralá životní energie.",
    negative: "Šílenství, destrukce, slepý růst bez vědomí.",
    note: "Oranžový kříž na praporci Soudu (dotyk Nebe a Země), oranžové tóny v Kolu štěstí, Slunci a ohni Domu Božího.",
    cardIds: [6, 10, 16, 19, 20]
  },
  {
    id: "flesh",
    name: "Tělová",
    en: "Flesh",
    hex: "#f3cfa6",
    border: "#c79e72",
    realm: "Horizont (člověk)",
    polarity: "Hranice Nebe a Země",
    positive: "Lidskost, živé tělo, smyslová radost, vědomý život a teplo přítomnosti.",
    negative: "Hrubý materialismus, potlačení tělesnosti a stud.",
    note: "Horizont mezi Nebem a Zemí! Zásadní detail: tělovou barvu má i kostra Arkány XIII (je živá!) a zeď Domu Božího (tělo jako chrám).",
    cardIds: [0, 6, 11, 13, 15, 16, 17, 19, 21]
  },
  {
    id: "red",
    name: "Červená",
    en: "Red",
    hex: "#c93126",
    border: "#921f17",
    realm: "Země / Život",
    polarity: "Aktivní (živočišná)",
    positive: "Živočišná vitalita, aktivita, vášeň, odvaha, čin a tvořivá síla.",
    negative: "Surové násilí, bezhlavý hněv, destruktivní impulz.",
    note: "Červené boty a hůl Blázna, plášť Papeže a Síly, červená křídla Ďábla, rak v Luně, krev života.",
    cardIds: [0, 1, 2, 3, 4, 5, 7, 8, 11, 12, 14, 15, 16, 18, 21]
  },
  {
    id: "light_green",
    name: "Světle zelená",
    en: "Light Green",
    hex: "#67b96a",
    border: "#418b44",
    realm: "Země / Příroda",
    polarity: "Příroda spojená s Nebem",
    positive: "Rostlinná říše, obnova, mládí, příroda otevřená nebeským silám.",
    negative: "Závislost na matce, závist, nezralost.",
    note: "Výhonky a tráva pod nohama postav, klobouk Mága a Síly, křídla či koruna přírody.",
    cardIds: [1, 4, 7, 11, 12, 16, 17]
  },
  {
    id: "deep_green",
    name: "Tmavě zelená",
    en: "Deep Green",
    hex: "#1f7a43",
    border: "#13522c",
    realm: "Země / Výživa",
    polarity: "Příroda spojená se Zemí",
    positive: "Živící příroda, plodnost, uzemnění, léčivá síla Země.",
    negative: "Pohlcení, dusivá připoutanost, stagnace v hmotě.",
    note: "Šat Spravedlnosti a Zamilovaného, podklad Viselce, zelená půda růstu u Císaře a Domu Božího.",
    cardIds: [0, 2, 3, 4, 6, 8, 12, 16, 20, 21]
  },
  {
    id: "black",
    name: "Černá",
    en: "Black",
    hex: "#1f1c19",
    border: "#000000",
    realm: "Nadir (hlubiny Země)",
    polarity: "Tvůrčí magma nevědomí",
    positive: "Tvůrčí magma, hlubinná práce nevědomí, nejúrodnější černý humus proměny.",
    negative: "Chaos, regrese, smrtelný pud, temnota bez vědomí.",
    note: "Všechny obrysy dřevorytu (struktura) a slavná černá úrodná půda Arkány XIII, ze které raší nový život.",
    cardIds: [13, 15, 17]
  },
  {
    id: "violet",
    name: "Fialová",
    en: "Violet",
    hex: "#6e4687",
    border: "#4c2c61",
    realm: "Střed a rám mandaly",
    polarity: "Androgyn — jednota protikladů",
    positive: "Neosobní moudrost, tajemné sjednocení aktivity (červená) a vnímavosti (modrá).",
    negative: "Oběť, zánik ega, těžko uchopitelná odtažitost.",
    note: "V restaurovaném Tarotu se objevuje jen vzácně a nenápadně — podle Jodorowského tvoří neviditelný rám celé mandaly (jako Blázen pod Světem).",
    cardIds: [0, 14, 21]
  }
];

const ORIENTATION_RULES = {
  axes: [
    {
      title: "Horizontální osa: Vlevo (vnímavé) ↔ Vpravo (aktivní)",
      icon: "← · →",
      points: [
        "Vlevo (sudá čísla) = Minulost, kořeny, matka, vnímavý (ženský) princip, to, co už bylo prožito a přijato.",
        "Uprostřed = Přítomnost, živý okamžik a vědomý střed, ze kterého právě jednáš.",
        "Vpravo (lichá čísla) = Budoucnost, čin, otec, aktivní (mužský) princip, kam energie míří a co tvoříš."
      ]
    },
    {
      title: "Vertikální osa: Nebe, Horizont a Země",
      icon: "↑ · ↓",
      points: [
        "Nahoře (Nebe) = Duchovno, ideál, vědomí, nebeská tělesa (od XVI výš se nebe nad postavami naplno otevírá).",
        "Uprostřed (Horizont / Tělová) = Lidský svět, srdce, živé tělo jako místo setkání Nebe a Země.",
        "Dole (Země) = Hmota, instinkty, kořeny, minulé generace a úrodné nevědomí."
      ]
    },
    {
      title: "Směry pohledů a optický dialog",
      icon: "👁",
      points: [
        "Proti sobě (→ ←): Živý dialog, přitažlivost, spolupráce a vzájemné naslouchání.",
        "Zády k sobě (← →): Konflikt, odvrácení, rozchod nebo nutnost zvolit jeden ze dvou směrů.",
        "Stejným směrem (→ → / ← ←): Proud energie — jedna karta podporuje nebo postrkuje druhou vpřed, případně obě hledí ke kořenům.",
        "Pohled zpříma (◉): Karty hledící přímo na tebe (Spravedlnost, Slunce, Ďábel, Viselec, anděl Soudu) jsou přímým zrcadlem v přítomnosti."
      ]
    },
    {
      title: "Progresivní číslování (Tarot vždy sčítá)",
      icon: "IIII",
      points: [
        "Marseillský tarot píše IIII (4), VIIII (9), XIIII (14) a XVIIII (19) místo IV, IX, XIV, XIX.",
        "Odmítá odčítat (5−1); postupuje vždy sčítáním krok za krokem (1+1+1+1) — symbol neustálého růstu."
      ]
    },
    {
      title: "Proč Jodorowsky nečte obrácené karty",
      icon: "⇅",
      points: [
        "Každá karta má pevně dané Nebe nahoře a Zemi dole — obrácení vzhůru nohama by narušilo celý optický jazyk orientace.",
        "Stinná stránka karty (blok, přebytek nebo nedostatek) se v Cestě Tarotu nečte z otočení karty, ale ze sousedních karet, směrů pohledů a otázky tazatele."
      ]
    },
    {
      title: "Zrcadlový efekt (Pravá a levá ruka postavy)",
      icon: "🪞",
      points: [
        "Na kartu se díváš jako do zrcadla: naše levá strana odpovídá vnímavé oblasti karty, naše pravá strana aktivní oblasti.",
        "Sleduj, co drží postava v pravé (aktivní) a co v levé (vnímavé) ruce — např. Mág drží minci k zemi a hůlku k nebi, Spravedlnost meč v pravé a váhy v levé."
      ]
    }
  ],
  doubleSquare: {
    title: "Dvojitý čtverec — Orientační klíč karty XXI Svět",
    intro: "V 1. části knihy Jodorowsky ukazuje, že karta XXI Svět funguje jako mapa prostoru celého Tarotu. Když přeložíš obdélník karty napůl svisle a vodorovně, vzniknou 4 kvadranty orientace kolem živého středu:",
    quadrants: [
      {
        pos: "Vlevo nahoře",
        axis: "Nebe · Vnímavé",
        symbol: "Anděl · Poháry · Voda",
        meaning: "Duchovní a citová vnímavost, láska, inspirace, přijetí milosti a vnitřní paměť srdce."
      },
      {
        pos: "Vpravo nahoře",
        axis: "Nebe · Aktivní",
        symbol: "Orel · Meče · Vzduch",
        meaning: "Aktivní intelekt, jasná myšlenka, slovo, vědomé rozhodnutí mířící do budoucnosti."
      },
      {
        pos: "Vlevo dole",
        axis: "Země · Vnímavé",
        symbol: "Býk · Mince · Země",
        meaning: "Hmotná základna, tělo, domov, zázemí, plodnost, kořeny a schopnost přijímat v realitě."
      },
      {
        pos: "Vpravo dole",
        axis: "Země · Aktivní",
        symbol: "Lev · Hole · Oheň",
        meaning: "Aktivní tvůrčí a sexuální energie, odvaha, vášeň, instinkt a konkrétní čin ve světě."
      }
    ],
    centerNote: "Střed (Kvintesence — Tanečnice Světa XXI): Místo, kde se všechna čtyři centra i směry sjednocují v přítomném okamžiku."
  },
  compositions: [
    {
      id: "pair",
      badge: "2 karty · Základní rozhovor",
      title: "Dialog dvojice (A · B)",
      diagram: ["A (Vlevo)", "↔", "B (Vpravo)"],
      howItWorks: "Nejmenší možná kompozice: dvě karty vedle sebe tvoří dialog. Sleduj, zda se postavy dívají na sebe (→ ←), zády k sobě (← →), nebo zda číslo roste (vývoj) či klesá (návrat ke kořenům).",
      whenToUse: "Ideální pro rychlé rozhodnutí, srovnání dvou možností nebo trénink optického čtení.",
      tryMode: null
    },
    {
      id: "trio-timeline",
      badge: "3 karty · Dynamický příběh",
      title: "Trojice: Časová osa a Věta (A · B · C)",
      diagram: ["A · Kořen", "→", "B · Střed", "→", "C · Směr"],
      howItWorks: "Podle Jodorowského právě u tří karet začíná skutečně živý výklad. Funguje buď jako časová osa (Minulost · Přítomnost · Budoucnost), nebo jako věta (Situace · Klíčová rada · Výsledek), případně jako drama (Protagonista · Prostředník · Výzva).",
      whenToUse: "Nejlepší každodenní kompozice pro pochopení souvislostí a učení kombinací karet.",
      tryMode: "timeline"
    },
    {
      id: "trio-numerology",
      badge: "3 karty · Numerologická kompozice",
      title: "Numerologie trojice (A+B · B+C · Kvintesence)",
      diagram: ["A + B (Vnímavé)", "·", "B + C (Aktivní)", "=", "A+B+C"],
      howItWorks: "Jodorowsky učí sčítat čísla 3 vytažených karet: součet A + B odhaluje vnímavý (mateřský/minulý) vliv, součet B + C aktivní (otcovský/budoucí) vliv a celkový součet A + B + C (redukovaný na 1–21) ukazuje skrytou 4. kartu — Kvintesenci celého výkladu.",
      whenToUse: "Když chceš pod povrchem tří karet objevit jejich skryté společné téma.",
      tryMode: "advice"
    },
    {
      id: "trio-drama",
      badge: "3 karty · Psychologické drama",
      title: "Protagonista · Prostředník · Antagonista",
      diagram: ["A · Hrdina", "·", "B · Most", "·", "C · Výzva"],
      howItWorks: "Karta A ukazuje tebe jako hlavního aktéra, karta C představuje překážku, protivníka nebo silnou výzvu, a středová karta B je klíčem a prostředníkem, jak oba póly vyřešit a spojit.",
      whenToUse: "Skvělé pro vztahové napětí, vnitřní konflikty a hledání řešení sporu.",
      tryMode: "drama"
    },
    {
      id: "cross-world",
      badge: "4 + 1 karet · Mapa Dvojitého čtverce",
      title: "Kříž podle karty XXI Svět",
      diagram: ["↑ Nebe (Ideál)", "← Vlevo · ◉ Střed · Vpravo →", "↓ Země (Kořen)"],
      howItWorks: "Přenáší orientaci karty Svět přímo na stůl: vlevo leží minulost a vnímavá síla, vpravo budoucnost a čin, nahoře vědomý ideál (Nebe), dole nevědomé kořeny a hmota (Země) a uprostřed živý tazatel.",
      whenToUse: "Pro hluboký celostní pohled na důležitou životní křižovatku.",
      tryMode: null
    },
    {
      id: "optical-flow",
      badge: "Optická kompozice · Čtení očima",
      title: "Kontinuita barev, linií a symetrie",
      diagram: ["Barva / Řeka", "≈", "Rámování středu", "≈", "Výška (Nebe/Země)"],
      howItWorks: "Dívej se na rozložené karty jako na jeden společný obraz: přelévá se modrá voda nebo červená energie přes všechny karty? Rámují krajní karty (1. a 3.) tu prostřední jako dva sloupy? Přechází výklad ze zemských karet (I–X) do nebeských (XVI–XXI)?",
      whenToUse: "Vždy na začátku každého výkladu — dřív, než začneš přemýšlet nad jednotlivými významy.",
      tryMode: "timeline"
    }
  ],
  centers: [
    {
      suit: "Meče · Orel · Vzduch",
      center: "Intelektuální centrum",
      color: "Azurová / Modrá",
      desc: "Myšlenky, slova, rozlišování, vědomí a čistota pohledu."
    },
    {
      suit: "Poháry · Anděl · Voda",
      center: "Emoční centrum",
      color: "Červená / Růžová",
      desc: "Láska, city, vztahy, empatie a otevřené srdce."
    },
    {
      suit: "Hole · Lev · Oheň",
      center: "Tvůrčí a sexuální centrum",
      color: "Zelená / Ohnivá",
      desc: "Životní vášeň, instinkt, tvořivost, odvaha a touha."
    },
    {
      suit: "Mince · Býk · Země",
      center: "Tělesné a hmotné centrum",
      color: "Žlutá / Zlatá",
      desc: "Tělo, zdraví, práce, peníze, domov a zhmotnění."
    }
  ]
};

// Optická metadata ke každé z 22 Velkých arkán (ověřeno přímo na CBD Tarot de Marseille)
const CARD_OPTICAL = {
  0: {
    gaze: "right",
    gazeArrow: "→",
    gazeLabel: "Doprava (vpřed do budoucnosti)",
    gazeNote: "Blázen kráčí a hledí rozhodně doprava — nabíjí energií kartu před sebou, nebo utíká od karty za sebou.",
    colors: ["red", "azure", "light_yellow", "deep_green", "flesh"],
    center: "Všechna 4 centra (4 rolničky)",
    poeticAct: "Vydej se dnes na 15minutovou procházku bez předem určeného cíle a na každé křižovatce si spontánně vyber směr podle pocitu, ne podle zvyku."
  },
  1: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (k počátku / minulosti)",
    gazeNote: "Mág se ohlíží doleva, zatímco rukama drží nástroje — potřebuje se odpoutat od mládí a zvolit si konkrétní cestu.",
    colors: ["red", "deep_blue", "light_yellow", "light_green", "flesh"],
    center: "Intelekt + ruce (4 živly na stole)",
    poeticAct: "Vyber si jednu jedinou věc, kterou už dlouho odkládáš, a udělej pro ni dnes první malý, hmatatelný krok — přestaň čekat na ‚všechno najednou‘."
  },
  2: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (do knihy a tradice)",
    gazeNote: "Velekněžka sklání zrak doleva k otevřené knize — čerpá z tichého poznání a minulosti.",
    colors: ["deep_blue", "red", "white", "light_yellow", "deep_green"],
    center: "Intelekt a vnitřní ticho",
    poeticAct: "Daruj si dnes 10 minut úplného ticha bez obrazovky a zapiš si na papír jednu otázku, na kterou nepotřebuješ odpověď hned — nech ji v sobě uzrát."
  },
  3: {
    gaze: "right",
    gazeArrow: "→",
    gazeLabel: "Doprava (k tvorbě a světu)",
    gazeNote: "Císařovna míří pohledem i žezlem mírně doprava — otevírá se tvoření, hojnosti a budoucnosti.",
    colors: ["red", "deep_blue", "light_yellow", "deep_green", "flesh"],
    center: "Tvůrčí a emoční centrum",
    poeticAct: "Vytvoř dnes něco malého jen pro čistou radost z tvorby (kresba, báseň, jídlo, melodie) bez jakéhokoli hodnocení, zda je to ‚dokonalé‘."
  },
  4: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (z profilu k minulosti)",
    gazeNote: "Císař hledí v čistém profilu doleva (často ke své Císařovně či kořenům) — střeží vybudovaný řád.",
    colors: ["red", "deep_blue", "deep_green", "light_yellow"],
    center: "Tělesné a hmotné centrum",
    poeticAct: "Uspořádej dnes jeden konkrétní kout svého pracovního stolu nebo financí a nahlas si řekni jednu hranici, za kterou si pevně stojíš."
  },
  5: {
    gaze: "right",
    gazeArrow: "→",
    gazeLabel: "Doprava (žehná vpřed)",
    gazeNote: "Papež se obrací mírně doprava a staví most mezi tradicí, žáky a budoucím ideálem.",
    colors: ["red", "deep_blue", "light_yellow", "white"],
    center: "Most mezi duchem a řečí",
    poeticAct: "Napiš dnes zprávu nebo poděkování člověku, od kterého ses něco důležitého naučil, nebo nezištně předej vlastní užitečnou zkušenost někomu jinému."
  },
  6: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (citová volba v trojici)",
    gazeNote: "Ústřední mladík hledí doleva, zatímco postava napravo mu sahá na srdce a anděl nad nimi míří šípem.",
    colors: ["red", "deep_blue", "deep_green", "flesh", "white", "deep_yellow"],
    center: "Emoční centrum (srdce)",
    poeticAct: "Udělej dnes vědomě jednu věc čistě proto, že ji máš rád — ne z povinnosti — a všímej si radosti z pouhé přítomnosti druhých lidí."
  },
  7: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Mírně doleva (v pohybu vpřed)",
    gazeNote: "Princ se dívá mírně doleva, ale dva koně bez otěží ho nesou vpřed — spojuje zkušenost minulosti s triumfem v přítomnosti.",
    colors: ["azure", "red", "light_yellow", "light_green", "deep_blue"],
    center: "Vůle a čin ve světě",
    poeticAct: "Povol křečovitou kontrolu v jedné dnešní situaci: jasně si pojmenuj svůj směr, a pak nech věci plynout s důvěrou, jako vozataj bez otěží."
  },
  8: {
    gaze: "front",
    gazeArrow: "◉",
    gazeLabel: "Zpříma na tebe (přímé zrcadlo)",
    gazeNote: "Spravedlnost hledí přímo do tvých očí — žádá naprostou upřímnost a rovnováhu právě teď.",
    colors: ["red", "deep_blue", "deep_green", "light_yellow"],
    center: "Rovnováha ducha a hmoty",
    poeticAct: "Podívej se dnes na jednu situaci bez výmluv a zapiš si ve dvou sloupcích: co je pravda, kterou chci uchovat, a co zbytečného mohu klidně odříznout."
  },
  9: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (svítí na minulost)",
    gazeNote: "Poustevník obrací zrak i lucernu doleva — osvětluje prožitou cestu, aby z ní vytěžil moudrost pro další krok.",
    colors: ["deep_blue", "red", "light_yellow", "flesh"],
    center: "Moudrost a vnitřní světlo",
    poeticAct: "Ztiš se večer u jednoho malého světla (svíčky či lampičky) a poděkuj za jednu starou zkušenost, která byla těžká, ale udělala tě moudřejším."
  },
  10: {
    gaze: "front",
    gazeArrow: "◉",
    gazeLabel: "Zpříma (Sfinga nad kolem)",
    gazeNote: "Modrá sfinga na vrcholu hledí zpříma na tebe, zatímco kolo čeká na vědomý zásah na své klice.",
    colors: ["azure", "light_yellow", "deep_yellow", "red", "deep_blue"],
    center: "Cyklus a vědomá změna",
    poeticAct: "Všimni si dnes jednoho malého zvyku, který děláš automaticky dokola, a jednou ho vědomě udělej úplně jinak — vezmi kliku kola do vlastních rukou."
  },
  11: {
    gaze: "right",
    gazeArrow: "→",
    gazeLabel: "Doprava (k divoké šelmě)",
    gazeNote: "Žena hledí doprava dolů k hlavě lva — navazuje jemný, nebojácný dialog s instinktem a novým cyklem.",
    colors: ["red", "deep_blue", "light_yellow", "light_green", "flesh"],
    center: "Tvůrčí a instinktivní centrum",
    poeticAct: "Když dnes ucítíš drobný strach nebo napětí, nesnaž se ho potlačit — zhluboka se nadechni do břicha a promluv k němu laskavě jako k divokému, ale věrnému spojenci."
  },
  12: {
    gaze: "front",
    gazeArrow: "◉",
    gazeLabel: "Zpříma (vzhůru nohama)",
    gazeNote: "Viselec hledí v naprostém klidu zpříma na tebe, ale z obrácené perspektivy — učí tě pustit kontrolu.",
    colors: ["deep_blue", "red", "light_yellow", "deep_green", "light_green"],
    center: "Meditace a obrat pohledu",
    poeticAct: "Zastav se dnes na 5 minut uprostřed shonu, odlož mobil a podívej se na jeden svůj problém z přesně opačného úhlu pohledu: co kdyby to zdržení bylo darem?"
  },
  13: {
    gaze: "right",
    gazeArrow: "→",
    gazeLabel: "Doprava (čistí cestu vpřed)",
    gazeNote: "Kostra v čistém profilu postupuje a kosí doprava — radikálně čistí pole pro nový růst v budoucnosti.",
    colors: ["black", "flesh", "light_yellow", "azure", "red"],
    center: "Hlubinná proměna a očista",
    poeticAct: "Vyhoď, smaž nebo daruj dnes jednu konkrétní věc (předmět, starý soubor, přežitý seznam), která patří minulosti, a uvolni tak prostor novému."
  },
  14: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (harmonizuje proud)",
    gazeNote: "Anděl Mírnosti hledí jemně doleva a přelévá tekutinu mezi nádobami — léčí a spojuje minulost s přítomností.",
    colors: ["deep_blue", "red", "azure", "light_yellow", "violet"],
    center: "Uzdravení a harmonie center",
    poeticAct: "Pomalým vědomým pohybem si dnes přelij sklenici čisté vody a při pití si představ, jak se v tobě vyrovnává hlava (rozum) se srdcem (citem)."
  },
  15: {
    gaze: "front",
    gazeArrow: "◉",
    gazeLabel: "Zpříma na tebe (pohled do stínu)",
    gazeNote: "Ďábel hledí zpříma a vidí na všech úrovních (i očima na kolenou) — konfrontuje tě s tvou vášní i připoutaností.",
    colors: ["azure", "red", "flesh", "light_yellow", "black"],
    center: "Nevědomí, vášeň a stín",
    poeticAct: "Pojmenuj si dnes upřímně jednu svou ‚zakázanou‘ touhu nebo drobnou závislost — bez výčitek, s lehkým úsměvem. Co si uvědomíš, přestane tě tajně ovládat."
  },
  16: {
    gaze: "right",
    gazeArrow: "→",
    gazeLabel: "Výbuch ven a doprava (osvobození)",
    gazeNote: "Proud milosti zvedá korunu-zátku a postavy tančí ven na zelenou zem — uvolnění dlouho potlačované radosti.",
    colors: ["flesh", "red", "azure", "deep_green", "deep_yellow", "light_green"],
    center: "Tělo jako chrám — osvobození",
    poeticAct: "Udělej dnes něco lehce nečekaného, co rozbije tvoji ‚těsnou věž‘ rutiny — pusť si nahlas oblíbenou písničku, zatanči si v pokoji nebo se nahlas zasměj."
  },
  17: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (vlévá dar do řeky)",
    gazeNote: "Nahá žena pokleká a hledí doleva na vodu — nezištně uzdravuje a posvěcuje místo, na kterém stojí.",
    colors: ["azure", "light_yellow", "flesh", "white", "deep_green", "light_green"],
    center: "Inspirace a nezištné dávání",
    poeticAct: "Daruj dnes někomu (nebo přírodě/místu kolem sebe) malou, nenápadnou laskavost, za kterou nebudeš čekat žádnou protislužbu."
  },
  18: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (profil Kosmické Matky)",
    gazeNote: "Luna z profilu hledí doleva a přitahuje kapky vzhůru jako příliv — otevírá bránu snů, noci a intuice.",
    colors: ["azure", "deep_blue", "light_yellow", "red", "flesh"],
    center: "Intuice, sny a hluboké emoce",
    poeticAct: "Před spaním si k posteli polož zápisník a ráno si zapiš první obraz, sen nebo pocit, který tě napadne, dřív než začneš cokoli racionálně hodnotit."
  },
  19: {
    gaze: "front",
    gazeArrow: "◉",
    gazeLabel: "Zpříma na tebe (Kosmický Otec)",
    gazeNote: "Slunce hledí přímo na nás a sesílá 13 kapek tepla dolů ke dvěma dětem — jasnost, láska a nová stavba.",
    colors: ["light_yellow", "deep_yellow", "red", "azure", "flesh", "white"],
    center: "Srdce, vědomí a společenství",
    poeticAct: "Oceň dnes nahlas a upřímně jednoho člověka ve svém okolí za něco konkrétního, co na něm obdivuješ — daruj teplo bez podmínek."
  },
  20: {
    gaze: "front",
    gazeArrow: "◉",
    gazeLabel: "Zpříma (volání anděla)",
    gazeNote: "Anděl hledí přímo na tebe a troubí na zlatou trubku — probouzí nové vědomí a neodolatelné životní povolání.",
    colors: ["azure", "red", "light_yellow", "deep_yellow", "flesh", "deep_green"],
    center: "Probuzení vyššího vědomí",
    poeticAct: "Zeptej se dnes sám sebe: ‚Kdybych věděl, že nemohu selhat, co by mě právě teď nejvíc volalo k životu?‘ a napiš si odpověď jednou jasnou větou."
  },
  21: {
    gaze: "left",
    gazeArrow: "←",
    gazeLabel: "Doleva (završení a pozvání)",
    gazeNote: "Tančící postava uprostřed mandaly hledí doleva — když před ní stojí Blázen (→), dívají se přímo na sebe a kruh se uzavírá!",
    colors: ["azure", "red", "flesh", "light_yellow", "deep_green", "white", "violet"],
    center: "Dokonalá jednota všech 4 center",
    poeticAct: "Oslav dnes jednu věc, kterou jsi v posledním roce dotáhl do konce — zastav se, nadechni se a na chvíli vnímej pocit plnosti bez potřeby cokoliv dalšího shánět."
  }
};

// Nový kvízový režim: Optické čtení — barvy, směry pohledů a pravidla orientace
const OPTICAL_READING_QUIZ = [
  {
    badge: "Optické čtení · Barvy",
    prompt: "Co v Jodorowského 11barevné škále představuje TĚLOVÁ barva — a proč ji má i kostra Bezejmenné arkány (XIII) a věž Domu Božího (XVI)?",
    options: [
      { id: "a", label: "Lidskost, živé tělo a horizont mezi Nebem a Zemí — připomíná, že i proměna a chrám jsou živé.", correct: true },
      { id: "b", label: "Slabost a nemoc, před kterou má karta varovat.", correct: false },
      { id: "c", label: "Čistě technický podklad tiskařů bez symbolického významu.", correct: false },
      { id: "d", label: "Smrtelný chlad a odtržení od reality.", correct: false }
    ],
    explanation: "Tělová (Flesh) tvoří horizont mezi Nebem a Zemí a symbolizuje lidskost, vědomý život a tělesnou radost. Proto má i kostra XIII tělovou barvu — je to živoucí struktura našeho bytí!"
  },
  {
    badge: "Optické čtení · Barvy",
    prompt: "Jaký je v Marseillském tarotu rozdíl mezi ČERNOU barvou ve světle (pozitivně) a ve stínu?",
    options: [
      { id: "a", label: "Světlo: tvůrčí magma a úrodná půda nevědomí · Stín: chaos, regrese a smrtelný pud.", correct: true },
      { id: "b", label: "Černá má v Tarotu vždy pouze negativní význam neštěstí.", correct: false },
      { id: "c", label: "Světlo: božská čistota Nebes · Stín: přílišný optimismus.", correct: false },
      { id: "d", label: "Světlo: finanční bohatství · Stín: chudoba.", correct: false }
    ],
    explanation: "Černá (Nadir, hlubiny Země) je podle Jodorowského tvůrčí magma a nejúrodnější černý humus (jako pod kosou Arkány XIII), ze kterého vyrůstá nový život."
  },
  {
    badge: "Optické čtení · Orientace",
    prompt: "Co se opticky stane, když vedle sebe položíš karty v pořadí SVĚT (XXI) → BLÁZEN (Le Mat) místo BLÁZEN → SVĚT?",
    options: [
      { id: "a", label: "Postavy se od sebe odvracejí: Svět hledí do prázdna minulosti a Blázen utíká pryč ze zajetí.", correct: true },
      { id: "b", label: "Pořadí karet v Jodorowského metodě vůbec nehraje roli.", correct: false },
      { id: "c", label: "Znamená to dvojnásobný finanční úspěch.", correct: false },
      { id: "d", label: "Obě postavy se dívají přímo na sebe a objímají se.", correct: false }
    ],
    explanation: "Slavný příklad z 1. části knihy (str. 26–27): Blázen hledí doprava (→) a Svět doleva (←). V pořadí Blázen → Svět jdou k sobě k naplnění; v pořadí Svět → Blázen se od sebe odvracejí!"
  },
  {
    badge: "Optické čtení · Číslování",
    prompt: "Proč Marseillský tarot píše čísla 4, 9, 14 a 19 jako IIII, VIIII, XIIII a XVIIII (místo IV, IX, XIV, XIX)?",
    options: [
      { id: "a", label: "Protože Tarot vždy postupuje progresivně sčítáním krok za krokem (1+1+1+1), nikdy neodčítá.", correct: true },
      { id: "b", label: "Byla to jen pravopisná chyba francouzských rytců.", correct: false },
      { id: "c", label: "Aby se karty hůře četly nezasvěceným.", correct: false },
      { id: "d", label: "Protože římské číslice IV a IX v 18. století ještě neexistovaly.", correct: false }
    ],
    explanation: "Jodorowsky zdůrazňuje, že Tarot je progresivní: odmítá vnímat čtyřku jako ‚5 minus 1‘ — učí nás růst a sčítat stupeň po stupni."
  },
  {
    badge: "Optické čtení · Barvy",
    prompt: "Jaký je rozdíl mezi AZUROVOU (světle modrou) a TMAVĚ MODROU v 11barevné škále?",
    options: [
      { id: "a", label: "Azurová je vnímavost k nebeským/duchovním silám; tmavě modrá je vnímavost k pozemským silám a hluboká intuice.", correct: true },
      { id: "b", label: "Azurová znamená hněv; tmavě modrá znamená smích.", correct: false },
      { id: "c", label: "Azurová je aktivní mužský oheň; tmavě modrá je kov.", correct: false },
      { id: "d", label: "Obě barvy mají v knize úplně stejný význam.", correct: false }
    ],
    explanation: "Světlejší odstíny jsou vždy blíže Nebi (azurová = nebeská vnímavost), tmavší odstíny blíže Zemi (tmavě modrá = pozemská vnímavost a hluboká intuice)."
  },
  {
    badge: "Optické čtení · Pohledy",
    prompt: "Co podle pravidel orientace znamená, když se postava na kartě dívá ZPŘÍMA do tvých očí (např. Spravedlnost, Slunce, Ďábel)?",
    options: [
      { id: "a", label: "Přímou konfrontaci a živé zrcadlo v přítomnosti — nic nelze skrýt, karta mluví přímo k tobě.", correct: true },
      { id: "b", label: "Karta odkazuje výhradně na dávné dětství.", correct: false },
      { id: "c", label: "Znamená to, že kartu máš z výkladu vyřadit.", correct: false },
      { id: "d", label: "Postava spí a nevnímá okolí.", correct: false }
    ],
    explanation: "Většina postav v Tarotu hledí z profilu doleva (minulost) nebo doprava (budoucnost). Těch pár, které hledí zpříma na tebe, vytváří okamžitý přímý kontakt v přítomnosti."
  },
  {
    badge: "Optické čtení · Barvy",
    prompt: "Která vzácná barva tvoří podle Jodorowského neviditelný ‚rám‘ a střed mandaly (spojení aktivní červené a vnímavé modré)?",
    options: [
      { id: "a", label: "Fialová (Violet) — neosobní moudrost a androgynní jednota protikladů.", correct: true },
      { id: "b", label: "Hnědá — barva dřeva.", correct: false },
      { id: "c", label: "Šedá — barva kompromisu.", correct: false },
      { id: "d", label: "Stříbrná — barva peněz.", correct: false }
    ],
    explanation: "Fialová se v Tarotu objevuje jen vzácně a představuje nejvyšší tajemství: překonání ega a spojení akce (červená) s vnímavostí (modrá)."
  },
  {
    badge: "Optické čtení · 4 centra",
    prompt: "Jaká čtyři lidská centra jsou sjednocena v rozích karty XXI Svět (Orel, Anděl, Lev, Býk)?",
    options: [
      { id: "a", label: "Intelekt (Meče), Emoce (Poháry), Tvořivost/Sexualita (Hole) a Tělo/Hmota (Mince).", correct: true },
      { id: "b", label: "Jaro, léto, podzim a zima bez vazby na lidskou psychiku.", correct: false },
      { id: "c", label: "Pouze čtyři světové strany na mapě Francie.", correct: false },
      { id: "d", label: "Čtyři druhy bohatství a společenského postavení.", correct: false }
    ],
    explanation: "V Jodorowského mandale představují čtyři bytosti v rozích Světa čtyři lidská centra, která musí člověk sjednotit k úplnému uskutečnění."
  }
];
