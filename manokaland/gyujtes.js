function progress(j){
 const key='manokaland:nyomda:'+j.id
 try{
 const done=j.tasks.map(([id])=>localStorage.getItem(j.id==='manofalu'?'falu1:'+id:'kaland:'+j.id+':'+id)==='1')
 if(done.every(Boolean)&&!localStorage.getItem(key))localStorage.setItem(key,String(Date.now()))
 return {done,key,earned:!!localStorage.getItem(key),fresh:!!localStorage.getItem(key)&&!localStorage.getItem(key+':seen')}
 }catch{return {done:j.tasks.map(()=>false),key,earned:false,fresh:false}}
}
const earnedJourneys=journeys.filter(j=>progress(j).earned).sort((a,b)=>Number(localStorage.getItem(progress(a).key))-Number(localStorage.getItem(progress(b).key)))
const fresh=earnedJourneys.find(j=>progress(j).fresh)
