const $=id=>document.getElementById(id);
document.querySelector('nav').append($('hangkapcsolo'));
const names=['Könnyű','Közepes','Nehéz'];
function mix(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
let level,tasks,pos,score;
function screen(id){
 for(const p of ['home','play','end'])$(p).hidden=p!==id;
 $('change').hidden=id==='home';window.scrollTo(0,0)
}
function start(i){
 level=i;pos=score=0;tasks=mix(rows.slice(i*12,i*12+12));draw()
}
function draw(){
 screen('play');
 const [stem,right,b,c,hint]=tasks[pos];
 $('step').textContent=names[level]+' · '+(pos+1)+' / 12';
 $('bar').value=pos;$('next').hidden=true;
 $('stem').textContent=stem;$('tail').textContent=$('status').textContent='';
 $('answers').replaceChildren();
 let mistakes=0,solved=false;
 const retry=$('retry');
 retry.hidden=true;
 retry.onclick=()=>{
  if(solved)return;
  retry.hidden=true;
  $('status').textContent='Olvasd el újra a mondatot, majd válassz befejezést!';
  for(const answer of $('answers').children){
   answer.disabled=false;
   answer.className='';
  }
  $('sentence').scrollIntoView({block:'start'});
  $('answers').firstElementChild.focus({preventScroll:true});
 };
 for(const choice of mix([right,b,c])){
  const btn=document.createElement('button');btn.textContent=choice;
  btn.onclick=()=>{
   if(solved||btn.disabled)return;
   solved=choice===right;btn.disabled=true;btn.className=solved?'yes':'no';jel.sound(solved);
   if(!solved){
    mistakes++;
    jel.mark($('status'),false,hint+' Válassz másik befejezést!');
    retry.hidden=false;
    $('status').scrollIntoView({block:'nearest'});
    return
   }
   retry.hidden=true;
   if(!mistakes)score++;
   $('tail').textContent=' '+right;$('bar').value=pos+1;
   jel.mark($('status'),true,mistakes?'Most már összeillik!':'Elsőre sikerült!');
   $('answers').replaceChildren();
   $('next').textContent=pos===11?'Eredményem':'Következő mondat →';$('next').hidden=false;
   $('next').focus()
  };
  $('answers').append(btn)
 }

}
$('next').onclick=()=>{
 if($('next').hidden)return;
 $('next').hidden=true;
 if(++pos<12)return draw();
 $('celebrate').innerHTML=ajandek('⭐','A mondatok mestere','Minden mondatot befejeztél!','12 mondatból '+score+' sikerült elsőre.');
 window.tanodaBefejezes?.();
 screen('end')
};
$('again').onclick=()=>start(level);
$('change').onclick=()=>screen('home');
document.querySelectorAll('#levels button').forEach((b,i)=>b.onclick=()=>start(i));
if (/^#szint=[123]$/.test(location.hash)) start(Number(location.hash.slice(-1))-1);
