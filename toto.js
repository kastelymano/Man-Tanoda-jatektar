const $=id=>document.getElementById(id)
document.querySelector('header').append($('hangkapcsolo'))
const banks=[
'cipő/cipö tű/tü eső/esö autó/auto szőlő/szölő kígyó/kigyó híd/hid víz/viz gyűrű/gyürü repülő/repülö',
'gólya/gója hajó/halyó tojás/tolyás lyuk/juk papagáj/papagály folyó/fojó osztály/osztáj bagoly/bagoj király/kiráj jég/lyég',
'meddig/medig szappan/szapan kanna/kana csillag/csilag függöny/fügöny villám/vilám olló/oló koppan/kopan állat/álat pillangó/pilangó',
'gyerek/gerek csiga/ciga tyúk/túk nyuszi/nuszi zsák/zák gyertya/gertya csésze/césze nyúl/núl gyöngy/göngy nyár/nár',
'asszony/aszony dinnye/dinye hattyú/hatyú hosszú/hoszú meccs/mecs könnyű/könyű pöttyös/pötyös vissza/visza poggyász/pogyász fröccsen/fröcsen messze/mesze annyi/anyi loccsan/locsan ennyi/enyi pettyes/petyes meggyfa/megyfa rossz/rosz ősszel/őszel'
].map(s=>s.split(' ').map(p=>p.split('/')))
const both=[
['hal','hall','A hal a tóban úszik.','Pille halk zenét hall.'],
['szál','száll','Egy szál rózsát kaptam.','A fecske a háztetőre száll.'],
['tol','toll','Dió egy talicskát tol.','Egy fehér toll hullott a fűre.'],
['megy','meggy','Lili iskolába megy.','A meggy savanykás gyümölcs.'],
['kar','kár','A kar a vállhoz kapcsolódik.','De kár, hogy esik az eső!'],
['tör','tőr','Puszedli diót tör.','A lovag övén egy tőr lóg.'],
['kor','kór','Az iskolás kor sok élményt tartogat.','A fákat ismeretlen kór támadta meg.'],
['huzat','húzat','A huzat becsapta az ajtót.','Dió egy vidám nótát húzat a zenészekkel.'],
['ágy','agy','Az ágy mellett áll a lámpa.','Az agy a koponyában található.'],
['vár','var','A dombon egy régi vár áll.','A sebemen már var van.'],
]
function mix(a){
 a=a.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
let level,round=[],items,wrong,active,checked
const pad=$('pad'),levels=[...document.querySelectorAll('nav button')]
function closePad(){
 if(active)active.setAttribute('aria-expanded','false')
 active=null;pad.hidden=true
}
function pick(v){
 if(!active)return
 const b=active
 b.textContent=v;closePad();b.focus({preventScroll:true})
 $('msg').textContent=''
 progress()
}
function progress(){
 const filled=[...document.querySelectorAll('.tip')].filter(b=>b.textContent).length
 $('count').textContent=filled+' / '+items.length+' tipp'
}
function openPad(b){
 const same=b===active
 closePad()
 if(same||checked)return
 active=b;b.setAttribute('aria-expanded','true');pad.hidden=false
 for(const x of pad.children)x.setAttribute('aria-pressed',x.textContent===b.textContent)
 const r=b.getBoundingClientRect()
 pad.style.left=Math.max(2,r.right-pad.offsetWidth)+'px'
 pad.style.top=(r.bottom+pad.offsetHeight+6<innerHeight?r.bottom+4:r.top-pad.offsetHeight-4)+'px'
}
for(const b of pad.children)b.onclick=()=>pick(b.textContent)
document.addEventListener('pointerdown',e=>{if(!pad.contains(e.target)&&!e.target.closest('.tip'))closePad()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePad()})
window.addEventListener('scroll',closePad)
window.addEventListener('resize',closePad)
function start(l){
 level=l
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',l===i))
 const take=(bank,n)=>mix(bank.filter(x=>!round.some(y=>y.src===x))).slice(0,n)
 const quotas=[[4,3,2,2,1],[2,2,2,2,3],[1,1,3,1,4]][l]
 const list=banks.flatMap((bank,i)=>take(bank,quotas[i]))
 const sides=mix(list.map((_,i)=>i%2))
 round=mix([...list,...take(both,2+l)]).map((src,i)=>{
  const flip=src.length===4?Math.random()<.5:sides.pop()
  const bonus=i===13
  return {src,bonus,words:flip?[src[1],src[0]]:src.slice(0,2),answer:src.length===4?'X':flip?'2':'1'}
 })
 render(round)
}
function render(set){
 closePad();checked=false;items=set;wrong=[]
 $('rows').replaceChildren()
 $('go').hidden=false;$('reward').hidden=$('retry').hidden=$('finish').hidden=true
 $('msg').textContent=set===round?'':'Próbáld meg újra ezeket a szópárokat!'
 $('stars').textContent='★ '+(round.length-items.length)+' / '+round.length
 items.forEach(item=>{
  if(item.bonus){
   const label=document.createElement('th')
   label.colSpan=3
   label.textContent='✦ 13+1 · Ráadás ✦'
   $('rows').insertRow().append(label)
  }
  const tr=$('rows').insertRow()
  for(const w of item.words)tr.insertCell().textContent=w
  const b=document.createElement('button')
  b.className='tip';b.setAttribute('aria-label',(item.bonus?'Ráadás, ':'')+item.words.join(' vagy ')+', tipp')
  b.onclick=()=>openPad(b)
  b.onkeydown=e=>{if(['1','2','X'].includes(e.key.toUpperCase())){closePad();active=b;pick(e.key.toUpperCase())}}
  tr.insertCell().append(b)
 })
 progress();window.scrollTo(0,0)
}
$('go').onclick=()=>{
 closePad()
 if(checked)return
 const tips=[...document.querySelectorAll('.tip')]
 const blank=tips.find(b=>!b.textContent)
 if(blank){$('msg').textContent='Minden sorhoz válassz egy tippet!';blank.focus();return}
 checked=true
 tips.forEach((b,i)=>{
  const item=items[i],ok=b.textContent===item.answer
  b.disabled=true
  if(!ok)wrong.push(item)
  const mark=document.createElement('span')
  mark.className='check '+(ok?'good':'bad');mark.textContent=ok?'✓':'✕'
  mark.setAttribute('role','img');mark.setAttribute('aria-label',ok?'Helyes':'Próbáld újra')
  b.after(mark)
  if(item.answer==='X'){
   const tr=document.createElement('tr');tr.className='example'
   const td=tr.insertCell();td.colSpan=3
   td.innerHTML='<strong>Mindkettő helyes!</strong>'
   for(const w of item.words){
    const sentence=item.src[2+item.src.indexOf(w)]
    const line=document.createElement('div')
    line.innerHTML=sentence.replace(new RegExp('(^| )('+w+')(?= |[.,!]|$)','i'),'$1<b>$2</b>')
    td.append(line)
   }
   b.closest('tr').after(tr)
  }
 })
 $('stars').textContent='★ '+(round.length-wrong.length)+' / '+round.length
 $('count').textContent=(items.length-wrong.length)+' helyes tipp ('+items.length+' tipp)'
 $('msg').textContent=wrong.length?'Nézd meg a jelöléseket, majd próbáld újra a hibás sorokat!':'Minden tipped helyes!'
 $('go').hidden=true;$('retry').hidden=!wrong.length;$('reward').hidden=!!wrong.length
 if(!wrong.length && new URLSearchParams(location.search).get('kaland')==='ujev')window.tanodaBefejezes?.()
 document.querySelector('.stats').scrollIntoView()
}
$('reward').onclick=()=>{
 if(!checked||wrong.length||$('reward').hidden)return
 $('reward').hidden=true
 $('finish').hidden=false
 unnep('A helyesírás mestere','Minden szópárt megfejtettél!', '⭐ '+round.length+' / '+round.length)
}
$('retry').onclick=()=>render(wrong)
$('again').onclick=()=>render(round)
$('more').onclick=()=>start(level)
levels.forEach((b,i)=>b.onclick=()=>{if(level!==i)start(i)})
start(0)
