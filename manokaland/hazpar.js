const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
const names=Object.fromEntries(homes.map(([id,name])=>[id,name]))
// Az első lista a házak azonosítóit tartalmazza. Az állításokat az összes hozzájuk illő ház követi.
const sets=[
[
[[0,6,4],['Van kéménye.',0,6],['Fehér pöttyös a teteje.',6],['Teáskanna alakú.',4]],
[[3,5,7],['Levelek nőnek a tetején.',3,5],['Zászló leng rajta.',7],['Tök alakú.',3]],
[[1,7,8],['Csengő van a tetején.',8],['Zászló van a csúcsán.',7],['Az ajtó fölött is van ablaka.',1,7]],
[[2,4,6],['Nincs kéménye.',2,4],['Eper alakú.',2],['Gomba alakú.',6]]
],
[
[[1,6,7,0],['A tetőből kémény áll ki.',6,0],['A tetején zászló lobog.',7],['Négy vitorlája van.',1],['Az ajtó fölött is van ablaka.',1,6,7]],
[[2,3,4,5],['A tetején levelek vannak.',2,3,5],['A jobb oldalán füle van.',4],['A tetején nagy, fehér szirmú virág nyílik.',2],['Tök vagy makk alakú.',3,5]],
[[0,4,6,8],['A kéménye a kép bal oldalán van.',0,6],['Két csíkos cukorbot áll előtte.',0],['A tetején csengő van.',8],['Nincs kéménye.',4,8]],
[[1,2,7,8],['A bejárat fölött is van ablaka.',1,7],['Kékeslila virág a teteje.',8],['Piros a fala, és zöld levelek borítják a tetejét.',2],['A tetején zászló vagy csengő van.',7,8]]
],
[
[[0,1,6,7],['Van kéménye, de a teteje nem pöttyös.',0],['Van ablaka az ajtó fölött, de nincs kéménye.',1,7],['A tetején zászló lobog, vagy négy vitorlája van.',7,1],['Kéménye is van, és az ajtó fölött ablaka is.',6]],
[[2,3,5,8],['A tetején levelek vannak, de nem eper alakú.',3,5],['A tetején csengő vagy fehér szirmú virág van.',8,2],['A tetejét nem borítják levelek.',8],['Makk alakú, vagy a szára csigavonalban végződik.',5,3]],
[[0,4,6,7],['Sem kéménye, sem zászlója nincs.',4],['Zászlós vagy pöttyös a teteje.',7,6],['Van kéménye, de nincs előtte cukorbot.',6],['Nincs ablaka az ajtó fölött.',0,4]],
[[1,4,7,8],['Az ajtó fölött van ablaka, de nincs zászlója.',1],['Sem vitorlája, sem zászlója nincs.',4,8],['A tetején zászló vagy csengő van.',7,8],['Van füle és kiöntője is.',4]]
]]
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const board=$('board'),svg=board.querySelector('svg'),levels=[...document.querySelectorAll('.levels button')]
const inks=['#8755a8','#146797','#b35817','#157663']
let level,rounds,pos,selected,drag,won,links=new Set(),answer,first=true
function start(l){
 level=l
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 const pack=first?[sets[0][0],...shuffle(sets[0].slice(1))]:shuffle(sets[l])
 first=false
 rounds=pack.slice(0,3).map(([ids,...facts])=>[shuffle(ids),shuffle(facts)])
 pos=0;show()
}
function show(){
 const [ids,facts]=rounds[pos]
 won=false;selected=drag=null;links.clear();answer=new Set()
 $('houses').replaceChildren();$('facts').replaceChildren()
 for(const id of ids){
  const b=document.createElement('button'),pic=document.createElement('span')
  const [,,sheet,x,y]=homes.find(h=>h[0]===id)
  pic.style.background="url(otthon-"+sheet+".webp) "+x+"% "+y+"% / "+(sheet==="uj"?"200% 200%":"300% 200%")+" no-repeat"
  if(id===1)pic.style.clipPath="inset(0 3% 0 0)"
  if([0,6,8].includes(id))pic.style.clipPath="inset(0 0 4% 0)"
  b.dataset.id=id;b.append(pic);$("houses").append(b)
 }
 facts.forEach(([text,...matches],i)=>{
  const b=document.createElement('button')
  b.dataset.fact=i;b.textContent=text;b.style.setProperty('--ink',inks[i]);$('facts').append(b)
  matches.forEach(id=>answer.add(id+'-'+i))
 })
 $('msg').textContent='';$('next').hidden=$('again').hidden=$('more').hidden=true
 $('clear').hidden=$('check').hidden=false
 paint()
}

