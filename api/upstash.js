// api/upstash.js - يقبل POST
export default async function handler(req, res){
  try{
    const body = req.body || {};
    const { cmd, key, value } = req.method === "POST" ? body : req.query;
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    if(!url || !token) return res.status(200).json({ result: null, error: "ENV ناقص" });
    if(!cmd || !key) return res.status(200).json({ result: null, error: "cmd/key ناقص" });

    let upstashUrl = `${url}/${cmd}/${key}`;
    let options = { headers: { Authorization: `Bearer ${token}` } };

    if(cmd === "set" && value !== undefined){
      // Upstash يقبل POST مع body خام
      options.method = "POST";
      options.body = value;
      options.headers["Content-Type"] = "text/plain";
    } else if(value){
      upstashUrl += `/${encodeURIComponent(value)}`;
    }
    const r = await fetch(upstashUrl, options);
    const data = await r.json().catch(()=>({ result: null }));
    return res.status(200).json(data);
  }catch(e){
    return res.status(200).json({ result: null, error: e.message });
  }
}
