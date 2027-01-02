const $=s=>document.querySelector(s)
manoKep($('#zizi'),6)
const sets=[
['róka kapu mese dió béka','süni körte ház tál sál','tó rigó alma pad fa','levél cipő maci nap kéz','ló rét pohár hajó tej','hal kacsa könyv vas sajt','sál víz fésű láb szék','gomba lepke tű párna fű','ajtó mókus busz sár répa','baba labda kert kés tyúk'],
['pillangó gesztenye ceruza gereblye gerenda','szalvéta szamóca szekrény szánkó szegély','kalapács karalábé karácsony kalapok kabátok','madárka maradék mandula malacka magaslat','takaró talicska tarisznya tanuló tanító','csillag csiga csipkés csillog csizma','kiskutya kismadár kisautó kiscica kisfiú','barackfa bárányka barlang barátság barkács','virágos villamos világos vitorla villám','tündér tücsök tükör tűzhely tüskés'],
['kalács kabát kalap kakas kanál','sziget szilva szita színes szíve','patak palack papír patika pacsirta','csillag csillog csilingel csillám csíkos','kertész kerekes kerékpár kerítés keresztes','halász határ hattyú hamar harang','város várak váza városka vándor','korona koszorú kosár kocka kopog','malom majom manó masni madár','felhő felső felnőtt felkel felfelé']
].map(group=>group.map(s=>s.split(' ')))
function mix(a){
 a=[...a]
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const levels=[...document.querySelectorAll('.levels button')],decks=[[],[],[]]
let level=0,count,words,gaps,choices,picked,queue,epoch=0,phase
function select(l){
 level=l
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===l))
 $('#say').textContent='Olvasd el a három felszálló szót! '+(l===2?'Másodszor két szó elbújik. Válaszd ki őket érkezési sorrendben!':'Másodszor egy szó elbújik. Emlékszel rá?')
}
levels.forEach((b,i)=>b.onclick=()=>select(i))
select(Number(location.hash.match(/^#szint=([123])$/)?.[1]||1)-1)
function round(){
 if(decks[level].length<5)decks[level]=mix(sets[level])
 count=0;queue=mix([0,1,2,...mix([0,1,2]).slice(0,2)])
 $('#home').hidden=true;$('#play').hidden=false;$('main').classList.add('running')
 prepare()
}
function prepare(){
 const group=decks[level].pop()
 words=mix(group.slice(0,3))
 const at=queue[count]
 gaps=level===2?[0,1,2].filter(i=>i!==at):[at]
 choices=mix([...gaps.map(i=>words[i]),...group.slice(3)])
 fly()
}
function points(){
 $('#points').textContent=Math.min(count+(phase==='done'?0:1),5)+'. feladat　'+'⭐'.repeat(count)+'☆'.repeat(5-count)
}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function fly(){
 const id=++epoch,field=$('#field'),duration=[4900,3400,2250][$('#pace').selectedIndex]
 phase='fly';picked=[];points()
 for(const s of ['#answers','#strip','#field'])$(s).replaceChildren()
 field.hidden=false;$('#forward').hidden=$('#undo').hidden=$('#replay').hidden=true
 scrollTo(0,0)
 for(let pass=0;pass<2;pass++){
 $('#status').textContent=pass?(level===2?'Melyik két szó bújt el?':'Melyik szó bújt el?'):'Figyeld a szavak sorrendjét!'
 await wait(pass?950:450)
 if(epoch!==id)return
 const animations=words.map((word,i)=>{
 const b=document.createElement('i');b.textContent=pass&&gaps.includes(i)?'?':word
 field.append(b)
 const measure=document.createRange();measure.selectNodeContents(b);while(measure.getBoundingClientRect().width>b.clientWidth*.86&&parseFloat(getComputedStyle(b).fontSize)>16)b.style.fontSize=parseFloat(getComputedStyle(b).fontSize)-1+'px'
 const distance=field.clientHeight+b.offsetHeight+6
 return b.animate([{transform:'translate(-50%,0)'},{transform:'translate(-50%,-'+distance+'px)'}],{duration,delay:i*duration*.43,fill:'both'}).finished
 })
 await Promise.allSettled(animations)
 if(epoch!==id)return
 field.replaceChildren()
 }
 phase='answer';field.hidden=true;$('#replay').hidden=false
 for(const word of choices){
 const b=document.createElement('button');b.textContent=word;b.onclick=()=>choose(word);$('#answers').append(b)
 }
 render()
}
function render(){
 $('#strip').replaceChildren()
 words.forEach((word,i)=>{
 const b=document.createElement('b'),k=gaps.indexOf(i)
 b.textContent=k<0?word:picked[k]||'?'
 if(i===gaps[picked.length])b.className='now'
 $('#strip').append(b)
 })
 for(const b of $('#answers').children)b.disabled=picked.includes(b.textContent)
 $('#undo').hidden=!picked.length||phase!=='answer'
 if(picked.length<gaps.length)$('#status').textContent=['Melyik szó érkezett elsőként?','Melyik szó érkezett másodikként?','Melyik szó érkezett harmadikként?'][gaps[picked.length]]
}
function choose(word){
 if(phase!=='answer')return
 picked.push(word);render()
 if(picked.length<gaps.length)return
 $('#undo').hidden=true
 if(!gaps.every((g,i)=>words[g]===picked[i])){
 picked=[];render();$('#status').textContent='Próbáld újra! A buborékokat újra is megnézheted.';return
 }
 phase='done';count++;points();$('#answers').replaceChildren();$('#replay').hidden=true
 $('#status').textContent='Ügyes vagy! Minden szó a helyén van.'
 $('#forward').hidden=false;$('#forward').textContent=count===5?'Új kör más szavakkal':'Következő feladvány'
 if(count===5)window.tanodaBefejezes?.()
 if(count===5)unnep('A buborékok mestere','Zizi örül, hogy minden szót megtaláltál!','Öt csillagot gyűjtöttél!')
}
$('#go').onclick=round
$('#undo').onclick=()=>{picked.pop();render()}
$('#forward').onclick=()=>count===5?round():prepare()
$('#replay').onclick=fly
$('#settings').onclick=()=>{epoch++;$('#field').getAnimations({subtree:true}).forEach(a=>a.cancel());$('#play').hidden=true;$('#home').hidden=false;$('main').classList.remove('running');decks[level]=[]}
