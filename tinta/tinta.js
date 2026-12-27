const $=id=>document.getElementById(id);
document.querySelector('nav').append($('hangkapcsolo'));
const names=['Könnyű','Közepes','Nehéz'];
function mix(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const lettering=document.fonts.load('180px Puszedli','tinta');
function paint(canvas,word,group,level,top,clean=false){
 if(!document.fonts.check('180px Puszedli')){
  const token=canvas.pending={};
  lettering.then(()=>{if(canvas.pending===token)paint(canvas,word,group,level,top,clean)},()=>{});
 }

 const c=canvas.getContext('2d');
 c.clearRect(0,0,1000,340);
 c.font='180px Puszedli, cursive';
 const width=Math.max(...group.map(w=>c.measureText(w).width));
 const size=Math.min(180,180*760/width);
 c.font=size+'px Puszedli, cursive';c.textAlign='center';
 const y=222;
 c.textBaseline='alphabetic';
 for(const offset of [-180,-90,0,90]){
  c.fillStyle=offset?'#ccdfeb':'#80afd1';
  c.fillRect(0,y+offset,1000,offset?3:4)
 }
 c.fillStyle='#192342';c.fillText(word,500,y);
 if(clean)return;
 const edge=y-size*(level===0?.15:.215);
 c.save();c.translate(500,edge);if(top)c.scale(1,-1);
 const r=Math.min(426,width*size/360+40);
 const ink=c.createLinearGradient(0,0,20,110);
 ink.addColorStop(0,'#1b2659');ink.addColorStop(.64,'#243c83');ink.addColorStop(1,'#36549a');
 c.fillStyle=ink;c.beginPath();c.moveTo(-r,0);
 for(let i=0;i<8;i++){
  const x=-r+i*r/4,d=r/4,v=(i%2?1:-1)*(level===2?size*.14:5);
  c.bezierCurveTo(x+d*.36,v,x+d*.72,v,x+d,0)
 }
 c.bezierCurveTo(r+62,-13,r+45,58,r-5,56);
 c.bezierCurveTo(r*.75,55,r*.91,113,r*.54,82);
 c.bezierCurveTo(r*.26,60,r*.21,130,-r*.15,94);
 c.bezierCurveTo(-r*.36,69,-r*.46,112,-r*.68,77);
 c.bezierCurveTo(-r*.9,54,-r-15,95,-r-23,47);
 c.bezierCurveTo(-r-68,25,-r-46,-9,-r,0);c.fill();
 for(const [x,z,a,b] of [[-r-48,65,11,8],[-r-58,44,5,5],[r+50,-19,8,12],[r+63,-35,4,4],[r*.89,81,12,8]]){
  c.beginPath();c.ellipse(x,z,a,b,.6,0,7);c.fill()
 }
 c.fillStyle='#ffffff44';c.beginPath();c.ellipse(-r-14,18,14,5,-.4,0,7);c.fill();c.restore()
}
paint(document.querySelector('canvas'),'tinta',['tinta'],0,false);
let kor,tasks,level,plan;
const plans=[];
const key=i=>'mano.tinta.v3.'+i;
function save(i,p){
 plans[i]=p;
 try{localStorage.setItem(key(i),JSON.stringify(p))}catch{}
}
function loadPlan(i){
 const groups=sets.slice(i*20,i*20+20);
 let p=plans[i];
 try{p=JSON.parse(localStorage.getItem(key(i)))||p}catch{}
 if(p && Number.isInteger(p.round) && p.round>=0 && p.round<5 &&
    Array.isArray(p.words) && p.words.length===60 && new Set(p.words).size===60 &&
    groups.flat().every(w=>p.words.includes(w)))return p;
 // Azonos szóhármas két előfordulása között 19 másik feladat van.
 const shuffled=mix(groups.map(g=>mix([...g])));
 p={round:0,words:[0,1,2].flatMap(k=>shuffled.map(g=>g[k]))};
 save(i,p);return p
}
function screen(id){
 for(const page of ['home','play','end'])$(page).hidden=page!==id;
 $('change').hidden=id==='home';window.scrollTo(0,0)
}
function start(i){
 level=i;kor=new Kor(12,'szóból');
 plan=loadPlan(i);
 tasks=plan.words.slice(plan.round*12,plan.round*12+12).map((word,j)=>({
  group:sets.find(g=>g.includes(word)),word,top:i>0&&(j+plan.round)%2===1
 }));
 draw()
}
function draw(){
 screen('play');
 const {group,word,top}=tasks[kor.id];
 $('step').textContent=names[level]+' · '+(plan.round+1)+'. kör · '+kor.label;
 $('bar').max=kor.size;$('bar').value=kor.pos;
 $('next').hidden=true;$('status').textContent='';
 $('prompt').textContent='Melyik szó bújik meg a tinta alatt?';
 $('answers').replaceChildren();paint($('sheet'),word,group,level,top);
 for(const choice of mix([...group])){
  const b=document.createElement('button');b.textContent=choice;
  b.onclick=()=>{
   if(kor.answered)return;
   const ok=choice===word;kor.answer(ok);
   for(const option of $('answers').children){
    option.disabled=true;
    if(option.textContent===word)option.className='yes';
    else if(option===b)option.className='no'
   }
   $('bar').value=kor.pos+1;
   $('prompt').textContent='Ezt írtam a papírra!';
   paint($('sheet'),word,group,level,top,true);
   jel.mark($('status'),ok,ok?'Jól láttad!':'Ezt még gyakoroljuk!');
   $('next').textContent=kor.last?'Eredményem':'Következő szó →';$('next').hidden=false;
   $('next').scrollIntoView({block:'nearest'});
  };
  $('answers').append(b)
 }
}
$('next').onclick=()=>kor.advance(draw,result=>{save(level,{words:plan.words,round:(plan.round+1)%5});$('celebrate').innerHTML=ajandek('⭐','A szófejtés mestere','Minden szót megfejtettél!',result);screen('end')});
$('again').onclick=()=>start(level);
$('change').onclick=()=>screen('home');
document.querySelectorAll('#levels button').forEach((b,i)=>b.onclick=()=>start(i));

if (/^#szint=[123]$/.test(location.hash)) start(Number(location.hash.slice(-1))-1);
