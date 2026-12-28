const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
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
manoKep($('dio'),5)
const intro=$('say').textContent
// A sor első szava kerül a kosárra.
const banks=[
 [
  "bagoly kulcs lábnyom nagyító tollpihe",
  "üveg doboz medál gyöngy robot",
  "sárkány király palota varázsló tündér",
  "vár bástya lándzsa sisak pajzs",
  "fodrász orvos tanító zenész pék",
  "páva galamb fecske harkály kakukk",
  "rét ösvény forrás szikla bokor",
  "bábu kocka malacpersely dominó sakk",
  "síp hegedű cselló kürt trombita"
 ],
 [
  "ág ágy ajándék akác arany autóbusz",
  "bajusz béke bogár bukfenc bölcső búvár",
  "család csat csészealj csőr csúcs csukló",
  "fül farkas fonal fiók feladat függöny",
  "kulcslyuk kémény kefe kabát kutató kincs",
  "mosoly minta manó medve móka műhely",
  "papucs pecsét pocak piros pötty puttony",
  "rózsaág ruhatár ravasz rétisas ribizli rakéta",
  "tábla tűz titok tócsa tér teniszütő"
 ],
 [
  "nyom nyomda nyomozó nyomtató nyomtat nyomoz nyomolvasó",
  "kaland kalapács kalitka kalóz karate karaván katonás",
  "mesehős mesél mesekönyv mesebeli mesemondó mesevilág mesés",
  "szem szemüveg szempilla szemöldök szemgolyó szemetes szemben",
  "repül repülő repülőtér repülés repülőgép repedés rekesz",
  "fény fényes fénykép fényképező fényjel fénycsík fénysugár",
  "víz víziló vízimalom vízesés vízcsepp vízpart vízcsap",
  "kő kőfal kőhíd kőműves kőzet kőpor kőkút",
  "erdész erdei erdőszél erdőtűz erdőrész ernyő erős"
 ]
]
const pools=[[],[],[]]
let level,round,stage,order
function select(i){level=i;levels.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
levels.forEach((b,i)=>b.onclick=()=>select(i));select({'#szint=2':1,'#szint=3':2}[location.hash]||0)
function screen(name){
 for(const id of ['home','game','end'])$(id).hidden=id!==name
 $('back').hidden=name==='home'
}
const sorted=s=>s.split(' ').sort((a,b)=>difference(a,b)[0])
function start(replay=false){
 if(!replay){
  if(!pools[level].length)pools[level]=shuffle([...banks[level]])
  round=pools[level].splice(0,3);cases=round.map(makeCase)
 }
 screen('game');stage=0;show()
}
function score(n){$('score').textContent=(stage+1)+'. feladvány · '+'⭐'.repeat(n)+'☆'.repeat(3-n)}
let cases,code,entry,audio,ready
function makeCase(s){
 const seq=sorted(shuffle(s.split(' ')).slice(0,level+3).join(' '))
 const nums=shuffle([1,2,3,4,5,6,7,8,9,0]).slice(0,seq.length)
 let cards
 do{cards=shuffle(seq.map((w,i)=>({w,num:String(nums[i])})))}while(cards.every((c,i)=>c.w===seq[i]))
 return {cards,seq,answer:nums.join('')}
}
function tick(){
 if($('hangkapcsolo').getAttribute('aria-pressed')!=='true'||!window.AudioContext)return
 audio??=new AudioContext()
 const a=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime
 a.type='triangle';a.frequency.setValueAtTime(900,t);a.frequency.exponentialRampToValueAtTime(130,t+.045)
 v.gain.setValueAtTime(.11,t);v.gain.exponentialRampToValueAtTime(.001,t+.05)
 a.connect(v).connect(audio.destination);a.start();a.stop(t+.055)
}
function show(){
 ready=false;entry='';score(stage)
 const {cards,answer,seq}=cases[stage];code=answer;order=seq
 $('safe').classList.remove('open')
 $('treasure').setAttribute('aria-hidden','true')
 $('door').inert=false
 $('cards').innerHTML=cards.map(c=>'<div class="card"><span>'+c.w+'</span><b>'+c.num+'</b></div>').join('')
 $('say').textContent='Rendezd fejben betűrendbe a szavakat! Írd be a számaikat ebben a sorrendben, majd nyomd meg a Nyit gombot!'
 $('msg').textContent='';$('next').hidden=true
 display()
 $('desk').scrollIntoView({block:'nearest'})
}
function display(){
 $('code').innerHTML=[...entry.padEnd(code.length,'_')].map(n=>'<span>'+n+'</span>').join('')
 for(const card of $('cards').children)card.classList.toggle('used',entry.includes(card.lastChild.textContent))
}
function press(k){
 if(ready||$('game').hidden)return
 $('msg').textContent=''
 if(k==='Nyit'){
  if(entry.length!==code.length){$('msg').textContent='Még '+(code.length-entry.length)+' számjegy hiányzik.';return}
  if(entry!==code){
   entry='';display();jel.sound(false)
   $('msg').textContent='A széf zárva maradt. Próbáld újra az első számjegytől!'
   return
  }
  ready=true;score(stage+1);jel.sound(true)
  $('door').inert=true;$('safe').classList.add('open');$('treasure').removeAttribute('aria-hidden')
  $('say').textContent='Kinyílt a széf! Nézd meg a szavakat betűrendben!'
  $('cards').replaceChildren(...order.map(w=>[...$('cards').children].find(c=>c.firstChild.textContent===w)))
  $('next').hidden=false;$('next').textContent=stage===2?'Eredményem':'Következő kód'
  $('next').scrollIntoView({block:'nearest'});return
 }
 tick()
 if(k==='Töröl')entry=entry.slice(0,-1)
 else if(entry.length<code.length)entry+=k
 display()
}
for(const k of [...'123456789','Töröl','0','Nyit']){
 const b=document.createElement('button');b.textContent=k
 if(k.length>1)b.className='action'
 b.onclick=()=>press(k);$('pad').append(b)
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||ready||$('game').hidden)return
 if(/^\d$/.test(e.key)||e.key==='Backspace'){e.preventDefault();press(e.key==='Backspace'?'Töröl':e.key)}
})
$('next').onclick=()=>{
 if(!ready)return
 if(++stage<3){show();return}
 window.tanodaBefejezes?.();screen('end');$('say').textContent='Megfejtetted mindhárom kódot! Köszönöm a segítséged!'
 $('list').innerHTML=cases.map(c=>'<p>'+c.seq.join(' · ')+'</p>').join('')
 unnep('A kódfejtés mestere','Mindhárom csillagot megtaláltad!','⭐ ⭐ ⭐')
}
$('back').onclick=()=>{screen('home');$('say').textContent=intro}
$('start').onclick=$('more').onclick=()=>start()
$('repeat').onclick=()=>start(true)
