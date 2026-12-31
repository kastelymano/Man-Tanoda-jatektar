(()=>{
const $=id=>document.getElementById(id)
document.querySelector('nav').append($('hangkapcsolo'))
const labels=['Egyjegyű','Kétjegyű','Háromjegyű']
const banks=['a[l]ma [k]alap ré[p]a ma[d]ár [v]irág [b]éka ha[j]ó [t]orta [z]ene [m]aci fu[t]ó ke[r]et [f]elhő [h]inta [n]ap [s]üni [g]omba [p]árna [l]abda [r]óka [c]ica [d]ió [f]ésű [k]apu [v]onat [b]ogár [j]áték [m]álna [t]ükör [h]ordó [n]óta [z]okni [g]itár [s]ál ka[p]or [l]ó [r]uha fa[l]u [c]ipő [b]usz',
'[cs]iga ku[ty]a [gy]ertya [ny]uszi [sz]ilva ró[zs]a go[ly]ó bo[dz]a [ty]úk he[gy] [sz]őlő le[gy]ező [zs]ák mo[cs]ár [gy]öngy ár[ny]ék bago[ly] ke[sz]tyű [cs]ónak ke[ny]ér [cs]izma [gy]ík [sz]ék [ly]uk [ny]úl [zs]iráf kár[ty]a [cs]oki [gy]ár [sz]ív er[ny]ő [zs]eb pá[ly]a e[dz]ő [cs]illag [gy]űrű [ny]ár [sz]oknya kí[gy]ó só[ly]om',
'[dzs]em [dzs]eki [dzs]ungel lán[dzs]a [dzs]ip [dzs]inn ben[dzs]ó [dzs]údó do[dzs]em nin[dzs]a [dzs]úsz [dzs]essz'].map(s=>s.split(' '))
const shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const format=w=>w.replace('[','<strong>').replace(']','</strong>')
const cake=(n)=>{
const [dark,light,top]=[['#a43d51','#ff9b9b','#ffc595'],['#12675f','#76d3b5','#ffd577'],['#794187','#e0a9eb','#bf7042'],['#ae5c19','#ffbf48','#fba9ae']][n]
return `<svg viewBox="0 0 160 148" aria-hidden="true"><g stroke="#713318" stroke-width="3" stroke-linejoin="round"><path fill="${dark}" d="M19 69H141L124 137Q80 150 36 137Z"/><path fill="${light}" stroke="none" d="M25 73L39 136L48 138L38 75M49 73L57 139L69 140L63 73M74 73L75 141H86L87 73M98 73L92 140L105 139L112 73M122 73L112 138L122 136L136 73"/>
<path fill="#ba6029" d="M14 72Q7 56 24 48Q26 26 49 26Q62 5 84 15Q110 4 120 29Q141 30 142 51Q164 76 134 81Q99 89 28 81Q17 80 14 72Z"/>
<path fill="${top}" d="M12 66Q8 53 24 45Q27 24 48 24Q59 7 82 13Q110 3 121 28Q142 29 142 49Q161 72 135 72Q117 66 109 75Q94 86 82 72Q67 65 58 76Q44 86 34 71Q18 76 12 66Z"/>
<path fill="none" stroke="#fff4c2" stroke-width="5" stroke-linecap="round" d="M32 46Q35 34 47 33M56 26Q61 19 70 21"/>
${n%2?'<path fill="#ffefb0" d="M61 42l14-6 7 13-14 6ZM95 29l13 6-5 12-14-6ZM111 55l13-5 4 10-13 6Z"/>':'<path fill="#eb4444" d="M77 36C53 13 54 62 80 62C105 62 108 17 77 36Z"/><path fill="#71ad4a" d="M80 34Q82 13 102 17Q99 34 80 34Z"/>'}
<path stroke="#884322" stroke-width="5" stroke-linecap="round" d="M43 58l4 2m48-2 3-3m29-14 3 3m-72 17 2-1"/></g></svg>`
}
const mixes=[[5,5,2],[6,4,2],[4,5,3],[5,6,1],[4,6,2],[6,5,1],[5,4,3]]
let lastMix
const queues=banks.map(()=>[])
function newDeck(){
 const mix=shuffle(mixes.filter(m=>m!==lastMix))[0]
 lastMix=mix
 return shuffle(banks.flatMap((bank,k)=>{
  const q=queues[k]
  if(q.length<mix[k]){
   const fresh=shuffle(bank.filter(w=>!q.includes(w)))
   const recent=w=>deck.some(d=>d.w===w)
   q.push(...fresh.filter(w=>!recent(w)),...fresh.filter(recent))
  }
  return q.splice(0,mix[k]).map(w=>({w,k,n:Math.floor(Math.random()*4)}))
 }))
}
let round=0,deck=[],remaining=[],sel,drag,score,locked=false
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
function begin(repeat=false){
 if(!repeat){
 round++
 deck=newDeck()
 }
 remaining=deck.slice();score=0;sel=null;locked=false
 $('end').hidden=true;$('play').hidden=false;$('round').textContent=round+'. kör'
 $('trays').innerHTML=labels.map((l,i)=>'<button class="tray" data-i="'+i+'">'+l+'<b>mássalhangzó</b><div class="plate"></div></button>').join('')
 document.querySelectorAll('.tray').forEach(t=>t.onclick=()=>place(sel,t))
 $('cakes').replaceChildren();for(let i=0;i<3;i++)add()
 update();say('Válassz egy muffint!');scrollTo(0,0)
}
function update(){$('num').textContent=score+' / 12';document.querySelector('progress').value=score}
function say(s){$('msg').textContent=s}
function add(old){
 if(!remaining.length){old.remove();return}
 const d=remaining.shift(),b=document.createElement('button')
 b.d=d;b.className='cake';b.innerHTML=cake(d.n)+'<span>'+format(d.w)+'</span>'
 b.setAttribute('aria-label',d.w.replace(/[\[\]]/g,'')+', kiemelve: '+d.w.split('[')[1].split(']')[0])
 b.onclick=()=>{if(!locked&&!b.ignore)select(b)}
 b.onpointerdown=e=>{
 if(locked||drag||e.button!==0)return
 b.ignore=false;b.setPointerCapture(e.pointerId);drag={b,id:e.pointerId,x:e.clientX,y:e.clientY}
 }
 b.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.fly&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
 if(!drag.fly){
 select(b);b.ignore=true;drag.fly=b.cloneNode(true);drag.fly.classList.add('fly');drag.fly.style.width=b.offsetWidth+'px';document.body.append(drag.fly);b.style.opacity='.25'
 }
 Object.assign(drag.fly.style,{left:e.clientX+'px',top:e.clientY+'px'})
 document.querySelector('.over')?.classList.remove('over');trayAt(e)?.classList.add('over')
 }
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const f=drag.fly;drag=null
 if(!f)return
 f.remove();b.style.opacity='';document.querySelector('.over')?.classList.remove('over')
 const t=trayAt(e);if(t&&e.type==='pointerup')place(b,t)
 setTimeout(()=>b.ignore=false,40)
 }
 old?old.replaceWith(b):$('cakes').append(b)
}
const trayAt=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.tray')
function select(b){sel?.setAttribute('aria-pressed',false);sel=b;b.setAttribute('aria-pressed',true);say('Melyik tálcára kerül?')}
async function place(b,t){
 if(locked||drag)return
 if(!b)return say('Előbb válassz egy muffint!')
 const ok=b.d.k===+t.dataset.i
 jel.sound(ok)
 if(!ok){
 say('Figyeld meg újra az aláhúzott betűt!')
 if(!reduced.matches)b.animate({transform:['translateY(-8px)','translateY(0)']},220)
 return
 }
 locked=true
 const dest=document.createElement('i')
 t.querySelector('.plate').append(dest)
 const a=b.getBoundingClientRect(),z=dest.getBoundingClientRect()
 if(!reduced.matches)await b.animate([{transform:'none'},{transform:'translate('+(z.x-a.x+(z.width-a.width)/2)+'px,'+(z.y-a.y+(z.height-a.height)/2)+'px) scale(.24)'}],{duration:350,easing:'ease-in-out'}).finished
 dest.innerHTML=cake(b.d.n);sel=null;score++;update()
 say('Ügyes vagy! '+b.querySelector('strong').innerText+' – '+labels[b.d.k].toLowerCase()+' mássalhangzó.')
 add(b)
 if(score===12){
 await new Promise(r=>setTimeout(r,850))
 $('play').hidden=true;$('end').hidden=false
 $('list').innerHTML=labels.map((l,i)=>'<p>'+l+'<br>'+deck.filter(d=>d.k===i).map(d=>format(d.w)).join(' · ')+'</p>').join('')
 window.tanodaBefejezes?.();unnep('Pille ügyes segítője','Mind a 12 muffint a helyére tetted!','⭐ ⭐ ⭐')
 }
 locked=false
}
$('more').onclick=()=>begin();$('repeat').onclick=()=>begin(true)
begin()
})()
