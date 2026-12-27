// api/upstash.js - نسخة مقترحة محصّنة، جهزها Muse في 2026-12-27
// متوافقة مع عميل GET الحالي، وتقبل أيضًا POST JSON من upstash.proposed.js.
//
// تنبيه مهم: هذا تحصين مرحلي فقط. هو يمنع الأوامر والمفاتيح العشوائية
// (مثل الحذف أو مسح قاعدة البيانات)، لكنه لا يضيف تسجيل دخول أو صلاحيات:
// أي زائر ما زال يستطيع قراءة/كتابة المفاتيح المسموحة نفسها. حماية بيانات
// المستخدمين وKYC والأرصدة تحتاج تحققًا خادميًا من الهوية والصلاحية.

const ALLOWED_COMMANDS = new Set(["get", "set"]);
const ALLOWED_KEY =
  /^infinity2_(?:coins|users|support|community_posts|community)$|^infinity2_(?:user_state|balance|spot_trades|futures_trades)(?:_[A-Za-z0-9@._-]{1,120})?$/;
const MAX_VALUE_LENGTH = 4_000_000;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return res.status(500).json({ error: "Server is not configured" });
  }

  const input = req.method === "POST" ? (req.body || {}) : (req.query || {});
  const cmd = String(input.cmd || "").toLowerCase();
  const key = String(input.key || "");
  const value = input.value == null ? "" : String(input.value);

  if (!ALLOWED_COMMANDS.has(cmd)) {
    return res.status(400).json({ error: "Command not allowed" });
  }
  if (!ALLOWED_KEY.test(key)) {
    return res.status(400).json({ error: "Key not allowed" });
  }
  if (cmd === "set" && value.length > MAX_VALUE_LENGTH) {
    return res.status(413).json({ error: "Value too large" });
  }

  try {
    const command = cmd === "set" ? ["SET", key, value] : ["GET", key];
    const r = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(command)
    });
    const data = await r.json().catch(() => null);
    if (!r.ok || !data || data.error) {
      return res.status(502).json({ error: "Database request failed" });
    }
    return res.status(200).json(data);
  } catch (e) {
    return res.status(502).json({ error: "Database request failed" });
  }
}
