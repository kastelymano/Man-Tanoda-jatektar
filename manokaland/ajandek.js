function ajandek(icon, title, praise, result) {
  const sparks=Array.from({length:18},(_,i)=>{
    const a=2*Math.PI*i/18;
    const x=Math.round(Math.cos(a)*(i%2?124:101));
    const y=Math.round(Math.sin(a)*67);
    return '<i style="--x:'+x+'px;--y:'+y+'px;--d:'+(i%3)*90+'ms">'+(i%2?'★':'✦')+'</i>';
  }).join('');
  return `<div class="gift" aria-hidden="true">
    ${sparks}
    <img class="elf" src="puszedli.png" alt="">
    <div class="parcel"></div><div class="lid"></div>
  </div>
  <h2 id="prize" tabindex="-1">Büszke vagyok rád!</h2>
  <strong class="ribbon">${icon} ${title}</strong>
  <p>${praise}</p><em>Ölel Puszedli manó</em><br><b>${result}</b>`;
}
