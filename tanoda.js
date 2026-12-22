const stars = (() => {
  const box = document.getElementById('stars');
  const missions = [
    ['🍪','Díszítsd fel a manók mézeskalácsát!', 'Mézeskalácsmester', 'A manók a te sütidet tették az ünnepi asztal közepére!'],
    ['🎁','Pakold meg a két ajándékzsákot!', 'Ajándékcsomagoló manó', 'A két zsák felkerült a szánra. Indulhat az ajándékosztás!'],
    ['🗝️','Találd meg a kincsesláda kulcsát!', 'Téli szónyomozó', 'Kinyílt a láda! Egy aranykulcsos jelvényt találtál benne.'],
    ['🎄','Gyújtsd meg a manófa fényeit!', 'A fények őre', 'A manók körbeállták a fát. A fények egészen a falu széléig látszanak!']
  ];
  let mission, total, roundStar;
  const won = new Set();
  const dialog=document.createElement('dialog');
  dialog.setAttribute('aria-labelledby','prize');
  box.after(dialog);
  function draw(){
    box.textContent=(roundStar?'🍪 Helyes válaszok: ':mission[0]+' '+mission[1]+' ⭐ ')+won.size+' / '+total;
    const bar=document.createElement('progress');
    bar.setAttribute('aria-label',roundStar?'Helyes válaszok':'Csillagok ebben a játékban');
    bar.max=total;
    bar.value=won.size;
    box.append(bar);
  }
  function start(game,size,singleStar=false){
    roundStar=singleStar;
    won.clear();
    mission=missions[game];
    total=size;
    draw();
  }
  function earn(index,go,restart,list){
    if(won.has(index))return roundStar?' · Már megoldottad!':' · Már megvan ⭐';
    won.add(index);
    draw();
    if(won.size===total){
      window.tanodaBefejezes?.();
      finish(go,restart,list);
    }
    return roundStar?'':' · +1 ⭐';
  }
  function finish(go, restart, list){
    const missing=Array.from({length:total},(_,i)=>i).find(i=>!won.has(i));
    const done=missing===undefined;
    const result=roundStar?(done?'⭐ Megszerezted a csillagot! 12 / 12':won.size+' / '+total+' helyes válasz'):'⭐ '+won.size+' / '+total+' csillag';
    dialog.innerHTML=done
      ? ajandek(mission[0],mission[2],mission[3],result)
      : '<h2 id="prize">Így haladsz a küldetéssel</h2><b>'+result+'</b><p>Még '+(total-won.size)+(roundStar?' helyes válasz kell a csillaghoz.':' csillag kell az ajándékhoz.')+' Segítek megtalálni a következő feladatot!</p>';
    function action(text,fn){
      const button=document.createElement('button');
      button.textContent=text;
      button.onclick=()=>{dialog.close();fn()};
      dialog.append(button);
    }
    if(!done)action('Folytatom',()=>go(missing));
    if(done)action('Vissza a megoldáshoz',()=>{});
    if(!roundStar||done)action(roundStar?'Újabb 12 szó':'Újrajátszom',restart);
    action('Szógyűjtemény',list);
    action('Játéktár',()=>location.href='index.html#nyelvtan');
    dialog.showModal();
    dialog.scrollTop=0;
  }
  return {start,earn,finish, get open(){return dialog.open}};
})();
