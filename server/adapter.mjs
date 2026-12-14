export function adapter(handler){return async(req,res)=>{
 try{let size=0;const parts=[];for await(const part of req){size+=part.length;if(size>12000){res.statusCode=413;res.end();return;}parts.push(part);}
 const headers=new Headers();for(const [key,value]of Object.entries(req.headers))if(value!==undefined)headers.set(key,Array.isArray(value)?value.join(','):value);
 const request=new Request((process.env.MENTES_ORIGIN||'https://invalid.example')+req.url,{method:req.method,headers,...(!['GET','HEAD'].includes(req.method)?{body:Buffer.concat(parts)}:{})});
 const response=await handler(request);res.statusCode=response.status;response.headers.forEach((value,key)=>res.setHeader(key,value));res.end(Buffer.from(await response.arrayBuffer()));
 }catch{res.statusCode=503;res.end('{"error":"UNAVAILABLE"}');}
};}
