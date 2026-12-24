const parts=!!el('reading');
const total=parts?9:questions.length;
const kor={id:0,first:0,wrong:[],answered:false,finished:false};
const tips=[
 'Keresd meg azt a mondatot, amelyben a manók észreveszik, hogy valami hiányzik!',
 'Olvasd el a mese elején, miből készítette Puszedli a csillagot!',
 'Mit látott Puszedli a fa alatt, és mit hallott?',
 'Figyeld meg, mit mond Csiling a két csengő hangjáról!',
 'Olvasd el még egyszer Öltögető manó válaszát!',
 'Gondold végig, ki más kaphatott a fonalból!',
 'Keresd meg, mit mesélt Pihe a kisöccséről!',
 'Milyen apró jelet tett Puszedli a csillagra a mese elején?',
 'Olvasd el újra a mese utolsó három mondatát!'
];
const storageKey='mano.csillag.olvasas2';
function save(){
 if(parts)try{sessionStorage.setItem(storageKey,JSON.stringify(kor))}catch{}
}
function render(){
 const p=Math.floor(kor.id/3);
 const [question,options,right,why,hint]=parts?[...data[p].qs[kor.id%3],tips[kor.id]]:questions[kor.id];
 const label=(kor.id+1)+' / '+total;
 const answers=el(parts?'choices':'answers');
 if(parts){
  el('scene').alt=scenes[p];el('scene').src='csillag-'+(p+1)+'.webp';
  el('part').textContent=(p+1)+'. rész – Olvasd el a mesét!';
  el('story').textContent=data[p].story;el('reading').open=true;
 }else el('step').textContent='Kérdés · '+label;
 el('question').textContent=question;
 answers.replaceChildren();
 el('feedback').textContent='';
 el('next').textContent=kor.id===total-1?'Eredményem':'Következő →';
 function update(){
  el(parts?'progress':'score').textContent=(parts?label+' · ':'')+'Elsőre: '+kor.first+' / '+total;
  el('next').disabled=!kor.answered;
  el('next').hidden=!kor.answered;
  Array.from(answers.children).forEach((b,i)=>{
   b.disabled=kor.answered||kor.wrong.includes(i);
   if(kor.answered&&i===right)b.classList.add('good');
   else if(kor.wrong.includes(i))b.classList.add('bad');
  });
  if(kor.answered)jel.mark(el('feedback'),true,(kor.wrong.length?'Ügyesen javítottál! ':'Ügyes vagy! ')+why);
  else if(kor.wrong.length)jel.mark(el('feedback'),false,hint+' Utána próbáld újra!');
 }
 options.forEach((text,n)=>{
  const b=document.createElement('button');
  if(parts)b.className='choice';
  b.textContent=text;
  b.onclick=()=>{
   if(kor.answered)return;
   kor.answered=n===right;
   if(!kor.answered)kor.wrong.push(n);
   else if(!kor.wrong.length)kor.first++;
   jel.sound(kor.answered);save();update();
   el(kor.answered?'next':'feedback').scrollIntoView({block:'nearest'});
  };
  answers.append(b);
 });
 update(); save();
}
function finish(){
 save();
 const end=el(parts?'panel':'end');
 if(parts)el('progress').textContent='Mind a 9 kérdést megoldottad!';
 end.innerHTML=ajandek('⭐',parts?'Karácsonyi nyomozó':'A mézeskalácsos mese mestere','Minden kérdést megoldottál! Köszönöm, hogy velem olvastál.','Elsőre '+total+' kérdésből '+kor.first+' sikerült.')+
 '<p><button>Újraolvasom a mesét</button></p><a class="home" href="index.html#szovegertes">Játéktár</a>';
 end.querySelector('button').onclick=()=>{try{sessionStorage.removeItem(storageKey)}catch{}location.reload()};
 if(parts)end.scrollIntoView();else screenFor('end');
}
el('next').onclick=()=>{
 const old=Math.floor(kor.id/3);
 if(!kor.answered||kor.finished)return;
 if(kor.id===total-1){
  kor.finished=true;
  window.tanodaBefejezes?.();
  finish();return;
 }
 kor.id++;kor.wrong=[];kor.answered=false;
 render();
 if(!parts)screenFor('quiz');
 else if(old!==Math.floor(kor.id/3))window.scrollTo(0,0);
 else el('question').scrollIntoView();
};
if(parts){
 try{
  if(performance.getEntriesByType('navigation')[0]?.type==='reload')Object.assign(kor,JSON.parse(sessionStorage.getItem(storageKey)));
 }catch{}
}else{
 el('read').onclick=()=>{el('back').textContent='Vissza a kérdéshez →';screenFor('story')};
 el('back').onclick=()=>screenFor('quiz');
}
if(kor.finished)finish();else render();
