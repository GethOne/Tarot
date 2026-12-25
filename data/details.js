// 87 kruhových výřezů skrytých detailů Velké arkány přímo z knihy „Cesta Tarotu“
// Alejandro Jodorowsky & Marianne Costa (přeloženo do češtiny)

const CARD_DETAILS = {
  0: [
    { image: "assets/details/00_01.png", caption: "Zelený lístek skrytý v dlani jeho ruky (symbol věčnosti)" },
    { image: "assets/details/00_02.png", caption: "Tři tečky na holi (tvůrčí trojice)" },
    { image: "assets/details/00_03.png", caption: "Malá bílá rolnička rozdělená třemi čarami na čtyři díly" },
    { image: "assets/details/00_04.png", caption: "Vnímavý srpek měsíce obrácený k nebi" },
    { image: "assets/details/00_05.png", caption: "Aktivní půlměsíc na špičce čepice mířící k zemi" }
  ],
  1: [
    { image: "assets/details/01_01.png", caption: "„Šestý prst“ na Mágove ruce" },
    { image: "assets/details/01_02.png", caption: "Rostlinný tvar mezi nohama: stromek, nebo symbol ženského lůna?" },
    { image: "assets/details/01_03.png", caption: "Tři hrací kostky a „hadí ocas“ na stole" },
    { image: "assets/details/01_04.png", caption: "Čtyři z osmi oranžových kuliček ve vlasech" },
    { image: "assets/details/01_05.png", caption: "Dvojitý opasek" }
  ],
  2: [
    { image: "assets/details/02_01.png", caption: "Oranžový hrot na vrcholu tiáry se dotýká horního okraje karty" },
    { image: "assets/details/02_02.png", caption: "Sedmnáct řádků v „knize těla“" },
    { image: "assets/details/02_03.png", caption: "Kříže na její hrudi" }
  ],
  3: [
    { image: "assets/details/03_01.png", caption: "Drobný zelený lístek vyrůstající u paty žezla" },
    { image: "assets/details/03_02.png", caption: "Ohryzek (Adamovo jablko) na krku Císařovny" },
    { image: "assets/details/03_03.png", caption: "„Pyramida“ na její hrudi" },
    { image: "assets/details/03_04.png", caption: "Ještě ne zcela vyvinuté orlí křídlo na štítu" }
  ],
  4: [
    { image: "assets/details/04_01.png", caption: "Orlice sedící na vejci na štítu u nohou" },
    { image: "assets/details/04_02.png", caption: "Zkřížené nohy tvořící číslici 4 (čtverec stability)" },
    { image: "assets/details/04_03.png", caption: "Alchymický symbol zlata zdobí trůn…" },
    { image: "assets/details/04_04.png", caption: "…a v jeho přilbě lze najít skryté kružítko" },
    { image: "assets/details/04_05.png", caption: "Na jeho hrdle: písmeno E nebo posvátná slabika ÓM" }
  ],
  5: [
    { image: "assets/details/05_01.png", caption: "Jeho tiára se dotýká horního okraje karty" },
    { image: "assets/details/05_02.png", caption: "Symbolická spona jeho pláště" },
    { image: "assets/details/05_03.png", caption: "Gesto žehnající ruky" },
    { image: "assets/details/05_04.png", caption: "Červené sponky ve vlasech" },
    { image: "assets/details/05_05.png", caption: "Dvoubarevná koule: dětská hračka, nebo tajemství pontifika?" }
  ],
  6: [
    { image: "assets/details/06_01.png", caption: "Malý Kupido (Erós) a velké bílé slunce" },
    { image: "assets/details/06_02.png", caption: "Ruka na rameni mladíka: ochrana, provokace, nebo zákaz?" },
    { image: "assets/details/06_03.png", caption: "„Sdílená paže“ dotýkající se podbřišku mladé ženy" }
  ],
  7: [
    { image: "assets/details/07_01.png", caption: "Alchymický symbol zlata na hrudích koní" },
    { image: "assets/details/07_02.png", caption: "Skrytá zelená kapka" },
    { image: "assets/details/07_03.png", caption: "Princova ruka skrývá malou bílou kuličku" },
    { image: "assets/details/07_04.png", caption: "Červené rostliny vyrůstající z oranžové země" }
  ],
  8: [
    { image: "assets/details/08_01.png", caption: "Pokrývka hlavy a její „třetí oko“" },
    { image: "assets/details/08_02.png", caption: "Jemné gesto ruky držící váhy" },
    { image: "assets/details/08_03.png", caption: "Devět trojúhelníků hermelínu" }
  ],
  9: [
    { image: "assets/details/09_01.png", caption: "Dva vnímavé měsíce za krkem a v záhybu šatu" },
    { image: "assets/details/09_02.png", caption: "Ruka držící lucernu připomíná ženské boky" },
    { image: "assets/details/09_03.png", caption: "Vrásky na čele — znamení moudrosti a zkušenosti" },
    { image: "assets/details/09_04.png", caption: "Modrá (vnímavá) ruka Poustevníka" }
  ],
  10: [
    { image: "assets/details/10_01.png", caption: "Střed (osa) Kola štěstí" },
    { image: "assets/details/10_02.png", caption: "Sfinga a její „třetí oko“" },
    { image: "assets/details/10_03.png", caption: "Žlutá šelma je jedna ze vzácných bytostí Tarotu, která má uši" },
    { image: "assets/details/10_04.png", caption: "Pohyblivá modrá půda připomínající oceán" }
  ],
  11: [
    { image: "assets/details/11_01.png", caption: "Klobouk Síly je ozdoben orlími pery" },
    { image: "assets/details/11_02.png", caption: "Nehet palce ruky i nohy je červený (aktivní barva)" },
    { image: "assets/details/11_03.png", caption: "Šest zubů šelmy zrcadlí šest špiček na vrcholu klobouku" }
  ],
  12: [
    { image: "assets/details/12_01.png", caption: "Osekané větve kolem postavy odkazují na oběť a hledání podstatného" },
    { image: "assets/details/12_02.png", caption: "V místě uvázání provazu k patě tvoří trojúhelník symbol mysli a ducha" },
    { image: "assets/details/12_03.png", caption: "V jeho vlasech jsou ukryty slunce a měsíc" },
    { image: "assets/details/12_04.png", caption: "Knoflíky na jeho šatu připomínají kabalistické sefiry" }
  ],
  13: [
    { image: "assets/details/13_01.png", caption: "Kostěná flétna připomínající hudební nástroj tibetské tradice" },
    { image: "assets/details/13_02.png", caption: "Čtyři písmena Božího jména vzadu na lebce" },
    { image: "assets/details/13_03.png", caption: "Na vrcholu vnímavé páteře rozkvétá červený aktivní květ či uzel" }
  ],
  14: [
    { image: "assets/details/14_01.png", caption: "Červený květ na čele anděla provoní jeho myšlenky" },
    { image: "assets/details/14_02.png", caption: "Čtyři tečky a kruh: čtyři živly a Podstata" },
    { image: "assets/details/14_03.png", caption: "Plynulý proud tekutiny mezi oběma nádobami" },
    { image: "assets/details/14_04.png", caption: "Fialový střevíc anděla: bod dotyku se zemí" }
  ],
  15: [
    { image: "assets/details/15_01.png", caption: "Ďáblova pochodeň dokáže zapálit celý svět" },
    { image: "assets/details/15_02.png", caption: "Na hlavách obou ďáblíků vyrůstají rohy či větve" },
    { image: "assets/details/15_03.png", caption: "Nohy ďáblíků zapouštějí kořeny do černé země" },
    { image: "assets/details/15_04.png", caption: "Tři duchovní tečky na těle postavy vlevo" },
    { image: "assets/details/15_05.png", caption: "I Ďáblova kolena mají oči — vidí na každé úrovni" },
    { image: "assets/details/15_06.png", caption: "Mužský i ženský znak: Ďábel je hermafrodit sjednocující obě polarity" }
  ],
  16: [
    { image: "assets/details/16_01.png", caption: "Zelený půlměsíc nad dveřmi Domu Božího" },
    { image: "assets/details/16_02.png", caption: "Ruka postavy vpravo se dotýká rostliny na zemi" },
    { image: "assets/details/16_03.png", caption: "Uprostřed výbuchu barev se objevuje tvar lidského plodu" }
  ],
  17: [
    { image: "assets/details/17_01.png", caption: "Koleno opřené o zem je zvláštně tvarované — lze v něm spatřit dětské tělíčko" },
    { image: "assets/details/17_02.png", caption: "Na čele ženy spočívá oranžový měsíc…" },
    { image: "assets/details/17_03.png", caption: "…a na jejím břiše drobný symbol, ústa či pupen" },
    { image: "assets/details/17_04.png", caption: "Černý pták (podstata hlubin) zpívá na oranžovém stromě" }
  ],
  18: [
    { image: "assets/details/18_01.png", caption: "Krajina v prostoru mezi oběma psy tvoří tříúrovňový erb" },
    { image: "assets/details/18_02.png", caption: "Divoký, nespoutaný břeh" },
    { image: "assets/details/18_03.png", caption: "Rak nese v klepetu modrou kuličku — dar z hlubin podvědomí" }
  ],
  19: [
    { image: "assets/details/19_01.png", caption: "Postava vlevo má malý ocásek — stopu živočišné přirozenosti" },
    { image: "assets/details/19_02.png", caption: "Tři tečky zduchovňují bok postavy vpravo" },
    { image: "assets/details/19_03.png", caption: "Bílá země nového světa" },
    { image: "assets/details/19_04.png", caption: "Slunce se dívá přímo na nás" }
  ],
  20: [
    { image: "assets/details/20_01.png", caption: "Tonzura modré postavy má tvar spirály" },
    { image: "assets/details/20_02.png", caption: "Oranžový kříž na praporci — bod dotyku mezi Nebem a Zemí" },
    { image: "assets/details/20_03.png", caption: "Žena se loktem dotýká prostřední postavy a zároveň hledí na muže" },
    { image: "assets/details/20_04.png", caption: "Muž pozvedá zrak přímo k andělovi" }
  ],
  21: [
    { image: "assets/details/21_01.png", caption: "Žena Světa drží vlevo vnímavý flakón…" },
    { image: "assets/details/21_02.png", caption: "…a vpravo aktivní hůlku (Jin a Jang)" },
    { image: "assets/details/21_03.png", caption: "Její noha spočívá na vyorané červené (energetické) základně" },
    { image: "assets/details/21_04.png", caption: "V propletenci u paty mandorly je ukryté vejce" }
  ]
};
