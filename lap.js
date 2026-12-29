const $=s=>document.querySelector(s), deck=$('#deck'),line=$('#line'),felt=$('#felt'),say=$('#say')
manoKep($('#zizi'),3)
const bank=[
['tó maci alma','sün ház rigó','fű csiga nyár','dió pad mese','hold pók ruha','cipő rét kutya','hajó szél mag','kép rózsa vaj','körte fül busz','fal béka nap'],
['pitypang gereblye palota','harkály csónak terítő','juhász boríték málna','vitorla szamóca kulacs','hajnal tekercs szitakötő','farmer hegedű barack','sirály talicska uborka','gyertya koszorú cserép','mogyoró levegő kémény','torony gombóc fenyőfa'],
['kalap kapu kanál kakas','halak falak falat alatt','kör körte köd könyv','répa rét régi rés','sál tál váll áll','pad vad had hat','híd híg hír híres','szél szék szép szín','láda láma lámpa lány','toll tál tél tó']]
const levels=[...document.querySelectorAll('.levels button')],decks=[[],[],[]]
let level=0,n,score,words,order,placed,phase,version=0,drag
const wait=ms=>new Promise(r=>setTimeout(r,ms))
function mix(a){
 a=[...a]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function stage(s,msg){
 phase=s;say.textContent=msg
 $('#intro').classList.toggle('magic',s==='mix')
 $('#home').hidden=s!=='home';$('#play').hidden=$('#tally').hidden=s==='home'
 $('#check').hidden=$('#replay').hidden=s!=='solve'
 $('#next').hidden=s!=='done';line.hidden=!['solve','done'].includes(s)
 $('#tally').textContent=Math.min(5,score+(s==='done'?0:1))+'. feladat　'+'⭐'.repeat(score)+'☆'.repeat(5-score)
}
function fit(){
 const cell=deck.firstChild
 if(!cell)return
 const size=Math.max(14,Math.min(30,(cell.clientWidth-10)/Math.max(...words.map(w=>{const ctx=document.createElement('canvas').getContext('2d');ctx.font='bold 100px system-ui';return ctx.measureText(w).width/100}))))
 felt.style.setProperty('--size',size+'px')
}
new ResizeObserver(fit).observe(deck)
function show(){
 felt.style.setProperty('--n',words.length)
 deck.innerHTML=order.map(i=>'<button disabled data-id="'+i+'"><span class="face word">'+words[i]+'</span><span class="back"></span></button>').join('')
 fit()
}
function home(l){
 version++;level=l;n=l===2?4:3;score=0
 $('#timer').style.visibility='hidden'
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 words=[['róka','kapu','mese'],['pillangó','gesztenye','ceruza'],['kalács','kabát','karó','kártya']][l]
 order=words.map((_,i)=>i);show()
 stage('home','Jegyezd meg a szavak sorrendjét! Megkeverem a lapokat. Vissza tudod tenni őket az eredeti helyükre?')
}
function round(){
 score=0
 if(decks[level].length<5)decks[level]=mix(bank[level])
 prepare()
}
function prepare(){words=mix(decks[level].pop().split(' '));run()}
async function run(){
 const id=++version,ms=parseInt($('#secs').value)*1000
 placed=Array(n).fill(null);order=words.map((_,i)=>i)
 stage('read','Olvasd el a szavakat balról jobbra! Jegyezd meg a sorrendet!')
 show();scrollTo(0,0)
 const bar=$('#timer');bar.style.visibility='visible'
 bar.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:ms})
 await wait(ms);if(id!==version)return
 bar.style.visibility='hidden';stage('mix','Most megkeverem a lapokat…')
 const cards=[...deck.children]
 cards.forEach(b=>b.classList.add('down'))
 await wait(380);if(id!==version)return
 let last=''
 for(let k=0;k<3+level*2;k++){
 const pair=mix(Array.from({length:n},(_,i)=>i)).slice(0,2).sort()
 if(pair.join()==last){pair[1]=(pair[1]+1)%n;if(pair[1]===pair[0])pair[1]=(pair[1]+1)%n}
 last=pair.join()
 const [a,b]=pair
 const animations=[a,b].map((pos,j)=>{
 const card=cards[order[pos]],dest=cards[order[j?a:b]],dx=dest.offsetLeft-card.offsetLeft
 card.style.zIndex=j?'2':'3'
 return card.animate(['translate(0,0)','translate('+dx/2+'px,'+(j?29:-29)+'%) scale('+(j?.88:1.1)+')','translate('+dx+'px,0)'].map(t=>({transform:t+' rotateY(180deg)'})),{duration:[650,480,365][level],easing:'ease-in-out'}).finished
 })
 await Promise.all(animations);if(id!==version)return
 ;[order[a],order[b]]=[order[b],order[a]]
 order.forEach(i=>{cards[i].style.zIndex='';deck.append(cards[i])})
 }
 await wait(170);if(id!==version)return
 cards.forEach(b=>b.classList.remove('down'))
 await wait(350);if(id!==version)return
 stage('solve','Húzd a lapokat a helyükre, vagy koppints rájuk az eredeti sorrendben!')
 cards.forEach((b,i)=>{b.disabled=false;b.onclick=()=>put(i,placed.indexOf(null));b.onpointerdown=e=>begin(e,b,i)})
 draw()
}
function draw(){
 line.replaceChildren()
 placed.forEach((v,i)=>{
 const b=document.createElement('button')
 b.textContent=v===null?i+1+'.':words[v];b.disabled=phase!=='solve'
 if(v!==null)b.className='filled word'
 b.onclick=()=>{placed[i]=null;draw()}
 line.append(b)
 })
 for(const b of deck.children)b.classList.toggle('used',placed.includes(+b.dataset.id))
 $('#check').disabled=placed.includes(null)
}
function put(i,j){
 if(phase!=='solve'||j<0||placed.includes(i))return
 placed[j]=i;draw()
 say.textContent=placed.includes(null)?'Koppints a már lerakott szóra, ha visszavennéd!':'Ellenőrizd a sorrendet!'
}
function begin(e,b,i){
 if(e.button||drag)return
 const id=version
 b.setPointerCapture(e.pointerId)
 let ghost
 drag=b
 const hit=f=>document.elementFromPoint(f.clientX,f.clientY)?.closest('#line button')
 b.onpointermove=f=>{
 if(!ghost&&Math.hypot(f.clientX-e.clientX,f.clientY-e.clientY)>6){
 ghost=b.cloneNode(true);ghost.className='ghost';ghost.style.cssText='width:'+b.offsetWidth+'px;height:'+b.offsetHeight+'px;--size:'+felt.style.getPropertyValue('--size');document.body.append(ghost)
 }
 if(ghost){ghost.style.left=f.clientX+'px';ghost.style.top=f.clientY+'px';for(const el of line.children)el.classList.toggle('over',el===hit(f))}
 }
 b.onpointerup=b.onpointercancel=f=>{
 b.onpointermove=null;drag=null
 if(!ghost)return
 ghost.remove();const j=[...line.children].indexOf(hit(f))
 const click=b.onclick;b.onclick=null;setTimeout(()=>b.onclick=click,80)
 if(version===id&&f.type==='pointerup'&&j>=0)put(i,j)
 else draw()
 }
}
$('#check').onclick=()=>{
 if(phase!=='solve')return
 if(!placed.every((v,i)=>v===i)){
 placed.fill(null);draw();say.textContent='Most más volt a sorrend. Próbáld újra, vagy nézd meg még egyszer!';return
 }
 score++;stage('done','Ügyes vagy! Minden lap a helyére került.');draw()
 $('#next').textContent=score===5?'Új kör más szavakkal':'Következő feladvány'
 if(score===5)unnep('A varázskártyák mestere','Misi minden kártyáját sorba rendezted!','Öt csillagot gyűjtöttél!')
}
$('#menu').onclick=()=>home(level)
$('#next').onclick=()=>score===5?round():prepare()
$('#replay').onclick=run;$('#go').onclick=round
levels.forEach((b,i)=>b.onclick=()=>home(i));home(Number(location.hash.match(/^#szint=([123])$/)?.[1]||1)-1)
