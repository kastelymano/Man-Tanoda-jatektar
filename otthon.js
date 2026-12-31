(()=>{
 const bios=[
 'Én vagyok a Manó Tanoda főszereplője és emblémája. Látod az aranycsillagot a kezemben? A lap tetején is én integetek neked vele! Gyere, megmutatom, kikkel szoktam mesét olvasni, rejtvényt fejteni és néha egy eltűnt süti után nyomozni.',
 'Ha eltévedünk az erdőben, előveszem a térképemet. A kedvenc jelem rajta a szélmalom. Ott lakom!',
 'Apró leveleket írok a barátaimnak. Néha képrejtvénybe rejtem az üzenetet. Te kinek írnál?',
 'Mindenben ritmust hallok. Ha kopog az eső, a nevemet tapsolom hozzá. Mi-si! A tiéd hány taps?',
 'A felhőkben meséket látok. Tegnap egy nyúl úszott az égen, ma meg egy óriási répa. Vajon utolérik egymást?',
 'A kerek szemüvegem mögül az apró nyomokat is észreveszem. Ha elakadok egy rejtélynél, újra elolvasom az első mondatot.',
 'Szeretem a nyelvtörőket. Próbáld utánam mondani háromszor egymás után! Zizi zöld zoknija.',
 'Én rajzolom a manókalandokat. Mindig elrejtek a képeimen valami apróságot. Ma egy csillagnak keresek búvóhelyet.',
 'Hallod az ezüstcsengőmet? Ha megszólal, kezdődik a mese. Egyszer egy eltűnt karácsonyi csillag nyomába eredtünk!'
 ];
 names.forEach((name,i)=>{
 const card=document.createElement('article');
 card.innerHTML='<div class="elfPic"></div><h2>'+name+'</h2><p>'+bios[i]+'</p>';
 if(i===0){
   card.className='leadElf';
   card.innerHTML='<img src="puszedli.png" alt="Puszedli aranycsillaggal integet"><div><h2>Szia, '+name+' vagyok!</h2><p>'+bios[i]+'</p><a href="#jatektar">Játssz velem! →</a></div>';
 }else manoKep(card.firstChild,i);
 const [, ,sheet,x,y]=homes.find(h=>h[0]===i);
 const scene=document.createElement('div'),home=document.createElement('span');
 scene.className='elfHome';
 home.className='cottage h'+i;
 home.style.backgroundImage='url(otthon-'+sheet+'.webp)';
 home.style.backgroundSize=sheet==='uj'?'200% 200%':'300% 200%';
 home.style.backgroundPosition=x+'% '+y+'%';
 scene.append(card.firstChild,home);
 card.prepend(scene);
 document.querySelector('#friends').append(card)
 });
 const menu=document.querySelector('#menu'),links=document.querySelector('#links');
 function expand(open){menu.setAttribute('aria-expanded',open);links.classList.toggle('expanded',open)}
 menu.onclick=()=>expand(!links.classList.contains('expanded'));
 links.onclick=()=>expand(false);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
 const grid=document.querySelector('.paths'),cards=[...grid.children]
 const games=document.querySelector('[data-page="jatektar"]'),printables=document.querySelector('[data-page="nyomtathato"]')
 const drawer=document.createElement('div'),topics=document.createElement('div')
 drawer.id='drawer'; topics.id='topics'; drawer.hidden=true
 grid.append(drawer);drawer.append(topics,games,printables)
 const groups={nyelvtan:['maganhangzok','massalhangzok','beturend','betukesszotagok','szoto','helyesiras'],szovegertes:['mesek','ismeretterjeszto','hetkoznapi','reszgyakorlatok'],olvasas:['villamolvasas','takarasos','szohatarok'],iras:['betuk','irottszavak'],logika:[],nyomtathato:[]}
 const subtopics={massalhangzok:['j-ly']}
 const parentOf=id=>Object.keys(subtopics).find(k=>subtopics[k].includes(id))||id
 let current
 function position(){
  if(!current)return
  const cols=matchMedia('(min-width:981px)').matches?6:2
  drawer.style.gridRow=2+Math.floor(cards.indexOf(current)/cols)
 }
 window.addEventListener('resize',position)
 function route(){
 const id=location.hash.slice(1)
 const group=Object.keys(groups).find(g=>g===id||groups[g].includes(parentOf(id)))
 current=cards.find(a=>a.hash==='#'+group)
 const library=current||id==='jatektar'
 const pages=[...document.querySelectorAll('main>[data-page]')]
 const page=!library&&pages.some(p=>p.dataset.page===id)?id:'kezdolap'
 pages.forEach(p=>p.hidden=p.dataset.page!==page)
 links.querySelectorAll('a').forEach(a=>a.hash==='#'+(library?'jatektar':page)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 expand(false);stopGreeting()
 cards.forEach(a=>{a.setAttribute('aria-expanded',a===current);a.setAttribute('aria-controls','drawer')})
 drawer.hidden=!current
 if(current){
  position()
  const style=getComputedStyle(current)
  drawer.style.setProperty('--wash',style.backgroundColor)
  drawer.style.setProperty('--ink',style.color)
  games.hidden=group==='nyomtathato';printables.hidden=!games.hidden
  if(!games.hidden)window.showLibrary(id)
  topics.replaceChildren(...groups[group].map(key=>{
   const a=document.createElement('a')
   a.href='#'+key
   a.textContent=key==='massalhangzok'?'Mássalhangzók':document.querySelector('#shelf a[href="#'+key+'"]').textContent
   if(key===parentOf(id))a.setAttribute('aria-current','true')
   if(subtopics[key]){
    a.setAttribute('aria-expanded',key===parentOf(id))
    if(key===parentOf(id))a.href='#'+group
   }
   return a
  }))
  const children=subtopics[parentOf(id)]
  if(children){
   const row=document.createElement('div')
   row.className='subtopics'
   for(const slug of children){
    const link=document.querySelector('#shelf a[href="#'+slug+'"]').cloneNode(true)
    row.append(link)
   }
   topics.append(row)
  }
 }
 if(library){
  const target=current||document.querySelector('.heading')
  const box=target.getBoundingClientRect()
  if(!current||box.top<0||box.bottom+150>innerHeight)window.scrollBy(0,box.top-18)
 }else window.scrollTo(0,0)
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return
  const id=a.hash.slice(1)
  if(id!=='jatektar'&&!Object.keys(groups).some(k=>k===id||groups[k].includes(parentOf(id))))return
  e.preventDefault()
  const closing=a===current,top=a.getBoundingClientRect().top
  history.pushState(null,'',closing?'#jatektar':a.hash)
  route()
  if(closing)window.scrollBy(0,a.getBoundingClientRect().top-top)
  else if(topics.contains(a)||a.parentNode===null)drawer.scrollIntoView({block:'start'})
 })
 window.addEventListener('hashchange',route);
 window.addEventListener('DOMContentLoaded',route);
})();
;(()=>{
 const star=document.getElementById('wish'),scene=star.parentElement
 function glow(x,y,size){
  const spark=document.createElement('span')
  spark.className='dust'
  spark.setAttribute('aria-hidden','true')
  spark.textContent='✦'
  spark.style.cssText='left:'+x+'%;top:'+y+'%;--size:'+size+'px;--delay:-'+Math.random()*5+'s'
  scene.append(spark)
  return spark
 }
 for(const p of [[8,23,17],[18,10,26],[4,84,21],[14,75,13],[89,48,18],[95,58,25],[91,89,16]])glow(...p)
 star.onclick=()=>{
  if(scene.querySelector('.burstStar'))return
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  for(let i=0;i<24;i++){
   const t=i/23,x=86-82*t,y=63-58*Math.sin(Math.PI*t)+6*Math.sin(i*2)
   const s=glow(x,y,12+Math.random()*16)
   s.classList.add('burstStar')
   if(!still)s.animate([{left:'77%',top:'73%',opacity:0},{opacity:1,offset:.35},{left:x+'%',top:y+'%',opacity:0,transform:'rotate(180deg)'}],{duration:1100,delay:35*i,fill:'both'})
   setTimeout(()=>s.remove(),still?1600:1120+i*35)
  }
 }
})()
