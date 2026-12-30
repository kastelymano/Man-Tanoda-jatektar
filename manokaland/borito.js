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
let turning=false
async function flip(closing){
 if(turning)return
 turning=true
 rustle()
 window.scrollTo(0,0)
 shell.hidden=false
 shell.classList.add('turning')
 inside.hidden=false
 if(!closing)show()
 await lapozas(shell,inside,closing)
 shell.hidden=!closing
 inside.hidden=closing
 ;(closing?lid:shut).focus({preventScroll:true})
 turning=false
}
lid.onclick=()=>flip(false)
shut.onclick=()=>flip(true)
