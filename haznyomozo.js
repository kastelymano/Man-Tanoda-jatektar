const $=id=>document.getElementById(id)
const ids=homes.map(h=>h[0])
const shuffle=a=>{
 a=a.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const facts=[
 ['Van kéménye.','06','Nincs kéménye.'],
 ['Az ajtó fölött is van ablaka.','167','Az ajtó fölött nincs ablaka.'],
 ['A tetején nagy levelek vannak.','235','A tetején nincsenek nagy levelek.'],
 ['A tetején csengő vagy zászló van.','78','A tetején se csengő, se zászló nincs.'],
 ['Eper vagy tök alakú.','23'],
 ['A tetején zászló leng, vagy négy vitorlája van.','17'],
 ['Van kéménye, vagy teáskanna alakú.','064'],
 ['Makk vagy gomba alakú.','56'],
 ['A tetején csengő van, vagy teáskanna alakú.','84'],
 ['A tetején fehér pöttyök vagy nagy levelek vannak.','6235']
]
const anchors=['a cukorbotokkal díszített ház','a szélmalom','az eperház','a tökház','a teáskanna alakú ház','a makkház','a gombaház','a zászlós torony','a csengős ház']
function rules(order,l){
 const last=order.length-1
 const list=facts.slice(0,l===0?3:l===1?6:10).flatMap(([yes,group,no])=>{
  const has=i=>group.includes(order[i])
  return no?[[yes,has],[no,i=>!has(i)]]:[[yes,has]]
 })
 if(l===0)return [list,[['Nem a bal szélen áll.',i=>i!==0],['Nem a jobb szélen áll.',i=>i!==last]]]
 const place=[['A sor egyik szélén áll.',i=>i===0||i===last],['Nem a sor szélén áll.',i=>i>0&&i<last]]
 order.forEach((id,j)=>{
  const a=anchors[id]
  const subject=a[0].toUpperCase()+a.slice(1)
  place.push([subject+'tól balra áll.',i=>i<j],[subject+'tól jobbra áll.',i=>i>j])
  if(l===2)place.push([subject+' egyik szomszédja.',i=>Math.abs(i-j)===1],
   ['Közte és '+a+' között pontosan egy ház van.',i=>Math.abs(i-j)===2],
   ['Legalább egy másik ház áll közte és '+a+' között.',i=>Math.abs(i-j)>1])
 })
 return [list,place]
}
// Minden nyom szükséges. Bármelyiket elhagyva legalább két ház marad.
function solve(order,clues){
 return order.filter((_,i)=>clues.every(([,test])=>test(i)))
}
function make(l,used){
 for(let attempt=0;attempt<500;attempt++){
  const order=shuffle(ids).slice(0,3+l)
  const [features,positions]=rules(order,l)
  for(const a of shuffle(features))for(const b of shuffle(positions)){
   if(solve(order,[a,b]).length<(l===2?2:1))continue
   for(const c of l===2?shuffle(features.concat(positions)):[null]){
    const clues=c?[a,b,c]:[a,b],answer=solve(order,clues)
    if(answer.length!==1||used.has(answer[0]))continue
    if(clues.some(t=>solve(order,clues.filter(r=>r!==t)).length<2))continue
    used.add(answer[0]);return [order,...clues]
   }
  }
 }
 throw Error('Nincs megfelelő feladvány')
}
function pack(l){const used=new Set();return [0,1,2].map(()=>make(l,used))}
const cases=[0,1,2].map(pack)
const matches=(order,i,rule)=>rule(i)
const buttons=[...document.querySelectorAll('.levels button')];
const progress=cases.map(()=>({round:0,done:false,miss:new Set()}));
let level = ({'#szint=2':1, '#szint=3':2})[location.hash] ?? 0;
function draw(){
 const state=progress[level], [order,...clues]=cases[level][state.round];
 const done=state.done;
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(level===i)));
 $('round').textContent=(state.round+1)+'. ügy / 3';
 const score=state.round+Number(done);
 $('score').textContent='★'.repeat(score)+'☆'.repeat(3-score);
 $('score').setAttribute('aria-label',score+' csillag a háromból');
 $('next').hidden=!done;
 $('next').textContent=state.round===2?'Jelvényem':'Következő ügy';
 $('help').hidden=done;
 $('row').dataset.n=order.length;
 $('row').replaceChildren();$('clues').replaceChildren();
 for(const [text] of clues){const li=document.createElement('li');li.textContent=text;$('clues').append(li)}
 const failures=i=>clues.findIndex(([,rule])=>!matches(order,i,rule));
 const solution=[...order].findIndex((_,i)=>failures(i)<0);
 function tell(message,bad=false){
  $('feedback').textContent=message;
  $('feedback').classList.toggle('retry',bad);
 }
 tell(done?'Megtaláltad a keresett házikót!':'Olvasd el a nyomokat, majd koppints a keresett házikóra!');
 if(done)jel.mark($('feedback'),true,$('feedback').textContent);
 function mark(n){[...$('clues').children].forEach((li,i)=>li.classList.toggle('mark',n===i))}
 $('help').onclick=()=>{
  const idx=clues.findIndex(([,rule])=>[...order].some((id,i)=>!state.miss.has(id)&&!matches(order,i,rule)));
  if(idx<0){tell('Már csak egy ház maradt. Koppints rá!');return}
  mark(idx);
  const candidates=[...order].filter((id,i)=>!state.miss.has(id)&&matches(order,i,clues[idx][1]));
  tell((idx===0?'Az ':'A ')+(idx+1)+'. nyom alapján közülük válassz: '+candidates.map(id=>order.indexOf(id)+1).join(', ')+'.');
 };
 [...order].forEach((id,i)=>{
  const b=document.createElement('button');
  b.className='elf';
  const [,name,sheet,x,y]=homes.find(h=>h[0]===id);
  b.classList.add('h'+id);
  b.setAttribute('aria-label',(i+1)+'. ház, '+name);
  b.innerHTML='<span class="sprite"></span><b>'+(i+1)+'</b>';
  b.firstChild.style.background='url(otthon-'+sheet+'.webp) '+x+'% '+y+'% / '+(sheet==='uj'?'200% 200%':'300% 200%')+' no-repeat';
  if(state.miss.has(id))b.classList.add('wrong');
  if(done&&i===solution)b.classList.add('right');
  b.disabled=done||state.miss.has(id);
  b.onclick=()=>{
   if(state.done)return;
   const bad=failures(i);
   jel.sound(bad<0);
   if(bad>=0){
    state.miss.add(id);b.classList.add('wrong');b.disabled=true;mark(bad);
    jel.mark($('feedback'),false,'Ez a házikó nem illik a kiemelt nyomhoz. Olvasd el újra, és próbálkozz tovább!');
    return;
   }
   state.done=true;draw();
   if(state.round===2)window.tanodaBefejezes?.();
   $('next').focus({preventScroll:true});
  };
  $('row').append(b);
 });
}
$('repeat').textContent='Új ügyek';
buttons.forEach((b,i)=>b.onclick=()=>{level=i;draw()});
$('next').onclick=()=>{
 const state=progress[level];
 if(!state.done)return;
 if(state.round===2){
  $('winner').textContent=['Ügyes nyomkereső','Szemfüles nyomozó','Mesterdetektív'][level]+' lettél!';
  $('result').textContent=progress.every(s=>s.round===2&&s.done)?'Mind a kilenc ügyet megoldottad! Puszedli büszke rád.':'Három ügy, három csillag! Köszönöm, hogy segítettél. Puszedli';
  $('advance').textContent=level<2?'Következő szint':'Vissza a házakhoz';
  $('award').querySelector('.medal').outerHTML=ajandek('⭐','','','').split('<h2')[0].replace('class="gift"','class="gift medal"');
  $('award').showModal();return;
 }
 state.round++;state.miss.clear();state.done=false;draw();
};
$('advance').onclick=()=>{$('award').close();if(level<2)level++;draw()};
$('repeat').onclick=()=>{$('award').close();cases[level]=pack(level);progress[level]={round:0,done:false,miss:new Set()};draw()};
draw();