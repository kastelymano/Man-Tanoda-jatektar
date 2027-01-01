const $=s=>document.querySelector(s),queue=$('#queue'),tray=$('#tray'),msg=$('#msg'),check=$('#check')
const levels=[...document.querySelectorAll('.levels button')]
// Characters in a puzzle are listed by ID, never by position.
// Every story is checked against all permutations of its cast.
const puzzles=[
[
['0478','Friss kifli illata szállt az utcán. Puszedli ért elsőként a pékséghez. A piros pulóveres manó állt a második helyen. Pille még visszaszaladt a kosaráért, így ő lett az utolsó.',p=>p[0]===1&&p[7]===2&&p[4]===4],
['1256','Dió az ajtó előtt állt elsőként, és a kirakatban sorakozó zsemléket számolta. A sárga pulóveres manó volt a harmadik. Samu állt a sor végén. Lili alig várta, hogy nyisson a bolt.',p=>p[5]===1&&p[6]===3&&p[1]===4],
['3458','Csiling túrós batyuért jött. Ő állt a második helyen. A zöld pulóveres manó volt az első, a szemüveges pedig az utolsó. Misi közben aprópénzt keresett a zsebében.',p=>p[8]===2&&p[4]===1&&p[5]===4]
],[
['04578','Öt manó várta a kakaós csigát. Puszedli volt az első, Csiling állt középen. A zöld pulóveres manó kettejük között várakozott. Dió a sor végéről integetett Beninek.',p=>p[0]===1&&p[8]===3&&p[0]<p[4]&&p[4]<p[8]&&p[5]===5],
['12356','Samu elsőként ért oda a friss kenyérért. Rögtön utána Lili állt be a sorba. A sárga sapkás manó volt az utolsó előtti. Zizi mögött már senki sem állt. Misi a mákos kalácsot nézegette.',p=>p[1]===1&&p[2]===p[1]+1&&p[5]===4&&p[6]===5],
['13478','Pille kiflit szeretett volna, de előtte már két manó állt. A piros pulóveres manó volt a második. Csiling állt leghátul, Samu pedig Pille és Csiling között. Misi már látta, hogy a pék a kulcsot keresi.',p=>p[4]===3&&p[7]===2&&p[8]===5&&p[1]>p[4]&&p[1]<p[8]]
],[
['014578','Samu a sor végén várta, hogy kisüljön a kalács. Puszedli két hellyel a piros pulóveres manó mögött állt. Csiling volt a második. Dió az utolsó előtti helyről szólt az éppen előtte álló Pillének, hogy már nyílik az ajtó.',p=>p[1]===6&&p[0]===p[7]+2&&p[8]===2&&p[5]===5&&p[4]===p[5]-1],
['123456','Lili a mézes süteményt nézte a kirakatban. A sorban csak egy manó állt mögötte. A zöld pulóveres manó két hellyel Lili előtt állt. Zizi volt az első. Misi Zizi és Pille között várakozott. A szemüveges manó mögött állt Samu.',p=>p[2]===5&&p[4]===p[2]-2&&p[6]===1&&p[3]>p[6]&&p[3]<p[4]&&p[5]<p[1]],
['023568','A pék hat manót látott az ablakból. Csiling előtt egyetlen manó állt, mégpedig a sárga sapkás. Zizi az utolsó előtti helyen állt. Két hellyel előtte Lili várt. Misi Puszedli mögött állt, és a pereceket számolta.',p=>p[8]===2&&p[5]===1&&p[6]===5&&p[2]===p[6]-2&&p[0]<p[3]]
]]
puzzles[0].push(
['0168','A pék egy óriási perecet akasztott az ablakba. Samu látta meg elsőként a sor elejéről. A sárga pulóveres manó a második helyről integetett. Csiling állt leghátul.',p=>p[1]===1&&p[6]===2&&p[8]===4],
['2347','Beni a sor végén a zsebpénzét számolta. Lili volt a harmadik, a zöld pulóveres manó pedig az első. Misi egy sajtos rudat szeretett volna.',p=>p[7]===4&&p[2]===3&&p[4]===1],
['0356','Dió nagyot tüsszentett a liszt illatától. Ő állt a második helyen. Zizi volt az első, Puszedli pedig az utolsó előtti.',p=>p[5]===2&&p[6]===1&&p[0]===3],
['1248','Csiling csengője megcsendült a sor elején. Samu állt a harmadik helyen. A piros pulóveres manó volt az utolsó. Pille mindenkit meghívott egy kiflire.',p=>p[8]===1&&p[1]===3&&p[2]===4],
['0567','A pék ma szív alakú kalácsot sütött. Beni az első helyről nézte, hogyan fonja a tésztát. A szemüveges manó volt a második. Zizi állt leghátul.',p=>p[7]===1&&p[5]===2&&p[6]===4],
['1346','Az első manó, Misi, apró lábnyomokat vett észre a küszöbön. A második helyen Pille állt. Samu a sor végéről is látta a lisztes cicát.',p=>p[3]===1&&p[4]===2&&p[1]===4],
['0258','Aki elsőként állt be a sorba, sárga sapkát viselt. Puszedli volt a második. Csiling a harmadik helyen dúdolta a pék kedvenc dalát.',p=>p[5]===1&&p[0]===2&&p[8]===3],
['1467','A zöld pulóveres manó volt az utolsó. Előtte hárman várták a friss cipót. Zizi állt az élen, Beni a harmadik helyen.',p=>p[4]===4&&p[6]===1&&p[7]===3],
['0234','Lili elsőként ért a pékséghez. Puszedli a sor végén egy kis kosarat szorongatott. A sárga pulóveres manó lett a második.',p=>p[2]===1&&p[0]===4&&p[3]===2],
['3578','Kicsordult a lekvár az egyik buktából. Csiling a második helyről vette észre. A piros pulóveres manó volt az első, Dió az utolsó előtti.',p=>p[8]===2&&p[7]===1&&p[5]===3],
['1267','Samu az utolsó helyen állt. Lili a második volt, Beni pedig a harmadik. Vajon ki köszönthette elsőként az ajtóhoz lépő péket?',p=>p[1]===4&&p[2]===2&&p[7]===3],
['0456','Ma minden zsemléhez egy kis méz is járt. Zizi állt a sor elején. A szemüveges manó a harmadik helyen várakozott. Pille volt a második.',p=>p[6]===1&&p[5]===3&&p[4]===2])
puzzles[1].push(
['01248','Lili állt középen, kezében egy üres szatyorral. Pille volt az első. Samu kettejük között egy kifli árát számolgatta. Csiling mögött már csak Puszedli állt.',p=>p[2]===3&&p[4]===1&&p[1]>p[4]&&p[1]<p[2]&&p[8]===4&&p[0]===5],
['34567','Dió a sor végéről figyelte a pék kiskutyáját. A piros pulóveres manó volt az első. Mögötte rögtön Misi következett. Zizi középen állt, és a kutyusnak fütyült.',p=>p[5]===5&&p[7]===1&&p[3]===p[7]+1&&p[6]===3],
['02358','Puszedli előtt csak a sárga sapkás manó állt. A sor végén Misi várta a diós csigát. Csiling volt az utolsó előtti. Lili éppen öt csigát számolt meg a tálcán.',p=>p[0]===2&&p[5]===1&&p[3]===5&&p[8]===4],
['01467','A sor elején a zöld pulóveres manó egy szép cipót nézett ki magának. Samu volt a harmadik. Puszedli kettőjük között állt. Beni mögött még egy manó várakozott.',p=>p[4]===1&&p[1]===3&&p[0]>p[4]&&p[0]<p[1]&&p[7]===4],
['12568','Csiling a sor végén állt. Két hellyel előtte Dió egy mézes puszedlit keresett a kirakatban. A piros pulóveres manó állt legelöl. Samu volt a második.',p=>p[8]===5&&p[5]===p[8]-2&&p[2]===1&&p[1]===2],
['03457','Misi érkezett elsőként. A sor közepén a szemüveges manó állt. Pille volt az utolsó. Puszedli előrébb állt a sorban, mint Beni. Mindketten túrós táskára vágytak.',p=>p[3]===1&&p[5]===3&&p[4]===5&&p[0]<p[7]],
['12348','Samu a sor közepéről szólt, hogy megérkezett a tejeskocsi. A zöld pulóveres manó rögtön utána következett. Lili volt az első. Misi állt leghátul.',p=>p[1]===3&&p[4]===p[1]+1&&p[2]===1&&p[3]===5],
['02567','A zsemlék tetején tökmag ropogott. Zizi a második helyről nézte őket. Előtte csak Beni állt. Dió volt az utolsó. Lili állt a sor közepén.',p=>p[6]===2&&p[7]===1&&p[5]===5&&p[2]===3],
['13578','Dió állt az ajtónál elsőként. A sor végén Csiling dúdolt. Misi két hellyel Dió mögött várakozott. A piros pulóveres manó Misi és Csiling között állt.',p=>p[5]===1&&p[8]===5&&p[3]===p[5]+2&&p[7]>p[3]&&p[7]<p[8]],
['02468','Lili a negyedik helyről egy kis kalácsra mutatott. Utána már csak Csiling következett. A sárga pulóveres manó volt a második. Puszedli állt legelöl.',p=>p[2]===4&&p[8]===p[2]+1&&p[6]===2&&p[0]===1],
['01356','Misi megszámolta a többieket. Ugyanannyian álltak előtte, mint mögötte. Zizi volt az első. A szemüveges manó a sor végén állt. Samu Zizi és Misi között a bevásárlólistáját olvasta.',p=>p[3]===3&&p[6]===1&&p[5]===5&&p[1]>p[6]&&p[1]<p[3]],
['24578','A pék kinyitotta az ablakot. Pille köszönt neki a sor elejéről. Beni az utolsó helyen állt. Középen Csiling várakozott. Lili előrébb állt, mint Dió.',p=>p[4]===1&&p[7]===5&&p[8]===3&&p[2]<p[5]])
puzzles[2].push(
['012458','Dió állt az első helyen. Két hellyel mögötte Lili egy hosszú kiflit nézegetett. Csiling kettejük között várakozott. A sor végén Samu állt. Pille előrébb állt, mint Puszedli.',p=>p[5]===1&&p[2]===p[5]+2&&p[8]>p[5]&&p[8]<p[2]&&p[1]===6&&p[4]<p[0]],
['134567','Misi a sor végéről számolva a második volt. Két hellyel előtte a piros pulóveres manó várta a kakaós csigát. Dió állt legelöl. Samu Dió és Beni között állt. Pille mögött már senki sem volt.',p=>p[3]===5&&p[7]===p[3]-2&&p[5]===1&&p[1]>p[5]&&p[1]<p[7]&&p[4]===6],
['023467','Puszedli a harmadik helyről integetett a péknek. Pille előtt csak Zizi állt. A sor végén Lili várakozott. Beni hátrébb állt, mint Misi. Mindketten a fahéjas csigák illatát szimatolták.',p=>p[0]===3&&p[4]===2&&p[6]===1&&p[2]===6&&p[7]>p[3]],
['015678','A pékségből halk csilingelés hallatszott. Csiling előtt négyen álltak. A szemüveges manó két hellyel előtte várt. Zizi volt az első. Puszedli Zizi és Dió között állt. Samu előrébb állt, mint Beni.',p=>p[8]===5&&p[5]===p[8]-2&&p[6]===1&&p[0]>p[6]&&p[0]<p[5]&&p[1]<p[7]],
['123478','Samu az utolsó helyről figyelte, ahogy a pék lisztet szitál. A zöld pulóveres manó két hellyel Samu előtt állt. Misi éppen Pille és Samu között várt. Beni volt a második. Csiling előrébb állt, mint Lili.',p=>p[1]===6&&p[4]===p[1]-2&&p[3]>p[4]&&p[3]<p[1]&&p[7]===2&&p[8]<p[2]],
['034568','A sor elején Csiling és Misi állt, ebben a sorrendben. Puszedli mögött ketten vártak a friss kenyérre. A sárga sapkás manó Misi és Puszedli között állt. Zizi megelőzte Pillét, így Pille zárta a sort.',p=>p[8]===1&&p[3]===2&&p[0]===4&&p[5]>p[3]&&p[5]<p[0]&&p[4]===6],
['012357','Misi állt legelöl. Beni két hellyel mögötte várt. A szemüveges manó volt az utolsó előtti. Puszedli Beni és Dió között a mákos rudakat számolta. Lili hátrébb állt Samunál.',p=>p[3]===1&&p[7]===p[3]+2&&p[5]===5&&p[0]>p[7]&&p[0]<p[5]&&p[2]>p[1]],
['124568','Pille az utolsó helyen állt. Rögtön előtte a piros pulóveres manó várta a meleg pogácsát. Két hellyel Lili előtt állt Samu. Csiling volt az első. Zizi előrébb állt, mint Dió.',p=>p[4]===6&&p[2]===p[4]-1&&p[1]===p[2]-2&&p[8]===1&&p[6]<p[5]],
['034578','Misi a sor végéről számolva a harmadik volt. A zöld pulóveres manó két hellyel előtte állt. Puszedli kettejük között a kifliket nézte. Dió volt az utolsó. Beni előrébb állt Csilingnél.',p=>p[3]===4&&p[4]===p[3]-2&&p[0]>p[4]&&p[0]<p[3]&&p[5]===6&&p[7]<p[8]],
['012468','A piros pulóveres manó mögött már csak Puszedli állt. Csiling előtt éppen ketten vártak. Samu Csiling és Lili között egy üres kosarat tartott. Pille közelebb állt az ajtóhoz, mint Zizi.',p=>p[2]===5&&p[0]===6&&p[8]===3&&p[1]>p[8]&&p[1]<p[2]&&p[4]<p[6]],
['235678','Dió harmadikként várta a kakaós kiflit. Zizi két hellyel mögötte állt. Beni éppen kettejük között lapult a nagy esernyője alatt. Misi állt a sor végén. Lili mögött többen álltak, mint Csiling mögött.',p=>p[5]===3&&p[6]===p[5]+2&&p[7]>p[5]&&p[7]<p[6]&&p[3]===6&&p[2]<p[8]],
['013467','A zöld pulóveres manó mögött még négyen álltak. Samu két hellyel hátrébb várt. Beni kettejük között a péknek rajzolt képet tartotta. Misi volt az utolsó. Puszedli előtt több manó állt, mint Zizi előtt.',p=>p[4]===2&&p[1]===p[4]+2&&p[7]>p[4]&&p[7]<p[1]&&p[3]===6&&p[0]>p[6]])

