const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
manoKep($('zizi'),6)

function mix(xs){
 const a=xs.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const sets=[
['A kiskutya a kert|ben szaladgál.','A kiskutya beszalad a kert|be.','A cica a kosár|ban alszik.','Pille vizet tölt a pohár|ba.','A hal a tó|ban úszik.','Beni belép a terem|be.','Lili a füzeté|be ír.','Samu a konyhá|ban süt.'],
['A fecske a fészké|be repül.','A fecske a fészké|ben ül.','Zizi almát tesz a táská|ba.','A béka a nádas|ba ugrik.','Dió az erdő|ben sétál.','A labda a gödör|be gurul.','Csiling a pékség|ben vásárol.','A vonat befut az alagút|ba.'],
['A méhecske a kaptár|ban pihen.','A méhecske berepül a kaptár|ba.','A gyerekek a medencé|ben úsznak.','Puszedli a teájá|ba mézet kever.','A levél a postaládá|ban lapul.','A sün a bokor|ban motoszkál.','A szél leveleket sodor az árok|ba.','A színes golyó a doboz|ban gurul ide-oda.'],
['A nyuszi az üreg|be ugrik.','A nyuszi az üreg|ben mocorog.','A gyerekek nevetve futnak a víz|be.','Samu az iskolá|ban rajzol.','A patak a folyó|ba ömlik.','Pille a virágot a kék vázá|ba teszi.','A mókus az odújá|ban mogyorót rágcsál.','A pillangó a napsütés|ben röpköd.']
]
let roundNo=-1,cards,selected,drag
const play=$('play'),zones=[...document.querySelectorAll('.zone')]
function start(fresh){
 if(fresh)roundNo=(roundNo+1)%sets.length
 selected=null
 $('actions').hidden=true
 $('msg').textContent=''
 $('say').textContent='Húzd a mondatokat a megfelelő kérdés alá! Koppinthatsz is a mondatra, majd a kérdésre.'
 for(const el of [...zones,$('tray')])el.replaceChildren()
 cards=mix(sets[roundNo]).map(text=>{
 const b=document.createElement('button')
 b.className='note';b.textContent=text.replace('|','');b.raw=text
 b.answer=Number(!/\|b[ae]n\b/.test(text))
 $('tray').append(b);return b
 })
 update();window.scrollTo(0,0)
}
function update(){
 const left=$('tray').childElementCount
 $('progress').textContent=(roundNo+1)+'. kör　'+(8-left)+'/8 mondat'
 $('check').hidden=left>0
 for(const b of cards)b.setAttribute('aria-pressed',String(selected===b))
}
function place(b,z){
 if(!b||b.disabled)return
 b.className='note';b.textContent=b.raw.replace('|','')
 zones[z].append(b);selected=null;$('msg').textContent=''
 update()
}
play.onclick=e=>{
 const b=e.target.closest('.note'),target=e.target.closest('[data-zone]')
 if(b&&!b.disabled){selected=selected===b?null:b;update()}
 else if(target&&selected)place(selected,+target.dataset.zone)
}
play.onpointerdown=e=>{
 const b=e.target.closest('.note')
 if(!b||b.disabled||!e.isPrimary||e.button!==0)return
 drag={b,id:e.pointerId,x:e.clientX,y:e.clientY}
 b.setPointerCapture(e.pointerId)
}
function hit(x,y){return document.elementFromPoint(x,y)?.closest('[data-zone]')}
function follow(){
 if(!drag?.copy)return
 const {x,y,copy}=drag
 copy.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate(-3deg)'
 if(y<55)scrollBy(0,-9)
 if(y>innerHeight-42)scrollBy(0,9)
 play.querySelector('.over')?.classList.remove('over')
 hit(x,y)?.classList.add('over')
 requestAnimationFrame(follow)
}
play.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 if(!drag.copy&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
 drag.x=e.clientX;drag.y=e.clientY
 if(!drag.copy){
 const c=drag.copy=drag.b.cloneNode(true)
 c.style.cssText='position:fixed;left:0;top:0;pointer-events:none;z-index:999;opacity:.85;width:'+drag.b.offsetWidth+'px'
 document.body.append(c);follow()
 }
}
play.onpointerup=play.onpointercancel=e=>{
 if(drag?.id!==e.pointerId)return
 const {copy,b}=drag;drag=null
 if(!copy)return
 copy.remove();play.querySelector('.over')?.classList.remove('over')
 const t=hit(e.clientX,e.clientY)
 if(e.type==='pointerup'&&t){
 const skip=ev=>{if(ev.target===b)ev.stopImmediatePropagation()}
 play.addEventListener('click',skip,true);setTimeout(()=>play.removeEventListener('click',skip,true),250)
 place(b,+t.dataset.zone)
 }
}
$('check').onclick=()=>{
 if($('tray').childElementCount)return
 selected=null;update()
 let errors=0
 for(const b of cards){
 const good=b.parentElement===zones[b.answer]
 b.disabled=good;b.className='note '+(good?'good':'bad')
 b.innerHTML=good?'✓ '+b.raw.replace(/\|(ban|ben|ba|be)/,'<strong>$1</strong>'):'<b>✕</b> '+b.raw.replace('|','')
 if(!good)errors++
 }
 jel.sound(!errors)
 $('say').textContent=errors?'Olvasd el újra a ✕ jelű mondatokat, és tedd át őket a másik oszlopba!':'Ügyes vagy! Figyeld meg a kiemelt toldalékokat!'
 $('msg').textContent=errors?'Még '+errors+' mondatot javíthatsz.':'Mind a nyolc mondat a helyére került!'
 $('check').hidden=!errors;$('actions').hidden=!!errors
 if(errors)play.querySelector('.bad').scrollIntoView({block:'center'})
}
$('more').onclick=()=>start(true)
$('again').onclick=()=>start(false)
$('reward').onclick=()=>unnep('A mondatok mestere','Zizi örül, hogy segítettél!','8 mondatot válogattál szét.')
start(true)
