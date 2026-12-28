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
manoKep($('zizi'),6)
const intro=$('say').textContent
const banks=[
 [
  "hinta csúszda mászóka pad",
  "nap felhő eső szivárvány",
  "póló ing ruha sál",
  "bálna cápa polip teknős",
  "fésű kád szivacs törölköző",
  "rózsa pipacs tulipán ibolya",
  "bőrönd térkép iránytű kulacs",
  "festék ecset kréta vászon",
  "tigris oroszlán elefánt zsiráf"
 ],
 [
  "bélyeg boríték bicikli bot bohóc",
  "lila lámpa levél lakat létra",
  "gomba gyerek gödör gyűrű gyertya",
  "kavics korona kosár kendő kukac",
  "nyár napló nyak nyíl név",
  "csata csapat csomag cím címer",
  "posta papír pénz pipa pocsolya",
  "sas sár sínpár szív sziget",
  "daru denevér domb dobókocka divat"
 ],
 [
  "virág virágzó vidám villa világ vitorla",
  "lovas ló lovag lovarda lomb lopakodik",
  "iskola iskolás iskolatáska ital igaz izom",
  "napfény nappal napraforgó napsugár napernyő naplemente",
  "hóvirág homokozó hold holnap holmi horgász",
  "kéz képeslap kép képkeret kéreg kérdés",
  "szélmalom széna szekér szék szép szelet",
  "játék játszik játszótér járda járat jár",
  "tenger tenyér tengeri tenisz terem terítő"
 ]
]
const pools=[[],[],[]],inks=['#ff916f','#65d7c8','#f9c550','#b5a2ff','#ff94c5','#79bcfc']
let level,round,stage,order,pos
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
  round=pools[level].splice(0,3)
 }
 screen('game');stage=0;show()
}
function score(n){$('score').textContent=(stage+1)+'. feladvány · '+'⭐'.repeat(n)+'☆'.repeat(3-n)}
function show(){
 order=sorted(round[stage]);pos=0;score(stage)
 $('row').replaceChildren();$('sky').replaceChildren();$('next').hidden=true
 $('sky').classList.toggle('four',order.length===4)
 $('say').textContent='Pukkaszd ki a lufikat betűrendben! Melyik szó az első?'
 const paint=shuffle([...inks])
 let words
 do{words=shuffle([...order])}while(words.join()===order.join())
 words.forEach((word,i)=>{
  const b=document.createElement('button');b.className='ball';b.textContent=word
  b.style.setProperty('--c',paint[i]);b.style.setProperty('--d',-i*.83+'s')
  b.onclick=()=>pop(b,word,paint[i]);$('sky').append(b)
 })
 $('sky').scrollIntoView({block:'nearest'})
}
function pop(b,w,color){
 const right=order[pos]
 if(right!==w){
  const [,a,c]=difference(w,right)
  $('say').textContent=a&&rank(a)===rank(c)?'Ha csak a magánhangzó hosszúsága tér el, a rövid kerül előre.':a?'Figyeld meg a betűket! A „'+c+'” előbb áll az ábécében, mint a „'+a+'”. Próbáld újra!':'Van még egy rövidebb szó, amellyel ez a szó kezdődik. Keresd meg!'
  b.animate([{outline:'3px solid #be722e'},{outline:'0 solid transparent'}],500)
  return
 }
 b.disabled=true;b.classList.add('pop');jel.sound(true)
 for(let i=0;i<10;i++){
  const p=document.createElement('i');p.className='burst'
  p.style.cssText='left:'+(b.offsetLeft+b.offsetWidth/2)+'px;top:'+(b.offsetTop+b.offsetHeight/2)+'px;--c:'+color+';--x:'+Math.cos(i*.628)*76+'px;--y:'+Math.sin(i*.628)*76+'px'
  $('sky').append(p);setTimeout(()=>p.remove(),550)
 }
 const chip=document.createElement('span');chip.textContent=w;$('row').append(chip)
 pos++
 if(pos<order.length){$('say').textContent='Ügyes vagy! Melyik szó következik?';return}
 score(stage+1);$('say').textContent='Szép munka! Minden szó a helyére került.'
 $('next').hidden=false;$('next').textContent=stage===2?'Eredményem':'Jöhetnek az új lufik!'
 $('next').scrollIntoView({block:'nearest'})
}
$('next').onclick=()=>{
 if(++stage<3){show();return}
 window.tanodaBefejezes?.();screen('end');$('say').textContent='Mindhárom csillagot megszerezted! Játsszunk még egyet?'
 $('list').innerHTML=round.map(s=>'<p>'+sorted(s).join(' · ')+'</p>').join('')
 unnep('A betűrend mestere','Minden lufit betűrendben pukkasztottál ki!','⭐ ⭐ ⭐')
}
$('back').onclick=()=>{screen('home');$('say').textContent=intro}
$('start').onclick=$('more').onclick=()=>start()
$('repeat').onclick=()=>start(true)
