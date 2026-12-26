const stage=document.querySelector('#stage'),back=document.querySelector('#back')
const shelves={reszgyakorlatok:'Szövegértési gyakorlatok',mesek:'Mesék és történetek'}
const art={} // Az eredeti képfájlok helye: outside, inside, cover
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
 const nav=el('nav'),box=el('div','','scene'),img=new Image()
 img.alt=inside?'A Manókönyvtár két könyvespolca':'A Manókönyvtár nyitott ajtaja'
 box.append(img)
 options.forEach(([key,label],i)=>{
  const a=link(key,'','spot '+(inside?i?'right':'left':'door'))
  a.setAttribute('aria-label',label)
  box.append(a)
  nav.append(link(key,label,'choice'))
 })
 const title=el('h1',inside?'Melyik polcról választasz?':'Manókönyvtár')
 stage.append(title,nav)
 img.onload=()=>title.replaceWith(box)
 if(inside?art.inside:art.outside)img.src=inside?art.inside:art.outside
}
function shelf(key,books){
 const list=el('div','','books')
 stage.append(el('h1',shelves[key]),list)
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
 if(art.cover)cover.src=art.cover
 if(!list.children.length)list.append(el('p','A könyvek most nem töltődtek be. Frissítsd az oldalt!'))
}
function render(books){
 const [key,file]=location.hash.slice(1).split('/')
 const book=books.find(b=>b.file===file&&b.topic===key)
 document.body.dataset.view=key
 stage.replaceChildren()
 back.hidden=!key
 back.href=book?'#'+key:key==='terem'?'#':'#terem'
 back.textContent=book?'← A könyvekhez':key==='terem'?'← Kijárat':'← A polcokhoz'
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
 }else if(Object.hasOwn(shelves,key))shelf(key,books)
 else scene(key==='terem')
 stage.focus()
 window.scrollTo(0,0)
}
catalog.then(books=>{
 window.addEventListener('hashchange',()=>render(books))
 render(books)
})

// A próba során a kiválasztott képek csak ebben a böngészőfülben láthatók.
function localPictures(books){
 const controls=el('details')
 controls.append(el('summary','Kipróbálom a saját képeimmel'))
 controls.append(el('p','A képek a készülékeden maradnak. A választás az oldal újratöltéséig érvényes.'))
 for(const [key,name] of Object.entries({outside:'Bejárat',inside:'Könyvespolcok',cover:'Könyvborító'})){
  const label=el('label',name)
  const input=el('input')
  input.type='file'
  input.accept='image/png,image/jpeg,image/webp'
  input.onchange=()=>{
   const file=input.files[0]
   if(!file)return
   if(art[key]?.startsWith('blob:'))URL.revokeObjectURL(art[key])
   art[key]=URL.createObjectURL(file)
   render(books)
  }
  label.append(input)
  controls.append(label)
 }
 document.body.append(controls)
}
if(!art.outside)catalog.then(localPictures)
