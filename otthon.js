(()=>{
 const bios=[
 'Én vagyok a Manó Tanoda főszereplője és emblémája. Látod az aranycsillagot a kezemben? A lap tetején is én integetek neked vele! Gyere, megmutatom, kikkel szoktam mesét olvasni, rejtvényt fejteni és néha egy eltűnt süti után nyomozni.',
 'Ha eltévedünk az erdőben, előveszem a térképemet. A kedvenc jelem rajta a pici házikó. Ott lakunk!',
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
 document.querySelector('#friends').append(card)
 });
 const menu=document.querySelector('#menu'),links=document.querySelector('#links');
 function expand(open){menu.setAttribute('aria-expanded',open);links.classList.toggle('expanded',open)}
 menu.onclick=()=>expand(!links.classList.contains('expanded'));
 links.onclick=()=>expand(false);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
 function route(){
 const id=location.hash.slice(1);
 const category=['nyelvtan','szovegertes','olvasas','iras','logika'].includes(id);
 const pages=[...document.querySelectorAll('[data-page]')];
 const page=category?'jatektar':pages.some(p=>p.dataset.page===id)?id:'kezdolap';
 pages.forEach(p=>p.hidden=p.dataset.page!==page);
 links.querySelectorAll('a').forEach(a=>a.hash==='#'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 expand(false);
 if(page!=='kezdolap')stopGreeting();
 if(category&&document.getElementById(id).hidden)document.querySelector('#levels button').click();
 if(category)document.getElementById(id).scrollIntoView();else window.scrollTo(0,0);
 }
 window.addEventListener('hashchange',route);
 window.addEventListener('DOMContentLoaded',route);
})();
