const $=id=>document.getElementById(id);
document.querySelector('nav').append($('hangkapcsolo'));
const names=['Könnyű','Közepes','Nehéz'];
function mix(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function paint(canvas,word,group,level,top,clean=false){
 const c=canvas.getContext('2d');
 const grad=(a,b,x,y)=>{const g=c.createLinearGradient(0,a,0,b);g.addColorStop(0,x);g.addColorStop(1,y);return g};
 c.fillStyle=grad(0,340,'#ffdea0','#df964d');c.fillRect(0,0,1000,340);
 for(let j=0;j<28;j++){
  c.beginPath();for(let x=0;x<=1000;x+=5)c.lineTo(x,j*14-9+5*Math.sin(x/61+j/3)+4*Math.cos(x/27+j));
  c.strokeStyle=j%3?'#ae592319':'#ffffef33';c.lineWidth=j%4+1;c.stroke()
 }
 for(const x of [36,964])for(const y of [36,304]){
  c.beginPath();c.arc(x,y,12,0,7);c.fillStyle=grad(y-12,y+10,'#b38354','#593723');c.fill()
 }
 c.font='bold 180px Arial,sans-serif';
 const size=Math.min(192,180*842/Math.max(...group.map(w=>c.measureText(w).width)));
 c.font='bold '+size+'px Arial,sans-serif';c.textAlign='center';
 const y=170+size*.285;
 c.fillStyle='#452410';c.fillText(word,500,y);
 if(clean)return;
 const edge=y-size*(level===0?.175:.275);
 c.save();c.translate(0,edge);if(top)c.scale(1,-1);
 c.beginPath();c.moveTo(-5,340);
 for(let x=-5;x<=1005;x+=2)c.lineTo(x,(level===2?size*.136:4)*Math.sin(x/48)+3*Math.sin(x/18)+2*Math.cos(x/11));
 c.lineTo(1005,340);c.closePath();c.shadowColor='#49281866';c.shadowBlur=10;
 c.fillStyle=grad(-15,150,'#ffffff','#b6ddf7');c.fill();c.shadowBlur=0;c.clip();
 for(let i=0;i<56;i++){
  const x=i*157%1000,z=17+i*47%165;
  c.fillStyle=i%3?'#ffffffba':'#83c3ed66';c.beginPath();c.arc(x,z,2+i%4,0,7);c.fill()
 }
 c.restore()
}
paint(document.querySelector('canvas'),'hóesés',['hóesés'],0,false);
let kor,tasks,level,plan;
const plans=[];
const key=i=>'mano.behavazott.v3.'+i;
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
 $('prompt').textContent='Melyik szó bújik meg a hó alatt?';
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
   $('prompt').textContent='Ez volt a táblán!';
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
