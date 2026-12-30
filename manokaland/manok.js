// Állandó azonosítók. 0–7 a nyomozok.webp képlapon, 8 külön a csiling.webp képen.
// Az első szín a sapkáé, a második a pulóveré.
const manok = Object.freeze({
  0: ['Puszedli', ''],
  1: ['Samu', 'pk'],
  2: ['Lili', 'zp'],
  3: ['Misi', 'ps'],
  4: ['Pille', 'kz'],
  5: ['Dió', 'sk'],
  6: ['Zizi', 'zs'],
  7: ['Beni', 'kp'],
  8: ['Csiling', 'kk']
});
Object.values(manok).forEach(Object.freeze);
const names = Object.freeze(Object.values(manok).map(m => m[0]));
const colors = Object.freeze(Object.values(manok).map(m => m[1]));
const hu = Object.freeze({p:'piros',z:'zöld',k:'kék',s:'sárga'});

// A szereplő azonosítója független a feladványban elfoglalt helyétől.
function manoKep(el,id){
  const kulon = Number(id) === 8;
  el.style.backgroundImage = kulon ? 'url(csiling.webp)' : 'url(nyomozok.webp)';
  el.style.backgroundSize = kulon ? 'contain' : '400% 200%';
  el.style.backgroundRepeat = 'no-repeat';
  el.style.backgroundPosition = kulon ? 'center' : (id%4*100/3)+'% '+(id>=4?100:0)+'%';
}
