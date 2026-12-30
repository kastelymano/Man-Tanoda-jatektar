const pastry=[
'<path d="M22 51C80 50 81 10 60 15S42 57 17 42S20 1 36 20S43 50 66 51" fill="none" stroke="#984412" stroke-width="14"/><path d="M22 51C80 50 81 10 60 15S42 57 17 42S20 1 36 20S43 50 66 51" fill="none" stroke="#ea9733" stroke-width="9"/>',
'<path d="M5 42C4 0 76 0 75 42Q70 59 40 56T5 42"/><path d="M20 24q10 0 13 10m0-16q10 0 13 10m0-11q10 0 13 10" stroke="#fff0bc" stroke-width="4"/>',
'<ellipse cx="40" cy="35" rx="33" ry="22"/><ellipse cx="40" cy="29" rx="32" ry="19" fill="#ffc48b"/><ellipse cx="40" cy="28" rx="12" ry="7" fill="#fff3cd"/>',
'<path d="M5 52C-3 0 83 0 75 52Q64 48 58 38Q40 29 22 38Q16 49 5 52Z"/><path d="M16 21L23 38M31 14L34 34M50 14L47 34M64 21L57 38"/>',
'<ellipse cx="40" cy="33" rx="33" ry="25"/><path d="M39 32c0-7 14-4 9 2c-7 10-28 1-19-9c12-13 39 1 26 15c-16 16-52-5-31-22c21-15 58 8 38 29" fill="none" stroke="#713415" stroke-width="5"/>',
'<path d="M6 22L37 5L74 21L72 46L42 57L7 46Z"/><path d="M6 22L40 32L74 21M7 46L40 32L72 46M37 5L40 32L42 57"/><circle cx="40" cy="32" r="8" fill="#fff4c4"/>'
].map(d=>'<svg aria-hidden="true" viewBox="0 0 80 64" stroke="#9e501b" stroke-width="2" fill="#f3b84e">'+d+'</svg>')
function bindDrag(el,selector,act){
 el.style.touchAction='none'
 el.onpointerdown=e=>{
 if(done||!e.isPrimary||e.button)return
 el.setPointerCapture(e.pointerId)
 let ghost
 el.onpointermove=f=>{
 if(!ghost&&Math.hypot(f.clientX-e.clientX,f.clientY-e.clientY)>6){
 ghost=el.cloneNode(true);ghost.classList.add('floating');ghost.style.width=el.offsetWidth+'px';document.body.append(ghost)}
 if(ghost){ghost.style.left=f.clientX+'px';ghost.style.top=f.clientY+'px'}
 }
 el.onpointerup=el.onpointercancel=f=>{
 el.onpointermove=null
 if(!ghost)return
 ghost.remove()
 el.addEventListener('click',ev=>ev.stopImmediatePropagation(),{capture:true,once:true})
 const target=document.elementFromPoint(f.clientX,f.clientY)?.closest(selector)
 if(target&&f.type==='pointerup')act(target)
 else renderExtra()
 }
 }
}
let active=-1
function lines(){
 const svg=$('#wires');if(!svg)return
 const box=svg.getBoundingClientRect()
 svg.innerHTML=selection.map((v,i)=>{
 if(v==null)return ''
 const a=$('#left'+i).getBoundingClientRect(),b=$('#right'+v).getBoundingClientRect()
 return '<line x1="'+(a.right-box.left)+'" y1="'+(a.top+a.height/2-box.top)+'" x2="'+(b.left-box.left)+'" y2="'+(b.top+b.height/2-box.top)+'" stroke="'+['#146459','#9e5221','#88549f','#196098','#ba4362'][v]+'" stroke-width="4"/>'
 }).join('')
}
window.addEventListener('resize',lines)
function renderExtra(){
 const c=$('#choices'),kind=t.type
 c.className='extra '+kind
 $('#check').hidden=done
 if(kind==='shop'){
 c.innerHTML='<div id="shelf" aria-label="Kirakat">'+selection.map(i=>'<button data-food="'+i+'" aria-label="'+t.a[i]+' eltávolítása">'+pastry[i]+'</button>').join('')+'</div><div class="food">'+t.a.map((x,i)=>'<button data-food="'+i+'" aria-pressed="'+selection.includes(i)+'">'+pastry[i]+x+'</button>').join('')+'</div>'
 c.querySelectorAll('[data-food]').forEach(b=>{
 const i=+b.dataset.food
 b.onclick=()=>{selection=selection.includes(i)?selection.filter(x=>x!==i):selection.concat(i);renderExtra()}
 if(!selection.includes(i))bindDrag(b,'#shelf',b.onclick)
 })
 }else if(kind==='number'){
 c.innerHTML=t.a.map((s,i)=>'<label><select aria-label="Sorszám – '+s+'">'+['',1,2,3,4,5].map(x=>'<option '+(selection[i]===x?'selected':'')+'>'+x+'</option>').join('')+'</select>'+s+'</label>').join('')
 c.querySelectorAll('select').forEach((b,i)=>b.onchange=()=>selection[i]=+b.value)
 }else if(kind==='match'){
 c.innerHTML='<svg id="wires"></svg><div>'+t.a.map((id,i)=>'<button id="left'+i+'" aria-pressed="'+(active===i)+'">'+elf(id)+elfNames[id]+'</button>').join('')+'</div><div>'+t.right.map((x,j)=>'<button data-to="'+j+'" id="right'+j+'">'+x+'</button>').join('')+'</div>'
 const link=(i,j)=>{selection[i]=selection[i]===j?null:j;active=-1;renderExtra()}
 t.a.forEach((id,i)=>{const b=$('#left'+i);b.onclick=()=>{active=i;renderExtra()};bindDrag(b,'[data-to]',v=>link(i,+v.dataset.to))})
 t.right.forEach((x,j)=>$('#right'+j).onclick=()=>{if(active>=0)link(active,j);else $('#feedback').textContent='Előbb válassz egy manót!'})
 lines()
 }else{
 c.innerHTML='<div class="bank">'+t.bank.map((x,i)=>'<button aria-pressed="'+(active===i)+'">'+x+'</button>').join('')+'</div>'+t.a.map((s,i)=>'<p>'+s.replace('_','<button data-slot="'+i+'" aria-label="'+s.replace('_','hiányzó szó')+'">'+(t.bank[selection[i]]||'…')+'</button>')+'</p>').join('')
 const place=(i,j)=>{if(i>=0&&selection.includes(i))selection[selection.indexOf(i)]=null;selection[j]=i<0?null:i;active=-1;renderExtra()}
 c.querySelectorAll('.bank button').forEach((b,i)=>{b.onclick=()=>{active=i;renderExtra()};bindDrag(b,'[data-slot]',v=>place(i,+v.dataset.slot))})
 c.querySelectorAll('[data-slot]').forEach((b,j)=>b.onclick=()=>place(active,j))
 }
 if(done)c.querySelectorAll('button,select').forEach(b=>b.disabled=true)
}
function assess(){
 const values=t.type==='shop'?[...selection].sort():selection
 if(t.k.length===values.length&&t.k.every((k,i)=>values[i]===k)){
 active=-1;win([]);renderExtra()
 }else{
 if(t.type==='number')selection=[]
 active=-1;renderExtra();read(true)
 }
}
