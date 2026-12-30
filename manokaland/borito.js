const shell=document.querySelector('#case'), inside=document.querySelector('main'), lid=document.querySelector('#lid'), shut=document.querySelector('#shut')
let ctx
function rustle(){
 try{
 ctx ||= new AudioContext()
 const n=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.42),ctx.sampleRate),a=n.getChannelData(0)
 let v=0
 for(let i=0;i<a.length;i++){let t=i/a.length;v=.83*v+.17*(Math.random()*2-1);a[i]=v*.24*Math.sin(Math.PI*t)**2}
 const src=ctx.createBufferSource();src.buffer=n;src.connect(ctx.destination);src.start()
 }catch{}
}
lid.onclick=()=>{
 if(shell.classList.contains('open'))return
 rustle();shell.classList.add('open')
 setTimeout(()=>{shell.hidden=true;inside.hidden=false;show();shut.focus({preventScroll:true});window.scrollTo(0,0)},matchMedia('(prefers-reduced-motion: reduce)').matches?0:825)
}
shut.onclick=()=>{rustle();inside.hidden=true;shell.classList.remove('open');shell.hidden=false;lid.focus()}
