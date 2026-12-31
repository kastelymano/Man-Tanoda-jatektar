const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
document.querySelector('nav a').href='index.html#szoto'
const levels=[...document.querySelectorAll('.levels button')]
const pairs=[['ban','ben'],['ból','ből'],['ba','be'],['ra','re'],['ról','ről'],['nak','nek'],['tól','től'],['nál','nél']]
const data=[
 ['ház',0,0,'Miben? A kiscica a _ alszik.'],
 ['kert',1,1,'Miből? Csiling a _ hozta be a friss répát.'],
 ['pad',0,3,'Mire? Puszedli leült a _ pihenni.'],
 ['zseb',1,2,'Mibe? Beni a _ csúsztatta a kulcsot.'],
 ['doboz',0,1,'Miből? A kiskutya kimászott a _.'],
 ['erdő',1,0,'Miben? A mókusok az _ laknak.'],
 ['ablak',0,7,'Minél? Pille az _ áll, és kifelé néz.'],
 ['könyv',1,4,'Miről? A gyerekek egy érdekes _ beszélgettek.'],
 ['asztal',0,4,'Miről? A kanál az _ a földre esett.'],
 ['szék',1,3,'Mire? Lili leült a _.']
]
const sets=[[0,1],[2,3],[0,2],[4,5],[1,3],[0,5],[3,4],[1,2],[5,6],[6,7]]
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let level=0,round=0,n,targets,got,history,locked,version=0,question,word
const calm=matchMedia('(prefers-reduced-motion: reduce)')
function start(i,r){
 level=i;round=r;n=0;history=[];levels.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('list').textContent='Itt gyűlnek majd a szavaid.';document.querySelector('details').open=false
 draw()
}
function score(done){$('step').textContent=(n+1)+'. szótő';$('stars').textContent='★'.repeat(done)+'☆'.repeat(5-done)}
function draw(){
 $('say').classList.toggle("sentence",level===2)
 version++;locked=false;got=[]
 document.querySelectorAll('.flight,.flower').forEach(el=>el.remove())
 $('next').hidden=true;$('words').replaceChildren();$('tail').textContent='';score(n)
 let id=round*5+n
 const [root,h,answer,sentence]=data[id];word=root;question=sentence
 $('stem').textContent=word
 const indices=level===2?[answer,...shuffle([0,1,2,3,4,5,6,7].filter(v=>v!==answer)).slice(0,3)]:[...sets[id]]
 if(level===1)indices.push(shuffle([0,1,2,3,4,5,6,7].filter(v=>!indices.includes(v)))[0])
 targets=(level===2?[answer]:indices).map(i=>pairs[i][h])
 $('say').textContent=level===2?sentence.replace('_',word+'___'):'Keresd meg az összes toldalékot, amely a fatáblán lévő szótőhöz illik!'
 $('note').textContent=level===2?'Melyik levéllel lesz helyes a mondat?':'Még '+targets.length+' levelet keress!'
 const choices=shuffle(indices.flatMap(i=>pairs[i]))
 $('bough').replaceChildren()
 for(const size of [[2,2],[3,3],[3,2,3]][level]){
  const row=document.createElement('div');row.className='row'
  for(const s of choices.splice(0,size)){
   const b=document.createElement('button');b.textContent='-'+s;b.className='leaf';b.onclick=()=>choose(b,s);row.append(b)
  }
  $('bough').append(row)
 }
}
async function choose(b,s){
 if(locked||got.includes(s))return
 if(!targets.includes(s)){
  $('note').textContent=level===2?'Figyelj a kérdésre is! Próbáld újra!':'Mondd ki együtt a szótővel! Próbálj másikat!'
  jel.sound(false);if(!calm.matches)b.animate([{translate:'-4px'},{translate:'4px'},{translate:'0'}],190)
  return
 }
 const turn=version;locked=true;jel.sound(true)
 b.disabled=true;b.classList.add('bloom');$('tail').textContent=''
 if(!calm.matches){
  const a=b.getBoundingClientRect(),t=$('stem').getBoundingClientRect(),leaf=document.createElement('span')
  leaf.className='flight';leaf.textContent=s;leaf.style.cssText='left:'+a.left+'px;top:'+a.top+'px;width:'+a.width+'px;height:'+a.height+'px'
  document.body.append(leaf)
  let x=t.right-a.left-a.width/2,y=t.top-a.top+(t.height-a.height)/2
  await leaf.animate([{transform:'translate(0,0)'},{transform:'translate('+(x*.38+22)+'px,'+y*.52+'px) rotate(17deg)'},{transform:'translate('+x+'px,'+y+'px) scale(.6)',opacity:.45}],{duration:570,easing:'ease-in-out'}).finished
  leaf.remove()
 }
 if(turn!==version)return
 $('tail').textContent=s;got.push(s);history.push([word,s])
 const chip=document.createElement('span');chip.textContent=word+s;$('words').append(chip)
 $('list').replaceChildren()
 for(const [w,end] of history){let p=document.createElement('p');p.textContent=w+' + -'+end+' → '+w+end;$('list').append(p)}
 if(got.length<targets.length){$('note').textContent='Ügyes vagy! Még '+(targets.length-got.length)+' levelet keress!';locked=false;return}
 if(level===2)$('say').textContent=question.slice(question.indexOf('?')+2).replace('_',word+s)
 score(n+1);$('next').hidden=false;$('next').textContent=n===4?'Új kör':'Következő szótő →'
 $('note').textContent=n===4?'Kivirágzott a szófád!':'Ügyes vagy! Megszereztél egy csillagot.'
 if(n===4){window.tanodaBefejezes?.();
  for(let i=0;i<18;i++){
   let f=document.createElement('span');f.className='flower';f.setAttribute('aria-hidden','true');f.textContent=['🌸','🌼','🌺'][i%3]
   f.style.cssText='left:'+(2+(i*29)%90)+'%;top:'+(i%2?66:0)+'%;animation-delay:'+i*32+'ms';$('field').append(f)
  }
  $('next').disabled=true
  setTimeout(()=>{if(turn===version){$('next').disabled=false;unnep('A szófa mestere','Öt szótővel is ügyesen dolgoztál!',history.length+' szót alkottál.')}},1450)
 }
}
$('next').onclick=()=>{if(n===4)start(level,1-round);else{n++;draw()}}
levels.forEach((b,i)=>b.onclick=()=>{if(i!==level){$('next').disabled=false;start(i,0)}})
start(({'#nehez':2,'#szint=3':2,'#szint=2':1})[location.hash]||0,0)
