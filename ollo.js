const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
manoKep($('samu'),1)
// A szóhatárokat a szóközök jelölik. Csak teljes feladványokat keverünk. Második osztályban itt igekötős igéket nem használunk.
const bank=[
['alma cipő nyuszi','béka kifli róka','zokni felhő kacsa','daru sapka körte','maci zene pohár','kutya répa zokni','ceruza lepke dió','szilva kalap egér','mese citrom béka'],
['pillangó ceruza brokkoli ablak','gesztenye papagáj telefon uborka','elefánt hegedű paradicsom kalap','galagonya kanapé őzike citrom','krokodil palacsinta függöny madár','tulipán mókus zongora kerítés','cseresznye kabát zsiráf furulya','kenguru ibolya trombita szalvéta','pitypang korona teknős létra'],
['Samu rajzol, és Lili fest.','Dió nevet, mert csiklandozzák.','Fújt a szél, de sütött a nap.','Misi intett, amikor Beni a kapuhoz ért.','A cica alszik, a kutya pedig játszik.','Pille szólt, hogy kész a vacsora.','Ha jó az idő, sétálni megyünk.','Csiling énekelt, míg Zizi táncolt.','Puszedli álmos volt, ezért nagyot ásított.']
]
const levels=[...document.querySelectorAll('.levels button')]
const paper=$('paper'),scrollBox=$('scroll'),bags=[[],[],[]]
let level,round,pos,units,keys,cuts,historyCuts,done,audio
function deal(l){
 if(!bags[l].length){
  bags[l]=bank[l].slice()
  for(let i=bags[l].length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bags[l][i],bags[l][j]]=[bags[l][j],bags[l][i]]}
 }
 return bags[l].splice(0,3)
}
function start(l){
 level=l;levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 round=deal(l);pos=0;show()
}
function show(){
 done=false;cuts=new Set();historyCuts=[];keys=new Set();units=[]
 const words=round[pos].split(' ')
 words.forEach((word,i)=>{
  if(i)keys.add(units.length)
  units.push(...word.match(/\p{L}[,.!?]?/gu))
 })
 $('prompt').textContent=level===2?'Hol kell szóköz a mondatban? Koppints a szavak határára!':'Vágd a szalagot '+(level?'négy':'három')+' szóra! Koppints két betű közé.'
 $('next').hidden=$('again').hidden=$('more').hidden=true
 $('undo').hidden=$('check').hidden=scrollBox.hidden=false
 $('pieces').replaceChildren();$('msg').textContent=''
 paper.replaceChildren()
 units.forEach(c=>{const s=document.createElement('span');s.textContent=c;paper.append(s)})
 for(let i=1;i<units.length;i++){
  const b=document.createElement('button')
  b.setAttribute('aria-label',i+'. vágási hely, '+units[i-1]+' és '+units[i]+' között')
  b.onclick=()=>toggle(i)
  paper.append(b)
 }
 paper.insertAdjacentHTML('beforeend','<svg viewBox="0 0 54 68" aria-hidden="true"><use href="#blade"/><g transform="translate(54) scale(-1 1)"><use href="#blade"/></g><circle cx="27" cy="33" r="4" fill="#ffdb6a" stroke="#683c23" stroke-width="2"/></svg>')
 scrollBox.scrollLeft=0;paint()
}
function arrows(){
 $('move').hidden=done||scrollBox.scrollWidth<=scrollBox.clientWidth+1
 $('left').disabled=scrollBox.scrollLeft<1
 $('right').disabled=scrollBox.scrollLeft+scrollBox.clientWidth>=scrollBox.scrollWidth-1
}
function layout(){
 if(done)return
 const spans=paper.querySelectorAll('span')
 paper.querySelectorAll('button').forEach((b,i)=>b.style.left=(spans[i].offsetLeft+spans[i].offsetWidth+spans[i+1].offsetLeft)/2+'px')
 arrows()
}
function paint(){
 $('score').textContent=(pos+1)+'. szalag　'+'⭐'.repeat(pos+Number(done))+'☆'.repeat(3-pos-Number(done))
 $('undo').disabled=!historyCuts.length
 $('read').textContent=units.map((c,i)=>(cuts.has(i)?' ':'')+c).join('')
 if(done)return
 paper.querySelectorAll('span').forEach((s,i)=>s.classList.toggle('split',cuts.has(i+1)))
 paper.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',cuts.has(i+1)))
 layout()
 const scissors=paper.querySelector('svg')
 scissors.style.left=historyCuts.length?paper.querySelectorAll('button')[historyCuts.at(-1)-1].style.left:'14px'
}
function snip(){
 if($('hangkapcsolo').getAttribute('aria-pressed')!=='true'||!window.AudioContext)return
 audio??=new AudioContext();audio.resume()
 const buffer=audio.createBuffer(1,Math.floor(audio.sampleRate*.12),audio.sampleRate)
 const samples=buffer.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=(Math.random()-.5)*.24*(1-i/samples.length)
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter()
 src.buffer=buffer;filter.type='highpass';filter.frequency.value=3100
 src.connect(filter).connect(audio.destination);src.start()
}
function toggle(i,undo=false){
 if(done)return
 if(!undo)historyCuts.push(i)
 const adding=!cuts.delete(i)
 if(adding)cuts.add(i)
 $('msg').textContent='';paint()
 const el=paper.querySelector('svg')
 el.style.left=paper.querySelectorAll('button')[i-1].style.left
 el.classList.remove('snip')
 if(undo)paper.querySelectorAll('button')[i-1].scrollIntoView({block:'nearest',inline:'center'})
 if(adding){void el.getBoundingClientRect();el.classList.add('snip');snip()}
}
$('undo').onclick=()=>{if(historyCuts.length)toggle(historyCuts.pop(),true)}
scrollBox.onscroll=arrows
new ResizeObserver(layout).observe(scrollBox)
for(const [id,d] of [['left',-1],['right',1]])$(id).onclick=()=>scrollBox.scrollBy({left:d*scrollBox.clientWidth*.7,behavior:'smooth'})
$('check').onclick=()=>{
 const bad=[...cuts].filter(i=>!keys.has(i))
 done=!bad.length&&cuts.size===keys.size
 jel.sound(done)
 if(!done){
  $('msg').textContent=bad.length?'Az egyik vágás egy szó belsejében van. Koppints újra a hibás vágásra!':'Még van két szó egymás mellett szóköz nélkül. Hol kell vágni?'
  return
 }
 paint();scrollBox.hidden=$('move').hidden=$('check').hidden=$('undo').hidden=true
 for(const word of round[pos].split(' ')){
  const s=document.createElement('span');s.textContent=word;$('pieces').append(s)
 }
 $('msg').textContent='Ügyes vagy! Minden szó a helyén van.'
 $('next').hidden=false;$('next').textContent=pos===2?'Megnézem a jutalmam':'Következő szalag'
}
$('next').onclick=()=>{
 if(pos<2){pos++;show();return}
 $('next').hidden=true;$('again').hidden=$('more').hidden=false
 unnep('A varázsolló mestere','Samu örül, hogy ilyen ügyesen vágtál!', '⭐ 3 / 3')
}
$('again').onclick=()=>{pos=0;show()}
$('more').onclick=()=>start(level)
levels.forEach((b,i)=>b.onclick=()=>{if(level!==i)start(i)})
start(0)