function point(b){
 const r=b.getBoundingClientRect(),base=board.getBoundingClientRect()
 return [(b.dataset.id!==undefined?r.right:r.left)-base.left,r.top+r.height/2-base.top]
}
function line([x,y],[a,b],ink){
 const path=document.createElementNS(svg.namespaceURI,'path'),d=(a-x)*.35
 path.setAttribute('d',`M${x},${y} C${x+d},${y} ${a-d},${b} ${a},${b}`)
 path.setAttribute('stroke',ink);path.setAttribute('stroke-width',3.5);path.setAttribute('fill','none')
 svg.append(path)
}
function draw(){
 svg.replaceChildren()
 for(const key of links){
  const [id,i]=key.split('-')
  line(point(board.querySelector('[data-id="'+id+'"]')),point($('facts').children[i]),inks[i])
 }
}
function paint(){
 $('score').textContent=(pos+1)+'. feladat　'+'⭐'.repeat(pos+Number(won))+'☆'.repeat(3-pos-Number(won))
 for(const b of board.querySelectorAll('button')){
  b.disabled=won;b.setAttribute('aria-pressed',selected===b)
  b.classList.toggle('mark',won)
  const related=[...links].map(k=>k.split('-')).filter(([id,i])=>id===b.dataset.id||i===b.dataset.fact).map(([id,i])=>b.dataset.id?$('facts').children[i].textContent:names[id])
  b.setAttribute('aria-label',[names[b.dataset.id]||b.textContent,...related].join(' · '))
 }
 draw()
}
function pair(a,b){
 if(won)return
 $('msg').textContent=''
 if(!a||a.parentNode===b.parentNode)selected=a===b?null:b
 else{
  const k=(a.dataset.id??b.dataset.id)+'-'+(a.dataset.fact??b.dataset.fact)
  if(links.has(k))links.delete(k);else links.add(k)
  selected=null
 }
 paint()
}
board.onclick=e=>{const b=e.target.closest('button');if(b&&(!e.detail||!suppress))pair(selected,b)}
let suppress=false
board.onpointerdown=e=>{
 const b=e.target.closest('button')
 if(!b||won||!e.isPrimary||e.button!==0)return
 suppress=false;drag={b,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId)
}
board.onpointermove=e=>{
 if(!drag||!e.isPrimary)return
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9)return
 const r=board.getBoundingClientRect()
 drag.moved=true;draw();line(point(drag.b),[e.clientX-r.left,e.clientY-r.top],inks[drag.b.dataset.fact]||'#186350')
}
board.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('#board button')
 if(drag.moved&&b&&b.parentNode!==drag.b.parentNode){suppress=true;pair(drag.b,b)}
 drag=null;draw()
}
board.onpointercancel=()=>{drag=null;draw()}
new ResizeObserver(draw).observe(board)
$('clear').onclick=()=>{links.clear();selected=null;$('msg').textContent='';paint()}
$('check').onclick=()=>{
 if(!links.size){$('msg').textContent='Húzd meg az első vonalat!';return}
 selected=null
 const bad=[...links].filter(k=>!answer.has(k))
 won=!bad.length&&links.size===answer.size
 jel.sound(won)
 if(!won){
  bad.forEach(k=>links.delete(k))
  $('msg').textContent=bad.length?'A jó vonalak megmaradtak. Nézd meg újra a házikókat!':'Eddig ügyes vagy! Keress még egy párost!'
 }else{
  $('msg').textContent='Ügyes vagy! Minden vonal a helyén van.'
  $('clear').hidden=$('check').hidden=true;$('next').hidden=false
 if(pos===2)window.kalandKesz()
  $('next').textContent=pos===2?'Megnézem a jutalmam':'Következő feladat'
 }
 paint()
}
$('next').onclick=()=>{
 if(pos<2){pos++;show();$('score').scrollIntoView({block:'nearest'});return}
 $('next').hidden=true;$('again').hidden=$('more').hidden=false
 unnep('A megfigyelés mestere','Minden apró részletre figyeltél!', '⭐ 3 / 3')
}
$('again').onclick=()=>{pos=0;show();$('score').scrollIntoView({block:'nearest'})}
$('more').onclick=()=>{start(level);$('score').scrollIntoView({block:'nearest'})}
levels.forEach((b,i)=>b.onclick=()=>{if(level!==i)start(i)})
start(0)
