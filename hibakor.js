const karacsony = ['ajándék', 'fahéj', 'bejgli', 'jászol', 'Jézuska', 'éjfél', 'tejcsokoládé', 'dióhéj', 'narancshéj', 'játékautó', 'játékbaba', 'jókívánság', 'karácsonyéj', 'ajándékdoboz', 'ajándékozás', 'jóság', 'hópehely', 'király', 'selyemszalag', 'gömbölyű', 'ünnepély', 'fenyőgally', 'selyempapír', 'pólya'];
function kever(items){
  const copy=items.slice();
  for(let n=copy.length-1;n>0;n--){
    const k=Math.floor(Math.random()*(n+1));
    [copy[n],copy[k]]=[copy[k],copy[n]];
  }
  return copy;
}
function hibas(w){
  if(w.includes('lly'))return w.replace('lly','jj');
  if(w.includes('ly'))return w.replace('ly','j');
  return w.replace('j','ly').replace('J','Ly');
}
let elozo=[];
function ujKor(){
  const key='puszedli.hibavadaszat.v1';
  try{
    const saved=JSON.parse(localStorage.getItem(key));
    if(Array.isArray(saved))elozo=saved;
  }catch{}
  const tasks=[];
  for(const ly of [false,true]){
    const all=karacsony.filter((w)=>w.includes('ly')===ly);
    const fresh=all.filter((w)=>!elozo.includes(w));
    const size=all.length/2;
    const selected=kever(fresh.length>=size?fresh:all).slice(0,size);
    selected.forEach((w,k)=>tasks.push([k<size/2?w:hibas(w),w]));
  }
  elozo=tasks.map(t=>t[1]);
  try{localStorage.setItem(key,JSON.stringify(elozo))}catch{}
  return kever(tasks);
}
