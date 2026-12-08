// api/upstash.js - يخبي المفاتيح في Vercel
export default async function handler(req, res){
  try{
    const { cmd, key, value } = req.query;
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    if(!url || !token){
      return res.status(200).json({ result: null, error: "ENV MANQUANT - UPSTASH_URL / TOKEN ناقص في Vercel" });
    }
    const upstashUrl = value
      ? `${url}/${cmd}/${key}/${encodeURIComponent(value)}`
      : `${url}/${cmd}/${key}`;
    const r = await fetch(upstashUrl, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await r.json().catch(()=>({ result: null }));
    return res.status(200).json(data);
  }catch(e){
    return res.status(200).json({ result: null, error: e.message });
  }
}
