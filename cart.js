const [minus,plus,buy]=document.querySelectorAll('.buy button'),qty=document.querySelector('.buy input'),box=document.querySelector('#basket')
function adjust(delta){
 const count=Math.min(999,Math.max(1,Math.floor(Number(qty.value)||1)+delta))
 qty.value=count
 box.innerHTML='Preview subtotal $'+(500*count).toFixed(2)+' <button>Remove</button><p>Choose your quantity again on the live store to check out.</p><a target="_blank" rel="noopener" href="https://www.eyesofthewild.ca/store/p/bear-picture">Continue to live store ↗</a>'
 box.querySelector('button').onclick=()=>{box.hidden=true;qty.value=1}
}
minus.onclick=()=>adjust(-1)
plus.onclick=()=>adjust(1)
qty.onchange=()=>adjust(0)
buy.onclick=()=>{adjust(0);box.hidden=false}
