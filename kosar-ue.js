const kosarSzavak=[
  "eskü menü revü üdítő füge szemüveg függöny fütyül sün süni sütemény sütő sütés üveg üres ünnep ügyes üzenet tükör tündér tücsök tüske türelem müzli szünet ünnepel születés szülő kerül repül örül merül repülő ezüst gyümölcs büszke".split(" "),
  "betű kesztyű seprű fésű gyűrű gyűszű hegedű cipőfűző egyszerű könnyű keserű sűrű fű fűzfa fűnyíró fűrész fűszer fűtés tű tűzoltó tűzijáték tűzhely tűzifa tűlevél műsor műhely művész műanyag műkorcsolya műhold hűvös hűtő hűséges bűvész gyönyörű nagyszerű".split(" ")
];
const kovetkezoKor=(()=>{
 const key="mano.ue.v3";
 function mix(a){
  for(let i=a.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
 }
 let queue=[];
 try{queue=JSON.parse(localStorage.getItem(key))||[]}catch{}
 return ()=>{
  if(!Array.isArray(queue)||!queue.length||!queue.every(r=>Array.isArray(r)&&r.length===12&&r.every(w=>kosarSzavak.some(a=>a.includes(w))))){
   const special=mix(kosarSzavak[0].slice(0,3));
   const short=mix(kosarSzavak[0].slice(3)),long=mix(kosarSzavak[1].slice());
   queue=Array.from({length:6},(_,i)=>{
    const a=short.splice(0,i%2?6:5);
    if(i%2===0)a.push(special.pop());
    return mix(a.concat(long.splice(0,6)));
   });
  }
  const next=queue.shift();
  try{localStorage.setItem(key,JSON.stringify(queue))}catch{}
  return next;
 };
})();
