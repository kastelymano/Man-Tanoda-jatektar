const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
manoKep($('samu'),1)

function mix(xs){
 const a=xs.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
let round,pos,part,q,missed,review
function score(n){
 $('counter').textContent=(review?'Gyakorlás · ':'')+(pos+1)+'. képpár'
 $('stars').textContent='⭐'.repeat(n)+'☆'.repeat(round.length-n)
}
let firstEnding=0
const pairs=[
 ['Az alma a kosár|ba pottyan.', 'Az alma a kosár|ban van.'],
 ['A labda a doboz|ba pattan.', 'A labda a doboz|ban lapul.'],
 ['A tulipán a vázá|ba kerül.', 'A tulipán a vázá|ban illatozik.'],
 ['A levél a postaládá|ba kerül.', 'A levél a postaládá|ban várja a gazdáját.'],
 ['A hal beúszik a háló|ba.', 'A hal a háló|ban ficánkol.'],
 ['A nyuszi beugrik az üreg|be.', 'A nyuszi az üreg|ben pihen.'],
 ['Puszedli besétál a ház|ba.', 'Puszedli a ház|ban olvas.'],
 ['A méhecske berepül a kaptár|ba.', 'A méhecske a kaptár|ban alszik.'],
 ['A mókus bemászik az odú|ba.', 'A mókus az odú|ban mogyorót rágcsál.'],
 ['A cinege berepül a fészek|be.', 'A cinege a fészek|ben üldögél.'],
 ['A ceruza a tolltartó belsejé|be csúszik.', 'A ceruza a tolltartó belsejé|ben lapul.'],
 ['A kiskacsa a vödör|be pottyan.', 'A kiskacsa a vödör|ben úszik.'],
 ['A cica beszalad a kert|be.', 'A cica a kert|ben játszik.'],
 ['A kockacukor a csészé|be hullik.', 'A kockacukor a csészé|ben olvad.'],
 ['A cseresznye az üveg|be pottyan.', 'A cseresznye az üveg|ben van.'],
 ['A kutyus a medencé|be ugrik.', 'A kutyus a medencé|ben pancsol.']
]
const groups=['ba','be'].map(end=>pairs.flatMap(([where],i)=>where.includes('|'+end)?[i]:[]))
const pools=[[],[]]
function nextPair(group,used){
 const pool=pools[group]
 if(!pool.length)pool.push(...mix(groups[group]))
 const i=pool.splice(pool.findIndex(id=>!used.has(id)),1)[0]
 used.add(i)
 return {i,first:Math.random()<.5}
}
function picture(d){
 if(q.i>=10){
 const row=(q.i-10)%3
 return `<span class="art" style="background-image:url(keppar-${q.i<13?'kert':'nyar'}.webp);background-size:202% 304%;background-position:${d?0:100}% ${row*50}%"></span>`
 }
 if(q.i<5){
 const [y,h]=[[6,248],[266,229],[506,248],[766,224],[1001,246]][q.i]
 return `<span class="art" style="background-image:url(keppar-hetkoznap.webp);background-size:230% ${125400/h}%;background-position:${d?6:94}% ${y*100/(1254-h)}%"></span>`
 }
 const top=q.i<7, row=top?q.i-5:q.i-7
 return `<span class="art" style="background-image:url(keppar-${top?'otthon':'erdo'}.webp);background-size:202% ${top?202:304}%;background-position:${d?0:100}% ${row*(top?100:50)}%"></span>`
}
function line(d){
 return pairs[q.i][d?0:1].replace(/(\S+)\|([a-z]+)/,'<span>$1<b>$2</b></span>')
}
function start(items=null,practice=false){
 if(items)round=items
 else{
 const used=new Set()
 round=Array.from({length:5},(_,k)=>nextPair((firstEnding+k)%2,used))
 firstEnding=1-firstEnding
 }
 pos=0;missed=new Set();review=practice
 $('collection').replaceChildren();document.querySelector('details').open=false
 draw()
}
let cells,order,selected,drag,links
const board=$('scene')
function draw(){
 q=round[pos];part=0;score(pos);selected=null;links=[null,null]
 order=[q.first,!q.first];cells=mix([true,false])
 for(const b of document.querySelectorAll('#actions button'))b.hidden=true
 $('msg').textContent=''
 $('say').textContent='Kösd össze a mondatokat a képekkel! Húzz vonalat, vagy koppints a párokra!'
 board.innerHTML='<svg id="wires" aria-hidden="true"></svg>'
 for(let i=0;i<4;i++){
 const b=document.createElement('button')
 b.className=i<2?'words':'pic'
 b.dataset.i=i
 b.style.gridArea=(i%2+1)+' / '+(i<2?1:2)
 b.innerHTML=(i<2?'<span>'+line(order[i])+'</span>':picture(cells[i-2]))+'<i></i>'
 if(i>=2)b.setAttribute('aria-label',(i-1)+'. kép, '+(cells[i-2]?'nyíllal':'nyíl nélkül'))
 board.append(b)
 }
 $('next').textContent='Ellenőrzés';$('next').onclick=check
 paint()
}
const nodes=()=>[...board.querySelectorAll('button')]
function paint(){
 const buttons=nodes(),done=part===2
 board.classList.toggle('solved',done)
 buttons.forEach((b,i)=>{
 const n=i<2?i:links.indexOf(i-2)
 b.style.setProperty('--ink',n===0?'#006892':n===1?'#933990':'#946327')
 b.classList.toggle('picked',i===selected)
 b.setAttribute('aria-pressed',String(i===selected))
 b.disabled=done
 })
 $('next').hidden=!done&&links.includes(null)
 wiresDraw()
}
function wiresDraw(point){
 const frame=board.getBoundingClientRect()
 const dot=i=>{const r=nodes()[i].querySelector('i').getBoundingClientRect();return [r.x+r.width/2-frame.x,r.y+r.height/2-frame.y]}
 function path(a,b,c){
 const m=(a[0]+b[0])/2
 return '<path d="M'+a+' C'+m+' '+a[1]+' '+m+' '+b[1]+' '+b+'" stroke="'+c+'" stroke-width="4" fill="none"/>'
 }
 $('wires').innerHTML=links.map((v,i)=>v===null?'':path(dot(i),dot(v+2),i?'#933990':'#006892')).join('')+(point?path(dot(drag.i),[point.clientX-frame.x,point.clientY-frame.y],'#ad6617'):'')
}
new ResizeObserver(()=>{if($('wires'))wiresDraw()}).observe(board)
function connect(a,b){
 if(a>=2)[a,b]=[b,a]
 const old=links.indexOf(b-2)
 if(old!==-1)links[old]=null
 links[a]=b-2;selected=null;$('msg').textContent='';paint()
}
function tap(i){
 if(selected===i){selected=null;const n=i<2?i:links.indexOf(i-2);if(n>=0)links[n]=null}
 else if(selected!==null&&(selected<2)!==(i<2))return connect(selected,i)
 else selected=i
 paint()
}
board.onclick=e=>{const b=e.target.closest('button');if(b&&e.detail===0&&part!==2)tap(+b.dataset.i)}
board.onpointerdown=e=>{
 const b=e.target.closest('button')
 if(!b||part===2||!e.isPrimary||e.button!==0)return
 drag={i:+b.dataset.i,id:e.pointerId}
 b.setPointerCapture(e.pointerId)
}
board.onpointermove=e=>{if(drag?.id===e.pointerId)wiresDraw(e)}
board.onpointerup=board.onpointercancel=e=>{
 if(drag?.id!==e.pointerId)return
 const i=drag.i;drag=null
 const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('#scene button')
 if(!b||e.type==='pointercancel')return paint()
 const j=+b.dataset.i
 if((i<2)!==(j<2))connect(i,j)
 else tap(j)
}
function check(){
 if(links.some((v,i)=>cells[v]!==order[i])){
 links=[null,null];selected=null;paint();missed.add(q);jel.sound(false)
 $('msg').textContent='A nyíl mutatja, mi hová kerül. Próbáld újra!'
 return
 }
 jel.sound(true);part=2;score(pos+1);selected=null;paint()
 $('collection').insertAdjacentHTML('beforeend','<tr><td>'+line(false)+'</td><td>'+line(true)+'</td></tr>')
 $('msg').textContent='✓ Mindkét összekötés helyes!'
 $('say').innerHTML='Hol? &nbsp; -ban, -ben<br>Hová? &nbsp; -ba, -be'
 $('next').textContent=pos+1<round.length?'Következő képpár →':'Megnézem a jutalmam'
 $('next').onclick=()=>{
 if(++pos<round.length){draw();return}
 $('next').hidden=true;$('more').hidden=$('repeat').hidden=false
 $('retry').hidden=!missed.size;$('retry').textContent='Gyakorlom még ('+missed.size+')'
 window.tanodaBefejezes?.();unnep('A képpárok mestere','Samu örül, hogy segítettél!',round.length+' képpárt megfejtettél.')
 }
}
$('retry').onclick=()=>start([...missed],true)
$('more').onclick=()=>start()
$('repeat').onclick=()=>start(round,review)

start()
