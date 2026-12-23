// api/save-key.js
import { upstash, KEYS } from "../lib/upstash.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { address, privHex, wif, balance, txs, src } = req.body || {};
  if (!address || !privHex || !wif) return res.status(400).json({ error: "missing fields" });

  const data = JSON.stringify({ address, privHex, wif, balance: balance ?? null, txs: txs ?? null, src: src || "", time: Date.now() });

  // 1) نحفظ المفتاح
  await upstash("SET", KEYS.key(address), data);
  // 2) نزيد العداد في الإحصائيات
  await upstash("HINCRBY", KEYS.stats, "keys", 1);

  return res.status(200).json({ ok: true });
}
