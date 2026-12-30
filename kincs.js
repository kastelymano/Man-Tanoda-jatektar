const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
manoKep($('dio'),5)
const welcome=$('say').textContent
const lv=[...document.querySelectorAll('.levels button')]
const ids=[0,8,5,4]
const ranks=['első','második','harmadik','negyedik','ötödik','hatodik']
function shuffle(a){
 a=a.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function puzzle(level){
 const nums=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4+level)
 const sorted=nums.slice().sort((a,b)=>a-b)
 const low=sorted[0],high=sorted.at(-1)
 const fixed=[['A legkisebb szám.',low],['A legnagyobb szám.',high]]
 if(level===0){
  const who=nums.map((n,i)=>[names[ids[i]]+' száma.',n])
  const first=shuffle(fixed)[0]
  return {nums,hints:shuffle([first,...shuffle(who.filter(h=>h[1]!==first[1])).slice(0,2)])}
 }
 if(nums.join('')===sorted.join('')||nums.join('')===sorted.slice().reverse().join(''))return null
 const parity=[],positions=[],edges=[],neighbors=[]
 for(const p of [0,1]){
  const list=nums.filter(x=>x%2===p),kind=p?'páratlan':'páros'
  if(list.length<2)return null
  parity.push(['A legkisebb '+kind+' szám.',Math.min(...list)],['A legnagyobb '+kind+' szám.',Math.max(...list)])
  edges.push(['Balról az első '+kind+' szám.',list[0]],['Jobbról az első '+kind+' szám.',list.at(-1)])
 }
 for(const [i,n] of nums.entries()){
  const rank=(i===0||i===4?'az ':'a ')+ranks[i]+' szám.'
  positions.push(['Balról '+rank,n],['Jobbról '+rank,nums.at(-i-1)])
 }
 positions[0][0]='A sor első száma.'
 positions[1][0]='A sor utolsó száma.'
 for(const [label,n] of fixed){
  const i=nums.indexOf(n),base=label.slice(0,-1)
  if(i>0)neighbors.push([base+' bal oldali szomszédja.',nums[i-1]])
  if(i<nums.length-1)neighbors.push([base+' jobb oldali szomszédja.',nums[i+1]])
 }
 const hints=[]
 for(const group of level===1?[fixed,parity,positions,positions.filter(x=>x[0].startsWith('A sor'))]:[neighbors,edges,parity,positions]){
  const pick=shuffle(group).find(x=>!hints.some(h=>h[1]===x[1]))
  if(!pick)return null
  hints.push(pick)
 }
 return {nums,hints:shuffle(hints)}
}
function bank(l){
 const found=new Map()
 while(found.size<20){
  const q=puzzle(l)
  if(q)found.set(q.hints.map(h=>h[1]).join(''),q)
 }
 return [...found.values()]
}
const banks=[0,1,2].map(bank)
const decks=[[],[],[]]
let level=0,round,pos,q,entry,cursor,won
function choose(l){level=l;lv.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))}
lv.forEach((b,i)=>b.onclick=()=>choose(i))
function start(replay=false){
 if(!replay){
  if(!decks[level].length)decks[level]=shuffle(banks[level])
  round=decks[level].splice(0,5)
 }
 document.body.classList.add('playing')
 $('home').hidden=true
 $('controls').hidden=$('game').hidden=false
 $('say').textContent=level?'Minden nyom a sárga számsorra vonatkozik. Koppints a számokra a nyomok sorrendjében!':'Olvasd el a nyomokat! A láda alatti számokkal állítsd be a kódot!'
 pos=0;show()
}
function draw(){
 $('lock').replaceChildren()
 entry.forEach((n,i)=>{
  const b=document.createElement('button')
  b.textContent=n||'–';b.disabled=won
  b.setAttribute('aria-label',(i+1)+'. számjegy: '+(n||'üres'))
  if(cursor===i&&!won)b.className='active'
  b.onclick=()=>{cursor=i;draw()}
  $('lock').append(b)
 })
}
function show(){
 document.querySelectorAll('.spark').forEach(s=>s.remove())
 q=round[pos];won=false;cursor=0;entry=q.hints.map(()=>null)
 $('score').textContent=(pos+1)+'. láda　'+ '⭐'.repeat(pos)+'☆'.repeat(5-pos)
 $('chest').className=''
 $('next').hidden=$('finish').hidden=true
 $('keys').hidden=$('check').hidden=false
 $('friends').replaceChildren()
 if(level===0)q.nums.forEach((n,i)=>{
  const f=document.createElement('figure')
  f.innerHTML='<div></div><b>'+n+'</b>'+names[ids[i]]
  manoKep(f.firstChild,ids[i]);$('friends').append(f)
 })
 $('clues').innerHTML=q.hints.map(h=>'<li>'+h[0]+'</li>').join('')
 $('source').hidden=$('erase').hidden=!level
 if(level)$('source').append($('keys'))
 else $('controls').prepend($('keys'))
 $('keys').replaceChildren()
 for(const n of level?q.nums:[...q.nums].sort((a,b)=>a-b).concat('⌫')){
  const b=document.createElement('button');b.textContent=n
  if(n==='⌫')b.setAttribute('aria-label','Törlés')
  b.onclick=()=>type(n);$('keys').append(b)
 }
 $('msg').textContent='';draw();window.scrollTo(0,0)
}
function type(n){
 if(won)return
 $('msg').textContent=''
 if(n==='⌫'){
  if(cursor===entry.length||!entry[cursor])cursor=Math.max(0,cursor-1)
  entry[cursor]=null
 }else{
  if(cursor===entry.length)return
  entry[cursor]=n
  cursor=entry.indexOf(null)
  if(cursor<0)cursor=entry.length
 }
 draw()
}
$('erase').onclick=()=>type('⌫')
$('check').onclick=()=>{
 if(won)return
 if(entry.includes(null)){$('msg').textContent='Tölts ki minden helyet!';return}
 won=q.hints.every((h,i)=>h[1]===entry[i])
 jel.sound(won)
 if(!won){
  entry.fill(null);cursor=0;draw()
  $('msg').textContent='A zár még tart. Olvasd el újra a nyomokat!'
  return
 }
 draw();$('erase').hidden=$('check').hidden=true
 $('keys').hidden=!level
 for(const b of $('keys').children)b.disabled=true
 $('chest').className='open'
 $('score').textContent=(pos+1)+'. láda　'+'⭐'.repeat(pos+1)+'☆'.repeat(4-pos)
 for(let i=0;i<14;i++){
  const star=document.createElement('i');star.className='spark';star.textContent='★'
  star.style.setProperty('--x',(Math.random()*300-150)+'px')
  star.style.setProperty('--y',(-85-Math.random()*70)+'px');star.style.animationDelay=(.62+Math.random()*.42)+'s'
  $('attic').append(star);setTimeout(()=>star.remove(),2600)
 }
 if(pos===4)window.tanodaBefejezes?.()
 $('msg').textContent=pos===4?'Mind az öt ládát kinyitottad!':'Kattant a zár! Megtaláltad a csillagot!'
 $('next').hidden=false;$('next').textContent=pos===4?'Megnézem a jutalmam':'Következő láda'
}
$('next').onclick=()=>{
 if(pos<4){pos++;show();return}
 unnep('A kódfejtés mestere','Dióval mind az öt kincset megtaláltad!', '⭐ 5 / 5')
}
$('again').onclick=()=>start(true)
$('more').onclick=$('start').onclick=()=>start()
$('back').onclick=()=>{
 document.body.classList.remove('playing')
 $('game').hidden=$('controls').hidden=true;$('home').hidden=false
 $('say').textContent=welcome;$('chest').className='';$('lock').textContent='🔒'
 window.scrollTo(0,0)
}
document.addEventListener('keydown',e=>{
 if($('controls').hidden||won||e.ctrlKey||e.altKey||e.metaKey)return
 if(q.nums.includes(+e.key))type(+e.key)
 if(e.key==='Backspace'){e.preventDefault();type('⌫')}
})
choose(0);$('back').click()
for(let row=0;row<5;row++){
 for(let i=0;i<5+row;i++){
  const coin=document.createElement('i')
  coin.style.left=(22-row*5.5+i*11)+'%'
  coin.style.top=(row*9+Math.random()*5)+'px'
  coin.style.transform='rotate('+(Math.random()*35-17)+'deg)'
  $('coins').append(coin)
 }
}
