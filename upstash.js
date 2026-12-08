// upstash.js - POST، بلا حد في الطول
async function upstash(cmd, ...args){
  const key = args[0];
  const value = args[1] || "";
  const res = await fetch(`/api/upstash`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cmd, key, value })
  });
  const data = await res.json().catch(()=>({ result: null }));
  return data.result;
}
async function dbSet(key, value){
  return await upstash("set", key, JSON.stringify(value));
}
async function dbGet(key){
  const val = await upstash("get", key);
  if(!val) return null;
  try { return JSON.parse(val); } catch(e){ return val; }
}
