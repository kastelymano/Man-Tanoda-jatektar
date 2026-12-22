const kosarSzavak = [
  `dob bot gomb lomb domb comb
pont folt bolt polc toll orr
zokni szobrász torta kocka kosár korpa
boci bagoly majom borz ponty pocak
iskola vonat kocsi vagon ablakos kormány
piros finom csinos lapos hangos sáros
mos futkos olvas táncol rajzol dalol
konyha fotel kapocs pohár szoknya abrosz
sonka kolbász citrom torma tojás cukor
csillog harangoz templom homár nyom titok
no nono csomag kopár boka csont`,
  `hó tó ló só dió hajó
napló autó ajtó háló zászló rádió
róka csikó rigó póni kígyó pillangó
mackó sikló fióka pók gólya mókus
szánkó csúszó hajtó hintó ásó vasaló
óra írógép fiók szótár tanuló tanító
hóember hópehely hóvirág hóvár hóesés hópihe
kakaó cipó túró sóder bújó hálózsák
apró sós jó álló altató kiváló
szó síró nóta író futó úszó
hálós takaró hívó hóeke csapó diófa`
].map(list => list.split(/\s+/));

const kovetkezoKor = (() => {
  const key = 'puszedli.kosarak.oo.v5';
  const shuffle = values => {
    const a = [...values];
    for (let i=a.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  let state;
  try { state=JSON.parse(localStorage.getItem(key)); } catch {}
  return () => {
    const previous=Array.isArray(state?.last)?state.last:[];
    const valid=kosarSzavak.every((pool,i)=>{
      const queue=state?.queues?.[i];
      return Array.isArray(queue) && queue.length===state.queues[0].length &&
        queue.length>=6 && queue.length%6===0 && new Set(queue).size===queue.length &&
        queue.every(word=>pool.includes(word) && !previous.includes(word));
    });
    if(!valid){
      // A két kivétel külön körbe kerül, legalább három teljes körrel közöttük.
      const kivetelek=shuffle(['no','nono']);
      state={queues:kosarSzavak.map((pool,i)=>{
        if(i===0) pool=pool.filter(w=>!kivetelek.includes(w));
        // Újrakeveréskor sem kerülhet vissza az előző kör egyetlen szava sem.
        const first=shuffle(pool.filter(w=>!previous.includes(w))).slice(0,6);
        const queue=first.concat(shuffle(pool.filter(w=>!first.includes(w))));
        if(i===0){
          queue.splice(6*(1+Math.floor(Math.random()*3)),0,kivetelek[0]);
          queue.splice(6*(7+Math.floor(Math.random()*3)),0,kivetelek[1]);
        }
        return queue;
      })};
    }
    state.last=shuffle(state.queues.flatMap(queue=>queue.splice(0,6)));
    try { localStorage.setItem(key,JSON.stringify(state)); } catch {}
    return state.last;
  };
})();
