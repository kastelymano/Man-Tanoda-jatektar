(()=>{
'use strict';
const prefix='mano:heti:1:';
const day=86400000;
function monday(){
 const now=new Date();
 return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()-(now.getDay()+6)%7);
}
function stamp(t){return new Date(t).toISOString().slice(0,10)}
function date(t){return new Date(t).toLocaleDateString('hu-HU',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})}
const baskets=[['kosarak-oo','o vagy ó'],['kosarak-ue','ü vagy ű'],['kosarak','i vagy í'],['kosarak-oe','ö vagy ő'],['kosarak-uu','u vagy ú']];
const friends=[0,8,4,5,2,7,1,6,3];
function plan(t){
 const week=Math.floor((t-Date.UTC(2026,0,5))/(7*day));
 const [file,label]=baskets[(week%5+5)%5];
 return [
 ['mesekirako','📖','Szövegértés','Puszedli mesekirakója','Rakd sorba három mese mondatait, majd nyisd ki a ládát!'],
 [file,'🍪','Nyelvtan','Puszedli kosarai – '+label+'?','Segíts mind a 12 sütinek megtalálni a kosarát!'],
 ['manonyomozo','🔎','Logika','Melyik manóra gondoltam?','Fejts meg három ügyet ugyanazon a szinten!']
 ];
}
function key(t,i){return prefix+stamp(t)+':'+i}
function status(t){return plan(t).map(([file],i)=>localStorage.getItem(key(t,i))===file)}
function count(t){return status(t).filter(Boolean).length}
function medal(t){
 const id=friends[((t-Date.UTC(2026,0,5))/(7*day)%9+9)%9];
 const el=document.createElement('span');el.className='wkFace';manoKep(el,id);
 return '<div class="wkMedal"><div>'+el.outerHTML+'</div><strong>★ ★ ★</strong></div><b>'+manok[id][0]+' csillaga</b><small>'+date(t)+'</small>';
}
const home=document.getElementById('heti');
const back='index.html#heti';
if(!home){
 const path=location.pathname.split('/').pop().replace(/\.html$/,'');
 const started=monday();
 const index=plan(started).findIndex(x=>x[0]===path);
 const mission=new URLSearchParams(location.search).has('heti');
 const link=document.querySelector('a[href^="index.html#"]');
 if(mission&&link){link.href=back;link.textContent='‹ Küldetés'}
 function inform(message){
  const target=document.querySelector('dialog[open],#panel')||document.querySelector('main');
  if(!target)return;
  document.querySelectorAll('.wkReturn').forEach(el=>el.remove());
  const a=document.createElement('a');a.className='wkReturn';a.textContent=message;a.href=back;
  if(target.matches('main'))target.prepend(a);else target.append(a);
 }
 const recordGame=window.tanodaBefejezes;
 window.tanodaBefejezes=()=>{
  recordGame?.();
  if(index<0)return;
  let message;
  try{
   localStorage.setItem(key(started,index),path);
   const n=count(started);
   message=(n===3?'★ Megvan a jelvényed!':'✓ Heti küldetés · '+n+'/3')+'  →';
   if(monday()!==started)message='Az előző hétre mentve · Új küldetés →';
  }catch{message='A böngésző nem tudott menteni. Vissza →'}
  queueMicrotask(()=>inform(message));
 };
 if(path==='manonyomozo')document.addEventListener('click',e=>{ if(!e.target.closest('#next'))return;
  const a=document.querySelector('.wkReturn'),d=document.querySelector('dialog[open]');
  if(d&&a)d.append(a);else if(a)a.remove()
 });
 return;
}
const journal=document.getElementById('wkJournal'),award=document.getElementById('wkAward');
let current;
function historyWeeks(){
 const weeks=[];
 for(let i=0;i<localStorage.length;i++){
  const k=localStorage.key(i);
  if(!k?.startsWith(prefix)||!k.endsWith(':0'))continue;
  const t=Date.parse(k.slice(prefix.length,-2));
  if(Number.isFinite(t)&&count(t)===3)weeks.push(t)
 }
 return weeks.sort((a,b)=>b-a);
}
function render(){
 current=monday();
 let flags=[false,false,false],weeks=[],saved=true;
 try{
  localStorage.setItem(prefix+'test','1');localStorage.removeItem(prefix+'test');
  flags=status(current);weeks=historyWeeks()
 }catch{saved=false}
 const n=flags.filter(Boolean).length;
 home.querySelector('.wkCount').textContent=n+'/3';
 document.getElementById('weekStars').textContent='★'.repeat(n)+'☆'.repeat(3-n);
 home.querySelector('.wkIntro').textContent=[
 'Három kaland vár rád ezen a héten!',
 'Már egy próbát kiálltál! Melyik legyen a következő?',
 'Két kaland már sikerült! Még egy, és tiéd a jelvény.',
 'Mindhárom sikerült! Az új matricád a Manónaplódban vár.'][n];
 home.querySelector('.wkGrid').innerHTML=plan(current).map(([file,icon,area,title,hint],i)=>
 '<a class="wkTask '+(flags[i]?'wkDone':'')+'" href="'+file+'.html?heti=1"><span class="wkTag"><span aria-hidden="true">'+icon+'</span> '+area+'</span><b>'+title+'</b><span>'+hint+'</span><strong>'+(flags[i]?'✓ Kész · Újra játszom':'Indulhat! →')+'</strong></a>').join('');
 collection=weeks.slice().reverse();drawBook(!journal.open);
 home.querySelector('.wkOpen').textContent='Manónaplóm · '+weeks.length+' jelvény';
 document.querySelectorAll('.wkNote').forEach(el=>el.textContent=saved?'Hétfőn új küldetés indul. A jelvényeid megmaradnak ebben a böngészőben.':'A helyi mentés nem elérhető. Engedélyezd a böngészőben a webhelyadatok tárolását!');
 if(saved&&weeks.length&&!journal.open&&!award.open){
  const fresh=weeks.find(t=>!localStorage.getItem(key(t,'seen')));
  if(fresh!==undefined){
   award.innerHTML=ajandek('⭐','Heti manóküldetés','Olvastál, szavakkal játszottál és nyomoztál is. Öröm volt veled kalandozni!','')+'<div class="wkBadge">'+medal(fresh)+'</div><button>A manónaplómhoz →</button><button>Bezárom</button>';
   award.querySelector('button').onclick=()=>{award.close();openBook()};
   award.lastElementChild.onclick=()=>award.close();
   award.showModal();
   try{localStorage.setItem(key(fresh,'seen'),'1')}catch{}
  }
 }
}
const wide=matchMedia('(min-width: 760px)');
let collection=[],sample=false,page=0;
journal.innerHTML=`
<div class="albumHead"><h2 id="wkJournalTitle">Manónaplóm</h2><button aria-label="Bezárás" id="bookClose">×</button></div>
<div class="albumStatus" aria-live="polite"></div>
<div id="wkEntries"></div>
<div class="wkTurn"><button aria-label="Előző oldal">‹</button><span></span><button aria-label="Következő oldal">›</button></div>
<button id="sampleBook"></button>
<small>A saját matricáidat ez a böngésző őrzi. A webhelyadatok törlésével a napló is törlődik.</small>`;
const pages=journal.querySelector('#wkEntries'),toggle=journal.querySelector('#sampleBook');
const [prev,next]=journal.querySelectorAll('.wkTurn button');
function drawBook(last=false){
 const list=sample?Array.from({length:11},(_,i)=>current-(10-i)*7*day):collection;
 const step=wide.matches?2:1, total=step*Math.max(1,Math.ceil(list.length/(4*step)));
 page=last?total-step:Math.min(total-step,Math.floor(page/step)*step);
 journal.querySelector('.albumStatus').textContent=sample?'Mintafüzet · Ezek próbamatricák.':list.length?list.length+' saját matrica · Szép gyűjtemény!':'Teljesítsd a három kihívást az első matricádért!';
 toggle.textContent=sample?'Vissza a saját füzetemhez':'Megnézem a mintafüzetet';
 prev.disabled=page===0;next.disabled=page+step>=total;
 journal.querySelector('.wkTurn span').textContent=(page+1)+(step===2?'–'+(page+2):'')+' / '+total;
 pages.innerHTML=Array.from({length:step},(_,j)=>{
  const start=(page+j)*4;
  return '<section class="wkSheet"><header>✦ &nbsp; '+(sample?'Mintafüzet':'Manómatricáim')+' &nbsp; ✦</header><div class="wkSlots">'+Array.from({length:4},(_,i)=>{
   const n=start+i,t=list[n];
   return t?'<div class="sticker" style="--h:'+([35,170,274,349,202][n%5])+'">'+medal(t)+'</div>':'<div class="wkEmpty" aria-label="Üres matricahely"><span>☆</span>'+(n===list.length?'Ide kerül majd':'')+'</div>';
  }).join('')+'</div><footer>– '+(page+j+1)+' –</footer></section>';
 }).join('');
}
function openBook(){sample=false;drawBook(true);journal.showModal();journal.scrollTop=0}
home.querySelector('.wkOpen').onclick=openBook;
journal.querySelector('#bookClose').onclick=()=>journal.close();
toggle.onclick=()=>{sample=!sample;page=0;drawBook(!sample);journal.scrollTop=0};
function turn(d){if((d<0?prev:next).disabled)return;page+=d*(wide.matches?2:1);drawBook()}
prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);
journal.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)};
wide.onchange=()=>drawBook();
let finger;
pages.ontouchstart=e=>finger=e.touches[0];
pages.ontouchend=e=>{
 const end=e.changedTouches[0],dx=finger.clientX-end.clientX;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(finger.clientY-end.clientY))turn(Math.sign(dx));
};
const fold=document.getElementById('weekFold'),games=document.getElementById('weekGames');
const listen=document.getElementById('weekListen'),read=document.getElementById('weekRead'),notice=document.getElementById('weekNotice');
const narration=new Audio('heti-kuldetes.mp3');narration.preload='none';narration.onended=hush;
let speaking=false,token=0;
function hush(){
 token++;
 if(speaking){
  narration.pause();narration.currentTime=0;
 }
 speaking=false;
 listen.textContent='🔊 Hallgasd meg a küldetést!';
}
function unavailable(){
 hush();read.open=true;
 notice.textContent='A hang most nem érhető el. Fent elolvashatod az útmutatót.';
}
listen.onclick=()=>{
 if(speaking)return hush();
 stopGreeting();
 notice.textContent='';
 const id=++token;
 speaking=true;
 listen.textContent='⏹ Leállítás';
 narration.play().catch(()=>{if(id===token)unavailable()});
};
document.getElementById('listen').addEventListener('click',hush,true);
document.getElementById('weekFold').addEventListener('click',hush);
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
window.addEventListener('pagehide',hush);
window.addEventListener('hashchange',hush);
journal.addEventListener('beforetoggle',hush);
function unfold(open){
 games.hidden=!open;
 fold.setAttribute('aria-expanded',String(open));
 document.getElementById('weekAction').textContent=open?'Becsukom ⌃':'Megnézem ⌄';
}
fold.onclick=()=>unfold(games.hidden);
unfold(location.hash==='#heti');
document.getElementById('albumLink').onclick=e=>{e.preventDefault();openBook()};
function refresh(){
 if(document.hidden)return;
 render();
 if(location.hash==='#heti'&&!award.open&&!journal.open)home.scrollIntoView();
}
window.addEventListener('pageshow',refresh);
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith(prefix)&&!e.key.endsWith('test'))render()});
document.addEventListener('visibilitychange',refresh);
setInterval(()=>{if(monday()!==current)render()},15000);
home.addEventListener('click',e=>{if(monday()!==current){e.preventDefault();render()}},true);
render();
})();
