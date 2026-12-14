export class MetricError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}
export const fail = (status, code) => { throw new MetricError(status, code); };
export const NAMESPACE = 'mentes-despertas:analytics:v1';
export const RETENTION = 30 * 86400;
const WRITE = `local old=redis.call('HGET',KEYS[1],ARGV[1]); if old then local p=cjson.decode(old); if p.seq>=tonumber(ARGV[3]) then return 'DUPLICATE' end elseif redis.call('HLEN',KEYS[1])>=5000 then return 'LIMIT' end; redis.call('HSET',KEYS[1],ARGV[1],ARGV[2]); redis.call('EXPIRE',KEYS[1],ARGV[4]); return 'OK'`;
const RATE = `local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n`;
export function redisStore(env = process.env, fetcher = fetch) {
  const endpoint = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  let url; try { url = new URL(endpoint); } catch { fail(503, 'STORAGE_CONFIGURATION'); }
  if (url.protocol !== 'https:' || !url.hostname.endsWith('.upstash.io') || url.pathname !== '/' || url.search || url.hash || url.username || url.password || !token) fail(503, 'STORAGE_CONFIGURATION');
  async function command(...args) {
    try {
      const response = await fetcher(url, {method:'POST', redirect:'error', headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'}, body:JSON.stringify(args), signal:AbortSignal.timeout(6000)});
      if (!response.ok) throw Error();
      const data = await response.json(); if (data.error) throw Error(); return data.result;
    } catch { fail(503, 'STORAGE_UNAVAILABLE'); }
  }
  return {
    async limit(id, max, seconds) {
      const value = Number(await command('EVAL', RATE, 1, `${NAMESPACE}:rate:${id}`, seconds));
      if (!Number.isSafeInteger(value) || value < 1) fail(503, 'STORAGE_UNAVAILABLE');
      if (value > max) fail(429, 'RATE_LIMIT');
    },
    async write(identity, record) {
      const result = await command('EVAL', WRITE, 1, `${NAMESPACE}:sessions:${identity.day}`, identity.id, JSON.stringify(record), record.seq, RETENTION);
      if (result === 'LIMIT') fail(429, 'DAILY_CAPACITY');
      if (!['OK','DUPLICATE'].includes(result)) fail(503, 'STORAGE_UNAVAILABLE');
    },
    async read(days) {
      const records=[]; let pages=0;
      for (const day of days) {
        let cursor='0';
        do {
          const result=await command('HSCAN',`${NAMESPACE}:sessions:${day}`,cursor,'COUNT',250);
          if (!Array.isArray(result) || !Array.isArray(result[1])) fail(503,'STORAGE_UNAVAILABLE');
          cursor=String(result[0]);
          for(let i=0;i<result[1].length;i+=2) { try { records.push(JSON.parse(result[1][i+1])); } catch { fail(503,'STORAGE_UNAVAILABLE'); } }
          if(++pages>=100 || records.length>=20000) return {records,limited:cursor!=='0'||day!==days.at(-1)};
        } while(cursor!=='0');
      }
      return {records,limited:false};
    }
  };
}
