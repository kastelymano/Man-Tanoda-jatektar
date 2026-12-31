const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
manoKep($('zizi'),6)
const levels=[...document.querySelectorAll('.levels button')]
const data=[
['hajó val','cipő vel','autó val','seprű vel','dió val','fésű vel','kakaó val','kendő vel','olló val','síp val','ecset vel','dob val','kéz vel','pad val','tér vel'],
['doboz val','méz vel','vonat val','szín vel','kanál val','füzet vel','kalap val','víz vel','kard val','könyv vel','bot val','szék vel','virág val','kép vel','pohár val'],
['busz val|A manók _ utaznak a tóhoz.','mész vel|A kertész _ keni be a fák törzsét.','lány val|Samu egy _ labdázik.','kulcs val|Pille _ nyitja az ajtót.','hegy vel|A völgy a _ együtt látszik a képen.',
'viasz val|Samu _ keni be a sílécet.','kalács val|Puszedli _ kínálja a vendégeket.','fény vel|A nap _ tölti meg a szobát.','jegy vel|A múzeumba _ léphetünk be.','rész vel|A mese még egy _ folytatódik.',
'ágy val|Az ablak az _ szemben van.','arany val|A ládikát _ díszítették.','narancs val|Lili _ tölti meg a kosarat.','kincs vel|A láda tele van _.','sirály val|A fiú egy _ találkozott.']
]
function markEnding(letters){return `<strong class="ending">${letters}</strong>`}
function markedRoot(q){return q.root.slice(0,-q.end.length)+markEnding(q.end)}
const parse=str=>{
 const [key,sentence]=str.split('|'),[root,base]=key.split(' ')

 const end=root.match(/(?:cs|gy|ny|sz|ty|ly|.)$/u)[0]
 const vowel='aáeéiíoóöőuúüű'.includes(end)
 const middle=vowel?'v':end[0]+end
 const left=vowel?root:root.slice(0,-end.length)
 const right=base.slice(1)
 return {root,base,sentence,end,vowel,middle,left,right,word:left+middle+right}
}
function mix(xs){
 const a=xs.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
let level,round,pos,part,q,missed,review
const bags=[[],[],[]]
function start(l,items=null,practice=false){
 level=l;levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 if(!items&&!bags[l].length)bags[l]=mix(data[l])
 round=items||bags[l].splice(0,5)
 pos=0;missed=new Set();review=practice
 $('collection').textContent='Itt gyűlnek majd a megfejtett szavak.'
 document.querySelector('details').open=false
 draw()
}
function score(n){
 $('counter').textContent=(review?'Gyakorlás · ':'')+(pos+1)+'. szó'
 $('stars').textContent='⭐'.repeat(n)+'☆'.repeat(round.length-n)
}
function choices(a){
 $('buttons').replaceChildren()
 $('buttons').className=part===1?'tiles':''
 for(const v of a){
  const b=document.createElement('button');b.textContent=v;b.onclick=()=>choose(v);$('buttons').append(b)
 }
}
function draw(){
 part=0;q=parse(round[pos]);score(pos)
 for(const b of document.querySelectorAll('#actions button'))b.hidden=true
 $('sentence').hidden=!q.sentence
 $('sentence').textContent=q.sentence?.replace('_','_____')||''
 $('root').innerHTML=markedRoot(q);$('suffix').textContent='?'
 $('result').className='';$('result').innerHTML=markedRoot(q)+'…'
 $('say').textContent='Melyik toldalék illik a szótőhöz? Válaszd ki!'
 $('msg').textContent='Mondd ki a szót a toldalékkal együtt!'
 choices(['-val','-vel'])
}
function choose(v){
 if(part===2)return
 const expected=part===0?'-'+q.base:q.middle
 if(v!==expected){
  missed.add(round[pos]);jel.sound(false)
  $('msg').textContent=part===0?'Próbáld ki a másik toldalékot is!':q.vowel?'Magánhangzó után a v megmarad.':q.end.length===2?'A kétjegyű betűnek csak az első jegyét kettőzd meg!':'Figyeld a szótő utolsó betűjét!'
  return
 }
 jel.sound(true)
 if(!part){
  $('suffix').textContent=v
  if(level>0){
   part=1
   $('say').textContent='A v a szótő utolsó hangjához hasonul. Melyik betűkapcsolat hiányzik?'
   $('result').innerHTML=q.left+'<b>___</b>'+q.right
   $('msg').textContent='Tedd a hiányzó részt a vonal helyére!'
   choices(mix([q.end,q.middle,q.end+'v']))
   return
  }
 }
 part=2;score(pos+1);choices([])
 $('say').textContent=q.vowel?'A szótő magánhangzóra végződik, ezért a v megmarad.':'A v a szótő utolsó hangjához hasonul. A szóban hosszú mássalhangzót ejtünk.'
 $('result').innerHTML=(q.vowel?markedRoot(q)+'v':q.left+markEnding(q.middle))+q.right;$('result').className='pop'
 if(q.sentence)$('sentence').innerHTML=q.sentence.replace('_','<b>'+$('result').innerHTML+'</b>')
 $('msg').innerHTML=markedRoot(q)+' + -'+q.base+' → '+$('result').innerHTML
 if(!pos)$('collection').replaceChildren()
 $('collection').insertAdjacentHTML('beforeend','<div>'+markedRoot(q)+' + -'+q.base+' → '+$('result').innerHTML+'</div>')
 $('next').hidden=false;$('next').textContent=pos+1<round.length?'Következő szó →':'Megnézem a jutalmam'
}
$('next').onclick=()=>{
 if(pos+1<round.length){pos++;draw();return}
 $('next').hidden=true;$('more').hidden=$('repeat').hidden=false
 $('retry').hidden=!missed.size;$('retry').textContent='Gyakorlom még ('+missed.size+')'
 unnep('A betűvarázs mestere','Zizi örül, hogy segítettél!',round.length+' szót alkottál.')
}
$('retry').onclick=()=>start(level,[...missed],true)
$('more').onclick=()=>start(level)
$('repeat').onclick=()=>start(level,round,review)
levels.forEach((b,i)=>b.onclick=()=>{if(level!==i)start(i)})
start(0)
