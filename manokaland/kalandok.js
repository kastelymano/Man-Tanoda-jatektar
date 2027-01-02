const tasks=[
['betuvonat','Puszedli betűvonata','Betűrend','Gyere velem kirándulni Manófaluba! A vonat már az állomáson várakozik, de a vagonok összekeveredtek. Segíts nekem helyes sorrendbe kapcsolni őket, hogy végre elindulhassunk! Vajon milyen kalandok várnak ránk Manófaluban?'],
['falurendezo','Rendezd be Manófalut!','Téri tájékozódás','Megérkeztünk! Elővettem a térképemet, hogy megmutassam neked Manófalut. Jaj, de mi történt? A házikók összekeveredtek a térképen! Segíts a helyükre tenni őket!'],
['haznyomozo','Melyik házikóra gondoltam?','Logika','Most már minden házikó a helyére került. Van egy huncut ötletem! Vajon kitalálod, melyik házikóra gondolok?'],
['hazpar','Melyik házikóra igaz?','Szövegértés','Manófaluban nincs két egyforma házikó. Figyeld meg jól az apró részleteket! Vajon melyik házikóra igazak az állítások?'],
['kireigaz','Kire igaz?','Szövegértés','Nézd csak, kik kukucskálnak ki az ablakokon! Hadd mutassam be a barátaimat! Figyeld meg őket alaposan!'],
['manonyomozo','Melyik manóra gondoltam?','Logika','Most pedig gondoltam valakire! Elárulok róla néhány dolgot. Vajon rájössz, kire gondoltam?'],
['vendegseg','Ki hol vendégeskedik?','Logika','Délután vendégségbe indultunk egymáshoz. Csiling nevetve rázta meg a sapkáján az apró ezüstcsengőt. Most aztán igazán kíváncsi vagyok, kitalálod-e, ki hol vendégeskedik!']]
const journeys=[
{id:'szulinap',name:'Puszedli születésnapja',art:12,award:'A barátság tortája',memory:'Még egy morzsa sem maradt a tortámból! Neked mégis jut belőle egy egész torta az albumodba. Köszönöm, hogy velem ünnepeltél!',intro:'A születésnapomon ritka madarat láttam az erdőben. Azt hittem, ennél nagyobb meglepetés már nem érhet. Ha tudtam volna, mi készül otthon!',tasks:[
['szulinapposta','Két titkos levél','Írás · 2 levél','Csiling és Pille csak a születésnapom után mutatták meg ezt a két levelet. Nézd, még a tintapacák is megvannak! Vajon mit főztek ki a hátam mögött?'],
['madarles','Puszedli madárlesen','Helyesírás · j és ly','Reggel a nyakamba akasztottam a távcsövemet, és irány az erdő! Nézd csak, ki kukucskál az ágak közül? Gyűjtsük össze a madarakat a madárhatározómba!'],
['pillelista','Pille bevásárlólistája','Nyelvtan · Betűrend','Amíg én a madarakat lestem, Pille a boltba sietett. A liszt és a cukor már megvolt otthon. Vajon mi maradt le a listájáról?'],
['szulinap','Puszedli születésnapja','Szövegértés · Mese','Mire hazaértem, nagy csend volt a házban. Lenyomtam a kilincset, és akkorát ugrottam, hogy majdnem leesett a sapkám! Olvasd el, mivel leptek meg a barátaim!'],
['lufik','Puszedli lufipukkasztója','Nyelvtan · Mássalhangzók','A torta után én találtam ki az első játékot. Dió három szép lufiját a széken hagytuk. A játékhoz egy egész csokor betűs lufit hoztam. Pukkaszd ki azokat, amelyeken mássalhangzó van!'],
['buborek','Zizi titokzatos szóbuborékjai','Olvasás · Gyorsolvasás','Zizi szappanbuborékokat fújt. Az egyik éppen Dió orra hegyén pukkant szét! Én meg észrevettem, hogy a többiben szavak bújnak meg. El tudod olvasni őket?'],
['szodomino','Szódominó','Nyelvtan · Betűk és szótagok','Mire az utolsó buborék is elpattant, Dió már az asztalnál ült. Olyan hosszú dominósort szeretett volna kirakni, hogy egészen az asztal túlsó végéig érjen. Segítesz nekünk?']],pdf:[
['lapok/szulinap/konnyu.pdf','Puszedli születésnapja · Könnyű','Ha papíron is elolvasnád a mesémet, válassz egyet a három feladatlap közül!'],
['lapok/szulinap/kozepes.pdf','Szövegértés · Közepes'],
['lapok/szulinap/nehez.pdf','Szövegértés · Nehéz'],
['lapok/rajz/puszedli-szuletesnapja.pdf','Puszedli születésnapja · Rajzkiegészítés','Bárcsak újra láthatnám azt a gyönyörű tortát! Előveszed a ceruzáidat, és megrajzolod nekem?']]},
{id:'piknik',name:'Puszedli és az erdei piknik',art:11,award:'A barátság piknikkosara',memory:'A kosaram kiürült, de a szívem tele van örömmel! Ezt a piknikkosarat most az albumodba pecsételem. Köszönöm, hogy velünk tartottál!',intro:'Hallod, hogy füttyent a kisvonat? Ma az öreg tölgyfa alatt piknikezünk. A kosaramba még éppen belefér egy szendvics. Neked készítettem!',tasks:[
['piknikposta','Meghívó és válaszlevél','Írás · 2 levél','Tegnap meghívtam Csilinget piknikezni. Már a válasza is megérkezett! Hoppá, mindkét levélre tinta csöppent. Segítesz elolvasni őket?'],
['betuvonat','Puszedli betűvonata','Nyelvtan · Betűrend','Csiling a kockás takaróval integet a peronon. Én meg a kosarammal szaladok felé. Már csak a vagonokat kell betűrendbe kapcsolnunk, és indulhatunk is!'],
['piknik','Piknik a tölgyfa alatt','Szövegértés · Mese','A vonat ablakából már látom a tisztást! Vajon mit hoz nekünk Zizi? Olvasd el, mi történt velünk az öreg tölgyfa alatt!'],
['madarles','Puszedli madármegfigyelője','Nyelvtan · j és ly','Emlékszel a két csivitelő kismadárra? Amíg Zizire vártunk, elővettem a madárhatározómat. Segítesz a madarak nevét a megfelelő helyre tenni?'],
['szofa','Csiling szófája','Nyelvtan · Szótő és toldalék','Ahogy a kismadarakat figyeltem, Csiling megbökte a vállamat. Nézd csak, mi bújik meg a levelek között! Csupa apró toldalék! Keresd meg, melyik illik a szótőhöz, és figyeld, hogyan borul virágba a fa!'],
['szovirag','Csiling szóvirágai','Nyelvtan · Szóalkotás','Egy pillangó szállt le mellettem a réten. Csiling odahajolt a virághoz, és képzeld, minden szirmán egy betűt talált! Hány szót tudsz kirakni belőlük?'],
['buborek','Zizi titokzatos szóbuborékjai','Olvasás · Gyorsolvasás','Nini, egy buborék épp Csiling ezüstcsengőjén billeg! Zizi most szavakat is rejtett a buborékokba. Figyeld meg őket, mielőtt elpattannak!']],pdf:[
['lapok/piknik/konnyu.pdf','Piknik a tölgyfa alatt · Könnyű','Ha újra velünk tartanál a tölgyfához, válassz egyet a három feladatlap közül!'],
['lapok/piknik/kozepes.pdf','Szövegértés · Közepes'],
['lapok/piknik/nehez.pdf','Szövegértés · Nehéz'],
['lapok/rajz/erdei-piknik.pdf','Puszedli és az erdei piknik · Rajzkiegészítés','Amíg kettesben vártuk Zizit, elkezdtem lerajzolni a piknikünket. Fejezd be a rajzomat a történet alapján!']]},

{id:'pekseg',name:'Megnyílik a pékség!',art:0,award:'Az aranykifli',memory:'Segítettél a péknek, és mindenki megkapta a reggelijét! Nézd, milyen szép aranyszínű ez a kifli! Máris belenyomom az albumodba!',intro:'Képzeld, ma reggel a főtéren egy plakátot pillantottam meg. Egy mosolygós pék nézett rám róla. Gyere, megmutatom!',tasks:[
['plakat','A főtéri plakát','Szövegértés · Plakát','Beni izgatottan kérdezte tőlem, mikor nyit a pékség. Ezt bizony én sem tudtam! Segítesz megkeresni a választ a plakáton?'],
['pekseg','Sorban a pékségnél','Logika · Sorrend','Vasárnap reggel a manók sorba álltak a pékség előtt. Alig várták, hogy kinyíljon a zöld ajtó! Amíg várakoztak, kitaláltam egy játékot. Hányféleképpen tudnának sorba állni?'],
['megnyito','A pékség ünnepélyes megnyitása','Szövegértés · Mese','Most elmesélem, ki állt aznap a sor elején, és mit látott Beni meg Zizi a kirakatban. Fülelj csak! Hallod, ahogy megcsörren a kulcs a zárban?'],
['rendeles','A pék összekeveredett rendelései','Logika · Következtetés','Ahogy beléptem, a pék tanácstalanul vakarta a fejét. Összekeveredtek a rendelések! Segítesz kitalálni, kinek mit tegyünk a zacskójába?']],pdf:[
['lapok/megnyito/konnyu.pdf','A pékség ünnepélyes megnyitása · Könnyű','Ha papíron is szívesen olvasnál a megnyitóról, válassz egyet a három feladatlap közül!'],
['lapok/megnyito/kozepes.pdf','Szövegértés · Közepes'],
['lapok/megnyito/nehez.pdf','Szövegértés · Nehéz'],
['lapok/rajz/pekseg.pdf','Megnyílik a pékség! · Rajzkiegészítés','Beni elmesélte nekem, mi mindent látott a pékségnél. A rajzom még nincs kész. Segítesz befejezni Beni története alapján?'],
['szinezok/pekseg.pdf','Sorban a pékségnél · Színező','Emlékszel még a hat barátra a pékség előtt? Vedd elő a színes ceruzáidat, és színezd ki a képet a történet alapján!']]},

{id:'foci',name:'Lecke után irány a pálya!',art:10,award:'A legjobb csapat',memory:'Segítettél a barátaimnak a leckében, sőt még gólt is rúgtál Benivel! A legjobb csapat nyomdája most már a tiéd!',intro:'Hallod, hogy pattog a labda? Beni, Samu és Dió már a pályán vannak! Elmesélem, hogyan kezdődött ez a vidám délután.',tasks:[
['fociposta','Beni meghívója és Samu válasza','Írás · 2 levél','Szombat reggel két levelet találtam a manópostán. Beni közös tanulásra hívta Samut. Vajon mit írt vissza Samu? Segíts eltüntetni a tintapacákat!'],
['keppar','Samu képpárjai','Nyelvtan · Hol? Hová?','Samu betette a labdát a sarokba. Most már a sarokban pihen. Észrevetted, mi változott a két mondatban? Éppen ilyen képpárokat kaptak a barátaim házi feladatnak!'],
['szef','Dió titkos kódja','Betűrend','Egyszer csak megcsörrent a telefon. Dió kért segítséget a barátaimtól. Egy titkos kódot keresett. Vajon kinyílik a széf, ha betűrendbe rakjuk a szavakat?'],
['focimese','Házi feladat után irány a focipálya!','Szövegértés','Mielőtt letették a telefont, Samu focizni hívta Diót. Azt még nem árultam el, ki ért ki elsőnek a pályára. Olvasd el a mesét, és kiderül!'],
['benifoci','Gólra fel Benivel!','Nyelvtan · Hol? Hová?','Már a pálya széléről szurkolok! Beni két kaput lát maga előtt. Segíts neki kiválasztani, melyikbe rúgja a labdát! Hajrá, Beni!']],pdf:[
['lapok/focimese/konnyu.pdf','Házi feladat után irány a focipálya! · Könnyű','Ha papíron is szívesen olvasnál a barátaimról, válassz egyet a három feladatlap közül!'],
['lapok/focimese/kozepes.pdf','Szövegértés · Közepes'],
['lapok/focimese/nehez.pdf','Szövegértés · Nehéz'],
['szinezok/foci.pdf','Gól vagy védés? · Színező','Nézd csak, Dió már kitárta a karját! Vajon elkapja a labdát? Vedd elő a színes ceruzáidat, és színezd ki a képet a történet alapján!']]},

{id:'reggeli',name:'Puszedli reggelije',art:9,award:'A barátság reggelije',memory:'Mindenben segítettél, a meghívótól a közös reggeliig. A barátság reggelije nyomda most már a tiéd!',intro:'Vajon mitől mosolyog egy reggeli? Tarts velem, és megmutatom, milyen meglepetéssel készültem Csilingnek!',tasks:[
['reggeliposta','Meghívó és válaszlevél','Írás · 2 levél','Meghívtam Csilinget reggelire. Már válaszolt is! Csakhogy mindkét levélen tintafoltok éktelenkednek. Segítesz megfejteni őket?'],
['pillelista','Puszedli bevásárlólistája','Betűrend','Csiling hamarosan megérkezik! Előtte azonban még be kell ugranom a boltba. Segítesz betűrendbe rendezni a bevásárlólistámat?'],
['rendeles','Finomságok a pékségből','Logika','A boltból a pékségbe siettem. A pék éppen a manók rendeléseit csomagolta. Segítsünk neki! Aztán veszek egy friss kiflit és egy kakaós csigát is.'],
['mosoly','A mosolygós reggeli','Szövegértés','Otthon megterítettem az asztalt. Ahogy a kiflit a tányéromra tettem, támadt egy mókás ötletem. Olvasd el, mit szólt hozzá Csiling!']],pdf:[
['lapok/mosoly/csomag.pdf','A mosolygós reggeli · 3 szint és megoldókulcs','A mesét papíron is elolvashatod. Válassz hozzá egy feladatlapot!'],
['lapok/rajz/puszedli-reggelije.pdf','Puszedli reggelije · Rajzkiegészítés','Nézd csak, valami hiányzik a rajzról! Olvasd el a történetet, és egészítsd ki a képet!']]},
 {id:'mezes',name:'Mézeskalácsillat',art:3,award:'Mézeskalácsmester',memory:'Megtelt a tálca, és mindhárom sütirejtélyt megfejtetted!',intro:'Fahéjillat száll ki a konyhaablakon. Nagymama már nyújtja is nekem a sodrófát. De vajon hová tűnnek majd a sütik?',tasks:[
 ['mezeskalacs','Puszedli mézeskalácsot süt','Szövegértés','Kukkants be hozzám a konyhába! Vajon milyen formákat szúrok ki a tésztából?'],
 ['kosarak','Puszedli kosarai','Rövid és hosszú magánhangzók','Nagymamával annyi mézeskalácsot sütöttünk, hogy már alig férnek el az asztalon! Segítesz szétválogatni őket? Válassz egy magánhangzópárt! Egy teljes körért jár a csillag.'],
 ['hibavadaszat','Karácsonyi hibavadászat','Helyesírás · j és ly','Most én viszem a sütiket az ünnepi asztalhoz. Segíts, hogy csak helyesen írt szavak kerüljenek a tálcámra!'],
 ['sutirejtely','Ki ette meg a karácsonyi sütit?','Logika','Az ünnepi asztalnál máris akad dolgod. Valaki megdézsmálta a sütiket! A manók elárulnak néhány titkot. Ki lehetett a torkos vendég?']
 ],pdf:[['lapok/mezeskalacs/tanuloi.pdf','Puszedli mézeskalácsot süt · Szövegértés']]},
 {id:'ujev',name:'Újévi kívánságok',art:4,award:'A kívánságok őrzője',memory:'Velem és a barátaimmal együtt köszöntötted az új évet!',intro:'Az ablakban fények ragyognak, a szobában színes füzérek lengenek. Mit súgnál a fülembe, ha most éjfélt ütne az óra?',tasks:[
 ['ujev','Puszedli és az újévi kívánságok','Szövegértés','Már nyitom is az ajtót! Gyere beljebb, és hallgasd meg, mit kívánunk egymásnak!'],
 ['lufik','Puszedli lufipukkasztója','Mássalhangzók','Kitaláltam egy játékot a mulatságra! A lufikon betűk bújnak meg. Csak azokat pukkaszd ki, amelyeken mássalhangzót látsz!'],
 ['nepszokasok','Újévi szokások és hiedelmek','Ismeretterjesztő szövegértés','Másnap reggel finom lencse illata csiklandozza az orromat. Vajon miért éppen lencsét esznek sokan újév napján?'],
 ['toto','Puszedli szerencsetotója','Helyesírás · 13+1','Most már tudom, hogy a néphit szerint a lencse és a kismalac szerencsét hoz az új évben. Vajon nekem is szerencsém lesz az idén? Elővettem egy totószelvényt. Segítesz kitölteni? Hátha együtt mind a tizenhárom plusz egy találatot elérjük!']
 ],pdf:[['lapok/ujev/Ujevi-csomag.pdf','Újévi kívánságok · Szövegértés'],['szinezok/tel-10.pdf','Puszedli szilveszteri bulija · Színező'],['lapok/nepszokasok/csomag.pdf','Újévi szokások és hiedelmek · Szövegértés']]},
 {id:'csillag',name:'Az eltűnt karácsonyi csillag',art:5,award:'A csillag megtalálója',memory:'Fénybe öltöztetted Csiling varázsfáját, és az ajándékokat is szétválogattad!',intro:'Aranypapírból csillagot hajtogattam. Egy apró szívet is rajzoltam rá. Most mégis üres a fa teteje! Segítesz megkeresni a csillagomat?',tasks:[
 ['karacsonyi_csillag','Puszedli és az eltűnt karácsonyi csillag','Szövegértés','Csiling már hozza a létrát. Olvasd el a mesét, és derítsd ki, mi történt a csillaggal!'],
 ['mano_karacsony','Csiling varázsfája','Helyesírás · j és ly','Most Csiling mutat neked egy különleges fát. Minden jó válasszal közelebb kerülsz ahhoz, hogy a csúcsdísz is felragyogjon.'],
 ['ajandekzsak','Puszedli ajándékzsákjai','Helyesírás · j és ly','A fa már ragyog. Én közben két zsákot készítettem a csomagoknak. Melyik ajándék melyik zsákba illik?']
 ],pdf:[['lapok/csillag/tanuloi.pdf','Az eltűnt karácsonyi csillag · Szövegértés'],['szinezok/tel-6.pdf','Három ajándék Puszedlinek · Színező','Miközben az ajándékokat rendezgettem, három barátom titokban nekem is meglepetéssel készült…']]},
 {id:'erdo',name:'Erdei nyomvadászat',art:2,award:'Manófalu mesternyomozója',memory:'A havas erdei ösvénytől egészen a padlásig követted a nyomokat. Mind az öt láda titkát megfejtetted!',
 intro:'Éjjel friss hó hullott Manófaluban. Csilinggel és Dióval elhatároztuk, hogy vonattal megyünk a szánkódombra. Akkor még egyikünk sem sejtette, hogy estére igazi nyomozók leszünk!',
 tasks:[
 ['betuvonat','Puszedli betűvonata','Betűrend','A kis mozdony már vidáman pöfögött az állomáson. A vagonok még összevissza álltak. Kapcsold őket a mozdonyhoz betűrendben, hogy végre indulhassunk!'],
 ['ho','Puszedli és a behavazott szavak','Olvasástechnika','Amikor leszálltunk a kisvonatról, tanácstalanul néztünk körül. Vajon merre lehet a szánkódomb? Az erdei útjelző táblákat vastagon belepte a hó. Csiling még lábujjhegyre is állt, de így sem tudta elolvasni a feliratokat. Segítesz megfejteni a behavazott szavakat?'],
 ['kesztyu','Az elveszett kesztyű','Szövegértés','A vonat az erdő szélén állt meg. A fahídnál megálltunk egy kis hógolyózásra. Hanem amikor továbbindultunk volna, Csilingnek feltűnt, hogy hiányzik valami…'],
 ['szonyomozo','Téli szónyomozó','Helyesírás','A kesztyű végre megkerült. A tölgyfa mögött újabb nyomokat vettem észre a hóban. Vajon hová vezetnek? Segíts nekünk a j és az ly nyomába eredni!'],
 ['kincs','Dió és a titkos kincsesláda','Logika','A ládában egy aranykulcsos jelvény csillogott. – Erről jut eszembe! – kiáltott fel Dió. – Nagypapa padlásán öt láda várja, hogy valaki kinyissa őket! Hazasiettünk, és a padláson öt számzár fogadott minket. Vajon mi lehet a ládákban?']
 ],pdf:[['lapok/kesztyu/tanuloi-lapok.pdf','Az elveszett kesztyű · Szövegértés'],['szinezok/tel-9.pdf','Mackó első szánútja · Színező','Miután előkerült Csiling kesztyűje, végre kezdődhetett a szánkózás! Dió még egy meglepetéssel is készült. Magával hozta Mackót, aki életében először ült szánkón.'],['lapok/rajz/titokzatos-labnyomok.pdf','Titokzatos lábnyomok · Rajzkiegészítés','Másnap reggel Csilinggel újra az erdőbe indultunk. Ezúttal apró lábnyomok vezettek minket egy különös házikóhoz.']]},
 {id:'muffin',name:'Pille almás-fahéjas kalandja',art:8,award:'A muffinsütés mestere',memory:'Megfejtetted a két levelet, segítettél Pillének bevásárolni, eligazodtál a receptben, és minden muffint a helyére tettél. Megszerezted a nyomdát a kalandalbumodba!',intro:'Pille egy kosár almát szedett össze a kertben. Vajon mit süt belőle? Kukkanjunk bele a levelébe!',tasks:[
['levelpar','Pille és Lili levélváltása','Írás · 2 levél','Két tintapacás levél vár rád. Az egyik Pille meghívója, a másik Lili válasza. Fejtsd meg mindkettőt az első csillagért!'],
['pillelista','Pille bevásárlólistája','Betűrend','Az alma már a kosárban van, a fahéjat Lili hozza. Pillének azonban még be kell ugrania a boltba néhány hozzávalóért. Segíts neki betűrendbe rendezni a bevásárlólistáját!'],
['muffin','Pille almás-fahéjas muffinja','Szövegértés','Három órakor Lili bekopogott. Képzeld, még fahéjat is hozott! Pille már a nagymamája receptjét böngészte. Olvasd el te is!'],
['muffintalcak','Pille muffintálcái','Nyelvtan','Hű, de finom illat járja be Pille konyháját! Tizenkét muffin vár a konyhaasztalon. Segíts Pillének tálcákra rakni őket! Figyeld a kiemelt mássalhangzókat!']],pdf:[
['lapok/muffin/tanuloi.pdf','A recept és a feladatlapok · 3 szint','A receptet papíron is elolvashatod. Válassz hozzá egy feladatlapot!'],
['szinezok/muffin.pdf','Pille és Lili a konyhában · Színező','Pille és Lili közös sütéséről rajz is készült. Már csak a színek hiányoznak róla. Olvasd el a történetet, és színezd ki a képet!']]},
 {id:'manofalu',name:'Vendégség Manófaluban',art:7,award:'Manófalu felfedezője',memory:'Te kapcsoltad össze a vagonokat, és azt is kinyomoztad, ki hol vendégeskedik!',intro:tasks[0][3],tasks,pdf:[]}
]
const pairs={'kosarak':'i – í','kosarak-oo':'o – ó','kosarak-oe':'ö – ő','kosarak-uu':'u – ú','kosarak-ue':'ü – ű'}
