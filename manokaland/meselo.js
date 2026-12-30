(()=>{
 const audio=new Audio()
 audio.preload='none'
 let active=null
 function stop(){
  audio.pause()
  if(active)active.textContent='🔊 Meghallgatom Puszedlit!'
  active=null
 }
 audio.onended=stop
 audio.onplay=()=>{
  document.getElementById('guideAudio')?.pause()
  if(active)active.textContent='Ⅱ Szünet'
 }
 audio.onpause=()=>{if(active&&audio.paused)active.textContent='▶ Folytatom'}
 document.getElementById('guideAudio')?.addEventListener('play',stop)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()})
 window.addEventListener('pagehide',stop)
 document.addEventListener('close',stop,true)
 document.addEventListener('toggle',e=>{if(!e.target.open&&active&&e.target.contains(active))stop()},true)
 window.meseGomb=(target,text)=>{
  const key=typeof meseHangok==="undefined"?null:meseHangok[text]
  if(!key){console.warn('Hiányzó Puszedli-hang',text);return}
  const b=document.createElement('button')
  b.type='button'
  b.className='meseListen'
  b.textContent='🔊 Meghallgatom Puszedlit!'
  b.onclick=async()=>{
   if(active!==b){
    stop()
    active=b
    audio.src='mesehang/'+key+'.mp3'
   }
   if(!audio.paused)return audio.pause()
   try{await audio.play()}catch(e){
    if(active===b&&e.name!=='AbortError'){stop();b.textContent='🔊 Újrapróbálom'}
   }
  }
  target.after(b)
 }
})()
