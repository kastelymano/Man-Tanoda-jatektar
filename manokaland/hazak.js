const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
const hosts=['Puszedlinél','Samunál','Lilinél','Misinél','Pillénél','Diónál','Zizinél','Beninél','Csilingnél']
const levels=[...document.querySelectorAll('.levels button')]
const note=$('note').textContent
function mix(a){
 a=a.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function perms(a){return a.length?a.flatMap(x=>perms(a.filter(y=>y!==x)).map(t=>[x,...t])):[[]]}
function make(ids,street){
 const n=ids.length,order=ids.map((_,i)=>i),who=i=>names[ids[i]],home=i=>hosts[street[i]]
 const direct=i=>({text:who(i)+' '+home(i)+' van.',test:p=>p[i]===i})
 const clues=[]
 if(n===3){
  for(const i of mix(order).slice(0,2))clues.push(direct(i))
 }else{
  if(level===1)clues.push(direct(mix(order)[0]))
  const options=[]
  for(const i of order){
   if(level===1){
    for(const j of order)if(i!==j)options.push({text:who(i)+' nem '+home(j)+' van.',test:p=>p[i]!==j})
   }
   if(i===0||i===n-1)options.push({text:who(i)+' az egyik szélső házban van.',test:p=>p[i]===0||p[i]===n-1})
   for(const j of order){
    const d=j-i
    if(d===1){
     options.push({text:who(i)+' és '+who(j)+' szomszédos házakban vannak.',test:p=>Math.abs(p[i]-p[j])===1})
     options.push({text:who(i)+' '+who(j)+' bal oldali szomszédja.',test:p=>p[j]===p[i]+1})
    }
    if(level===2&&d>1)options.push({text:who(i)+' és '+who(j)+' nem szomszédos házakban vannak.',test:p=>Math.abs(p[i]-p[j])>1})
    if(level===2&&d===2)options.push({text:who(i)+' és '+who(j)+' között egy ház van.',test:p=>Math.abs(p[i]-p[j])===2})
    if(level===2&&d>0)options.push({text:who(i)+' és '+who(j)+' közül '+who(i)+' van balra.',test:p=>p[i]<p[j]})
   }
  }
  if(level===2)clues.push(mix(options.filter(c=>c.text.includes('bal oldali szomszédja')))[0])
  let candidates=perms(order).filter(clues[0].test)
  for(const c of mix(options)){
   const remaining=candidates.filter(c.test)
   if(remaining.length<candidates.length){clues.push(c);candidates=remaining}
   if(candidates.length===1)break
  }
  for(const c of clues.slice(1)){
   const rest=clues.filter(t=>t!==c)
   if(perms(order).filter(p=>rest.every(t=>t.test(p))).length===1)clues.splice(clues.indexOf(c),1)
  }
 }
 const tray=mix(ids)
 if(tray.every((id,i)=>id===ids[i]))tray.push(tray.shift())
 return {ids,street,clues:mix(clues),tray}
}
let round,pos,q,selected,slots,won,level,drag
function start(l){
 level=l
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 const all=mix([0,1,2,3,4,5,6,7,8])
 round=[0,3,6].map(k=>{
  const pool=all.slice(k).concat(all.slice(0,k)),n=l?4:3
  return make(mix(pool.slice(0,n)),mix(pool.slice(n,n*2)))
 })
 pos=0;show()
}
function elf(id){
 const e=document.createElement('span');e.className='guestElf';
 if(id===0)e.style.background='url(lep.png) 0 0 / 400% 100% no-repeat'
 else manoKep(e,id)
 return e
}
function show(){
 q=round[pos];won=false;slots=q.ids.map(()=>null);selected=null
 $('street').className='';$('street').replaceChildren();$('tray').replaceChildren()
 $('clues').replaceChildren()
 for(const c of q.clues){const li=document.createElement('li');li.textContent=c.text;$('clues').append(li)}
 q.street.forEach((h,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<span class="house"></span><span class="slot"></span>'
  const [,,sheet,x,y]=homes.find(a=>a[0]===h)
  const house=b.firstChild
  house.style.background='url(otthon-'+sheet+'.webp) '+x+'% '+y+'% / '+(sheet==='uj'?'200% 200%':'300% 200%')+' no-repeat'
  house.classList.add('h'+h)
  const label=document.createElement('span')
  label.className='owner';label.textContent=hosts[h];house.after(label)
  b.onclick=()=>place(i);$('street').append(b)
 })
 for(const id of q.tray){
  const b=document.createElement('button');b.append(elf(id),names[id])
  b.onclick=()=>{if(!won){selected=selected===id?null:id;paint()}}
  b.onpointerdown=e=>{
   if(won||!e.isPrimary||e.button!==0)return
   drag={id,x:e.clientX,y:e.clientY,b};b.setPointerCapture(e.pointerId)
  }
  b.onpointermove=e=>{
   if(drag?.b!==b||!e.isPrimary)return
   if(!drag.icon&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return
   if(!drag.icon){drag.icon=elf(id);drag.icon.classList.add('ghost');document.body.append(drag.icon)}
   drag.icon.style.left=e.clientX+'px';drag.icon.style.top=e.clientY+'px'
   for(const h of $('street').children)h.classList.toggle('over',h===target(e))
  }
  b.onpointerup=e=>{
   if(drag?.b!==b||!e.isPrimary)return
   if(drag.icon){
    const i=[...$('street').children].indexOf(target(e))
    b.addEventListener('click',stopClick,{capture:true,once:true})
    setTimeout(()=>b.removeEventListener('click',stopClick,true),0)
    if(i>=0){selected=id;place(i)}
   }
   cleanup()
  }
  b.onpointercancel=cleanup
  $('tray').append(b)
 }
 $('note').textContent=note;$('msg').textContent=''
 $('next').hidden=$('end').hidden=true;$('check').hidden=false
 paint()
}
function stopClick(e){e.stopImmediatePropagation()}
function target(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('#street button')}
function cleanup(){drag?.icon?.remove();drag=null;document.querySelectorAll('.over').forEach(h=>h.classList.remove('over'))}
function paint(){
 $('score').textContent=(pos+1)+'. vendégség　'+'⭐'.repeat(pos+Number(won))+'☆'.repeat(3-pos-Number(won))
 Array.from($('tray').children).forEach((b,i)=>{
  const id=q.tray[i];b.classList.toggle('selected',id===selected);b.classList.toggle('placed',slots.includes(id));b.disabled=won;b.setAttribute('aria-pressed',id===selected)
 })
 Array.from($('street').children).forEach((b,i)=>{
  const id=slots[i]
  b.classList.toggle('full',id!==null);b.lastChild.textContent=names[id]||'?'
  b.setAttribute('aria-label',hosts[q.street[i]]+', '+(names[id]||'üres'))
  if(won)b.firstChild.append(elf(id))
  b.disabled=won
 })
}
function place(i){
 if(won)return
 if(selected===null&&slots[i]===null){$('msg').textContent='Előbb válassz egy manót!';return}
 const old=slots.indexOf(selected)
 if(selected!==null&&old>=0)slots[old]=slots[i]
 slots[i]=selected;selected=null;$('msg').textContent='';paint()
}
$('check').onclick=()=>{
 if(slots.includes(null)){$('msg').textContent='Még nincs minden vendég a helyén.';return}
 won=q.ids.every((id,i)=>slots[i]===id)
 jel.sound(won);selected=null
 if(!won){
  const p=q.ids.map(id=>slots.indexOf(id))
  $('msg').textContent='Ezt a nyomot nézd meg újra: '+q.clues.find(c=>!c.test(p)).text
  slots.fill(null);paint();return
 }
 $('street').className='win';paint();$('note').textContent='Minden vendéget megtaláltál!'
 $('check').hidden=true;$('msg').textContent='';$('next').hidden=false
 if(pos===2)window.kalandKesz()
 $('next').textContent=pos===2?'Megnézem a jutalmam':'Következő vendégség'
 $('street').scrollIntoView({block:'nearest'})
}
$('next').onclick=()=>{
 if(pos<2){pos++;show();$('score').scrollIntoView({block:"start"});return}
 $('next').hidden=true;$('end').hidden=false
 unnep('Manófalu nyomozója','Mindhárom vendégséget kinyomoztad!', '⭐ 3 / 3')
}
$('again').onclick=()=>{pos=0;show()}
$('more').onclick=()=>start(level)
levels.forEach((b,i)=>b.onclick=()=>{if(level!==i)start(i)})
start(0)
if(location.hash==='#puszedli'){pos=round.findIndex(r=>r.ids.includes(0));[round[0],round[pos]]=[round[pos],round[0]];pos=0;show()}
