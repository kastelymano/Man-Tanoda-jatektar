const kosarSzavak = [
  `körte kökény köles tök zöldség körtefa
tökmag kömény gyümölcs kötény öv bögre
tükör szög könyv törlés ötlet öreg
ölel ölelés sötét zöld rövid könnyű
közel közép gömb tücsök bölény föld
völgy köd tölgy gyökér sövény kötél
köpeny csönd csöndes bölcs kövér külön
ösvény tölt röppen rövidít szöveg szövet
szörp szökik költ törpe törli pötty
öltés sörény tövis törzs körhinta függöny
csöpp közelít könyvtár könyvespolc zöldes töltelék`,
  `eső felhő erdő mező tető cipő
csengő kendő szőnyeg őz őzike teknős
őszi őszibarack szellő esernyő ernyő fenyő
lépcső lepedő fürdő mentő repülő rendőr
festő edző vendéglő szülő nővér nagyszülő
nevelő tanítónő királynő hercegnő erős étkező
színező levegő idő időjárás sütő hűtő
fedő ébresztő zsebkendő evező háztető őrség
őrzi bőr kőfal felhős esős első
felső belső külső késő legyező szűrő
varrónő terítő pihenő építő hegyező vezető`
].map(list => list.split(/\s+/));

const kovetkezoKor = (() => {
  const key = 'puszedli.kosarak.oe.v1';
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
