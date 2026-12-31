const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
manoKep($('pille'),8)
const flowers=[
 ['k a r t e é p l s sz i','kar kap kép kér kert kapa két keret kréta kalap kel kell kés kész kis'],
 ['m a l o s e t r á gy é','mos mese most motel matat mell mellett mama mar más mer már megy mesél magyar'],
 ['t ó e a l r á i k sz ö','tea tele tál tár talál terel telel tarka takar teker tök tör tesz'],
 ['sz a e i l m á o t é r','szem szel szia szám szál száll szalma szalámi szelet szél szár szamár'],
 ['cs a e i é k p l á o r','csap csak csepp csekk csipke csali csal csáp csere csillár cserép csiperke']
]
const petalColors=[['#ffb4cc','#eb548c','#b03e66'],['#e3ceff','#ae82e5','#71448f'],['#ffc59c','#fc7853','#b24824'],['#bde7ff','#73baf8','#3177ad'],['#ffd4ef','#ec70ca','#a63f81']]
const levels=[...document.querySelectorAll('.levels button')]
const split=w=>w.match(/dzs|cs|dz|gy|ly|ny|sz|ty|zs|./gu)
let level,index,goal,letters,chosen,found,hints,finished
function drawWord(){
 $('word').textContent=chosen.join('').toUpperCase()
 $('erase').disabled=chosen.length===1
}
function add(v){
 if(finished)return
 chosen.push(v);drawWord();$('info').textContent=''
}
function start(l,i){
 level=l;index=i;goal=[3,5,7][l];finished=false
 found=new Set()
 letters=flowers[i][0].split(' ').slice(0,7+l*2)
 hints=flowers[i][1].split(' ').filter(w=>split(w).every(v=>letters.includes(v)))
 levels.forEach((b,j)=>b.setAttribute('aria-pressed',j===l))
 const f=$('flower')
 f.replaceChildren()
 const n=letters.length-1
 const palette=petalColors[(l+i)%5]
 f.style.cssText='--width:'+ [32,26,21][l]+'%;--light:'+palette[0]+';--deep:'+palette[1]+';--edge:'+palette[2]
 letters.slice(1).forEach((v,j)=>{
  let a=j*2*Math.PI/n,b=document.createElement('button')
  b.style.cssText='left:'+(50+26*Math.sin(a))+'%;top:'+(50-26*Math.cos(a))+'%;--a:'+a+'rad'
  b.innerHTML='<span>'+v.toUpperCase()+'</span>';b.onclick=()=>add(v);f.append(b)
 })
 const core=document.createElement('button')
 core.textContent=letters[0].toUpperCase();core.className='core';core.onclick=()=>add(letters[0]);f.append(core)
 $('words').replaceChildren();$('butterflies').replaceChildren()
 chosen=[letters[0]];drawWord()
 $('info').textContent='Alkoss legalább hárombetűs szavakat!'
 $('repeat').hidden=true;$('bar').hidden=false;$('hint').hidden=false
 $('another').textContent='Másik virág'
 count()
}
function count(){$('progress').textContent='Szógyűjtemény · '+found.size+' / '+goal}
$('erase').onclick=()=>{if(chosen.length>1)chosen.pop();drawWord();$('info').textContent=''}
$('hint').onclick=()=>{
 const h=hints.find(x=>!found.has(x))
 if(h){let a=split(h);$('info').textContent='Egy ötlet: '+a.map((v,i)=>i===1?'_':v.toUpperCase()).join(' ')}
}
$('submit').onclick=()=>{
 const w=chosen.join('')
 if(split(w).length<3){$('info').textContent='Még túl rövid. Tegyél hozzá egy betűt!';return}
 if(found.has(w)){$('info').textContent='Ezt már megtaláltad! Próbálj másikat!';chosen=[letters[0]];drawWord();return}
 if(!lexicon.has(w)&&!hints.includes(w)){$('info').textContent='Ez a szó nincs a gyűjteményemben. Próbálj másikat!';jel.sound(false);return}
 found.add(w);jel.sound(true);count()
 let chip=document.createElement('span');chip.textContent=w;$('words').append(chip)
 let butterfly=document.createElement('i');butterfly.textContent='🦋'
 let k=found.size-1;butterfly.style.cssText=(k%2?'right':'left')+':1%;top:'+([2,2,78,78,40,40,60][k])+'%;filter:hue-rotate('+k*49+'deg)'
 $('butterflies').append(butterfly)
 chosen=[letters[0]];drawWord()
 $('info').textContent='Ügyes vagy! Megérkezett egy pillangó!'
 if(found.size===goal){
  finished=true;window.tanodaBefejezes?.();$('bar').hidden=true;$('hint').hidden=true;$('repeat').hidden=false;$('another').textContent='Új virág'
  $('info').textContent='Mind a '+goal+' szót megtaláltad!'
  unnep('A szóvirágok mestere','Minden pillangó megérkezett!',goal+' szót gyűjtöttél.')
 }
}
levels.forEach((b,i)=>b.onclick=()=>{if(i!==level)start(i,i===2?3:i)})
$('another').onclick=()=>start(level,(index+1)%flowers.length)
$('repeat').onclick=()=>start(level,index)
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||finished||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='Backspace'){e.preventDefault();$('erase').click()}
 else if(e.key==='Enter'&&document.activeElement.tagName!=='BUTTON')$('submit').click()
 else if(letters.includes(e.key.toLowerCase()))add(e.key.toLowerCase())
})
const initialLevel=({'#szint=2':1,'#szint=3':2})[location.hash]||0;start(initialLevel,[0,1,3][initialLevel])
