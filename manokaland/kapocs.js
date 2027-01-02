(()=>{
 const id=new URLSearchParams(location.search).get('kaland')
 const breakfast=location.pathname.includes('/mosoly/')
 const recipe=/[/]muffin[/](index[.]html)?$/.test(location.pathname)
 const football=location.pathname.includes('/focimese/')
 const nested=location.pathname.match(/[/](plakat|megnyito|piknik|szulinap)[/](index[.]html)?$/)
 const file=nested?nested[1]:football?'focimese':breakfast?'mosoly':recipe?'muffin':location.pathname.split('/').pop().split('.')[0]
 const task=file.startsWith('kosarak')?'kosarak':file
 const allowed={szulinap:['madarles','pillelista','szulinap','lufik','buborek','szodomino'],piknik:['betuvonat','piknik','madarles','szofa','szovirag','buborek'],pekseg:['plakat','megnyito','pekseg','rendeles'],foci:['keppar','szef','focimese','benifoci'],reggeli:['pillelista','rendeles','mosoly'],muffin:['pillelista','muffin','muffintalcak'],
  erdo:['betuvonat','ho','kesztyu','szonyomozo','kincs'],
  csillag:['karacsonyi_csillag','mano_karacsony','ajandekzsak'],
  mezes:['mezeskalacs','kosarak','hibavadaszat','sutirejtely'],
  ujev:['ujev','lufik','nepszokasok','toto']
 }
 if(!Object.hasOwn(allowed,id)||!allowed[id].includes(task))return
 if(id==='ujev' && file==='toto')document.title=document.querySelector('h1').textContent='Puszedli szerencsetotója'
 const url=(nested||football||breakfast||recipe?'../':'')+'manokaland/?kaland='+encodeURIComponent(id)
 const original=window.tanodaBefejezes
 const key='kaland:'+id+':'+task
 let finished=false
 function links(){
  for(const a of document.querySelectorAll('a[href]')){
   if(a.textContent.includes('Játéktár')||a.textContent.includes('Kalandhoz')){
    if(a.getAttribute('href')!==url)a.setAttribute('href',url)
    const label=finished?'★ Vissza a kalandhoz':'‹ Kalandhoz'
    if(a.textContent!==label)a.textContent=label
   }
  }
  if(!finished)return
  const host=document.querySelector('dialog[open]:last-of-type')||document.body
  const existing=document.querySelector('.toAdventure')
  const reward=host.querySelector('.gift')?.parentElement||host.querySelector('#end:not([hidden])')
  if(existing){
   if(!(reward||host).contains(existing))(reward||host).append(existing)
   return
  }
  const a=document.createElement('a')
  a.href=url;a.textContent='Folytatom a kalandot ›';a.className='toAdventure'
  a.style.cssText='display:block;width:fit-content;margin:12px auto;background:#155746;color:white;font:bold 17px system-ui;padding:12px 18px;border-radius:25px;text-decoration:none'
  ;(reward||host).append(a)
 }
 window.tanodaBefejezes=(...args)=>{
  try{localStorage.setItem(key,'1')}catch{original?.(...args);return}
  finished=true
  setTimeout(links,0)
  original?.(...args)
 }
 links()
 new MutationObserver(links).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
})()
