const paragraphs=[
['Egy szép, napsütéses reggelen nagy izgalom volt Manófaluban.','A manók már alig várták, hogy megnyíljon a falu első péksége.'],
['A barna tetejű házikó zöld ajtaja előtt hat manó várakozott.','Samu állt az élen, mögötte Pille toporgott.','Beni és Zizi az ablakon kukucskáltak befelé.','Misi a levegőbe szimatolt, Dió pedig a sor végén igazgatta a szemüvegét.'],
['A kirakatban ropogós kiflik, aranybarna zsemlék és illatos kakaós csigák sorakoztak.'],
['– De finom illat van! – sóhajtott fel Pille.'],
['– Azt hiszem, én kettőt is meg tudnék enni azokból a kakaós csigákból! – nevetett Beni.'],
['Ekkor megcsörrent a kulcs a zárban.','A mosolygós pék kitárta az ajtót, és a megnyitó örömére minden manót megajándékozott egy mézeskalács szívvel.'],
['A hat jó barát a pékség előtti padon ülve, vidáman falatozott.']]
const story=paragraphs.flat()
function prose(h=[]){let n=0;return paragraphs.map(row=>'<p>'+row.map(x=>h.includes(n++)?'<mark>'+x+'</mark>':x).join(' ')+'</p>').join('')}
