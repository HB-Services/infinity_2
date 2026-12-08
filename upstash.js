// upstash.js - الربط مع Upstash
async function upstash(cmd, ...args){
  const res = await fetch(UPSTASH_URL + "/" + cmd + "/" + args.join("/"), {
    headers: { Authorization: "Bearer " + UPSTASH_TOKEN }
  });
  const data = await res.json();
  return data.result;
}

// حفظ / قراءة
async function dbSet(key, value){
  return await upstash("set", key, encodeURIComponent(JSON.stringify(value)));
}
async function dbGet(key){
  const val = await upstash("get", key);
  if(!val) return null;
  try { return JSON.parse(decodeURIComponent(val)); } catch(e){ return val; }
}
