const custom=(type,q,a,k,h,extra={})=>({type,q,a,k,h,piece:'',...extra})
const underline=(q,k)=>custom('underline',q,story,k,[k],{hint:'Olvasd el újra a mesét, és keresd meg a válaszhoz illő mondatot!',h:[]})
const evidence=(piece,k,h,why)=>({...tf(piece,k,...h),q:'Mit tudunk biztosan? Húzd az állítást a megfelelő oszlopba!',a:['Kiderül a szövegből','Nem derül ki a szövegből'],why,hint:why})
const sets=[
[
['Válaszd ki a helyes választ!',[
ask('Milyen volt az idő a megnyitó reggelén?','Napsütéses','Esős','Havas',0),
ask('Hány manó várakozott a pékség előtt?','Hat','Négy','Öt',2),
ask('Ki állt a sor elején?','Samu','Beni','Dió',3),
ask('Mit adott a pék minden manónak?','Egy mézeskalács szívet','Egy kiflit','Egy kakaós csigát',10)]],
['Mi volt a kirakatban?',[custom('shop','Húzd vagy koppintsd a kirakatba a mesében látott péksüteményeket!',['Perec','Zsemle','Fánk','Kifli','Kakaós csiga','Túrós batyu'],[1,3,4],[6])]],
['Igaz vagy hamis?',[tf('A pékség ajtaja zöld volt.',0,2),tf('Nyolc manó várakozott a pékség előtt.',1,2),tf('Dió szemüveget viselt.',0,5),tf('A manók a pékség előtti padon falatoztak.',0,11)]]
],[
['Ki mit csinált?',[custom('match','Kösd össze a manókat a tetteikkel! Egy állításhoz több manó is tartozhat.',[1,4,7,6,3,5],[2,4,0,0,3,1],[3,4,5],{right:['Bekukucskált az ablakon.','A szemüvegét igazgatta.','A sor elején állt.','A levegőbe szimatolt.','Toporgott.']})]],
['Mi történt előbb?',[custom('number','Írd a négyzetekbe az események sorszámát 1-től 5-ig!',['A pék megajándékozta a manókat.','A manók a padon falatoztak.','A manók a pékség előtt várakoztak.','Megcsörrent a kulcs a zárban.','Beni a kakaós csigákról beszélt.'],[4,5,1,3,2],[2,8,9,10,11])]],
['Egészítsd ki a mondatokat!',[custom('fill','Húzd a szavakat a helyükre, vagy koppints egy szóra, majd a helyére!',['A házikó teteje _ volt.','Pille _ mögött toporgott.','Dió a sor _ állt.','A pék _ fogadta a manókat.','A barátok a pékség előtti _ falatoztak.'],[5,2,6,0,3],[2,3,5,10,11],{bank:['mosolyogva','piros','Samu','padon','Beni','barna','végén','elején']})]],
['Igaz vagy hamis?',[tf('Pille állt a második helyen.',0,3),tf('Beni azt mondta, hogy csak egy kakaós csigát tudna megenni.',1,8),tf('Két manó kukucskált be az ablakon.',0,4),tf('A pék minden manónak adott ajándékot.',0,10),tf('A pékség már nyitva volt, amikor a manók megérkeztek.',1,1,9,10)]]
],[
['Olvass a sorok között!',[
ask('Miből sejthetjük, hogy Pille türelmetlenül várakozott?','Toporgott az ajtó előtt.','Igazgatta a szemüvegét.','Leült a padra.',3),
ask('Miért szimatolhatott Misi a levegőbe?','Érezhette a friss péksütemények illatát.','Kereste az elveszett sapkáját.','Meg akarta nézni a kirakatot.',5,6,7),
ask('Mitől volt különleges ez a nap Manófaluban?','Ezen a napon nyílt meg a falu első péksége.','Napsütéses volt az idő.','A manók együtt falatoztak.',0,1)]],
['Keresd meg a mesében!',[underline('Melyik mondat sorolja fel a kirakatban látható finomságokat?',6),underline('Mit mondott Beni?',8),underline('Melyik hang jelezte, hogy mindjárt kinyílik az ajtó?',9),underline('Hol falatozott a hat jó barát?',11)]],
['Fejezd be a mondatokat!',[
ask('A manók azért voltak izgatottak, mert…','megnyílt a falu első péksége.','versenyt rendeztek a pékségben.','ők sütötték a kifliket.',1),
ask('Amikor megcsörrent a kulcs a zárban, a pék…','kitárta az ajtót.','bezárta a boltot.','kirakta a zsemléket az ablakba.',9,10),
ask('A pék azért adott mindenkinek ajándékot, mert…','így ünnepelte a megnyitót.','Pille megdicsérte az illatokat.','Beni két csigát kért.',10),
ask('Miután a manók megkapták az ajándékukat,…','a pékség előtti padon falatoztak.','a pék mellé ültek a konyhában.','elindultak a játszótérre.',10,11)]],
['Mit tudunk biztosan?',[
evidence('Dió szemüveget viselt.',0,[5],'Dió a szemüvegét igazgatta.'),
evidence('Beni két kakaós csigát is megevett.',1,[8,11],'Beni csak azt mondta, hogy kettőt is meg tudna enni. Arról nem olvastunk, hogy hányat evett.'),
evidence('A pékség ajtaja zöld volt.',0,[2],'A manók a zöld ajtó előtt várakoztak.'),
evidence('Pille reggelire kiflit vásárolt.',1,[6,7],'A kifli ott volt a kirakatban. A mese nem mondja el, mit vett Pille.'),
evidence('A pék mind a hat manót megajándékozta.',0,[2,10],'Hatan voltak, és mindegyikük kapott egy mézeskalács szívet.'),
evidence('A manók másnap is visszatértek a pékségbe.',1,[11],'A mese a padon ér véget. A következő napról nem esik szó.')]]
]]
