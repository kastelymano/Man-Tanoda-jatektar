let i=0;
const el=x=>document.getElementById(x);
function begin(){
 if(typeof game[3]==="function")game[2]=game[3]();
 stars.start(g,game[2].length,typeof game[3]==="function");
 go(0);
}
function go(k){i=k;show()}
function show(){
 el('extras').open=false;
 el('controls').firstElementChild.disabled=i===0;
 el('next').textContent=i===game[2].length-1?'Eredményem ⭐':'Következő ▶';
 el('answers').hidden=false;
 const [prompt,word]=game[2][i];
 const labels=g===0?['Helyes','Hibás']:['j','ly'];
 const right=g===0?(prompt===word?0:1):(word.includes('ly')?1:0);
 Array.from(el('answers').children).forEach((button,n)=>{
   button.textContent=labels[n];
   button.onclick=()=>{
    if(n!==right){el('solution').textContent='Próbáld újra!';return}
    reveal();
    el('solution').textContent+=stars.earn(i,go,begin,list);
   };
 });
 el('controls').hidden=false;
 el('back').hidden=true;let a=game;el('title').textContent=a[0];el('count').textContent=(i+1)+' / '+a[2].length+' • '+a[1];el('task').style.fontSize='1.65em';el('task').textContent=prompt;
 if(typeof game[3]==="function"){
   const target=document.createElement('span');
   target.className='target';
   target.textContent=prompt;
   el('task').replaceChildren(target);
 }
 el('solution').textContent='';el('controls').style.display='block'}function reveal(){el("extras").open=false;el("answers").hidden=true;if(!el("back").hidden)return;let a=game[2][i];el('solution').textContent=(g===0&&a[0]===a[1]?'Helyes! • ':'')+a[1]+' • '+(a[1].includes('ly')?'ly':'j')}function next(){if(i<game[2].length-1){i++;show()}else stars.finish(go,begin,list)}function prev(){i=Math.max(0,i-1);show()}function list(){el("answers").hidden=true;
 el('controls').hidden=true;
 el('back').hidden=false;el('title').textContent='Másold le a szavakat a füzetedbe!';el('count').textContent='';el('solution').textContent='';let w=game[2].map(a=>a[1]);el('task').innerHTML='<div class="cols">'+[false,true].map(b=>'<div><b>'+(b?'ly-os':'j-s')+' szavak</b><br>'+w.filter(s=>s.includes('ly')===b).join('<br>')+'</div>').join('')+'</div>';el('task').style.fontSize='1em'}document.addEventListener('keydown',e=>{if(stars.open)return;if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev();if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();reveal()}});begin();
