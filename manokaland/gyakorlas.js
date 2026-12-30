// A sorban az eredeti feladatok azonosítói maradnak meg a javításkor is.
class Kor {
 constructor(n,unit='feladatból'){
  this.ids=Array.from({length:n},(_,i)=>i);
  this.unit=unit;
  this.answers=[];
  this.pos=0;
  this.retry=false;
 }
 get id(){return this.ids[this.pos]}
 get size(){return this.ids.length}
 get last(){return this.pos===this.size-1}
 get answered(){return this.answers[this.pos]!==undefined}
 get count(){return this.answers.filter(Boolean).length}
 get label(){return (this.retry?'Javítás · ':'')+(this.pos+1)+' / '+this.size}
 get result(){return this.size+' '+this.unit+' '+this.count+' sikerült.'}
 answer(ok){
  if(this.answered)return;
  this.answers[this.pos]=ok;
  jel.sound(ok);
 }
 advance(draw,finish){
  if(!this.answered)return;
  if(!this.last){this.pos++;draw();return}
  const missed=this.ids.filter((_,i)=>!this.answers[i]);
  if(!missed.length){
   if(!this.finished)window.tanodaBefejezes?.();
   this.finished=true;
   finish(this.result);return
  }
  jel.retry(this.result,missed.length,()=>{
   this.ids=missed;this.answers=[];this.pos=0;this.retry=true;draw();
  });
 }
}
const jel=(()=>{
 const sounds=['varazspalca-suhintasa.wav','visszafordulo-varazslat.wav'].map(x=>new Audio(x));
 const style=document.createElement('style');
 style.textContent=`
 #hangkapcsolo{display:block;width:auto;min-width:0;margin:6px auto;padding:9px 16px;min-height:44px;background:#fff7dd;color:#503416;border:2px solid #bf8d47;border-radius:26px;font:bold 16px system-ui;cursor:pointer}
 .jelzes{display:inline-grid;place-items:center;vertical-align:middle;background:white;border:3px solid currentColor;border-radius:50%;width:42px;height:42px;font:900 34px/1 system-ui;margin:2px 8px 2px 0;text-shadow:none}
 #ujkor{box-sizing:border-box;margin:auto;width:min(92vw,400px);background:#fffaf0;color:#56341c;text-align:center;padding:22px;border:3px solid #cd944d;border-radius:25px;font:19px/1.4 system-ui}
 #ujkor::backdrop{background:#301e13aa}
 #ujkor button{display:block;width:auto;margin:15px auto 0;background:#146153;color:white;padding:13px;border-radius:20px;font:bold 18px system-ui}
 #ujkor h2{font-size:24px;margin:6px auto}
 `;
 document.head.append(style);
 const toggle=document.createElement('button');
 toggle.id='hangkapcsolo';toggle.setAttribute('aria-label','Hanghatások');
 document.body.prepend(toggle);
 let enabled=true;
 try{enabled=localStorage.getItem('manoEffects')!=='off'}catch{}
 function sync(){
  toggle.textContent=enabled?'🔊 Hang be':'🔇 Hang ki';
  toggle.setAttribute('aria-pressed',String(enabled))
 }
 const stop=()=>sounds.forEach(a=>a.pause());
 toggle.onclick=()=>{enabled=!enabled;stop();sync();try{localStorage.setItem('manoEffects',enabled?'on':'off')}catch{}};
 sync();
 const d=document.createElement('dialog');
 d.id='ujkor';d.setAttribute('aria-labelledby','ujcim');
 d.oncancel=e=>e.preventDefault();
 document.body.append(d);
 return {
  sound(ok){
   if(!enabled)return;
   stop();
   const a=sounds[ok?0:1];
   a.volume=.38;a.currentTime=0;a.play().catch(()=>{});
  },
  mark(el,ok,text){
   el.textContent=text;
   const badge=document.createElement('span');
   badge.className='jelzes';badge.style.color=ok?'#087d40':'#c91f2d';
   badge.textContent=ok?'✓':'✕';
   badge.setAttribute('role','img');badge.setAttribute('aria-label',ok?'Helyes':'Még gyakoroljuk');
   el.prepend(badge);
  },
  retry(result,n,fn){
   d.innerHTML='<img width="80" alt="" src="puszedli.png"><h2 id="ujcim">Gyakoroljunk együtt!</h2><b>'+result+'</b><p>Még '+n+' feladat vár rád.</p><button>Gyakorlom tovább</button>';
   d.querySelector('button').onclick=()=>{d.close();fn()};
   d.showModal()
  }
 }
})();
