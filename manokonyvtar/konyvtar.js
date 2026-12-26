const stage=document.querySelector('#stage'),back=document.querySelector('#back')
const shelves={reszgyakorlatok:'Szövegértési gyakorlatok',mesek:'Mesék és történetek'}
const art={outside:'bejarat.png',inside:'belso.png',cover:'borito.png'}
const pictures={'mondatok.html':'puszedli.png','mezeskalacs.html':'konyha.webp','karacsonyi_csillag.html':'csillag-1.webp'}
const catalog=fetch('../index.html').then(async response=>{
 if(!response.ok)throw Error()
 const doc=new DOMParser().parseFromString(await response.text(),'text/html')
 return [...doc.querySelectorAll('#szovegertes .game')].map(card=>{
  const file=card.querySelector('a[href]').getAttribute('href').split('#')[0]
  return {file,title:card.querySelector('h3').textContent,topic:card.dataset.topic,
   levels:[...card.querySelectorAll('.level')].map(x=>x.textContent).join(' · ')}
 }).filter(x=>/^[\w-]+\.html$/.test(x.file))
}).catch(()=>[])
function el(tag,text,cls){
 const node=document.createElement(tag)
 if(text)node.textContent=text
 if(cls)node.className=cls
 return node
}
function link(hash,text,cls){
 const a=el('a',text,cls)
 a.href='#'+hash
 return a
}
function scene(inside){
 const options=inside?Object.entries(shelves):[['terem','Belépek a könyvtárba']]
 const box=el('div','','scene'),img=new Image()
 img.alt=inside?'A Manókönyvtár két könyvespolca':'A Manókönyvtár nyitott ajtaja'
 box.append(img)
 options.forEach(([key,label],i)=>{
  const a=link(key,'','spot '+(inside?i?'right':'left':'door'))
  a.setAttribute('aria-label',label)
  box.append(a)

 })
 const title=el('h1',inside?'Melyik polcról választasz?':'Manókönyvtár')
 stage.append(title)
 img.onerror=()=>options.forEach(([key,label])=>stage.append(link(key,label,'choice')))
 img.onload=()=>title.replaceWith(box)
 img.src=inside?art.inside:art.outside
}
function shelf(key,books,origin){
 const list=el('div','','books')
 const desk=el('div','','desk'),volume=el('div','','volume')
 volume.append(el('h1',shelves[key]),list)
 desk.append(volume)
 stage.append(desk)
 if(origin&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const front=el('div','','front')
  front.setAttribute('aria-hidden','true')
  front.append(el('b',shelves[key]))
  const portrait=new Image()
  portrait.src='../puszedli.png'
  portrait.alt=''
  front.append(portrait)
  desk.append(front)
  front.style.setProperty('--x',origin.x-innerWidth/2+'px')
  front.style.setProperty('--y',origin.y-(innerHeight+64)/2+'px')
  front.style.setProperty('--turn',key==='mesek'?'60deg':'-60deg')
  front.onanimationend=()=>front.remove()
  volume.classList.add('opening')
 }
 const cover=new Image()
 cover.onload=()=>{
  list.style.setProperty('--cover','url("'+art.cover+'")')
  for(const a of list.children)a.classList.add('cover')
 }
 for(const book of books.filter(b=>b.topic===key)){
  const a=link(key+'/'+book.file,'','book')
  a.append(el('b',book.title))
  if(pictures[book.file]){
   const img=new Image()
   img.alt=''
   img.src='../'+pictures[book.file]
   a.append(img)
  }else a.append(el('span','Olvass velem!'))
  a.append(el('small',book.levels),el('strong','Kinyitom →','read'))
  list.append(a)
 }
 cover.src=art.cover
 if(!list.children.length)list.append(el('p','A könyvek most nem töltődtek be. Frissítsd az oldalt!'))
}
function render(books){
 const [key,file]=location.hash.slice(1).split('/')
 const book=books.find(b=>b.file===file&&b.topic===key)
 const target=stage.querySelector('.spot[href="#'+(key==='mesek'?'mesek':'reszgyakorlatok')+'"]')
 const rect=target?.getBoundingClientRect()
 const origin=rect&&{x:rect.left+rect.width/2,y:rect.top+rect.height*.62}
 stage.replaceChildren()
 back.hidden=!key
 back.href=book?'#'+key:key==='terem'?'#':'#terem'
 back.textContent=book?'← A könyvhöz':key==='terem'?'← Kijárat':'← A polcokhoz'
 if(book){
  const frame=el('iframe')
  frame.title=book.title
  frame.src='../'+book.file
  frame.onload=()=>{
   frame.contentDocument?.querySelectorAll('a[href^="index.html#"]').forEach(a=>{
    if(['#mesek','#reszgyakorlatok','#szovegertes'].includes(a.hash)){
     a.onclick=e=>{e.preventDefault();location.hash=key}
    }
   })
  }
  stage.append(frame)
 }else if(Object.hasOwn(shelves,key))shelf(key,books,origin)
 else scene(key==='terem')
 stage.focus()
 window.scrollTo(0,0)
}
catalog.then(books=>{
 window.addEventListener('hashchange',()=>render(books))
 render(books)
})
stage.addEventListener('click',event=>{
 const spot=event.target.closest('.spot')
 if(!spot||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const r=spot.getBoundingClientRect()
 const x=event.detail?event.clientX:r.left+r.width/2
 const y=event.detail?event.clientY:r.top+r.height*.7
 for(let i=0;i<8;i++){
  const star=el('span','✦','spark')
  star.setAttribute('aria-hidden','true')
  star.style.left=x-10+'px'
  star.style.top=y-10+'px'
  document.body.append(star)
  const angle=i*Math.PI/4,distance=i%2?42:66
  star.animate([{transform:'scale(.4)'},{opacity:1,offset:.3},{opacity:0,transform:'translate('+Math.cos(angle)*distance+'px,'+Math.sin(angle)*distance+'px) scale(.8)'}],{duration:480}).onfinish=()=>star.remove()
 }
})
