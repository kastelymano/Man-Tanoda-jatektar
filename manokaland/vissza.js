(()=>{
 const id=location.pathname.split('/').pop().split('.')[0], link=document.querySelector('nav a')
 const go='./?kaland=manofalu'
 if(link){link.href=go+'#'+id;link.textContent='‹ Kaland'}
 window.kalandKesz=()=>{
  try{localStorage.setItem('falu1:'+id,'1')}catch{link.textContent='Nincs mentés';return}
  link.href=go;link.textContent='★ Kaland'
 }
 const add=d=>{
  if(!d||d.querySelector('.continue'))return
  const b=document.createElement('button');b.className='continue';b.textContent='Folytatom a kalandot ›'
  b.onclick=()=>location.assign(go)
  b.style.cssText='display:block;margin:10px auto;background:#155746;color:white;font:bold 17px system-ui;padding:12px;border-radius:22px;border:none;cursor:pointer'
  d.append(b)
 }
 new MutationObserver(()=>add(document.querySelector('dialog[open]#award,dialog[open]#tanodaPrize'))).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']})
})()