function solve([cast,text,test]){
 const answers=[]
 function perm(seq,left){
 if(!left.length){if(test(Object.fromEntries(seq.map((id,i)=>[id,i+1]))))answers.push(seq);return}
 for(const id of left)perm([...seq,id],left.filter(x=>x!==id))
 }
 perm([],Array.from(cast,Number))
 if(answers.length!==1)throw Error(text)
 return answers[0]
}
const solutions=puzzles.map(group=>group.map(solve))
const decks=puzzles.map(group=>group.map((_,i)=>i))
const cursor=[0,0,0]
function advance(){
 const deck=decks[level]
 if(++cursor[level]===deck.length){
  const last=deck.at(-1)
  for(let i=deck.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  if(deck[0]===last)deck.push(deck.shift())
  cursor[level]=0
 }
 start(level)
}
let level,index,answer,order,pool,selected,done,drag
const instruction='Húzd a manókat a sorba, vagy koppints egy manóra, majd a helyére!'
function start(l){
 const i=decks[l][cursor[l]]
 level=l;index=cursor[l]%3;answer=solutions[l][i];done=false;selected=null
 order=answer.map(()=>null);pool=[...answer]
 do{for(let j=pool.length-1;j;j--){const k=Math.floor(Math.random()*(j+1));[pool[j],pool[k]]=[pool[k],pool[j]]}}while(pool.every((v,k)=>v===answer[k]))
 levels.forEach((b,k)=>b.setAttribute('aria-pressed',k===l))
 $('main').style.setProperty('--n',order.length)
 $('#story').textContent=puzzles[l][i][1]
 msg.textContent=instruction
 draw()
}
function draw(){
 $('#open').textContent=done?'NYITVA':'NYITÁSRA VÁRUNK'
 $('#progress').innerHTML='<span>'+(1+Math.floor(cursor[level]/3))+'. kör · '+(index+1)+'. történet</span><b>'+'⭐'.repeat(index+Number(done))+'☆'.repeat(3-index-Number(done))+'</b>'
 queue.classList.toggle('win',done)
 check.textContent=!done?'Ellenőrzés':index===2?'Új kör':'Következő történet'
 $('#reset').hidden=tray.hidden=done
 queue.replaceChildren();tray.replaceChildren()
 function card(id,pos){
 const b=document.createElement('button'),inLine=pos!==undefined
 const label=id===null?'Üres hely':names[id]
 b.setAttribute('aria-label',(inLine?(pos+1)+'. hely, ':'')+label)
 if(inLine){b.dataset.pos=pos;b.innerHTML='<strong>'+(pos+1)+'.</strong>';b.style.setProperty('--delay',pos*75+'ms')}
 const pic=document.createElement('i');b.append(pic)
 if(id===null){b.className='empty';pic.textContent='+'}
 else{
 b.dataset.id=id;b.className='filled';b.classList.toggle('selected',selected===id)
 if(id===0)pic.style.background='url(lep.png) 0 0 / 400% 100% no-repeat'
 else manoKep(pic,id)
 const name=document.createElement('span');name.textContent=label
 if(id===0)name.className='long'
 b.append(name)
 }
 if(!done){
 b.onclick=()=>choose(id,pos)
 if(id!==null)b.onpointerdown=e=>begin(e,b,id)
 }
 return b
 }
 order.forEach((id,j)=>queue.append(card(id,j)))
 for(const id of pool)if(!order.includes(id))tray.append(card(id))
}
function move(id,pos){
 const from=order.indexOf(id)
 if(from>=0)order[from]=order[pos]
 order[pos]=id;selected=null
 msg.textContent=order.includes(null)?'Ki következik?':'Olvasd el újra a történetet, majd ellenőrizd a sort!'
 draw()
}
function choose(id,pos){
 if(selected!==null&&pos!==undefined&&id!==selected)return move(selected,pos)
 if(id===null){msg.textContent='Előbb válassz egy manót!';return}
 selected=selected===id?null:id
 msg.textContent=selected===null?instruction:'Hová álljon '+names[id]+'? Koppints a helyére!'
 draw()
}
function begin(e,b,id){
 if(drag||!e.isPrimary||e.button)return
 drag=b;b.setPointerCapture(e.pointerId)
 let ghost,target
 b.onpointermove=f=>{
 if(!ghost&&Math.hypot(f.clientX-e.clientX,f.clientY-e.clientY)>6){
 ghost=b.querySelector('i').cloneNode();ghost.id='drag'
 ghost.style.width=b.offsetWidth+'px';ghost.style.aspectRatio='3/4';document.body.append(ghost)
 }
 if(!ghost)return
 ghost.style.left=f.clientX+'px';ghost.style.top=f.clientY+'px'
 target?.classList.remove('target')
 target=document.elementFromPoint(f.clientX,f.clientY)?.closest('[data-pos]')
 target?.classList.add('target')
 }
 b.onpointercancel=b.onpointerup=f=>{
 drag=null;b.onpointermove=null
 if(!ghost)return
 ghost.remove();target?.classList.remove('target')
 if(target&&f.type==='pointerup')move(id,+target.dataset.pos)
 else draw()
 }
}
check.onclick=()=>{
 if(done)return advance()
 if(order.includes(null)){msg.textContent='Még van üres hely a sorban.';return}
 done=order.every((v,i)=>v===answer[i]);selected=null;draw()
 if(!done){
 order.forEach((v,i)=>queue.children[i].classList.add(v===answer[i]?'good':'bad'))
 msg.textContent='A kék keretes helyek jók. Cseréld meg a többieket!'
 return
 }
 msg.textContent='Ügyes vagy! Mindenki a helyén áll.'
 const last=order
 if(index===2)setTimeout(()=>{if(order===last)window.tanodaBefejezes?.();if(order===last)unnep('Kinyílt a pékség!','Remekül figyeltél a történetekre!','Három történet, három csillag!')},850)
}
levels.forEach((b,l)=>b.onclick=()=>{if(l!==level)start(l)})
$('#reset').onclick=()=>start(level)
start(0)
