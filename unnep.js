function unnep(title,praise,result){
 const d=document.createElement('dialog')
 d.id='tanodaPrize'
 d.setAttribute('aria-labelledby','prize')
 d.innerHTML=ajandek('⭐',title,praise,result)+'<button>Vissza az eredményhez</button>'
 d.querySelector('button').onclick=()=>d.close()
 d.onclose=()=>d.remove()
 document.body.append(d)
 d.showModal()
}
