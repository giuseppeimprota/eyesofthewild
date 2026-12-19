export default {
 async fetch(request,env){
   const url=new URL(request.url);
   if(url.pathname!='/inquiry')return env.ASSETS.fetch(request);
   const reply=(status)=>Response.json({ok:status===200},{status,headers:{'Cache-Control':'no-store'}});
   if(request.method!=='POST')return reply(405);
   const origin=request.headers.get('Origin');
   const sameSite=origin===url.origin||((!origin||origin==='null')&&request.headers.get('Sec-Fetch-Site')==='same-origin');
   if(!sameSite||request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase()!=='application/json')return reply(403);
   if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(env.INQUIRY_URL))return reply(503);
   try{
     const raw=await request.text();
     if(raw.length>34000)return reply(413);
     const {first,last,email,subject,message,website}=JSON.parse(raw);
     if(website||![first,last,email,subject,message].every((s,i)=>typeof s==='string'&&s.trim()&&s.length<=[80,80,254,150,5000][i]))return reply(400);
     if(!/^[a-z0-9._+%-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)||/[\r\n]/.test(first+last+subject))return reply(400);
     const res=await fetch(env.INQUIRY_URL,{method:'POST',body:JSON.stringify({first,last,email,subject,message}),redirect:'follow',signal:AbortSignal.timeout(25000)});
     return reply(res.ok&&(await res.json()).ok===true?200:502);
   }catch{return reply(502)}
 }
}
