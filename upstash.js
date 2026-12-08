// upstash.js - جديد، بلا مفاتيح، يهدر مع /api
async function upstash(cmd, ...args){
  const key = args[0];
  const value = args[1] || "";
  const url = `/api/upstash?cmd=${cmd}&key=${key}&value=${encodeURIComponent(value)}`;
  const res = await fetch(url);
  const data = await res.json();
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
