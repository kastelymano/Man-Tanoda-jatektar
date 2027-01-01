const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
async function kick(){
 const player=$('beni')
 player.className='wind'
 await new Promise(resolve=>setTimeout(resolve,240))
 player.className='hit'
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
 setTimeout(()=>player.className='lift',90)
 setTimeout(()=>player.className='hit',295)
 setTimeout(()=>player.className='',405)
}
const goals=[...document.querySelectorAll('#goals button')]
const pairs=[
['Beni a kert|ben futkározik.','Beni befut a kert|be.'],
['A labda a kapu|ban van.','A labda a kapu|ba gurul.'],
['Samu az öltöző|ben vár.','Samu belép az öltöző|be.'],
['A cipő a táská|ban lapul.','A cipő a táská|ba kerül.'],
['A kutya a fű|ben ugrál.','A kutya a fű|be ugrik.'],
['A cica a kosár|ban alszik.','A cica a kosár|ba bújik.'],
['Lili a víz|ben úszik.','Lili a víz|be ugrik.'],
['Pille a bolt|ban nézelődik.','Pille a bolt|ba siet.'],
['A hal a tó|ban úszik.','A hal beúszik a tó|ba.'],
['Zizi az erdő|ben sétál.','Zizi az erdő|be indul.'],
['A nyúl az üreg|ben pihen.','A nyúl az üreg|be szalad.'],
['A kulcs a zseb|ben lapul.','A kulcs a zseb|be kerül.'],
['A mókus az odú|ban lakik.','A mókus az odú|ba ugrik.'],
['Beni a ház|ban játszik.','Beni beszalad a ház|ba.'],
['A labda a háló|ban van.','A labda a háló|ba repül.'],
['A méh a kert|ben repked.','A méh berepül a kert|be.'],
['Samu a park|ban kocog.','Samu bekocog a park|ba.'],
['A vonat az alagút|ban robog.','A vonat az alagút|ba ér.'],
['Csiling a pékség|ben áll.','Csiling belép a pékség|be.'],
['A kisfiú a medencé|ben úszik.','A kisfiú a medencé|be csobban.']
]
function shuffle(a){
 for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
let n=-1,round,pos,busy,context
function start(fresh){
 if(fresh)n=(n+1)%4
 const questions=shuffle([0,1,1,0,Math.round(Math.random())])
 if(fresh)round=shuffle(pairs.slice(n*5,n*5+5)).map((pair,i)=>({pair,ask:questions[i],left:Math.round(Math.random())}))
 pos=0;$('end').hidden=true;draw()
}
function score(k){$('score').textContent=(n+1)+'. kör　'+k+'/5 gól　'+'⭐'.repeat(k)+'☆'.repeat(5-k)}
function draw(){
 busy=false;score(pos)
 $('msg').textContent='';$('next').hidden=$('goal').hidden=true
 const {pair,ask,left}=round[pos]
 $('ball').querySelector('strong').textContent=ask?'HOVÁ?':'HOL?'
 goals.forEach((g,i)=>{g.className='';g.disabled=false;g.firstChild.textContent=pair[i^left].replace('|','')})
}
function cheer(){
 if(!context||$('hangkapcsolo').getAttribute('aria-pressed')!=='true')return
 const sr=context.sampleRate,buf=context.createBuffer(1,sr,sr),a=buf.getChannelData(0)
 for(let j=0;j<125;j++){
 const t=Math.floor(Math.random()*sr*.92)
 for(let k=0;k<sr*.06;k++)a[t+k]+=(Math.random()-.5)*.11*Math.exp(-k/(sr*.009))*(1-t/sr)
 }
 const source=context.createBufferSource();source.buffer=buf;source.connect(context.destination);source.start()
}
async function shoot(i){
 if(busy)return
 busy=true;goals.forEach(g=>g.disabled=true)
 try{if(window.AudioContext&&$('hangkapcsolo').getAttribute('aria-pressed')==='true'){context??=new AudioContext();context.resume()}}catch{}
 const {pair,left,ask}=round[pos],ok=(i^left)===ask
 const b=$('ball'),g=goals[i],r=b.getBoundingClientRect(),t=g.getBoundingClientRect()
 const x=t.left+t.width/2-r.left-r.width/2,y=t.bottom-t.height*.28-r.top-r.height/2
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const anim=(el,frames,ms,fill='none')=>el.animate(frames,{duration:reduce?1:ms,fill})
 if(!reduce)await kick()
 const path=Array.from({length:31},(_,j)=>{
 const f=j/30
 return {transform:'translate('+x*f+'px,'+(y*f-4*f*(1-f)*r.height*.9)+'px) scale('+(1-.6*f)+') rotate('+(i?1:-1)*360*f+'deg)'}
 })
 const shot=anim(b,path,620,'forwards');await shot.finished
 jel.sound(ok)
 if(!ok){
 shot.reverse();await shot.finished;shot.cancel()
 $('msg').textContent='Visszapattant! Olvasd el újra a labda kérdését, és próbáld meg még egyszer!'
 goals.forEach(g=>g.disabled=false);busy=false;return
 }
 cheer();$('goal').hidden=false;score(pos+1);g.className='win'
 await anim(g,[{transform:'none'},{transform:'scale(.91)'},{transform:'scale(1.04)'},{transform:'none'}],380).finished
 shot.cancel()
 g.firstChild.innerHTML=pair[ask].replace(/\|(ban|ben|ba|be)/,'<b>$1</b>')
 $('msg').innerHTML=(ask?'Hová? ':'Hol? ')+g.firstChild.innerHTML
 $('next').textContent=pos===4?'Megnézem a jutalmam':'Következő lövés →'
 $('next').hidden=false
}
goals.forEach((g,i)=>g.onclick=()=>shoot(i))
$('next').onclick=()=>{
 if(++pos<5)return draw()
 $('next').hidden=true;$('end').hidden=false
 window.tanodaBefejezes?.();unnep('A góllövés mestere','Szép játék volt!','Öt gólt rúgtál Benivel!')
}
$('more').onclick=()=>start(true)
$('again').onclick=()=>start(false)
start(true)
