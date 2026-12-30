const faluAlbum=(()=>{
 const ids=['betuvonat','falurendezo','haznyomozo','hazpar','kireigaz','manonyomozo','vendegseg']
 const key='manokaland:nyomda:manofalu'
 let total=0,earned=false,fresh=false
 try{
  total=ids.filter(id=>localStorage.getItem('falu1:'+id)==='1').length
  earned=total===ids.length||localStorage.getItem(key)==='1'
  if(earned){
   localStorage.setItem(key,'1')
   fresh=!localStorage.getItem(key+':seen')
  }
 }catch{}
 return {total,earned,fresh,seen(){try{localStorage.setItem(key+':seen','1')}catch{}}}
})()
