(()=>{
 const link=document.querySelector('a[href^="index.html#"]')
 const sound=document.querySelector('#hangkapcsolo,#sound')
 if(!link||!sound)return
 link.classList.add('tanodaBack')
 if(sound.parentElement===document.body){
  const bar=document.createElement('div')
  bar.className='tanodaBar'
  document.body.prepend(bar)
  bar.append(link,sound)
 }
})()
