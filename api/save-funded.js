// api/save-funded.js
import { upstash, KEYS } from "../lib/upstash.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { address, privHex, wif, balance, txs, src } = req.body || {};
  if (!address || !balance || balance <= 0) return res.status(400).json({ error: "not funded" });

  const data = JSON.stringify({ address, privHex, wif, balance, txs, src, time: Date.now() });

  // 1) نحفظ في الممولة
  await upstash("SET", KEYS.funded(address), data);
  // 2) نزيدو في القائمة
  await upstash("SADD", KEYS.fundedList, address);
  // 3) نزيد العداد
  await upstash("HINCRBY", KEYS.stats, "funded", 1);
  // 4) نحدث المفتاح الأصلي بالرصيد
  await upstash("SET", KEYS.key(address), data);

  return res.status(200).json({ ok: true, verified: true });
}
