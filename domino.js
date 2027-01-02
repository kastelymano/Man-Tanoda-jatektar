const $=s=>document.querySelector(s)
manoKep($('#zizi'),5)
const rows=[
 [
  "nap patak kapu uborka autó óra",
  "híd dió óra ablak kalap pipa",
  "süni iskola asztal ló ólom malac",
  "kép pohár répa asztal lufi ibolya",
  "tál lepke egér róka autó óra",
  "pad daru udvar retek körte eper",
  "cukor rajz zokni ital lakat tó",
  "zebra ajtó óriás suli ing gumi",
  "láb bot tető őz zár raklap",
  "épület teve erdő őr ruha apu",
  "homok kert tigris sivatag gomb bálna",
  "öv virág galamb bogár rét tanár",
  "köröm méz zene elefánt tükör rovar",
  "vödör ribizli illat tégla akác cipő",
  "játék kakas sál lap papír rádió",
  "ugrás süni irat táska avar rigó",
  "citrom motor rege emelet tea alma",
  "domb bot torta ablak kapor robot",
  "lomb barack kosár ribizli irat tolltartó",
  "hó ólom madár retek komp pont",
  "malom mókus sapka akác cipő őz",
  "fül lapát takaró óriás sár rovar",
  "leves sivatag gitár rét toboz zene",
  "dal lufi ing gomb bútor radír",
  "haj játék kefe emelet tégla ajtó"
 ],
 [
  "halász szekrény nyúl légy gyertya alma",
  "kulcs csillag gesztenye egér rizs zsák",
  "kavics csiga arany nyak körte egér",
  "ágy gyalu utas sál lány nyuszi",
  "hegy gyár rács cső őz zebra",
  "kislány nyár rizs zsák körte erdő",
  "ősz szarvas súly lyuk köröm meggy",
  "öv virág garázs zsiráf fény nyereg",
  "darab bajusz szilva asztal leány nyugalom",
  "beszéd darázs zseb barack kalász szekér",
  "otthon narancs csap ponty tyúkól lepény",
  "juhász szél legény nyelv víz zokni",
  "bácsi illat tavasz szék kilincs csoda",
  "ács csont tükör róka ananász szeder",
  "parázs zsálya abroncs csipke ernyő őr",
  "répa autó ólom mancs csipesz szőnyeg",
  "nyeremény nyíl lepke elefánt tölgy gyerek",
  "vadász szív varázs zsemle eper rekettye",
  "sivatag gipsz sziget tigris sütemény nyolc",
  "jegy gyík kötény nyest toboz zár",
  "fodrász szúnyog gumi ital lány nyom",
  "tölgy gyümölcs csőr ruha akác cipő",
  "gyöngy gyümölcs csónak kakas sár rovar",
  "fogoly lyuk kincs csutka avar rózsa",
  "busz szánkó óra ablak korty tyúk"
 ],
 [
  "bí-ró ró-ka ka-pu pu-ha ha-jó jó-ság",
  "al-ma ma-dár dár-da da-ru ru-ha ha-jó",
  "lab-da da-ru ru-ha ha-ló ló-hát hát-zsák",
  "ke-men-ce ce-ru-za za-kó kó-la la-kat kat-tog",
  "bo-ka ka-csa csa-ta ta-nu-ló ló-gó gó-lya",
  "lu-fi fi-ú ú-szó szó-da da-ru ru-ha",
  "va-la-ki ki-csi csi-ga ga-lus-ka ka-mil-la la-pul",
  "ra-ké-ta ta-nya nya-ló-ka ka-ró ró-zsa zsa-lu",
  "tor-ta ta-ní-tó tó-csa csa-csi csi-ga ga-lamb",
  "ve-ze-tő tő-ke ke-fe fe-lé lé-tra tra-péz",
  "cu-kor kor-pa pa-ta ta-ka-ró ró-ka ka-rá-csony",
  "ze-ne ne-ki ki-csi csi-ga ga-bo-na na-rancs",
  "a-pu pu-szi szi-ta ta-ní-tó tó-csa csa-pat",
  "kör-te te-a a-ki ki-ló ló-gó gó-lya",
  "mó-ka ka-to-na na-pi pi-pa pa-ta ta-va-szi",
  "lá-da da-ra ra-ké-ta ta-nya nya-kat kat-tog",
  "ma-ma ma-nó nó-ta ta-nu-ló ló-hát hát-zsák",
  "la-za za-kó kó-la la-bor bor-só só-lyom",
  "fa-lu lu-fi fi-ú ú-szó szó-da da-gad",
  "kör-te te-tő tő-ke ke-men-ce ce-ru-za za-var",
  "a-pu pu-ha ha-ris-nya nya-ló-ka ka-pa pa-ri-pa",
  "ka-ró ró-ka ka-sza sza-bó bó-ja ja-nu-ár",
  "bi-ka ka-pu pu-szi szi-ta ta-nya nya-ral",
  "al-ma ma-nó nó-ta ta-ka-ró ró-zsa zsa-lu",
  "ha-ris-nya nya-ló-ka ka-sza sza-bó bó-ja ja-vul"
 ]
]
function parts(w,l){
 const a=l===2?w.split('-'):w.match(/dzs|cs|dz|gy|ly|ny|sz|ty|zs|./g)
 return {text:a.join(''),first:a[0],last:a.at(-1)}
}
const games=rows.map((level,l)=>level.map(row=>{
 const a=row.split(' ').map(w=>parts(w,l))
 for(let i=1;i<a.length;i++){
 const valid=a.slice(i).filter(x=>x.first===a[i-1].last)
 if(valid.length!==1||valid[0]!==a[i])throw Error(row)
 }
 return a
}))
const toggle=document.createElement('button')
toggle.id='soundBtn';toggle.textContent='🔊 Hang ki';$('nav').append(toggle)
let audio,on=true,l=0,chain,step,drag,attempt=0
toggle.onclick=()=>{on=!on;toggle.textContent=on?'🔊 Hang ki':'🔇 Hang be'}
function clickSound(delay){
 if(!on||!window.AudioContext)return
 audio??=new AudioContext()
 audio.resume()
 const t=audio.currentTime+delay
 const osc=audio.createOscillator(),gain=audio.createGain()
 osc.frequency.setValueAtTime(330,t)
 osc.frequency.exponentialRampToValueAtTime(920,t+.044)
 osc.frequency.exponentialRampToValueAtTime(485,t+.085)
 gain.gain.setValueAtTime(.0001,t)
 gain.gain.exponentialRampToValueAtTime(.14,t+.035)
 gain.gain.exponentialRampToValueAtTime(.0001,t+.14)
 osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.15)
}
function highlight(i){
 const w=chain[i],el=path.children[i].firstChild
 const mark=(v,n)=>'<mark class="'+(n%2?'blue':'gold')+'">'+v+'</mark>'
 const head=i?w.first:''
 el.innerHTML=(i?mark(head,i-1):'')+w.text.slice(head.length,-w.last.length)+mark(w.last,i)
}
const buttons=[...document.querySelectorAll('.levels button')]
const tray=$('#tray'),path=$('#path'),tip=$('#tip')
function slot(){return path.children[step]?.firstChild}
const completed=[0,0,0]
function meter(){
 const count=completed[l]%5+(step===6?1:0)
 $('#meter').innerHTML='<span>'+(completed[l]%5+1)+'. szódominó</span><b>'+('⭐'.repeat(count))+('☆'.repeat(5-count))+'</b>'
}
function tile(w,tag='span'){
 const el=document.createElement(tag);el.className='tile';el.textContent=w.text;return el
}
function hint(){
 const w=chain[step-1]
 highlight(step-1)
 tip.textContent=l===2?'Az első szótag legyen „'+w.last+'”!':'Az első betű legyen „'+w.last+'”!'
}
function put(b,w){
 if(!tray.contains(b)||step>=6)return
 if(w.first!==chain[step-1].last){
 tip.textContent=l===2?'Szótagold a két szót! Próbáld újra!':'Nézd meg újra az utolsó betűt!'
 b.animate([{translate:'-4px'},{translate:'4px'},{translate:'0px'}],{duration:160,iterations:2})
 return
 }
 const placed=tile(w),prev=path.children[step-1].firstChild
 highlight(step-1)
 placed.innerHTML='<mark class="'+((step-1)%2?'blue':'gold')+'">'+w.first+'</mark>'+w.text.slice(w.first.length)
 slot().replaceWith(placed);b.remove();step++;meter()
 revealBoard()
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 clickSound(motion?.11:0)
 if(motion){
 placed.animate([{transform:'translate('+(step%2?'-':'')+'12%,24px) scale(.93)'},{transform:'translateY(-3px) scale(1.025,.94)',offset:.55},{transform:'translateY(2px)'},{transform:'none'}],{duration:270,easing:'ease-out'})
 prev.animate([{transform:'none'},{transform:'translateY(-3px)'},{transform:'none'}],{delay:110,duration:160})
 }
 if(step===6){
 $('#hint').hidden=true;$('#next').hidden=false
 tip.textContent='Elkészült a lánc! Olvasd végig fentről lefelé!'
 const final=completed[l]%5===4
 $('#next').textContent=final?'Új kör':'Következő szódominó'
 if(final){
 const id=attempt
 $('#next').disabled=true
 setTimeout(()=>{
 if(id!==attempt)return
 $('#next').disabled=false
 if(new URLSearchParams(location.search).get('kaland')==='szulinap')window.tanodaBefejezes?.()
 unnep('A szódominó mestere','Mind az öt szódominót kiraktad!','Öt szódominó, öt csillag!')
 },850)
 }
 }else{
 slot().classList.add('active')
 tip.textContent='Ügyes vagy! Melyik szó következik?'
 }
}
function wire(b,w){
 b.onclick=()=>put(b,w)
 b.onpointerdown=e=>{
 if(e.button||drag||!e.isPrimary)return
 drag=b;b.setPointerCapture(e.pointerId)
 let ghost
 const over=f=>document.elementFromPoint(f.clientX,f.clientY)?.closest('.active')
 b.onpointermove=f=>{
 if(!ghost&&Math.hypot(f.clientX-e.clientX,f.clientY-e.clientY)>6){
 ghost=b.cloneNode(true);ghost.classList.add('ghost')
 ghost.style.width=b.offsetWidth+'px';ghost.style.height=b.offsetHeight+'px';document.body.append(ghost)
 }
 if(ghost){ghost.style.left=f.clientX+'px';ghost.style.top=f.clientY+'px';slot()?.classList.toggle('over',!!over(f))}
 }
 b.onpointercancel=b.onpointerup=f=>{
 drag=null;b.onpointermove=null
 if(!ghost)return
 ghost.remove();slot()?.classList.remove('over')
 b.onclick=null;setTimeout(()=>b.onclick=()=>put(b,w),150)
 if(f.type==='pointerup'&&over(f))put(b,w)
 }
 }
}
function start(i){
 if(step===6){
  const deck=games[l]
  completed[l]++
  if(completed[l]%deck.length===0){
   const previous=deck.at(-1)
   for(let j=deck.length-1;j>0;j--){
    const k=Math.floor(Math.random()*(j+1))
    ;[deck[j],deck[k]]=[deck[k],deck[j]]
   }
   if(deck[0]===previous) deck.push(deck.shift())
  }
 }
 $('#next').disabled=false
 l=i;step=1;attempt++
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#say').textContent=['Az utolsó betűvel kezdődjön a következő szó!','Figyelj a kétjegyű betűkre is! Az utolsó betű legyen a következő szó első betűje!','Az utolsó szótag legyen a következő szó első szótagja!'][l]
 chain=games[l][completed[l]%games[l].length]
 path.replaceChildren();tray.replaceChildren();meter()
 $('#hint').hidden=false;$('#next').hidden=true
 tip.textContent='Koppints a következő szóra, vagy húzd a helyére!'
 chain.forEach((w,k)=>{
 const el=document.createElement('div')
 if(!k)el.append(tile(w))
 else el.innerHTML='<span class="space">'+(k+1)+'.</span>'
 path.append(el)
 })
 slot().classList.add('active')
 const pool=chain.slice(1)
 for(let j=pool.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[pool[j],pool[k]]=[pool[k],pool[j]]}
 if(pool.every((w,j)=>w===chain[j+1]))pool.reverse()
 for(const w of pool){const b=tile(w,'button');wire(b,w);tray.append(b)}
 if(document.activeElement?.matches(".levels button,#next")) revealBoard()
}
buttons.forEach((b,i)=>b.onclick=()=>start(i))
$('#hint').onclick=hint
$('#next').onclick=()=>start(l)
start(0)
function revealBoard(){
 const wood=$('#wood').getBoundingClientRect()
 const bottom=$('#dock').getBoundingClientRect().bottom
 if(bottom>innerHeight || wood.top<0)
 window.scrollBy({top:Math.min(wood.top-6,bottom-innerHeight+8),behavior:'instant'})
}
