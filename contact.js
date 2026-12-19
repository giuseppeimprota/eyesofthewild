const inquiry=document.querySelector('form.form')
inquiry.onsubmit=async event=>{
  event.preventDefault()
  const send=inquiry.querySelector('button'),status=inquiry.querySelector('[role=status]')
  if(send.disabled)return
  const values=Object.fromEntries(new FormData(inquiry))
  for(const key of Object.keys(values))values[key]=values[key].trim()
  if(['first','last','email','subject','message'].some(k=>!values[k])){
    status.textContent='Please complete all required fields.'
    return
  }
  send.disabled=true
  status.textContent='Sending…'
  try{
    const response=await fetch('/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values),signal:AbortSignal.timeout(32000)})
    if(response.ok&&(await response.json()).ok===true){
      inquiry.reset()
      status.textContent='Thank you! Your message has been sent.'
    }else if(response.status===400){
      status.textContent='Please check your email address and required fields.'
    }else throw Error()
  }catch{
    status.textContent='Delivery could not be confirmed. Please try again later.'
  }finally{send.disabled=false}
}
