const tasks=[
['betuvonat','Puszedli betűvonata','Betűrend','Puszedli meghívott egy vidám kirándulásra Manófaluba. A vonat már az állomáson várakozik, de a vagonok összekeveredtek. Segíts Puszedlinek helyes sorrendbe kapcsolni őket, hogy végre elindulhassunk! Vajon milyen kalandok várnak ránk Manófaluban?'],
['falurendezo','Rendezd be Manófalut!','Téri tájékozódás','Megérkeztünk! Puszedli elővett egy térképet, hogy megmutassa neked Manófalut. Jaj, de mi történt? A házikók összekeveredtek a térképen! Segíts a helyükre tenni őket!'],
['haznyomozo','Melyik házikóra gondoltam?','Logika','Most már minden házikó a helyére került. Puszedli huncutul elmosolyodott. – Vajon kitalálod, melyik házikóra gondolok?'],
['hazpar','Melyik házikóra igaz?','Szövegértés','Manófaluban nincs két egyforma házikó. Figyeld meg jól az apró részleteket! Vajon melyik házikóra igazak az állítások?'],
['kireigaz','Kire igaz?','Szövegértés','Az ablakokból kíváncsi manók kukucskáltak ki. Puszedli örömmel mutatta be a barátait. Nézd meg őket alaposan!'],
['manonyomozo','Melyik manóra gondoltam?','Logika','– Most pedig gondoltam valakire! – súgta Puszedli. – Elárulok róla néhány dolgot. Vajon rájössz, kire gondoltam?'],
['vendegseg','Ki hol vendégeskedik?','Logika','Délutánra a manók vendégségbe indultak egymáshoz. Csiling nevetve rázta meg a sapkáján az apró ezüstcsengőt. – Most aztán igazán kíváncsi vagyok, kitalálod-e, ki hol vendégeskedik!']]
const journeys=[
 {id:'mezes',name:'Mézeskalácsillat',art:3,award:'Mézeskalácsmester',memory:'Megtelt a tálca, és mindhárom sütirejtélyt megfejtetted!',intro:'Fahéjillat száll ki a konyhaablakon. Nagymama már nyújtja is Puszedlinek a sodrófát. De vajon hová tűnnek majd a sütik?',tasks:[
 ['mezeskalacs','Puszedli mézeskalácsot süt','Szövegértés','Kukkants be a konyhába! Vajon milyen formákat szúr ki Puszedli a tésztából?'],
 ['kosarak','Puszedli kosarai','Rövid és hosszú magánhangzók','– Nagymamával olyan sok mézeskalácsot sütöttünk még, hogy már alig férnek el az asztalon! Segítesz szétválogatni őket? Válassz egy magánhangzópárt! Egy teljes körért jár a csillag.'],
 ['hibavadaszat','Karácsonyi hibavadászat','Helyesírás · j és ly','A kosarakból az ünnepi tálcára kerülnek a sütik. Figyeld a szavakat, hogy Puszedli egyetlen hibát se vigyen az asztalhoz!'],
 ['sutirejtely','Ki ette meg a karácsonyi sütit?','Logika','Az ünnepi asztalnál máris akad dolgod. Valaki megdézsmálta a sütiket! A manók elárulnak néhány titkot. Ki lehetett a torkos vendég?']
 ],pdf:[['lapok/mezeskalacs/tanuloi.pdf','Puszedli mézeskalácsot süt · Szövegértés']]},
 {id:'ujev',name:'Újévi kívánságok',art:4,award:'A kívánságok őrzője',memory:'Puszedlivel és a barátaival együtt köszöntötted az új évet!',intro:'Az ablakban fények ragyognak, a szobában színes füzérek lengenek. Mit súgnál Puszedlinek, ha most éjfélt ütne az óra?',tasks:[
 ['ujev','Puszedli és az újévi kívánságok','Szövegértés','Puszedli ajtót nyit. Gyere beljebb, és hallgasd meg, mit kívánnak egymásnak a manók!'],
 ['lufik','Puszedli lufipukkasztója','Mássalhangzók','Puszedli egy játékot is kitalált a mulatságra. A lufikon betűk bújnak meg. Csak azokat pukkaszd ki, amelyeken mássalhangzót látsz!'],
 ['nepszokasok','Újévi szokások és hiedelmek','Ismeretterjesztő szövegértés','Másnap reggel finom lencse illata csiklandozza Puszedli orrát. Vajon miért éppen lencsét esznek sokan újév napján?'],
 ['toto','Puszedli szerencsetotója','Helyesírás · 13+1','Puszedli már tudta, hogy a lencse és a kismalac a néphit szerint szerencsét hoz az új évben. – Vajon nekem is szerencsém lesz az idén? – töprengett, miközben elővett egy totószelvényt. – Segítesz kitölteni? Hátha együtt mind a tizenhárom plusz egy találatot elérjük!']
 ],pdf:[['lapok/ujev/Ujevi-csomag.pdf','Újévi kívánságok · Szövegértés'],['szinezok/tel-10.pdf','Puszedli szilveszteri bulija · Színező'],['lapok/nepszokasok/csomag.pdf','Újévi szokások és hiedelmek · Szövegértés']]},
 {id:'csillag',name:'Az eltűnt karácsonyi csillag',art:5,award:'A csillag megtalálója',memory:'Fénybe öltöztetted Csiling varázsfáját, és az ajándékokat is szétválogattad!',intro:'Puszedli aranypapírból csillagot hajtogatott. Egy apró szívet is rajzolt rá. Most mégis üres a fa teteje! Segítesz a keresésben?',tasks:[
 ['karacsonyi_csillag','Puszedli és az eltűnt karácsonyi csillag','Szövegértés','Csiling már hozza a létrát. Olvasd el a mesét, és derítsd ki, mi történt a csillaggal!'],
 ['mano_karacsony','Csiling varázsfája','Helyesírás · j és ly','Most Csiling mutat neked egy különleges fát. Minden jó válasszal közelebb kerülsz ahhoz, hogy a csúcsdísz is felragyogjon.'],
 ['ajandekzsak','Puszedli ajándékzsákjai','Helyesírás · j és ly','A fa már ragyog. Puszedli két zsákot készített a csomagoknak. Melyik ajándék melyik zsákba illik?']
 ],pdf:[['lapok/csillag/tanuloi.pdf','Az eltűnt karácsonyi csillag · Szövegértés'],['szinezok/tel-6.pdf','Három ajándék Puszedlinek · Színező','Miközben Puszedli az ajándékokat rendezgette, három barátja titokban neki is meglepetéssel készült…']]},
 {id:'manofalu',name:'Vendégség Manófaluban',art:7,award:'Manófalu felfedezője',memory:'Te kapcsoltad össze a vagonokat, és azt is kinyomoztad, ki hol vendégeskedik!',intro:tasks[0][3],tasks,pdf:[]}
]
const pairs={'kosarak':'i – í','kosarak-oo':'o – ó','kosarak-oe':'ö – ő','kosarak-uu':'u – ú','kosarak-ue':'ü – ű'}
