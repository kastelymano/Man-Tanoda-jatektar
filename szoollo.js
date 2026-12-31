const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
manoKep($('samu'),1)
document.querySelector('nav a').href='index.html#szoto'
const bank=[
'ház|ban kert|be pad|on fal|ra kép|en bolt|ba tó|ból busz|on kút|nál fül|be vár|ból erdő|ben hajó|ra sál|ban nap|hoz'.split(' '),
'ablak|ból asztal|ról kalap|ban kabát|ra kosár|ból könyv|ben vonat|on virág|ot cipő|vel füzet|et pohár|ban szobor|hoz leves|nek torony|ból szőlő|vel'.split(' '),
'kert|től vonat|tal ház|hoz kéz|ben ablak|ból pad|ra szín|nel kép|ről kenyér|ből méz|zel virág|nak füzet|től könyv|ben kalap|ra doboz|zal'.split(' ')
]
const sentences=[
'A ___ egy keskeny út vezet a patakig.',
'A manók ___ utaznak a hegyekbe.',
'A kis ___ kanyargós ösvény vezet.',
'A kis ___ egy szem mogyoró lapul.',
'Csiling az ___ figyeli a madarakat.',
'Puszedli a ___ teszi a kosarat.',
'Csiling három ___ festette ki a lepkét.',
'A ___ egy kiscica néz rám.',
'Pille két szeletet vág a ___.',
'Pille ___ édesíti a teát.',
'Minden ___ szüksége van vízre.',
'A ceruza a ___ balra fekszik.',
'Samu egy ___ olvas a sünökről.',
'Dió egy tollat tűz a ___.',
'A cica egy üres ___ játszik.'
]
const examples=Object.fromEntries(bank[2].map((w,i)=>[w,sentences[i]]))
const levels=[...document.querySelectorAll('.levels button')]
const paper=$('paper'),scrollBox=$('scroll'),bags=[[],[],[]]
let level,round,pos,units,keys,cuts,historyCuts,done,audio
function deal(l){
 if(!bags[l].length){
  bags[l]=bank[l].slice()
  for(let i=bags[l].length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bags[l][i],bags[l][j]]=[bags[l][j],bags[l][i]]}
 }
 return bags[l].splice(0,5)
}
function start(l){
 level=l;levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 round=deal(l);pos=0;show()
}
function show(){
 done=false;cuts=new Set();historyCuts=[];keys=new Set();units=[]
 if(!pos){$('found').textContent='Itt gyűlnek majd a megfejtett szavak.';document.querySelector('details').open=false}
 const [root,suffix]=round[pos].split('|')
 units=Array.from(root+suffix);keys.add(root.length)
 $('sentence').hidden=level!==2
 if(level===2)$('sentence').innerHTML=examples[round[pos]].replace('___','<strong>'+root+suffix+'</strong>')
 $('prompt').textContent='Hol ér véget a szótő? Koppints két betű közé, majd ellenőrizd a vágást!'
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
 $('score').textContent=(pos+1)+'. szó　'+'⭐'.repeat(pos+Number(done))+'☆'.repeat(5-pos-Number(done))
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
 if(!undo)historyCuts=cuts.has(i)?[]:[i]
 const adding=!undo&&!cuts.has(i);cuts.clear()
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
  $('msg').textContent=bad.length?'Keresd meg az eredeti szót! Próbáld újra!':'Először jelöld meg a vágás helyét!'
  cuts.clear();historyCuts=[];paint();return
 }
 paint();scrollBox.hidden=$('move').hidden=$('check').hidden=$('undo').hidden=true
 const [root,suffix]=round[pos].split('|')
 const base=({zal:'val',zel:'vel',tal:'val',nel:'vel'})[suffix]||suffix
 $('pieces').innerHTML='<div><span>'+root+'</span>Szótő</div><div><span>-'+base+'</span>Toldalék</div>'
 $('read').textContent=base===suffix?root+suffix:root+' + -'+base+' → '+root+suffix
 if(!pos)$('found').replaceChildren()
 $('found').insertAdjacentHTML('beforeend','<p>'+root+'<b>'+suffix+'</b> = '+root+' + -'+base+'</p>')
 $('msg').textContent=base===suffix?'Ügyes vagy! Pontosan a határon vágtál!':'A toldalék v-je a szótő utolsó hangjához hasonul. Így írjuk: '+root+suffix+'.'
 $('next').hidden=false;$('next').textContent=pos===4?'Megnézem a jutalmam':'Következő szó →'
}
$('next').onclick=()=>{
 if(pos<4){pos++;show();return}
 $('next').hidden=true;$('again').hidden=$('more').hidden=false
 window.tanodaBefejezes?.()
 unnep('A szóolló mestere','Mind az öt szóban megtaláltad a szótövet!', '⭐ 5 / 5')
}
$('again').onclick=()=>{pos=0;show()}
$('more').onclick=()=>start(level)
levels.forEach((b,i)=>b.onclick=()=>{if(level!==i)start(i)})
start(({'#szint=2':1,'#szint=3':2})[location.hash]||0)
