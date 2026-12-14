import fs from 'node:fs/promises';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {fail} from './store.mjs';
export async function localConfig(root){
 const dir=path.join(root,'.analytics');await fs.mkdir(dir,{recursive:true});
 let credentials;try{credentials=JSON.parse(await fs.readFile(path.join(dir,'config.json'),'utf8'));}catch{credentials={secret:randomBytes(48).toString('hex'),password:randomBytes(32).toString('hex')};await fs.writeFile(path.join(dir,'config.json'),JSON.stringify(credentials));}
 const limits=new Map();let queue=Promise.resolve();
 const store={
  async limit(id,max,seconds){const now=Date.now();let v=limits.get(id);if(!v||v.until<now)v={n:0,until:now+seconds*1000};limits.set(id,v);if(++v.n>max)fail(429,'RATE_LIMIT');if(limits.size>10000)for(const [key,item]of limits)if(item.until<now)limits.delete(key);},
  async write(who,record){const run=async()=>{const filename=path.join(dir,who.day+'.json');let rows={};try{rows=JSON.parse(await fs.readFile(filename,'utf8'));}catch{}if(rows[who.id]?.seq>=record.seq)return;if(!rows[who.id]&&Object.keys(rows).length>=5000)fail(429,'DAILY_CAPACITY');rows[who.id]=record;await fs.writeFile(filename+'.tmp',JSON.stringify(rows));await fs.rename(filename+'.tmp',filename);};const result=queue.then(run);queue=result.catch(()=>{});return result;},
  async read(days){await queue;const records=[];for(const day of days){try{records.push(...Object.values(JSON.parse(await fs.readFile(path.join(dir,day+'.json'),'utf8'))));}catch{}}return {records,limited:false};}
 };
 const cutoff=new Date(Date.now()-30*86400000).toISOString().slice(0,10);for(const name of await fs.readdir(dir))if(/^\d{4}-\d{2}-\d{2}\.json$/.test(name)&&name.slice(0,10)<cutoff)await fs.unlink(path.join(dir,name));
 return {origin:'http://localhost:4173',...credentials,local:true,store};
}
