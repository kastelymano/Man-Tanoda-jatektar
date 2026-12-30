const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
// Minden sorban a képen látható manók, majd az állítások és az összes hozzájuk tartozó azonosító.
const sets=[
[
[[1,3,5],['Piros a sapkája.',1,3],['Kék a pulóvere.',1,5],['Szemüveget visel.',5]],
[[0,2,6],['Zöld a sapkája.',2,6],['Csillagot tart a kezében.',0],['Sárga a pulóvere.',6]],
[[4,7,8],['Piros a pulóvere.',7],['Kék a sapkája.',4,7,8],['Virág van a hajában.',4]],
[[2,3,7],['Piros a pulóvere.',2,7],['Piros a sapkája.',3],['Zöld a sapkája.',2]],
[[1,4,5],['Kék a pulóvere.',1,5],['Zöld a pulóvere.',4],['Sárga a sapkája.',5]]
],
[
[[1,3,5,6],['Piros a sapkája.',1,3],['Sárga a pulóvere.',3,6],['Kék a pulóvere.',1,5],['Nincs rajta szemüveg.',1,3,6]],
[[0,4,7,8],['Kék a sapkája.',4,7,8],['Csillagot tart a kezében.',0],['Kék sapkát és piros pulóvert visel.',7],['Kék a sapkája, de nincs rajta piros pulóver.',4,8]],
[[2,4,6,7],['Zöld a sapkája.',2,6],['Piros a pulóvere.',2,7],['Kék a sapkája.',4,7],['Nem piros a pulóvere.',4,6]],
[[0,1,5,8],['Kék pulóvert visel.',1,5],['Csengő van a sapkája hegyén.',8],['Integet.',0],['Szemüveges, és sárga a sapkája.',5]]
],
[
[[1,2,3,6],['Piros a sapkája vagy a pulóvere.',1,2,3],['Zöld a sapkája, de nem piros a pulóvere.',6],['Piros a sapkája, és kék a pulóvere.',1],['Sárga a pulóvere, de nem zöld a sapkája.',3]],
[[4,5,7,8],['Kék sapkát visel, de nincs rajta kabát.',4,7],['Szemüveget visel vagy copfos a haja.',5,8],['Zöld pulóvert vagy kék kabátot visel.',4,8],['Kék sapkát visel, és piros a pulóvere.',7]],
[[0,1,3,5],['Piros sapkát és sárga pulóvert visel.',3],['Csillagot tart a kezében vagy szemüveget visel.',0,5],['Kék a pulóvere, de nincs rajta szemüveg.',1],['A sapkája vagy a pulóvere sárga.',3,5]],
[[2,3,6,7],['Sem a sapkája, sem a pulóvere nem piros.',6],['Piros pulóvert visel, de nem kék a sapkája.',2],['Zöld a sapkája vagy sárga a pulóvere.',2,3,6],['A pulóvere olyan színű, mint Misi sapkája.',2,7]]
]]
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const board=$('board'),svg=board.querySelector('svg'),levels=[...document.querySelectorAll('.levels button')]
const inks=['#8755a8','#146797','#b35817','#157663']
let level,rounds,pos,selected,drag,won,links=new Set(),answer,first=true
function start(l){
 level=l
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 const pack=first?[sets[0][0],...shuffle(sets[0].slice(1))]:shuffle(sets[l])
 if(first&&location.hash==="#beni")pack.unshift(...pack.splice(pack.indexOf(sets[0][2]),1))
 first=false
 rounds=pack.slice(0,3).map(([ids,...facts])=>[shuffle(ids),shuffle(facts)])
 pos=0;show()
}
function show(){
 const [ids,facts]=rounds[pos]
 won=false;selected=drag=null;links.clear();answer=new Set()
 $('people').replaceChildren();$('facts').replaceChildren()
 for(const id of ids){
  const b=document.createElement('button'),pic=document.createElement('span')
  if(id===0)pic.style.background='url(lep.png) 0 0/400% 100% no-repeat'
  else manoKep(pic,id)
  b.dataset.id=id;b.append(pic,names[id]);$('people').append(b)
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
  b.setAttribute('aria-label',[b.textContent,...related].join(' · '))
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
  $('msg').textContent=bad.length?'A jó vonalak megmaradtak. Nézd meg újra a manókat!':'Eddig ügyes vagy! Keress még egy párost!'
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
