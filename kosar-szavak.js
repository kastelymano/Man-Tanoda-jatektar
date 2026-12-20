// Minden szóban pontosan egy i vagy í van.
const kosarSzavak = [
  `cipő dió virág csiga sima rigó
   liba cica maci nyuszi süni póni
   csibe csikó birka disznó sirály puli
   csirke boci sünike csillag szirom bébi
   piros lila finom friss hideg vidám
   iskola irka tinta titok rajzfilm film
   hegyi téli nyári őszi tavaszi esti
   hópihe szilva citrom paprika dinnye rizs
   hinta kavics kocsi hajlik foci pipa
   sziget patika cinke hiba kincs kapitány
   fagyi szikra siker mozi piskóta csoki
   szita libeg visz nyit ugrik alszik`,
  `szív híd víz nyíl tíz szín
   íj íz ív hír síp sín
   csík dísz díj zsír szíj gyík
   papír radír bíró cím szívós színes
   kígyó csíp nyír bízom síkos híres
   írok írás író ígér ígéret ízes
   hív sír nyílt síel síléc bír
   tanít segít épít javít gurít terít
   repít szépít fordít készít merít szárít
   borít hajít erősít lassít említ puhít
   színház vízesés árvíz vízpart csípős nyírfák
   szívem díszes tágít fakít csíkos hívás`
].map(list => list.split(/\s+/));

const kovetkezoKor = (() => {
  const key = 'puszedli.kosarak.v1';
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
      state={queues:kosarSzavak.map(pool=>{
        // Újrakeveréskor sem kerülhet vissza az előző kör egyetlen szava sem.
        const first=shuffle(pool.filter(w=>!previous.includes(w))).slice(0,6);
        return first.concat(shuffle(pool.filter(w=>!first.includes(w))));
      })};
    }
    state.last=shuffle(state.queues.flatMap(queue=>queue.splice(0,6)));
    try { localStorage.setItem(key,JSON.stringify(state)); } catch {}
    return state.last;
  };
})();
