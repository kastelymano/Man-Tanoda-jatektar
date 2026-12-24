const parts=!!el('reading');
const total=parts?9:questions.length;
const kor={id:0,first:0,wrong:[],answered:false,finished:false};
const paragraphs=parts?data.flatMap(part=>part.story.split('\n')):[...el('story').querySelectorAll('p')].map(p=>p.textContent);
const clues=parts?[
 [1,2],[[0,0,1]],[3],
 [5], [9],[[7,1],9],
 [[10,1],[12,2]], [11],[13,14,15]
]:[
 [[0,0,1]],[[0,1]],[[2,0,1]],[[1,1]],[5,6,8,9]
];
const reader=document.createElement('dialog');
reader.id='ujraolvasas';
reader.setAttribute('aria-labelledby','kerdesem');
reader.innerHTML='<header><div id="utasitas"></div><strong id="kerdesem"></strong></header><section tabindex="0" aria-label="A mese szövege"></section><footer><button autofocus>Vissza a kérdéshez →</button></footer>';
document.body.append(reader);
const style=document.createElement('style');
style.textContent=`
#ujraolvasas{width:min(740px,96vw);max-width:96vw;height:92vh;height:92dvh;max-height:96dvh;box-sizing:border-box;padding:0;overflow:hidden;text-align:left;background:#fffcf3;color:#45270e;border:2px solid #d5a25b;border-radius:22px}
#ujraolvasas[open]{display:flex;flex-direction:column}
#ujraolvasas header,#ujraolvasas footer{background:#fff1ce;color:#512f15;padding:10px 14px;text-align:center;margin:0;font:clamp(16px,3vw,20px)/1.35 system-ui}
#ujraolvasas #utasitas{font-weight:600;color:#74401b;margin-bottom:5px}
#ujraolvasas .jelzes{font-size:22px;width:28px;height:28px}
#ujraolvasas section{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:0 clamp(16px,4vw,36px);font:clamp(19px,3vw,23px)/1.65 system-ui;text-align:left}
#ujraolvasas section p{font:inherit;margin:14px 0;color:inherit;text-align:left}
#ujraolvasas mark{color:#372309;background:#ffdf72;border-bottom:2px solid #d89117;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
#ujraolvasas button{display:block;color:white;background:#12614d;border-radius:24px;padding:12px 15px;margin:auto;font:bold 17px system-ui}
#ujraolvasas::backdrop{background:#29180899}
`;
document.head.append(style);
reader.querySelector('button').onclick=()=>reader.close();
reader.onclose=()=>{
 el('question').tabIndex=-1;
 el('question').focus({preventScroll:true});
 el('question').scrollIntoView({block:'start'});
};
function reread(){
 const section=reader.querySelector('section');
 section.replaceChildren();
 jel.mark(el('utasitas'),false,'Olvasd el újra a sárga részt!');
 el('kerdesem').textContent=el('question').textContent;
 const selected=clues[kor.id].map(c=>Array.isArray(c)?c:[c,0]);
 paragraphs.forEach((text,n)=>{
  const p=document.createElement('p');
  const range=selected.find(c=>c[0]===n);
  if(!range)p.textContent=text;
  else{
   const sentences=text.split(/(?<=[.!?]) /);
   const [,from,to=sentences.length]=range;
   const mark=document.createElement('mark');
   mark.textContent=sentences.slice(from,to).join(' ');
   if(from)p.append(sentences.slice(0,from).join(' ')+' ');
   p.append(mark);
   if(to<sentences.length)p.append(' '+sentences.slice(to).join(' '));
  }
  section.append(p);
 });
 reader.showModal();
 const mark=section.querySelector('mark');
 section.scrollTop=0;
 section.scrollTop=mark.getBoundingClientRect().top-section.getBoundingClientRect().top-50;
}
const storageKey='mano.csillag.olvasas2';
function save(){
 if(parts)try{sessionStorage.setItem(storageKey,JSON.stringify(kor))}catch{}
}
function render(){
 const p=Math.floor(kor.id/3);
 const [question,options,right,why]=parts?data[p].qs[kor.id%3]:questions[kor.id].filter((_,i)=>i!==3);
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
  else el('feedback').textContent='';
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
   if(!kor.answered)reread();
   else el('next').scrollIntoView({block:'nearest'});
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
