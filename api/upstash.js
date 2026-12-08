// api/upstash.js - يخبي المفاتيح في Vercel
export default async function handler(req, res){
  const { cmd, key, value } = req.query;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  const upstashUrl = value 
    ? `${url}/${cmd}/${key}/${encodeURIComponent(value)}`
    : `${url}/${cmd}/${key}`;

  const r = await fetch(upstashUrl, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await r.json();
  res.status(200).json(data);
}
