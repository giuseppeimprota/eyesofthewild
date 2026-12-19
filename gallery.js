const pictures=[...document.querySelectorAll('.grid a')],viewer=document.querySelector('dialog'),photo=viewer.querySelector('img')
let at,start
function show(){
 at=pictures.findIndex(x=>x.search===location.search)
 if(at<0)return viewer.close()
 const im=pictures[at].firstChild
 photo.src=im.src;photo.alt=im.alt
 if(!viewer.open)viewer.showModal()
}
function step(delta){
 history.replaceState(null,'',pictures[(at+delta+pictures.length)%pictures.length].href)
 show()
}
pictures.forEach(x=>x.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();history.pushState(null,'',x.href);show()})
const [closeBtn,prev,next]=viewer.querySelectorAll('button')
closeBtn.onclick=()=>viewer.close()
viewer.onclose=()=>{if(!viewer.open&&at>=0)history.replaceState(null,'',location.pathname)}
prev.onclick=()=>step(-1)
next.onclick=()=>step(1)
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}
viewer.ontouchstart=e=>start=e.touches[0].clientX
viewer.ontouchend=e=>{const diff=e.changedTouches[0].clientX-start;if(Math.abs(diff)>60)step(diff<0?1:-1)}
window.onpopstate=show
show()
