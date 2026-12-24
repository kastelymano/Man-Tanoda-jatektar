const kosarSzavak = [
  `adu alku anyu apu áru bábu batyu daru emu falu
gyalu hamu kakadu kapu kenguru saru satu zsalu Icu Samu
kutya nyuszi puli kakukk juh
mókus strucc csuka uborka cukor krumpli
mustár puding uzsonna tanul tanuló ceruza
ruha papucs pulóver gumi busz autó
utca udvar utas utazik fut futás
ugrik ugrál kapus hullám hull lyuk
kulcs csupor kulacs kupak dugó puha
lusta furcsa aludni mutat susog tud
olvasunk játszunk házunk bunda kukac puszi
kupa csukló tulipán muzsika huszár csutka`,
  `fiú borjú varjú odú tanú koszorú
hosszú lassú savanyú szomorú szigorú csúnya
új újra újság út úszik úszó
úttest útlevél hús húsvét húsleves húz
húg húsz húr nyúl nyújt tyúk
tyúkól kút lúd rúd súly fúj
fúró búza bújik bújócska bútor búvár
túró túra túrázik szúnyog szúr szúrós
csúszik csúszda csúcs zúzmara múlt dúdol
blúz rúg rúzs súg vasút alagút
hattyú fogantyú szivattyú ifjú hiú karcsú`
].map(list => list.split(/\s+/));

const kovetkezoKor = (() => {
  const key = 'puszedli.kosarak.uu.v2';
  const shuffle = values => {
    const a = [...values];
    for (let i=a.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  const pools = [
    kosarSzavak[0].filter(w=>w.endsWith('u')),
    kosarSzavak[0].filter(w=>!w.endsWith('u')),
    kosarSzavak[1]
  ];
  let state;
  try { state=JSON.parse(localStorage.getItem(key)); } catch {}
  if (![2,3].includes(state?.count) || !pools.every((pool,i)=>{
    const queue=state.queues?.[i];
    return Array.isArray(queue) && queue.length===pool.length &&
      new Set(queue).size===pool.length && queue.every(w=>pool.includes(w));
  })) state={count:2,queues:pools.map(shuffle)};
  return () => {
    // Minden nyolc egymást követő körben mind a húsz kivétel sorra kerül.
    const n=state.count;
    const round=state.queues.flatMap((queue,i)=>{
      const sample=queue.splice(0,[n,6-n,6][i]);
      queue.push(...sample);
      return sample;
    });
    state.count=5-n;
    try { localStorage.setItem(key,JSON.stringify(state)); } catch {}
    return shuffle(round);
  };
})();
