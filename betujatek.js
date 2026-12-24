const el=x=>document.getElementById(x);
const sentenceMode=g===3;
const choices=sentenceMode?document.querySelector('.choices'):el('answers');
const previous=sentenceMode?el('prev'):el('controls').firstElementChild;
let kor,copying=false;
function begin(){
 if(typeof game[3]==='function')game[2]=game[3]();
 kor=new Kor(game[2].length,sentenceMode?'mondatból':'szóból');
 show();
}
function show(){
 copying=false;
 const [prompt,word,fullWord]=game[2][kor.id];
 const labels=g===0?['Helyes','Hibás']:['j','ly'];
 const right=g===0?Number(prompt!==word):Number(word.includes('ly'));
 const solved=kor.answered;
 previous.disabled=kor.pos===0;
 el('next').disabled=!solved;
 el('next').textContent=kor.last?'Eredményem':'Következő →';
 el('stars').textContent=missions[g][0]+' '+missions[g][1]+' · Helyes: '+kor.count+' / '+kor.size;
 if(sentenceMode){
  el('prev').textContent='← Előző';
  el('stage').hidden=false;el('copy').hidden=true;
  el('counter').textContent=kor.label;
  el('show').disabled=solved;
  const letter=prompt.includes(': _')?word[0].toUpperCase()+word.slice(1):word;
  el('sentence').textContent=prompt.replace('_',solved?letter:'___');
 }else{
  el('extras').open=false;
  el('controls').hidden=false;el('controls').style.display='block';
  el('back').hidden=true;
  el('title').textContent=game[0];
  el('count').textContent=kor.label+' • '+game[1];
  el('task').style.fontSize='1.65em';
  el('task').textContent=prompt;
  el('extras').querySelector('button').disabled=solved;
 }
 choices.hidden=false;
 Array.from(choices.children).forEach((b,n)=>{
  b.disabled=solved;b.textContent=labels[n];b.onclick=()=>reveal(n===right);
 });
 el('solution').textContent='';
 if(solved){
  const solution=sentenceMode?(prompt.includes(': _')?fullWord[0].toUpperCase()+fullWord.slice(1):fullWord):word+' • '+(word.includes('ly')?'ly':'j');
  jel.mark(el('solution'),kor.answers[kor.pos],'Megoldás: '+solution);
 }
}
function reveal(ok=false){
 if(copying||kor.answered)return;
 kor.answer(ok);show();
 el('next').scrollIntoView({block:'nearest'});
}
function next(){
 if(!copying)kor.advance(show,result=>reward(g,result));
}
function prev(){
 if(!copying)kor.pos=Math.max(0,kor.pos-1);
 show();
}
function move(n){n<0?prev():next()}
function list(){
 copying=true;
 if(sentenceMode){
  el('prev').textContent='Vissza a feladathoz';
  el('stage').hidden=true;el('copy').hidden=false;el('counter').textContent='Füzetmunka';
  el('show').disabled=true;el('next').disabled=true;previous.disabled=false;
 }else{
  choices.hidden=true;el('controls').hidden=true;el('controls').style.display='none';
  el('back').hidden=false;el('title').textContent='Másold le a szavakat a füzetedbe!';
  el('count').textContent='';el('solution').textContent='';el('task').style.fontSize='1em';
 }
 const words=game[2].map(a=>a[sentenceMode?2:1]);
 const cols=['j','ly'].map(l=>'<div class="wordcol"><b>'+(l==='ly'?'ly-os':'j-s')+' szavak</b><br>'+words.filter(w=>w.includes('ly')===(l==='ly')).join('<br>')+'</div>').join('');
 if(sentenceMode)el('columns').innerHTML=cols;
 else el('task').innerHTML='<div class="cols">'+cols+'</div>';
}
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='ArrowRight')next();
 if(e.key==='ArrowLeft')prev();
 if(e.code==='Space'&&!e.target.closest('button,summary,a')){e.preventDefault();reveal()}
});
begin();
