const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
const levels=[...document.querySelectorAll('.levels button')]
const alpha='a á b c cs d dz dzs e é f g gy h i í j k l ly m n ny o ó ö ő p q r s sz t ty u ú ü ű v w x y z zs'
$('abc').textContent=alpha
const letters=s=>s.match(/dzs|cs|dz|gy|ly|ny|sz|ty|zs|./gu)
const rank=c=>'a b c cs d dz dzs e f g gy h i j k l ly m n ny o ö p q r s sz t ty u ü v w x y z zs'.split(' ').indexOf('áéíóőúű'.includes(c)?'aeioöuü'['áéíóőúű'.indexOf(c)]:c)
function difference(a,b){
 const x=letters(a),y=letters(b)
 let accent
 for(let i=0;i<Math.min(x.length,y.length);i++){
  if(rank(x[i])!==rank(y[i]))return [rank(x[i])-rank(y[i]),x[i],y[i]]
  if(x[i]!==y[i]&&!accent)accent=[alpha.split(' ').indexOf(x[i])-alpha.split(' ').indexOf(y[i]),x[i],y[i]]
 }
 return x.length!==y.length?[x.length-y.length]:accent||[0]
}
function shuffle(a){
 for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
manoKep($('pille'),4)
let intro=$('say').textContent
// A sor első szava kerül a kosárra.
const birthdayList='tojás tejcsokoládé tejszín tortadísz trombita'
const birthday=new URLSearchParams(location.search).get('kaland')==='szuletesnap'||new URLSearchParams(location.search).get('kaland')==='szulinap'
const banks=[
 [
  "banán körte eper alma",
  "kifli tej sajt vaj",
  "dió méz szilva zab",
  "paprika répa hagyma uborka",
  "sonka vajkrém kenyér tojás",
  "kivi barack szeder málna",
  "citrom füge narancs szőlő",
  "olaj liszt cukor kakaó",
  "karalábé tök borsó retek"
 ],
 [
  birthdayList,
  "bab babérlevél bazsalikom bors burgonya",
  "köles kenyérliszt kakaópor keksz kalács",
  "szörp saláta só sóska szalámi",
  "tejital tészta torma tojáskrém tea",
  "mazsola mogyoró meggy mandula mangó",
  "karfiol káposzta kelbimbó kelkáposzta krumpli",
  "szőlőlé szederlekvár szilvalekvár szilvalé szegfűszeg",
  "paszternák paradicsom padlizsán petrezselyem póréhagyma",
  "csokoládé cékla cseresznye citromlé csemege"
 ],
 [
  "almapüré almaszörp ananász almakarika almalé almakompót",
  "tejszín tejturmix tejcsokoládé tejföl tejbegríz tejpor",
  "salátalevél sajtszelet sárgadinnye sárgabarack sárgarépa spenót",
  "kömény kukoricaliszt kukorica kukoricadara kukoricapehely kókusz",
  "málnaszörp málnalekvár málnalé málnahab mák mézeskalács",
  "túró túrókrém túrótorta túróhab túrófánk túrógombóc",
  "eperszörp eperhab eperjoghurt ecet eperlé eperlekvár",
  "barackmag banánpüré bableves baracklé baracklekvár barackbefőtt",
  "sajtgolyó sajtkocka sajtkrém sajttorta sajtszósz sajttekercs"
 ]
]
if(new URLSearchParams(location.search).get('kaland')==='muffin'){
 $('say').textContent='Még néhány hozzávaló hiányzik a muffinhoz. Segítesz kiegészíteni a bevásárlólistámat?'
 $('start').textContent='Irány a bolt!'
 intro=$('say').textContent;const groceries=['cukor','étolaj','liszt','sütőpor','tej','tojás']
 banks.forEach((bank,i)=>{
  banks[i]=groceries.map(word=>[word,...shuffle(groceries.filter(w=>w!==word)).slice(0,3+i)].join(' '))
 })
}
if(new URLSearchParams(location.search).get('kaland')==='reggeli'){
 document.title=document.querySelector('h1').textContent='Puszedli bevásárlólistája'
 $('pille').style.background='url(lep.png) 0 0/400% 100% no-repeat'
 $('pille').setAttribute('aria-label','Puszedli')
 $('start').textContent='Irány a bolt!'
 intro=$('say').textContent='Csilinget várom reggelire. Minden listámról lemaradt egy szó. Megtalálod a helyét?'
 const words=['paradicsom','tojás','tej','tea','kakaópor','cukor','vaj','sajt','tejföl']
 banks.forEach((_,i)=>banks[i]=words.map(w=>[w,...shuffle(words.filter(x=>x!==w)).slice(0,3+i)].join(' ')))
}
const pools=[[],[],[]]
let level,round,stage,order,pos
function select(i){level=i;levels.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
levels.forEach((b,i)=>b.onclick=()=>select(i));select(birthday?1:{'#szint=2':1,'#szint=3':2}[location.hash]||0)
function screen(name){
 for(const id of ['home','game','end'])$(id).hidden=id!==name
 $('back').hidden=name==='home'
}
const sorted=s=>s.split(' ').sort((a,b)=>difference(a,b)[0])
function start(replay=false){
 if(!replay){
  const pool=pools[level]
  if(pool.length<3){
   const fresh=shuffle(banks[level].filter(list=>!pool.includes(list)))
   if(birthday && level===1 && !pool.length)fresh.unshift(...fresh.splice(fresh.indexOf(birthdayList),1))
   pool.push(...fresh)
  }
  round=pools[level].splice(0,3)
 }
 screen('game');stage=0;show()
}
function score(n){$('score').textContent=(stage+1)+'. feladvány · '+'⭐'.repeat(n)+'☆'.repeat(3-n)}
let target,rest,drag
function show(){
 score(stage);$('next').hidden=true
 order=sorted(round[stage]);target=round[stage].split(' ')[0];pos=order.indexOf(target)
 rest=order.filter(w=>w!==target)
 $('say').textContent='Húzd a kimaradt szót a helyére, vagy koppints a megfelelő + jelre!'
 $('ticket').textContent=target;$('ticket').disabled=false
 $('paper').classList.remove('complete')
 $('paper').replaceChildren()
 for(let i=0;i<order.length;i++){
  const b=document.createElement('button')
  b.className='slot';b.dataset.i=i;b.innerHTML='<span>+</span>'
  b.setAttribute('aria-label',i===0?rest[0]+' elé':i===rest.length?rest[i-1]+' után':rest[i-1]+' és '+rest[i]+' közé')
  b.onclick=()=>place(i)
  $('paper').append(b)
  if(rest[i])$('paper').append(item(rest[i]))
 }
 $('market').scrollIntoView({block:'nearest'})
}
function item(w){
 const el=document.createElement('div');el.className='item';el.textContent=w;return el
}
function place(i){
 if(!$('next').hidden)return
 jel.sound(i===pos)
 if(i!==pos){
  $('say').textContent=i<pos?'Kicsit lejjebb keresd a helyét!':'Kicsit feljebb keresd a helyét!'
  return
 }
 score(stage+1);$('paper').classList.add('complete')
 $('paper').replaceChildren(...order.map(item));$('paper').children[i].classList.add('done')
 $('ticket').disabled=true;$('ticket').textContent='A kosárban ✓'
 $('say').textContent='Pont ide való! Most már minden szó betűrendben van.'
 $('next').hidden=false;$('next').textContent=stage===2?'Eredményem':'Jöhet az új lista!'
 $('next').scrollIntoView({block:'nearest'})
}
const ticket=$('ticket')
ticket.onclick=()=>{if(!ticket.disabled)$('paper').querySelector('button').focus()}
ticket.onpointerdown=e=>{
 if(drag||e.button!==0)return
 ticket.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY}
}
const slot=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot')
ticket.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.copy){
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
  drag.copy=document.createElement('div');drag.copy.className='copy';drag.copy.textContent=target
  document.body.append(drag.copy)
 }
 drag.copy.style.left=e.clientX+'px';drag.copy.style.top=e.clientY+'px'
 document.querySelector('.over')?.classList.remove('over');slot(e)?.classList.add('over')
}
ticket.onpointerup=ticket.onpointercancel=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const b=slot(e)
 if(drag.copy){
  drag.copy.remove();document.querySelector('.over')?.classList.remove('over')
  if(e.type==='pointerup'&&b)place(+b.dataset.i)
 }
 drag=null
}
$('next').onclick=()=>{
 if(++stage<3){show();return}
 window.tanodaBefejezes?.();screen('end');$('say').textContent='Mindhárom csillagot megszerezted! Játsszunk még egyet?'
 $('list').innerHTML=round.map(s=>'<p>'+sorted(s).join(' · ')+'</p>').join('')
 unnep('A betűrend mestere','Mindhárom bevásárlólistát kiegészítetted!','⭐ ⭐ ⭐')
}
$('back').onclick=()=>{screen('home');$('say').textContent=intro}
$('start').onclick=$('more').onclick=()=>start()
$('repeat').onclick=()=>start(true)
