const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
const levels=[...document.querySelectorAll('.levels button')]
const ring=[0,1,2,5,8,7,6,3]
const places=['a bal felső sarokban','a felső sor közepén','a jobb felső sarokban','a bal szélen, középen','középen','a jobb szélen, középen','a bal alsó sarokban','az alsó sor közepén','a jobb alsó sarokban']
const dirs={'-3':'fölött','3':'alatt','-1':'bal oldalán','1':'jobb oldalán'}
const names=Object.fromEntries(homes.map(([id,n])=>[id,n.toLowerCase()]))
const article=id=>id===2?'az ':'a '
function shuffle(a){
 a=a.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function house(id){
 const [,,sheet,x,y]=homes.find(h=>h[0]===id)
 const el=document.createElement('span')
 el.className='house h'+id
 el.style.background='url(otthon-'+sheet+'.webp) '+x+'% '+y+'% / '+(sheet==='uj'?'200% 200%':'300% 200%')+' no-repeat'
 return el
}
const r=()=>Math.random()
$('grass').innerHTML=Array.from({length:500},()=>'<path d="M'+600*r()+' '+600*r()+'l-3 -7 5 5 3 -8 1 11Z" fill="'+(r()<.5?'#5c9938':'#fff79a')+'" opacity=".32"/>').join('')
for(let i=0;i<9;i++){
 const node=document.createElement(i===4?'div':'button')
 if(i===4)node.innerHTML='<img src="kut.svg" alt="Szökőkút">'
 else{
  node.dataset.place=i
  node.onclick=()=>place(i)
  for(const [x,y] of [[26,47],[42,32],[160,155],[176,143],[151,169]]){
   const f=document.createElementNS('http://www.w3.org/2000/svg','use')
   f.setAttribute('href','#flower')
   f.setAttribute('transform','translate('+(i%3*200+x)+' '+(Math.floor(i/3)*200+y)+') scale('+(r()*.47+.46)+')')
   f.style.color=shuffle(['#fff9e6','#ff8080','#fbd326','#c794ff'])[0]
   $('blooms').append(f)
  }
 }
 $('plots').append(node)
}
const cells=$('plots').children
const edge={1:'Manófalu felső szélén, középen',3:'Manófalu bal szélén, középen',5:'Manófalu jobb szélén, középen',7:'Manófalu alsó szélén, középen'}
const beside={1:'a szökőkúttal egy oszlopban, fölötte',7:'a szökőkúttal egy oszlopban, alatta',3:'a szökőkúttal egy sorban, tőle balra',5:'a szökőkúttal egy sorban, tőle jobbra'}
const fountain={1:'a szökőkút fölött, a felső sor közepén',3:'a szökőkút bal oldalán',5:'a szökőkút jobb oldalán',7:'a szökőkút alatt, az alsó sor közepén'}
function make(l){
 const ids=shuffle(homes.map(h=>h[0])),corners=shuffle([0,2,6,8]),sides=shuffle([1,3,5,7])
 return [0,1,2].map(k=>{
  const group=Array.from({length:3+l},(_,i)=>ids[(k*3+i)%9])
  const ref=i=>article(group[i])+names[group[i]]
  let path,locations
  if(!l){
   path=shuffle([corners[k],corners[(k+1)%4],sides[k]])
   locations=path.map(p=>edge[p]||places[p])
  }else if(l===1){
   path=shuffle(sides)
   locations=path.map(p=>p===sides[k]?edge[p]:p===sides[k+1]?beside[p]:fountain[p])
  }else{
   // Két sarok ugyanazon a szélen, majd a köztük lévő hely és két szomszéd.
   const middle=ring.indexOf(sides[k]),d=r()<.5?1:-1
   const [a,b,m,c,e]=[-1,1,0,2,3].map(n=>ring[(middle+n*d+8)%8])
   path=[a,b,m,c,e]
   locations=[places[a],places[b],ref(0)+' és '+ref(1)+' között',
    'közvetlenül '+ref(1)+' '+dirs[c-b],ref(3)+' '+dirs[e-c]]
   if(k===1){
    path=[a,c,b,m,e]
    locations=[places[a],edge[c],ref(1)+' '+dirs[b-c],ref(0)+' és '+ref(2)+' között',ref(1)+' '+dirs[e-c]]
   }
   if(k===2){
    path=[m,b,a,e,c]
    locations=[fountain[m],ref(0)+' '+dirs[b-m],ref(0)+' '+dirs[a-m],places[e],ref(1)+' és '+ref(3)+' között']
   }
  }
  const tasks=path.map((pos,i)=>{
   const id=group[i],subject=(id===2?'Az ':'A ')+names[id]
   const text=[subject+' '+locations[i]+' álljon!',subject+' helye '+locations[i]+' van.',subject+' '+locations[i]+' kapjon helyet!'][(i+k)%3]
   return {id,pos,text}
  })
  return {tasks,tray:shuffle(tasks.map(t=>t.id))}
 })
}
let level,rounds,pos,step,selected,drag,finished
function start(l){
 level=l;rounds=make(l);pos=0
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',l===i))
 show()
}
function show(){
 step=0;selected=null;finished=false
 $('plots').classList.remove('done')
 for(const i of ring){
  cells[i].replaceChildren();cells[i].disabled=false
  cells[i].setAttribute('aria-label','Üres hely '+places[i])
 }
 $('tray').replaceChildren()
 for(const id of rounds[pos].tray){
  const b=document.createElement('button')
  b.dataset.id=id;b.setAttribute('aria-label',names[id]);b.append(house(id))
  b.onclick=e=>{if(!e.detail||!b.suppress)select(id)}
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||b.disabled)return
   b.suppress=false;b.setPointerCapture(e.pointerId)
   drag={b,id,x:e.clientX,y:e.clientY}
  }
  b.onpointermove=e=>{
   if(drag?.b!==b||!e.isPrimary)return
   if(!drag.pic&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return
   if(!drag.pic){
    select(id);drag.pic=house(id);drag.pic.classList.add('ghost');document.body.append(drag.pic)
   }
   drag.pic.style.left=e.clientX+'px';drag.pic.style.top=e.clientY+'px'
   for(const i of ring)cells[i].classList.toggle('over',cells[i]===target(e))
  }
  b.onpointerup=e=>{
   if(drag?.b!==b||!e.isPrimary)return
   if(drag.pic){
    b.suppress=true
    const t=target(e)
    if(t&&!t.disabled)place(Number(t.dataset.place))
   }
   clean()
  }
  b.onlostpointercapture=b.onpointercancel=clean
  $('tray').append(b)
 }
 $('next').hidden=$('end').hidden=true
 update()
}
function target(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-place]')}
function clean(){drag?.pic?.remove();drag=null;for(const i of ring)cells[i].classList.remove('over')}
function select(id){
 selected=id
 for(const b of $('tray').children)b.setAttribute('aria-pressed',Number(b.dataset.id)===id)
}
function update(){
 const t=rounds[pos].tasks[step]
 finished=!t
 $('score').textContent=(pos+1)+'. térkép　'+'⭐'.repeat(pos+Number(finished))+'☆'.repeat(3-pos-Number(finished))
 $('sample').replaceChildren(t?house(t.id):'⭐')
 $('text').textContent=t?t.text:'Elkészült Manófalu! Nézd, világítanak az ablakok!'
 $('msg').className=''
 $('msg').textContent=t?'Húzd a házikót a helyére, vagy koppints rá, majd a helyére!':''
 if(finished){
  $('plots').classList.add('done')
  for(const i of ring)cells[i].disabled=true
  $('next').hidden=false
 if(pos===2)window.kalandKesz()
  $('next').textContent=pos===2?'Megnézem a jutalmam':'Következő térkép'
 }
}
function place(i){
 if(finished||cells[i].disabled)return
 const t=rounds[pos].tasks[step]
 if(selected!==t.id||i!==t.pos){
  $('msg').className='bad'
  $('msg').textContent=selected===null?'Előbb válassz egy házikót!':selected!==t.id?'Nézd meg a házikót a mondat mellett!':'Figyeld meg újra az irányt! Próbáld meg még egyszer!'
  if(selected!==null)jel.sound(false)
  return
 }
 cells[i].append(house(selected));cells[i].disabled=true
 cells[i].setAttribute('aria-label',names[selected]+' '+places[i])
 $('tray').querySelector('[data-id="'+selected+'"]').disabled=true
 select(null);jel.sound(true);step++;update()
}
$('next').onclick=()=>{
 if(pos<2){pos++;show();return}
 $('next').hidden=true;$('end').hidden=false
 unnep('Manófalu építője','Mindhárom térképen a helyére került minden házikó!', '⭐ 3 / 3')
}
$('again').onclick=()=>{pos=0;show()}
$('more').onclick=()=>start(level)
levels.forEach((b,i)=>b.onclick=()=>{if(level!==i)start(i)})
start(0)
