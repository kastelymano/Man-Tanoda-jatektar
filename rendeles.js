const $=s=>document.querySelector(s), foods=['Kifli','Zsemle','Perec','Kakaós csiga']
const data=[
[
['047','Puszedli két kiflit kér. Pille ugyanannyi zsemlét szeretne, ahány kiflit Puszedli. Beni eggyel kevesebb perecet kér, mint ahány zsemlét Pille.',['00','11','2']],
['215','Lili egy kakaós csigát kér. Samu kétszer ennyi kiflit szeretne. Dió annyi zsemlét kér, ahány péksüteményt a két barátja együtt.',['3','00','111']],
['683','Zizi egy perecet és egy zsemlét kér. Csiling annyi kiflit szeretne, ahány darabot Zizi összesen. Misi egy kiflivel többet kér Csilingnél.',['12','00','000']]
],[
['742','Beni, Pille és Lili egy-egy különböző fajtát választottak. Két kifli, három perec és egy zsemle fogyott. Pille kérte a legtöbbet. Beni nem zsemlét kért.',['00','222','1']],
['156','Samu, Dió és Zizi mind csak egyfélét kértek. Egyikük kiflit, másikuk zsemlét, harmadikuk kakaós csigát. Samu két zsemlét kér. A csigából eggyel több kell, mint a zsemléből. Dió csak egy darabot kér.',['11','0','333']],
['840','Mindhárman másfélét kértek. Két perec, egy kakaós csiga és három kifli vár gazdára. Pille kevesebb darabot kér, mint Csiling, de többet, mint Puszedli.',['000','22','3']]
],[
['047','Kiflit, zsemlét és perecet kértek. Perecből eggyel több kell, mint kifliből. Pille több darabot kér Puszedlinél, de nem ő kéri a legtöbbet. Beni nem perecet kér.',['0','22','111']],
['526','Zsemle, kakaós csiga és kifli kerül a zacskókba. Kifliből eggyel több kell, mint zsemléből. Zizi nem kiflit kér. Több darabot visz, mint Lili, de kevesebbet, mint Dió.',['000','3','11']],
['318','Perecet, kiflit és kakaós csigát kértek. A csigából kétszer annyi kell, mint a perecből. Misi több darabot visz, mint Samu. Csiling nem kiflit kér. Samu nem kér édeset.',['000','2','33']]
]]
let level,round,bags,back,selected,won,drag,timer
const counter=$('#counter'),sacks=$('#bags'),msg=$('#msg'),check=$('#check')
const icon=i=>'<span class="pastry" style="background-position:'+i%2*100+'% '+(i>1?100:0)+'%"></span>'
const hint='Húzd a sütit a zacskóba vagy vissza a helyére! Két koppintással is pakolhatsz.'
function start(l,r){
 clearTimeout(timer);level=l;round=r;bags=[[],[],[]];back=null;selected=null;won=false
 const [ids,text]=data[l][r]
 document.querySelectorAll('.levels button').forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 $('#story').textContent=(l===2?'Mindenki másfélét kér, egyvalaki 1, másvalaki 2, a harmadik 3 darabot. ':'')+text
 sacks.className='';sacks.replaceChildren()
 Array.from(ids,Number).forEach((id,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<span class="elf"></span>'+names[id]+'<span class="paper"></span>'
 if(!id)b.firstChild.style.background='url(lep.png) 0 0/400% 100% no-repeat'
 else manoKep(b.firstChild,id)
 b.onclick=e=>{
  if(won)return
  const piece=e.target.closest('.pastry')
  if(piece&&selected===null){
   const j=[...b.lastChild.children].indexOf(piece)
   back=back?.bag===i&&back.pos===j?null:{bag:i,pos:j,type:bags[i][j]}
   msg.textContent=back?'Koppints a pulton ugyanilyen sütire!':hint
   paint()
  }else if(back){back=null;msg.textContent=hint;paint()}
  else add(i)
 }
 sacks.append(b)
 })
 msg.textContent=hint;check.textContent='Ellenőrzés';paint()
}
function paint(){
 $('#progress').innerHTML=(round+1)+'. rendelés <b>'+'★'.repeat(round+Number(won))+'☆'.repeat(3-round-Number(won))+'</b>'
 Array.from(counter.children).forEach((b,i)=>{b.disabled=won;b.setAttribute('aria-pressed',selected===i)})
 Array.from(sacks.children).forEach((b,i)=>{
 b.disabled=won;b.lastChild.innerHTML=bags[i].map(icon).join('')
 if(back?.bag===i)b.lastChild.children[back.pos].classList.add('picked')
 b.setAttribute('aria-label',b.textContent+': '+(bags[i].map(k=>foods[k]).join(', ')||'üres zacskó'))
 })

}
function add(i){
 if(won)return
 if(selected===null){msg.textContent='Előbb válassz egy péksütit!';return}
 if(bags[i].length>=3){msg.textContent='Egy zacskóba legfeljebb három darab fér.';return}
 bags[i].push(selected);selected=null;msg.textContent=hint;paint()
}
function putBack(item,type){
 if(item.type!==type){
  msg.textContent='Keresd meg ugyanezt a sütit a pulton!'
  return
 }
 bags[item.bag].splice(item.pos,1)
 back=null;selected=null;msg.textContent=hint;paint()
}
foods.forEach((f,i)=>{
 const b=document.createElement('button');b.innerHTML=icon(i)+f;counter.append(b)
 b.onclick=()=>{
  if(back)return putBack(back,i)
  selected=selected===i?null:i
  msg.textContent=selected===null?hint:'Most koppints a megfelelő zacskóra!'
  paint()
 }
})
function stopDrag(){
 $('#ghost')?.remove()
 document.querySelectorAll('.target').forEach(el=>el.classList.remove('target'))
 drag=null
}
for(const source of [sacks,counter]){
 const returning=source===sacks
 const target=returning?counter:sacks
 const hit=e=>[...target.children].indexOf(document.elementFromPoint(e.clientX,e.clientY)?.closest('button'))
 source.onpointerdown=e=>{
  if(won||!e.isPrimary||e.button!==0)return
  const b=e.target.closest('button')
  if(!b||returning&&!e.target.matches('.pastry'))return
  const bag=[...source.children].indexOf(b)
  const pos=returning?[...b.lastChild.children].indexOf(e.target):0
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,bag,pos,type:returning?bags[bag][pos]:bag}
  e.target.setPointerCapture(e.pointerId)
 }
 source.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  let g=$('#ghost')
  if(!g&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
  if(!g){g=counter.children[drag.type].firstChild.cloneNode();g.id='ghost';document.body.append(g)}
  g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'
  target.querySelector('.target')?.classList.remove('target')
  target.children[hit(e)]?.classList.add('target')
 }
 source.onpointercancel=stopDrag
 source.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  if($('#ghost')){
   const block=ev=>ev.stopImmediatePropagation()
   source.addEventListener('click',block,{capture:true,once:true})
   setTimeout(()=>source.removeEventListener('click',block,true),0)
   const dest=hit(e)
   back=null;selected=null
   if(returning)putBack(drag,dest)
   else if(dest>=0){selected=drag.type;add(dest)}
   paint()
  }
  stopDrag()
 }
}
check.onclick=()=>{
 if(won){start(level,(round+1)%3);window.scrollTo(0,0);return}
 const answer=data[level][round][2]
 if(!bags.every((a,i)=>[...a].sort().join('')===answer[i])){
 msg.textContent=bags.some(a=>!a.length)?'Még van üres zacskó. Ki vár a reggelijére?':'Olvasd el újra a nyomokat! A tévesen berakott sütit húzd vissza a helyére!'
 return}
 won=true;back=null;selected=null;sacks.className='win';msg.textContent='Ügyes vagy! Mindenki a saját reggelijét kapta.'
 check.textContent=round===2?'Újrajátszom':'Következő rendelés';paint()
 if(round===2)window.tanodaBefejezes?.()
 if(round===2)timer=setTimeout(()=>unnep('A pék ügyes segítője','Mindhárom rendelést megfejtetted!','Három csillagot szereztél!'),900)
}
document.querySelectorAll('.levels button').forEach((b,i)=>b.onclick=()=>start(i,0))
start(0,0)
