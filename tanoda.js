
  const box = document.getElementById('stars');
  const missions = [
    ['🍪','Díszítsd fel a manók mézeskalácsát!', 'Mézeskalácsmester', 'A manók a te sütidet tették az ünnepi asztal közepére!'],
    ['🎁','Pakold meg a két ajándékzsákot!', 'Ajándékcsomagoló manó', 'A két zsák felkerült a szánra. Indulhat az ajándékosztás!'],
    ['🗝️','Találd meg a kincsesláda kulcsát!', 'Téli szónyomozó', 'Kinyílt a láda! Egy aranykulcsos jelvényt találtál benne.'],
    ['🎄','Gyújtsd meg a manófa fényeit!', 'A fények őre', 'A manók körbeállták a fát. A fények egészen a falu széléig látszanak!']
  ];

function reward(g,result){
 const [icon,,title,description]=missions[g];
 const dialog=document.createElement('dialog');
 dialog.innerHTML=ajandek(icon,title,description,'⭐ '+result);
 for(const [text,fn] of [['Újrajátszom',begin],['Szógyűjtemény',list],['Játéktár',()=>location.href='index.html#nyelvtan']]){
  const button=document.createElement('button');
  button.textContent=text;
  button.onclick=()=>{dialog.close();fn()};
  dialog.append(button);
 }
 document.body.append(dialog);
 dialog.onclose=()=>dialog.remove();
 dialog.showModal();
}
