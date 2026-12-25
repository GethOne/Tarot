// 87 kolorovaných kruhových výřezů skrytých detailů Velké arkány přímo z knihy „Cesta Tarotu“
// Alejandro Jodorowsky & Marianne Costa — s podrobnými českými výklady symboliky

const CARD_DETAILS = {
  0: [
    {
      image: "assets/details/00_01.png",
      caption: "Zelený lístek skrytý v dlani jeho ruky",
      note: "V dlani držící modrou hůl se skrývá drobný zelený lístek — podle Jodorowského symbol věčnosti a nesmrtelného života. Připomíná, že i v zdánlivém bloudění nese Blázen v ruce nezničitelnou jiskru přírody a vědomí."
    },
    {
      image: "assets/details/00_02.png",
      caption: "Tři tečky na holi (tvůrčí trojice)",
      note: "Malý trojúhelník tří teček na holi je jedním ze symbolů tvůrčí trojice v Bláznově kostýmu. Odkazuje na tři základní síly života — tvoření, udržování a rozpouštění — nebo první tři sefiry Stromu života."
    },
    {
      image: "assets/details/00_03.png",
      caption: "Bílá rolnička rozdělená třemi čarami na čtyři díly",
      note: "Blázen je hudební postava nesoucí harmonii sfér. Tato bílá rolnička rozdělená na čtyři díly spojuje tvůrčí trojici se čtyřmi živly a čtyřmi centry lidské bytosti."
    },
    {
      image: "assets/details/00_04.png",
      caption: "Vnímavý srpek měsíce obrácený k nebi",
      note: "Tvar srpku otevřeného vzhůru symbolizuje čistou vnímavost k nebeským silám. Blázen neplánuje z ega — přijímá inspiraci přímo shůry a nechává se vést."
    },
    {
      image: "assets/details/00_05.png",
      caption: "Aktivní půlměsíc na špičce čepice mířící k zemi",
      note: "Zatímco otevřený srpek přijímá z nebe, špička žluté čepice s červenou bambulí směřuje aktivně k zemi: kosmická energie se skrze Blázna přetavuje v konkrétní pohyb a čin v hmotném světě."
    }
  ],
  1: [
    {
      image: "assets/details/01_01.png",
      caption: "„Šestý prst“ na Mágově ruce",
      note: "Ruka držící minci působí, jako by měla šestý prst — podle Jodorowského znak mimořádné zručnosti, magie a tvůrčího talentu, který přesahuje běžné lidské hranice (šestka je číslem krásy a rozkoše z tvorby)."
    },
    {
      image: "assets/details/01_02.png",
      caption: "Rostlinný tvar mezi nohama",
      note: "Mezi Mágovýma nohama raší zlatavý výhonek připomínající stromek i ženský pohlavní orgán. Značí rodící se plodnost, počátek života a nutnost spojit mladou energii s pevnou půdou reality."
    },
    {
      image: "assets/details/01_03.png",
      caption: "Tři hrací kostky a „hadí ocas“ na stole",
      note: "Oranžový tvar hadího ocasu na úrovni Mágových slabin mezi třemi kostkami představuje sexuální a tvůrčí sílu (kundaliní), kterou Mág položil před sebe na stůl a učí se ji vědomě ovládat uprostřed hry náhody a volby."
    },
    {
      image: "assets/details/01_04.png",
      caption: "Čtyři z osmi oranžových kuliček ve vlasech",
      note: "V Mágových žlutých kadeřích je ukryto celkem osm oranžových kuliček — symbol probuzené inteligence směřující k dokonalosti (8). Psychologicky podle Jodorowského také ukazují mladíka, který má ještě hlavu plnou představ své matky (VIII Spravedlnost)."
    },
    {
      image: "assets/details/01_05.png",
      caption: "Dvojitý opasek",
      note: "Opasek je v Tarotu symbolem vůle. Skutečnost, že je Mágův opasek dvojitý, znamená schopnost uplatnit svou vůli na dvou rovinách současně — v duchovním záměru i v hmotném činu."
    }
  ],
  2: [
    {
      image: "assets/details/02_01.png",
      caption: "Oranžový hrot tiáry se dotýká okraje karty",
      note: "Vrchol tiáry Velekněžky dosahuje až k samotnému hornímu okraji karty — je v přímém kontaktu s duchovním vrcholem a božským světlem, aniž by mezi nimi cokoliv stálo."
    },
    {
      image: "assets/details/02_02.png",
      caption: "Sedmnáct řádků v „knize těla“",
      note: "Otevřená kniha v jejím klíně má tělovou barvu a 17 řádků (číslo Hvězdy XVII). Naznačuje, že nejposvátnější písmo není mrtvou teorií, ale živým poznáním zapsaným přímo v těle a v přírodě."
    },
    {
      image: "assets/details/02_03.png",
      caption: "Kříže na její hrudi",
      note: "Bleděmodrá štóla s kříži přes její hruď tvoří ochranný znak spojení čtyř směrů a oddanosti posvátnému tajemství — střeží čistotu její vnitřní svatyně."
    }
  ],
  3: [
    {
      image: "assets/details/03_01.png",
      caption: "Drobný zelený lístek u paty žezla",
      note: "U spodního konce žezla Císařovny raší malý zelený lístek — nenápadné znamení, že její moc není studená a abstraktní, ale trvale propojená s živou, kvetoucí přírodou a plodností."
    },
    {
      image: "assets/details/03_02.png",
      caption: "Ohryzek (Adamovo jablko) na krku Císařovny",
      note: "Výrazná linie na krku připomínající Adamovo jablko ukazuje androgynní sílu Císařovny: v jejím tvůrčím výbuchu se spojuje ženská plodnost s aktivní mužskou energií a silným hlasem."
    },
    {
      image: "assets/details/03_03.png",
      caption: "„Pyramida“ na její hrudi",
      note: "Zlatý trojúhelník na červeném podkladu hrudi tvoří pyramidu — symbol soustředěného ohně, vášně a duchovního vzestupu tryskajícího přímo z jejího srdce."
    },
    {
      image: "assets/details/03_04.png",
      caption: "Ještě ne zcela vyvinuté orlí křídlo",
      note: "Orel na štítu Císařovny má křídlo dosud nedospělé a žluté — na rozdíl od usazeného orla Císaře (IIII) jde o mladickou, teprve se rodící tvůrčí ambici, která zatím zkouší, kam až dokáže vzlétnout."
    }
  ],
  4: [
    {
      image: "assets/details/04_01.png",
      caption: "Orlice sedící na vejci",
      note: "Pod zlatým orlem na štítu u nohou Císaře se skrývá vejce — i za zdánlivě přísnou mužskou autoritou a hmotným řádem se ukrývá plodnost a schopnost chránit zrození nového života."
    },
    {
      image: "assets/details/04_02.png",
      caption: "Zkřížené nohy tvořící číslici 4 (čtverec)",
      note: "Císařovy nohy kreslí přesný tvar číslice 4 a čtverce, zatímco jeho paže a přilba tvoří trojúhelník. Je to vizuální podpis stability: duch (trojúhelník) pevně spočívá na ovládané hmotě (čtverec)."
    },
    {
      image: "assets/details/04_03.png",
      caption: "Alchymický symbol zlata na trůnu…",
      note: "Kruh s tečkou uprostřed nad jeho ramenem je prastarým alchymickým znakem zlata a Slunce — znamením, že Císařovo bohatství není jen hmotné, ale vychází ze zralého poznání."
    },
    {
      image: "assets/details/04_04.png",
      caption: "…a skryté kružítko v jeho přilbě",
      note: "V oranžovo-žluté přilbě je patrný tvar kružítka, nástroje stavitele a architekta. Ukazuje, že jeho vláda je vedena jasnou inteligencí, mírou a schopností budovat pevné základy."
    },
    {
      image: "assets/details/04_05.png",
      caption: "Na hrdle: písmeno E nebo slabika ÓM",
      note: "Jodorowsky si všímá, že záhyby na Císařově hrdle kreslí písmeno E (nebo ležaté M) a bílé kolečko u vousů tvoří O — dohromady jako by v jeho hrdle rezonovala posvátná slabika ÓM."
    }
  ],
  5: [
    {
      image: "assets/details/05_01.png",
      caption: "Tiára se dotýká horního okraje karty",
      note: "Stejně jako Velekněžka (II), i Papežova trojitá tiára se dotýká samého okraje karty — přijímá učení přímo z nejvyššího zdroje, aby ho jako stavitel mostů (pontifex) předal lidem."
    },
    {
      image: "assets/details/05_02.png",
      caption: "Symbolická spona jeho pláště",
      note: "Zelená spona u hrdla zobrazuje bod uprostřed kruhu: individuální bytost nesoucí ve svém živém středu neosobní božskou podstatu, z níž pramení veškeré jeho slovo."
    },
    {
      image: "assets/details/05_03.png",
      caption: "Gesto žehnající ruky",
      note: "Tělovou pravou rukou označenou křížem spojuje ukazováček (intelekt) a prostředníček (srdce) a žehná světu — jedná nezištně jako prostředník sjednocující protiklady."
    },
    {
      image: "assets/details/05_04.png",
      caption: "Červené sponky ve vlasech",
      note: "Bílé vlasy Papeže značí čistotu a moudrost stáří, ale dvě červené sponky připomínají, že jde o čistotu živou a aktivní — nikoli odtrženou od životní síly."
    },
    {
      image: "assets/details/05_05.png",
      caption: "Dvoubarevná koule u nohou učedníků",
      note: "Mezi klečícími žáky leží malá modro-bílá koule — může to být dětská hračka i skryté tajemství pontifika: skutečné učení zůstává hravé a část pravdy nelze nikdy vyslovit slovy."
    }
  ],
  6: [
    {
      image: "assets/details/06_01.png",
      caption: "Malý Kupido (Erós) a velké bílé slunce",
      note: "Za okřídleným andělem lásky září obrovské bílé slunce, které zalévá světlem všechny postavy dole. Pro Jodorowského je právě toto bílé slunce symbolem čiré radosti z toho, že existuje ten Druhý."
    },
    {
      image: "assets/details/06_02.png",
      caption: "Ruka na rameni mladíka: ochrana, provokace, nebo zákaz?",
      note: "Žena vlevo (často čtená jako matka či autorita) pokládá ruku na mladíkovo rameno nejednoznačným gestem — může ho postrkovat do života, ale stejně tak ho může vlastnicky držet zpátky."
    },
    {
      image: "assets/details/06_03.png",
      caption: "„Sdílená paže“ dotýkající se podbřišku mladé ženy",
      note: "Tmavě modré rukávy mladíka a ženy vpravo splývají tak těsně, že není jisté, komu paže patří. Jodorowsky v tom vidí mistrovský obraz zamilovanosti: hranice mezi ‚já‘ a ‚ty‘ se v dotyku rozplývají."
    }
  ],
  7: [
    {
      image: "assets/details/07_01.png",
      caption: "Alchymický symbol zlata na hrudích koní",
      note: "Červený kruh s tečkou uprostřed na poprsí obou koní ukazuje, že instinktivní a živočišná síla táhnoucí Vůz je prosvětlena vědomím — jde o ušlechtilou, zušlechtěnou energii."
    },
    {
      image: "assets/details/07_02.png",
      caption: "Skrytá zelená kapka",
      note: "Uprostřed žluto-oranžového štítu na tělovém voze visí jediná zelená kapka — podle Jodorowského symbol kapky věčnosti a nesmrtelného vědomí ukrytého v samotném srdci pomíjivého těla."
    },
    {
      image: "assets/details/07_03.png",
      caption: "Princova ruka skrývá malou bílou kuličku",
      note: "V dlani opřené o bok se skrývá malá bílá koule čistoty — princ dobývá svět bez ztráty vnitřního středu a bez jediné křeče (proto ani nepotřebuje otěže)."
    },
    {
      image: "assets/details/07_04.png",
      caption: "Červené rostliny vyrůstající z oranžové země",
      note: "Pod kopyty koní raší z teplé oranžové půdy červené výhonky — vitalita, plodnost a vášeň, které pohánějí vítězný pohyb Voza vpřed."
    }
  ],
  8: [
    {
      image: "assets/details/08_01.png",
      caption: "Pokrývka hlavy a její „třetí oko“",
      note: "Žlutý kruh s červeným lemem na koruně Spravedlnosti tvoří třetí oko nad bílým pruhem čistoty: její soud nevychází z lidských předsudků, ale z jasnozřivé kosmické inteligence."
    },
    {
      image: "assets/details/08_02.png",
      caption: "Jemné gesto ruky držící váhy",
      note: "Váhy se přímo dotýkají jejího těla a ruka je drží s lehkostí i lidským citem — skutečná spravedlnost není chladný paragraf, ale živá rovnováha prodchnutá soucitem."
    },
    {
      image: "assets/details/08_03.png",
      caption: "Devět trojúhelníků hermelínu",
      note: "Královský hermelín s devíti trojúhelníky na azurovém pozadí naznačuje spojení duchovní čistoty se svrchovaností a předznamenává přechod k číslu 9 (moudrosti Poustevníka)."
    }
  ],
  9: [
    {
      image: "assets/details/09_01.png",
      caption: "Dva vnímavé měsíce za krkem a v záhybu šatu",
      note: "Dva oranžové srpky měsíce skryté za krkem a v podšívce pláště dokazují, že Poustevník v sobě hluboce rozvinul vnímavost a schopnost tiše naslouchat."
    },
    {
      image: "assets/details/09_02.png",
      caption: "Ruka držící lucernu připomíná ženské boky",
      note: "V záhybu ruky svírající lucernu poznání rozpoznává Jodorowsky tvar miniaturních ženských boků — připomínku vnitřní ženskosti i lidské touhy, která v mudrci stále tiše žije."
    },
    {
      image: "assets/details/09_03.png",
      caption: "Vrásky na čele — znamení moudrosti a zkušenosti",
      note: "Tři výrazné vrásky na čele podtrhují dlouhé přemítání, mentální zralost a nahromaděné vrstvy životních zkušeností, z nichž se rodí moudrost terapeuta."
    },
    {
      image: "assets/details/09_04.png",
      caption: "Modrá (vnímavá) ruka Poustevníka",
      note: "Stejně jako levá ruka Papeže je i Poustevníkova ruka světle modrá — jeho konání už nepochází z osobního ega, ale z naprosté duchovní vnímavosti."
    }
  ],
  10: [
    {
      image: "assets/details/10_01.png",
      caption: "Střed (osa) Kola štěstí",
      note: "Zatímco okraj kola se neustále točí nahoru a dolů mezi štěstím a pádem, jeho střed zůstává nehybný. Ukazuje klidné jádro bytosti uprostřed všech proměn osudu."
    },
    {
      image: "assets/details/10_02.png",
      caption: "Sfinga a její „třetí oko“",
      note: "Modrá sfinga s pěticípou korunou a třetím okem na čele ztělesňuje lidské srdce a hádanku emocí: právě vyřešení vnitřní hádanky nás dokáže vysvobodit z bludného kruhu."
    },
    {
      image: "assets/details/10_03.png",
      caption: "Žlutá šelma — jedna ze vzácných bytostí s ušima",
      note: "Žluté zvíře stoupající vzhůru představuje intelekt, ale pás kolem jeho uší mu jako by bránil naslouchat — obraz rozumu, který se točí sám kolem sebe, dokud se nenaučí tiše slyšet."
    },
    {
      image: "assets/details/10_04.png",
      caption: "Pohyblivá modrá půda připomínající oceán",
      note: "Dřevěný stojan kola nestojí na pevné skále, ale na rozvlněné modré vodě nevědomí — připomíná, že naše životní cykly jsou neseny hlubšími proudy, než si rozum uvědomuje."
    }
  ],
  11: [
    {
      image: "assets/details/11_01.png",
      caption: "Klobouk Síly je ozdoben orlími pery",
      note: "Klobouk ve tvaru nekonečna (lemniskáty) je pokryt orlími pery — spojuje vznešený let ducha a vědomí se silou divoké šelmy na zemi."
    },
    {
      image: "assets/details/11_02.png",
      caption: "Červený nehet palce ruky i nohy",
      note: "Červená barva nehtů zdůrazňuje aktivní, živou energii v samých konečcích prstů: Síla jedná s jemným, ale naprosto rozhodným dotekem bez hrubého násilí."
    },
    {
      image: "assets/details/11_03.png",
      caption: "Šest zubů šelmy zrcadlí šest špiček klobouku",
      note: "Dokonalý optický rým: šest zubů v tlamě lva přesně odpovídá šesti špičkám na jejím klobouku — zvířecí instinkt a nejvyšší vědomí jsou dvě tváře téže tvůrčí síly."
    }
  ],
  12: [
    {
      image: "assets/details/12_01.png",
      caption: "Osekané větve kolem postavy",
      note: "Dvanáct osekaných větví s červenými ranami (6 + 6) symbolizuje vědomou oběť a ořezání všeho zbytečného, aby mohla zůstat jen čistá podstata."
    },
    {
      image: "assets/details/12_02.png",
      caption: "Trojúhelník u paty v místě uvázání provazu",
      note: "Provaz uvázaný u kotníku tvoří drobný trojúhelník ducha — připomíná, že Viselec nevisí za trest, ale je ukotven ve vyšším vědomí, které drží jeho obrat pohledu."
    },
    {
      image: "assets/details/12_03.png",
      caption: "Slunce a měsíc skryté v jeho vlasech",
      note: "Ve žlutých vlasech splývajících k zemi lze objevit slunce i měsíc: v tichu meditace a puštění kontroly se v hlavě Viselce sjednocují vědomí (Slunce) a nevědomí (Luna)."
    },
    {
      image: "assets/details/12_04.png",
      caption: "Knoflíky na šatu jako kabalistické sefiry",
      note: "Řada knoflíků na jeho kabátci tvoří vertikální osu uprostřed těla — Jodorowsky v nich vidí kabalistické sefiry (stupně vědomí), po kterých energie v klidu stoupá i klesá."
    }
  ],
  13: [
    {
      image: "assets/details/13_01.png",
      caption: "Kostěná flétna tibetské tradice",
      note: "Kosti paže a lokte připomínají rituální kostěnou flétnu — hluboká proměna Arkány XIII není jen mlčenlivým řezem, ale hudbou nového zrození, která rozbíjí staré iluze."
    },
    {
      image: "assets/details/13_02.png",
      caption: "Čtyři písmena Božího jména vzadu na lebce",
      note: "Na zátylku lebky lze vyčíst čtyři jemné tahy připomínající tetragrammaton (čtyři písmena Božího jména) — proměna, kterou karta přináší, je vedena posvátným řádem života."
    },
    {
      image: "assets/details/13_03.png",
      caption: "Červený květ či uzel na vrcholu páteře",
      note: "Na konci bleděmodré (vnímavé) páteře rozkvétá červený aktivní květ — důkaz, že kostra není mrtvá, ale plná živé energie chystající se k novému rozkvětu."
    }
  ],
  14: [
    {
      image: "assets/details/14_01.png",
      caption: "Červený květ na čele anděla",
      note: "Na čele anděla Mírnosti kvete drobný červený květ, který podle Jodorowského ‚provoní jeho myšlenky‘ — propojuje jasnou mysl s laskavostí, životem a léčivým teplem."
    },
    {
      image: "assets/details/14_02.png",
      caption: "Čtyři tečky a kruh: čtyři živly a Podstata",
      note: "Ornament složený ze čtyř teček kolem středu představuje harmonii čtyř živlů a čtyř lidských center sjednocených kolem klidné duchovní podstaty."
    },
    {
      image: "assets/details/14_03.png",
      caption: "Plynulý proud tekutiny mezi oběma nádobami",
      note: "Voda přelévající se z modré do červené nádoby bez jediné ztracené kapky je obrazem dokonalého vnitřního proudění, léčení a smíření protikladů v duši."
    },
    {
      image: "assets/details/14_04.png",
      caption: "Fialový střevíc anděla: bod dotyku se zemí",
      note: "Fialová je nejvzácnější barvou Tarotu (symbol neosobní moudrosti). Anděl se jí dotýká země — jeho uzdravující moudrost není jen v oblacích, ale pevně kráčí po zemi."
    }
  ],
  15: [
    {
      image: "assets/details/15_01.png",
      caption: "Ďáblova pochodeň dokáže zapálit celý svět",
      note: "Hořící pochodeň v jeho ruce je symbolem Lucifera — nositele světla v temnotách. Ukazuje obrovskou, nespoutanou tvůrčí a vášnivou sílu, která může tvořit i spalovat."
    },
    {
      image: "assets/details/15_02.png",
      caption: "Rohy či větve na hlavách obou ďáblíků",
      note: "Výrůstky připomínající jelení parohy nebo větve ukazují instinktivní, přírodní povahu našich tužeb a připoutaností — jsou divoké, ale zakořeněné v živé přírodě."
    },
    {
      image: "assets/details/15_03.png",
      caption: "Nohy ďáblíků zapouštějí kořeny do černé země",
      note: "Chodidla obou menších postav vrůstají jako kořeny do černého podkladu: naše závislosti a strachy mají hluboké kořeny v nevědomí, odkud však zároveň čerpají životní sílu."
    },
    {
      image: "assets/details/15_04.png",
      caption: "Tři duchovní tečky na těle postavy vlevo",
      note: "I uprostřed temnoty a připoutanosti nese postava na těle tři drobné tečky — připomínku, že duchovní jiskra a možnost osvobození jsou přítomny na každé úrovni."
    },
    {
      image: "assets/details/15_05.png",
      caption: "I Ďáblova kolena mají oči",
      note: "Jeden z nejslavnějších detailů Camoin–Jodorowského Tarotu: Ďábel má oči dokonce i na kolenou, protože vidí na všech úrovních bytí a žádná skrytá lidská touha mu neunikne."
    },
    {
      image: "assets/details/15_06.png",
      caption: "Mužský i ženský znak: jednota polarit",
      note: "Ďábel spojuje ženská prsa i mužský pohlavní znak — je hermafroditní bytostí, která předchází morálnímu rozdělení a soustřeďuje v sobě veškerou prvotní životní energii."
    }
  ],
  16: [
    {
      image: "assets/details/16_01.png",
      caption: "Zelený půlměsíc nad dveřmi Domu Božího",
      note: "Nad vstupem do tělové věže (lidského těla jako chrámu) je zelený půlměsíc — znamení přírodní plodnosti a otevřeného průchodu k novému životu."
    },
    {
      image: "assets/details/16_02.png",
      caption: "Ruka postavy vpravo se dotýká rostliny",
      note: "Místo děsivého pádu se postava dole rukou zlehka opírá o živou rostlinu na zemi jako akrobat při radostném tanci — podle Jodorowského jde o osvobození a oslavu, nikoli katastrofu."
    },
    {
      image: "assets/details/16_03.png",
      caption: "Tvar lidského plodu uprostřed výbuchu barev",
      note: "V barevném ohni tryskajícím z vrcholu věže lze rozpoznat obrys lidského plodu — prasknutí starých zdí ega je ve skutečnosti zrozením nového, svobodného člověka."
    }
  ],
  17: [
    {
      image: "assets/details/17_01.png",
      caption: "Koleno opřené o zem připomíná dětské tělíčko",
      note: "Zvláštně tvarované koleno klečící ženy podle Jodorowského připomíná zadeček novorozence — skrytý symbol plodnosti, zrození a něžného zakořenění v zemi."
    },
    {
      image: "assets/details/17_02.png",
      caption: "Oranžový měsíc na čele ženy…",
      note: "Oranžový srpek na čele Hvězdy představuje inteligenci, která se proměnila ve vnímavou moudrost — díky ní dokáže žena čistě přijímat a předávat hvězdné světlo."
    },
    {
      image: "assets/details/17_03.png",
      caption: "…a drobný symbol, ústa či pupen na jejím břiše",
      note: "Znak na úrovni pupku evokuje semínko života a tvořivý pramen: Hvězda je v plném souladu s přírodou a svou přítomností zúrodňuje celé okolí."
    },
    {
      image: "assets/details/17_04.png",
      caption: "Černý pták zpívající na oranžovém stromě",
      note: "Černý pták (hlas hlubin nevědomí) sedí na stromě s oranžovou korunou a žlutými plody — symbol písně duše, radosti z nalezení vlastního místa a svobody."
    }
  ],
  18: [
    {
      image: "assets/details/18_01.png",
      caption: "Krajina mezi psy tvoří tříúrovňový erb",
      note: "Prostor mezi dvěma vyjícími psy se skládá do tří vrstev krajiny — spojuje vodu nevědomí, pevninu těla i noční oblohu v jediný harmonický znak tajemství."
    },
    {
      image: "assets/details/18_02.png",
      caption: "Divoký, nespoutaný břeh",
      note: "Hranice mezi modrým rybníkem a pevninou je syrová a přirozená — vstup do světa Luny vyžaduje opustit upravené chodníčky rozumu a přijmout divokost intuice."
    },
    {
      image: "assets/details/18_03.png",
      caption: "Rak nesoucí v klepetu modrou kuličku",
      note: "Z hlubin tmavomodré vody se vynořuje červený rak a v klepetu podává světlemodrou kuličku — vzácný duchovní dar vynesený z nejhlubších vrstev podvědomí."
    }
  ],
  19: [
    {
      image: "assets/details/19_01.png",
      caption: "Malý ocásek u postavy vlevo",
      note: "Dítě vlevo má drobný ocásek jako stopu živočišné přirozenosti — dvojče vpravo (vědomější část) mu jemně podává ruku a převádí ho přes řeku k vyššímu vědomí."
    },
    {
      image: "assets/details/19_02.png",
      caption: "Tři tečky zduchovňují bok postavy vpravo",
      note: "Stejně jako u Blázna a Ďábla ukazují tři drobné tečky na boku postavy vpravo duchovní rozměr a bratrskou lásku, která překračuje čistě hmotné pouto."
    },
    {
      image: "assets/details/19_03.png",
      caption: "Bílá země nového světa",
      note: "Pod nohama pravé postavy se objevuje kousek čistě bílé, prozářené země — znamení nového, očištěného života a přechodu na druhý břeh."
    },
    {
      image: "assets/details/19_04.png",
      caption: "Slunce se dívá přímo na nás",
      note: "Bílé oči Slunce s černými zorničkami hledí zpříma do našich očí (stejně jako Spravedlnost a anděl Soudu) — přímý, vřelý pohled Kosmického Otce bez stínu a přetvářky."
    }
  ],
  20: [
    {
      image: "assets/details/20_01.png",
      caption: "Tonzura modré postavy má tvar spirály",
      note: "Na temeni vstávající modré postavy se točí tmavomodrá spirála otevřené mysli — přijímá zvuk andělské trubky a stoupá po 22 stupních až ke zlatému světlu nahoře."
    },
    {
      image: "assets/details/20_02.png",
      caption: "Oranžový kříž na praporci — bod dotyku Nebe a Země",
      note: "Kříž na praporci trubky spojuje svislou osu ducha a vodorovnou osu hmoty: právě v tomto bodě se nebeské volání (povolání) zhmotňuje v lidském životě."
    },
    {
      image: "assets/details/20_03.png",
      caption: "Žena se loktem dotýká prostřední postavy a hledí na muže",
      note: "Jemný dotek loktu spojuje ženský princip s nově zrozeným vědomím uprostřed, zatímco její pohled míří k muži — symbol uzdravení rodiny a sjednocení rodičovských polarit."
    },
    {
      image: "assets/details/20_04.png",
      caption: "Muž pozvedá zrak přímo k andělovi",
      note: "Muž vpravo zvedá pohled vzhůru k andělovi a jeho hudbě — ochota vyslyšet vyšší povolání a otevřít se proměně přesahující dosavadní ego."
    }
  ],
  21: [
    {
      image: "assets/details/21_01.png",
      caption: "Žena Světa drží vlevo vnímavý flakón…",
      note: "V pravé ruce (na naší levé straně) drží oranžový flakón — symbol ženského, vnímavého principu (Jin), který přijímá a uchovává esenci života."
    },
    {
      image: "assets/details/21_02.png",
      caption: "…a vpravo aktivní hůlku (Jin a Jang)",
      note: "V levé ruce (na naší pravé straně) drží žlutou hůlku — aktivní mužský princip (Jang). V jejím tanci se oba protiklady dokonale nesou a doplňují."
    },
    {
      image: "assets/details/21_03.png",
      caption: "Noha spočívá na vyorané červené základně",
      note: "I v nejvyšším duchovním dovršení zůstává tanečnice v dotyku s živou, červenou energetickou půdou — úplné uskutečnění nikdy neodmítá tělo ani hmotný svět."
    },
    {
      image: "assets/details/21_04.png",
      caption: "Skryté vejce v propletenci u paty mandorly",
      note: "Ve spodním uzlu vavřínového věnce se ukrývá zlaté vejce — alchymické filosofické vejce a příslib, že každé dovršení (XXI) v sobě už nese zárodek zcela nového cyklu."
    }
  ]
};
