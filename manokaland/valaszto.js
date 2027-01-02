const root=document.querySelector('#cards')
const selected=new URLSearchParams(location.search).get('kaland')
const current=journeys.find(j=>j.id===selected)||(location.hash&&tasks.some(t=>'#'+t[0]===location.hash)?journeys.at(-1):null)
const link=j=>'./?kaland='+j.id
if(fresh||location.hash==='#album')location.replace('album.html')
if(current){
 document.querySelector('#weekGuide').hidden=true
 document.querySelector('header a').href='./'
 document.querySelector('header a').textContent='‹ Kalandok'
 document.querySelector('h1').textContent=current.name
}
for(const j of current?[current]:journeys){
 const {done,earned}=progress(j),n=done.filter(Boolean).length,total=done.length,next=done.indexOf(false)
 const game=id=>id==='szulinap'?'../szulinap/?kaland=szulinap':id==='piknik'?'../piknik/?kaland=piknik':['plakat','megnyito'].includes(id)?'../'+id+'/?kaland=pekseg':id==='focimese'?'../focimese/?kaland=foci':id==='mosoly'?'../mosoly/?kaland=reggeli':id==='muffin'?'../muffin/?kaland=muffin':j.id==='manofalu'?id+'.html':'../'+id+'.html?kaland='+j.id
 const start=earned&&next<0?'album.html':j.tasks[next][0]==='kosarak'?(current?'#kosarak':'#'+j.id+'-kosarak'):game(j.tasks[next][0])
 const intro=current?(earned&&next<0?'Gratulálok! '+j.memory:j.tasks[next][3]):j.intro
 const row=document.createElement('div')
 row.innerHTML=`<article><div class="picture" style="background-image:url(covers${j.art>3?'2':''}.png);background-position:${j.art%2*100}% ${j.art%4>1?100:0}%"></div><section>
 <small>${total} online játék${j.pdf.length?' · '+j.pdf.length+' nyomtatható feladatlap':''}</small>
 <h2>${current?(earned&&next<0?j.award:j.tasks[next][1]):j.name}</h2>
 <div class="stars" aria-label="${n} / ${total}">${'★'.repeat(n)+'☆'.repeat(total-n)}</div>
 <p>${intro}</p>
 <a href="${start}">${next<0?'Megnézem a nyomdámat':next===0?'Indulhat a kaland!':'Folytatom'} ›</a></section></article>`
 {
 row.innerHTML+=`<h2>A kaland állomásai</h2><p>Egy állomáson egy teljes körért jár a csillag. A kész állomásokat ez a böngésző megjegyzi.</p><div class="stations">`+j.tasks.map(([id,title,skill,msg],i)=>
 `<details id="${current?id:j.id+"-"+id}" class="${done[i]?'done':''}" ${id==='kosarak'||(id==='pillelista'&&location.hash==='#pillelista')?'open':''}><summary><b>${done[i]?'✓':i+1}</b><span>${title}<small>${skill}</small></span></summary><div><p class="mese">${msg}</p>${id==='kosarak'?Object.entries(pairs).map(([file,label])=>`<a href="${game(file)}">${label}</a>`).join(' '):`<a href="${game(id)}">${done[i]?'Újra játszom':'Játszom'} ›</a>`}</div></details>`).join('')+'</div>'
 if(j.pdf.length)row.innerHTML+='<h2>Nyomtatható feladatlapok</h2><p>Ezeket kedved szerint választhatod. A nyomdához elég az online játékokat teljesítened.</p>'+j.pdf.map(([url,label,intro])=>`${intro?'<p class="mese">'+intro+'</p>':''}<p><a target="_blank" rel="noopener" href="../${url}">${label} · PDF</a></p>`).join('')
 }
 window.meseGomb?.(row.querySelector('article p'),intro)
 for(const p of row.querySelectorAll('p.mese'))window.meseGomb?.(p,p.textContent)
 if(j.art===12)Object.assign(row.querySelector('.picture').style,{backgroundImage:'url(szulinap.webp)',backgroundPosition:'center',backgroundSize:'cover',aspectRatio:'1'})
 if(j.art===11)Object.assign(row.querySelector('.picture').style,{backgroundImage:'url(piknik.webp)',backgroundPosition:'center',backgroundSize:'cover',aspectRatio:'1'})
 if(j.art===10)Object.assign(row.querySelector('.picture').style,{backgroundImage:'url(foci.webp)',backgroundPosition:'center',backgroundSize:'cover',aspectRatio:'1'})
 if(j.art===9)Object.assign(row.querySelector('.picture').style,{backgroundImage:'url(reggeli.png)',backgroundPosition:'center',backgroundSize:'cover',aspectRatio:'1'})
 if(j.art===8)Object.assign(row.querySelector('.picture').style,{backgroundImage:'url(muffin.png)',backgroundPosition:'center',backgroundSize:'cover',aspectRatio:'1.2'})
 if(current){root.append(row);continue}
 const toggle=document.createElement('button')
 toggle.className='cover'
 toggle.type='button'
 row.id='inside-'+j.id
 row.hidden=true
 toggle.setAttribute('aria-controls',row.id)
 toggle.setAttribute('aria-expanded','false')
 const thumb=row.querySelector('.picture').cloneNode()
 thumb.style.aspectRatio='1'
 toggle.append(thumb)
 const title=document.createElement('span')
 title.textContent=j.name
 toggle.append(title)
 if(earned)toggle.insertAdjacentHTML('beforeend','<span class="gold" aria-label="Teljesítve">✓</span>')
 const wrap=document.createElement('div')
 wrap.className='fold'
 wrap.append(toggle,row)
 root.append(wrap)
 toggle.onclick=()=>{
  const opening=row.hidden
  for(const other of root.querySelectorAll('.cover[aria-expanded=true]')){
   other.setAttribute('aria-expanded','false')
   other.nextElementSibling.hidden=true
   other.nextElementSibling.dispatchEvent(new Event('close'))
  }
  if(opening){
   row.hidden=false
   toggle.setAttribute('aria-expanded','true')
   toggle.scrollIntoView({block:'start'})
  }
  history.replaceState(null,'',opening?'#kal-'+j.id:location.pathname)
 }
 if(location.hash==='#kal-'+j.id)requestAnimationFrame(()=>toggle.click())
}
onpageshow=e=>{if(e.persisted)location.reload()}
