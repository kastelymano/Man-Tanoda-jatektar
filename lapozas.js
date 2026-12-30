async function lapozas(shell,inside,closing=false){
 const volume=shell.querySelector('div'),lid=volume.querySelector('button')
 const a=volume.getBoundingClientRect(),b=inside.getBoundingClientRect()
 const x=a.left+a.width/2-b.left-b.width/2,y=a.top+a.height/2-b.top-b.height/2
 const opts={duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:920,easing:'cubic-bezier(.36,0,.2,1)',direction:closing?'reverse':'normal',fill:'both'}
 shell.classList.add('turning')
 const animations=[
 lid.animate([{transform:'rotateY(0)'},{transform:'rotateY(-112deg)'}],opts),
 inside.animate([{opacity:0,transform:'translate('+x+'px,'+y+'px) scale('+a.width/b.width+','+a.height/b.height+')'},
 {opacity:1,offset:.12},{opacity:1,transform:'none'}],opts),
 volume.animate([{transform:'none'},{transform:'translateX('+Math.min(0,b.left-a.left)+'px)'}],opts)]
 await Promise.all(animations.map(a=>a.finished))
 animations.forEach(a=>a.cancel())
 shell.classList.remove('turning')
}
