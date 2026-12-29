const $=id=>document.getElementById(id)
document.querySelector('header').append($('hangkapcsolo'))
const levels=[...document.querySelectorAll('nav button')]
const decks=[[],[],[]]
let level,round,index,order,done
function shuffle(items){
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function start(l,replay=false){
 level=l
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',l===i))
 if(!replay){
  const previous=round||[]
  const deck=decks[l]
  if(deck.length<3)deck.push(...shuffle(stories[l].filter(t=>!deck.includes(t)&&!previous.includes(t))),...shuffle(previous.filter(t=>stories[l].includes(t))))
  round=deck.splice(0,3)
 }
 index=0
 show()
}
function progress(n){
 $('stars').textContent='★'.repeat(n)+'☆'.repeat(3-n)
}
function show(){
 closePad();document.body.classList.toggle("hard",level===2);$("hint").textContent="Koppints a négyzetre, majd válassz számot! Az első eseményhez az 1-es kerül."
 done=false
 const [title,...lines]=round[index]
 for(const b of pad.children)b.hidden=Number(b.textContent)>lines.length
 $('title').textContent=title
 $('count').textContent=(index+1)+'. történet / 3'
 progress(index)
 $('msg').textContent=''
 $('go').hidden=false
 $('finish').hidden=$('next').hidden=true
 $('rows').replaceChildren()
 do{order=shuffle(lines.map((_,i)=>i+1))}while(order.every((x,i)=>x===i+1))
 order.forEach((x,i)=>{
  const label=document.createElement('label'),field=document.createElement('input')
  field.inputMode='numeric'
  field.autocomplete='off'
  field.onfocus=()=>field.select()
  field.onclick=()=>field.select()
  field.oninput=()=>{
   const v=field.value.slice(-1)
   field.value=/^[1-6]$/.test(v)&&+v<=lines.length?v:''
   $('msg').textContent=v&&!field.value?'1 és '+lines.length+' közötti számot írj!':''
  }
  bindPad(field)
  label.append(field,lines[x-1])
  $('rows').append(label)
 })
}
$('rows').onsubmit=e=>{
 closePad()
 e.preventDefault()
 if(done)return
 const fields=[...$('rows').querySelectorAll('input')]
 const a=fields.map(f=>Number(f.value))
 if(a.includes(0))return $('msg').textContent='Még van üres négyzet. Töltsd ki mindet!'
 done=a.every((n,i)=>n===order[i])
 jel.sound(done)
 if(!done){
  fields.forEach(f=>{f.value=''})
  $('msg').textContent=new Set(a).size<a.length
   ? 'Minden számot csak egyszer használj! Próbáld újra!'
   : 'Olvasd el újra a mondatokat, és próbáld meg még egyszer!'
  return
 }
 fields.forEach(f=>{f.readOnly=true;f.className='good'})
 progress(index+1)
 $('msg').textContent='Ügyes vagy! Minden szám a helyén van.'
 $('go').hidden=true
 if(index<2)$('next').hidden=false
 else{
  $('finish').hidden=false
  unnep('Az időrend mestere','Mindhárom történet sorrendjét megfejtetted!', '⭐ 3 / 3')
 }
}
levels.forEach((b,i)=>b.onclick=()=>{if(i!==level)start(i)})
$('next').onclick=()=>{index++;show();window.scrollTo(0,0)}
$('again').onclick=()=>{start(level,true);window.scrollTo(0,0)}
$('more').onclick=()=>{start(level);window.scrollTo(0,0)}
const pad=document.createElement('div')
pad.id='pad'
pad.hidden=true
pad.setAttribute('role','group')
pad.setAttribute('aria-label','Sorszám választása')
document.body.append(pad)
let active
function closePad(){
 if(active)active.removeAttribute('aria-expanded')
 active=null
 pad.hidden=true
}
function assign(n){
 if(!active)return
 const f=active
 f.value=n
 f.oninput()
 closePad()
 f.focus({preventScroll:true})
}
for(const v of ['1','2','3','4','5','6','']){
 const b=document.createElement('button')
 b.textContent=v||'×'
 if(!v)b.setAttribute('aria-label','Szám törlése')
 b.onclick=()=>assign(v)
 pad.append(b)
}
function bindPad(f){
 f.readOnly=true
 f.inputMode='none'
 f.setAttribute('aria-controls','pad')
 f.onclick=()=>{
  const same=active===f
  closePad()
  if(done||same)return
  active=f
  f.setAttribute('aria-expanded','true')
  pad.hidden=false
  for(const b of pad.children)b.setAttribute('aria-pressed',b.textContent===f.value)
  const r=f.parentElement.getBoundingClientRect(),h=pad.offsetHeight
  const y=r.bottom+h+6<=innerHeight?r.bottom+3:r.top-h-3
  pad.style.top=Math.max(2,Math.min(innerHeight-h-2,y))+'px'
  pad.style.left=Math.max(3,Math.min(innerWidth-pad.offsetWidth-3,r.left))+'px'
 }
 f.onkeydown=e=>{
  if(done)return
  if((/^[1-6]$/.test(e.key)&&+e.key<=order.length)||['Delete','Backspace'].includes(e.key)){
   e.preventDefault();closePad();active=f;assign(e.key.length===1?e.key:'')
  }else if(e.key===' '){e.preventDefault();f.click()}
 }
}
document.addEventListener('pointerdown',e=>{if(!pad.contains(e.target)&&!e.target.closest('label'))closePad()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePad()})
window.addEventListener('scroll',closePad)
window.addEventListener('resize',closePad)
start(0)
