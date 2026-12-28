function mix(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function ink(c,s,paper=false){
 c.width=paper?1000:240;c.height=paper?300:240
 const ctx=c.getContext('2d')
 ctx.font='140px Tanoda'
 const m=ctx.measureText(s),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight
 const scale=paper?Math.min(1.12,900/w):Math.min(1.13,182/w,178/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent))
 ctx.translate(c.width/2,paper?201:120)
 ctx.scale(scale,scale)
 if(paper)for(const y of [-133,-70,0,67]){
 ctx.fillStyle=y?'#cadfeb':'#85abcb';ctx.fillRect(-1200,y,2400,y?2:4)
 }
 ctx.fillStyle='#153858'
 const origin=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2
 ctx.fillText(s,origin,paper?0:(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)
 // A tt17 N–á kötése az N–ó mintájára, a 140 px-es betűrajzhoz igazítva.
 if(paper&&s.startsWith('Ná')){
  const stem=origin-m.actualBoundingBoxLeft+116
  ctx.beginPath()
  ctx.moveTo(stem,-19)
  ctx.bezierCurveTo(stem+14,-23,stem+34,-39,stem+50,-54)
  ctx.strokeStyle=ctx.fillStyle
  ctx.lineWidth=10.5
  ctx.lineCap='round'
  ctx.stroke()
 }
}
const $=id=>document.getElementById(id)
document.querySelector('header').append($('hangkapcsolo'))
const sets=[
 ['Puszedli Dió Zizi Lili','Beni Kata Misi Éva','Feri Nóra Samu Pille','Ági Dóra Vera Luca'],
 ['Tamás Bence Gábor Petra Ilona','Katalin Nándor Júlia Emese Róbert','Viktor Orsolya László Edit Fanni','Zalán Márton Ádám Judit Péter'],
 ['Bálint Dániel Eszter Kristóf Mátyás|F U Z','József Viktória András Réka Tibor|G U É','Miklós Dorottya Gergő Ibolya Patrik|F Ü Z','Ferenc Borbála Zoltán Ágnes Henrik|P U T']
]
const levels=[...document.querySelectorAll('nav button')],decks=[[],[],[]]
let level,round,letters,names,selected,solved,drag,ready=false
function choose(l){
 level=l;levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 $('play').hidden=$('finish').hidden=true;$('go').hidden=false
 $('hint').textContent=['A huncut radír eltüntette a kezdőbetűket! A nyomtatott nevek segítenek.','A huncut radír eltüntette a kezdőbetűket. Ismerd fel a neveket!','Pótold a kezdőbetűket! Három betűre nem lesz szükséged.'][l]
}
levels.forEach((b,i)=>b.onclick=()=>choose(i));choose(0)
function draw(c,name,full){
 const w=c.clientWidth,h=c.clientHeight
 if(!w||!h)return
 c.width=w*3;c.height=h*3
 const ctx=c.getContext('2d');ctx.font='140px Tanoda'
 const s=full?name:name.slice(1),m=ctx.measureText(s)
 const scale=Math.min(h/276,w*.74/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight+8))
 ctx.scale(3,3);ctx.translate(0,h*.68)
 for(const y of [-133,-70,0,67]){
  ctx.fillStyle=y?'#cadfeb':'#85abcb';ctx.fillRect(0,y*scale,w,y?1:1.75)
 }
 ctx.scale(scale,scale)
 const x=(full?w*.035:w*.24)/scale
 ctx.fillStyle='#153858';ctx.fillText(s,x+m.actualBoundingBoxLeft,0)
 if(full&&name.startsWith('Ná')){
  ctx.beginPath();ctx.moveTo(x+116,-19);ctx.bezierCurveTo(x+130,-23,x+150,-39,x+166,-54)
  ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=10.5;ctx.lineCap='round';ctx.stroke()
 }
}
function redraw(){if(!$('play').hidden)for(const [i,b] of [...$('rows').children].entries())draw(b.querySelector('canvas'),names[i],solved.has(i))}
window.addEventListener('resize',redraw)
function select(b){
 selected=b
 for(const t of $('tray').children)t.setAttribute('aria-pressed',t===b)
}
function update(){
 $('count').textContent=solved.size+' / '+names.length+' név'
 $('stars').textContent='⭐'.repeat(solved.size)+'☆'.repeat(names.length-solved.size)
}
function place(i){
 if(solved.has(i))return
 if(!selected){$('msg').textContent='Előbb válassz egy nagybetűt!';return}
 const good=letters[+selected.dataset.n]===names[i][0]
 jel.sound(good)
 if(!good){$('msg').textContent='Próbálj egy másik kezdőbetűt!';select(null);return}
 solved.add(i);selected.disabled=true;select(null)
 const b=$('rows').children[i];b.disabled=true;b.querySelector('.gap').remove();b.setAttribute('aria-label',names[i])
 draw(b.querySelector('canvas'),names[i],true);update()
 $('msg').textContent='Szép munka!'
 if(solved.size===names.length){
  $('tools').hidden=true;$('finish').hidden=false
  unnep('A kezdőbetűk mestere','Minden név visszakapta a kezdőbetűjét!', '⭐ '+names.length+' / '+names.length)
 }
}
function start(replay=false){
 if(!ready)return
 if(!replay){
  if(!decks[level].length)decks[level]=mix([...sets[level]])
  round=decks[level].pop()
 }
 const [words,extra]=round.split('|')
 names=words.split(' ');letters=mix(names.map(s=>s[0]).concat(extra?extra.split(' '):[]))
 selected=null;solved=new Set()
 $('finish').hidden=$('go').hidden=true;$('tools').hidden=$('play').hidden=false
 $('hint').textContent='Húzd a nagybetűt a név elejére, vagy koppints a betűre, majd a helyére!'
 $('rows').replaceChildren(...names.map((name,i)=>{
  const b=document.createElement('button');b.className='row'
  b.innerHTML='<span class="line"><canvas></canvas><span class="gap">?</span></span>'+(level===0?'<span class="print">'+name+'</span>':'')
  b.setAttribute('aria-label',level?('Hiányzó kezdőbetű, '+name.slice(1)):name)
  b.onclick=()=>place(i);return b
 }))
 $('tray').replaceChildren(...letters.map((s,i)=>{
  const b=document.createElement('button'),c=document.createElement('canvas')
  b.className='tile';b.dataset.n=i;b.setAttribute('aria-label',s);ink(c,s);b.append(c)
  b.onclick=()=>select(selected===b?null:b)
  b.onpointerdown=e=>{
   if(drag||!e.isPrimary||e.button!==0)return
   b.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,b}
  }
  return b
 }))
 $('msg').textContent=level===2?'Három betű kimarad.':'Melyik betű hová illik?'
 update();redraw();$('play').scrollIntoView({block:'nearest'})
}
function hit(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('.row:not(:disabled)')}
document.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.c){
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
  const c=document.createElement('canvas');drag.c=c;c.className='tile copy';ink(c,letters[+drag.b.dataset.n]);document.body.append(c)
 }
 drag.c.style.left=e.clientX+'px';drag.c.style.top=e.clientY+'px'
 document.querySelector('.over')?.classList.remove('over');hit(e)?.classList.add('over')
}
document.onpointerup=document.onpointercancel=e=>{
 if(!drag||e.pointerId!==drag.id)return
 const {b,c}=drag;drag=null
 if(!c)return
 c.remove();document.querySelector('.over')?.classList.remove('over')
 const old=b.onclick;b.onclick=null;setTimeout(()=>b.onclick=old,0)
 const dest=hit(e)
 if(e.type==='pointerup'&&dest){select(b);place([...$('rows').children].indexOf(dest))}
}
$('openNames').onclick=()=>{
 $('names').replaceChildren(...names.map(name=>{
  const c=document.createElement('canvas');ink(c,name,true);c.setAttribute('aria-label',name);return c
 }))
 $('collection').showModal()
}
$('closeNames').onclick=()=>$('collection').close()
$('go').onclick=$('more').onclick=()=>start()
$('again').onclick=()=>start(true)
document.fonts.load('140px Tanoda').then(()=>{ready=true;$('go').disabled=false})
