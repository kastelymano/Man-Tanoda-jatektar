
const elfSrc=document.querySelector(".guide img").src;let words,missed,result,round;

const guide=document.querySelector('.guide p');
const intro=guide.innerHTML;

const cookie=document.querySelector('#cookie'), feedback=document.querySelector('#feedback');
const baskets=[...document.querySelectorAll('.basket')],dialog=document.querySelector('dialog[aria-labelledby=prize]');
dialog.oncancel=e=>e.preventDefault();
const pair=baskets.map(b=>b.dataset.letter).join('');
const targetLetter={'üű':/[üű](?!.*[üű])/,'ií':/[ií]/,'oó':/[oó](?!.*[oó])/,'öő':/[öő]/,'uú':/[uú](?!.*[uú])/}[pair];
const collection=document.querySelector('#collection');
const openWords=document.querySelector('#openWords');
if(openWords) openWords.onclick=()=>collection.showModal();
const hints={'áru':'Amit a boltban megveszel.', 'falu':'Kis település, ahol emberek élnek.'};
let index,locked,drag,timer;
function score(){
 document.querySelector('#score').textContent=(round?'Javítás':'Szavak')+' · '+index+' / '+words.length;
}
function show(){
 locked=false;
 if(openWords) openWords.disabled=false;
 guide.innerHTML=intro;
 if(collection && hints[words[index]]) document.querySelector('#guideText').textContent=hints[words[index]];
 else if(round) guide.innerHTML='<b>'+pair[0]+' vagy '+pair[1]+'?</b><br>Most '+words.length+' szó vár rád. Válassz kosarat!';
 baskets.forEach(b=>b.classList.remove('hit','miss'));
 cookie.style.fontSize='calc(var(--size) * '+Math.min(.225,1.15/words[index].length)+')';
 cookie.style.whiteSpace='nowrap';
 cookie.textContent=words[index].replace(targetLetter,'_');
 feedback.textContent='';
}
function reset(){
 clearTimeout(timer);
 cancelDrag();
 dialog.close();
 words=kovetkezoKor();
 round=0;
 result='';
 missed=[];
 guide.innerHTML=intro;
 index=0;
 score();
 show();
}
function finish(){
 result=words.length+' szóból '+(words.length-missed.length)+' sikerült.';
 if(missed.length){
  dialog.innerHTML='<img width="92" src="'+elfSrc+'" alt=""><h2 id="prize">Gyakoroljunk együtt!</h2><b>'+result+'</b><p>Még '+missed.length+' szó vár rád.</p><button>Gyakorlom a szavakat</button>';
  dialog.querySelector('button').onclick=()=>{
   dialog.close();
   words=missed;
   missed=[];
   index=0;
   round++;

   score();
   show();
  };
 }else{
  window.tanodaBefejezes?.();
  dialog.innerHTML=ajandek('⭐','A kosarak mestere',round?'Most már mind a 12 szó sikerült!':'Minden szó elsőre sikerült!',result)+'<button>Újabb 12 szó</button><a href="index.html#maganhangzok">Játéktár</a>';
  dialog.querySelector('button').onclick=reset;
 }
 dialog.showModal();
}
const sounds=[new Audio("varazspalca-suhintasa.wav"),new Audio("visszafordulo-varazslat.wav")];
const toggle=document.querySelector('#sound');
let enabled=true;
try{enabled=localStorage.getItem('manoEffects')!=='off'}catch{}
function renderSound(){
 toggle.textContent=enabled?'🔊 Hang be':'🔇 Hang ki';
 toggle.setAttribute('aria-pressed',String(enabled));
}
renderSound();
toggle.onclick=()=>{
 enabled=!enabled;
 sounds.forEach(sound=>sound.pause());
 renderSound();
 try{localStorage.setItem('manoEffects',enabled?'on':'off')}catch{}
};
function choose(b){
 if(locked||drag)return;
 locked=true;
 if(openWords) openWords.disabled=true;
 const word=words[index++];
 const correct=word.match(targetLetter)[0];
 cookie.textContent=word;
 const ok=correct===b.dataset.letter;
 if(enabled){
  const sound=sounds[ok?0:1];
  sounds.forEach(a=>a.pause());
  sound.volume=.38;
  sound.currentTime=0;
  sound.play().catch(()=>{});
 }
 if(ok){
  feedback.textContent='Ügyes vagy!';
  b.classList.add('hit');
 }else{
  b.classList.add('miss');
  missed.push(word);
  feedback.textContent='Így helyes: '+word+' ('+((correct===pair[0]?'rövid ':'hosszú ')+correct)+')';
 }
 score();
 timer=setTimeout(index===words.length?finish:show,ok?1600:2400);
}
function target(e){
 return baskets.find(b=>{
  const r=b.getBoundingClientRect();
  return e.clientX>=r.left && e.clientX<=r.right && e.clientY>=r.top && e.clientY<=r.bottom;
 });
}
function cancelDrag(){
 drag=null;
 cookie.style.transform='';
 baskets.forEach(b=>b.classList.remove('over'));
}
cookie.onpointerdown=e=>{
 if(locked||drag||e.button!==0)return;
 cookie.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY};
};
cookie.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 cookie.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px) scale(.74)';
 const over=target(e);
 baskets.forEach(b=>b.classList.toggle('over',b===over));
};
cookie.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return;
 const b=target(e);
 cancelDrag();
 if(b)choose(b);
};
cookie.onlostpointercapture=cookie.onpointercancel=cancelDrag;
baskets.forEach(b=>b.onclick=()=>choose(b));
document.querySelector('#reset').onclick=reset;
reset();
