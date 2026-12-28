const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
const bank=[
 [
  "vasút mozdony sín alagút",
  "busz komp autó vonat",
  "kutya egér macska róka",
  "cipő kalap zokni nadrág",
  "béka hangya nyúl süni",
  "füzet könyv radír olló",
  "lepke gólya pók tyúk",
  "erdő tó patak hegy",
  "dob furulya gitár zongora"
 ],
 [
  "kakas kacsa kecske rák rigó",
  "ajtó asztal ablak bolt baba",
  "csengő csésze csónak cica ceruza",
  "táska tinta tükör labda lufi",
  "matrica mese mókus darumadár delfin",
  "híd homok ház vödör villám",
  "sátor sárga sapka szél szoba",
  "pohár palack párna bögre batyu",
  "zebra zene zongorista zsák zseb"
 ],
 [
  "karom karika karó kapu kanál kastély",
  "fal falka falu fazék fa fakanál",
  "malom mama madár majom mackó malac",
  "kerek kerék keret kert keres kerítés",
  "toll tollas tolltartó tollhegy torna torony",
  "csiga csikó csillag csipke csibe csizma",
  "barka barna barát barlang barkács bárány",
  "haj hajó hajnal hajpánt hajt hajós",
  "szál száll szalag szalma szalvéta szappan"
 ]
]
const colors=['#dd7952','#56af98','#edad43','#7faadb','#b994cc','#afd071']
const levels=[...document.querySelectorAll('.levels button')]
const alpha='a á b c cs d dz dzs e é f g gy h i í j k l ly m n ny o ó ö ő p q r s sz t ty u ú ü ű v w x y z zs'
$('abc').textContent=alpha
const letters=s=>s.match(/dzs|cs|dz|gy|ly|ny|sz|ty|zs|./gu)
const rank=c=>'a b c cs d dz dzs e f g gy h i j k l ly m n ny o ö p q r s sz t ty u ü v w x y z zs'.split(' ').indexOf('áéíóőúű'.includes(c)?'aeioöuü'['áéíóőúű'.indexOf(c)]:c)
function difference(a,b){
 const x=letters(a),y=letters(b)
 let accent
 for(let i=0;i<Math.min(x.length,y.length);i++){
  if(rank(x[i])!==rank(y[i]))return [rank(x[i])-rank(y[i]),x[i],y[i]]
  if(x[i]!==y[i]&&!accent)accent=[alpha.split(' ').indexOf(x[i])-alpha.split(' ').indexOf(y[i]),x[i],y[i]]
 }
 return x.length!==y.length?[x.length-y.length]:accent||[0]
}
function shuffle(a){
 for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
let paints,level,round,stage,words,joined,drag,locked,timer
const decks=[[],[],[]]
function select(i){level=i;levels.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
levels.forEach((b,i)=>b.onclick=()=>select(i));select({'#szint=2':1,'#szint=3':2}[location.hash]||0)
function screen(name){
 for(const id of ['home','game','end'])$(id).hidden=id!==name
 $('back').hidden=name==='home'
 document.querySelector('main').classList.toggle('play',name==='game')
}
function start(replay=false){
 if(!replay){
  if(!decks[level].length)decks[level]=shuffle([...bank[level]])
  round=decks[level].splice(0,3)
 }
 stage=0;screen('game');load()
}
function load(){
 $('sky').classList.remove('running');$('cars').replaceChildren()
 locked=false;joined=[]
 paints=shuffle([...colors]);words=round[stage].split(' ')
 do{shuffle(words)}while(!wrong())
 $('track').scrollLeft=0
 $('progress').textContent=(stage+1)+'. állomás · '+'⭐'.repeat(stage)+'☆'.repeat(3-stage)
 $('note').textContent=''
 draw()
}
function wrong(){return words.findIndex((w,i)=>i>0&&difference(words[i-1],w)[0]>0)+1}
function car(w,active){
 const b=document.createElement(active?'button':'div')
 b.className='wagon'
 b.style.setProperty('--paint',paints[round[stage].split(' ').indexOf(w)])
 b.innerHTML='<span>'+w+'</span>'
 if(!active)return b
 b.onclick=()=>connect(w)
 b.onpointerdown=e=>{
  if(locked||drag||e.button!==0)return
  b.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,b,w}
 }
 return b
}
function draw(){
 $('yard').replaceChildren(...words.map(w=>car(w,true)))
 $('cars').replaceChildren(...joined.map(w=>car(w,false)))
 if(words.length){
  const plus=document.createElement('span')
  plus.id='plus';plus.textContent='+';plus.setAttribute('aria-label','Ide húzd a következő vagont!')
  $('cars').append(plus)
  $('track').scrollLeft=$('track').scrollWidth
 }
}
function connect(w){
 if(locked||!words.includes(w))return
 const first=[...words].sort((a,b)=>difference(a,b)[0])[0]
 if(first!==w){
  const [,x,y]=difference(w,first)
  $('note').textContent=x?'Van még egy szó, amelyik előbb jön. Figyeld meg ezeket a betűket! '+y+' és '+x+'.':'Keresd a rövidebb szót, amelyikkel ez a szó kezdődik!'
  return
 }
 joined.push(w);words.splice(words.indexOf(w),1)
 $('note').textContent=''
 draw()
 if(!words.length)depart()
}
function inside(e){
 const r=$('sky').getBoundingClientRect()
 return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
}
document.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.g&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return
 if(!drag.g){
  drag.g=drag.b.cloneNode(true);drag.g.classList.add('ghost')
  drag.g.style.width=drag.b.offsetWidth+'px';document.body.append(drag.g)
  $('track').scrollLeft=$('track').scrollWidth
 }
 drag.g.style.left=e.clientX-drag.b.offsetWidth/2+'px';drag.g.style.top=e.clientY-32+'px'
 $('sky').classList.toggle('over',inside(e))
}
function release(e){
 if(!drag||e.pointerId!==drag.id)return
 const {g,w,b}=drag;drag=null
 if(g){
  g.remove();$('sky').classList.remove('over')
  b.onclick=null
  if(e.type==='pointerup'&&inside(e))connect(w)
  if(b.isConnected)b.replaceWith(car(w,true))
 }
}
document.onpointerup=document.onpointercancel=release
function whistle(){
 if($('hangkapcsolo').getAttribute('aria-pressed')!=='true'||!window.AudioContext)return
 const a=new AudioContext(),t=a.currentTime
 for(const f of [655,830]){
  const o=a.createOscillator(),v=a.createGain()
  o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*1.07,t+.13)
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.055,t+.06);v.gain.linearRampToValueAtTime(0,t+.65)
  o.connect(v).connect(a.destination);o.start();o.stop(t+.7)
 }
 setTimeout(()=>a.close(),900)
}
function depart(){
 locked=true
 $('progress').textContent='⭐'.repeat(stage+1)+'☆'.repeat(2-stage)
 $('note').textContent='Ügyes vagy! Indul a vonat!'
 $('track').scrollLeft=0
 $('sky').classList.add('running');$('sky').scrollIntoView({block:'nearest'})
 timer=setTimeout(()=>{
  if(++stage<3)load()
  else{window.tanodaBefejezes?.();screen('end');$('cars').replaceChildren();$('sky').classList.remove('running');unnep('A betűrend mestere','Mindhárom vonatot útnak indítottad!','⭐ ⭐ ⭐')}
 },2600)
 whistle()
}
$('start').onclick=$('new').onclick=()=>start()
$('again').onclick=()=>start(true)
$('back').onclick=()=>{clearTimeout(timer);$('cars').replaceChildren();$('sky').classList.remove('running');screen('home')}
