// api/get-funded.js
import { upstash, KEYS } from "../lib/upstash.js";

export default async function handler(req, res) {
  // 1) نجيب قائمة العناوين الممولة
  const addrs = (await upstash("SMEMBERS", KEYS.fundedList)) || [];
  if (addrs.length === 0) return res.status(200).json({ funded: [] });

  // 2) نجيب كل واحد
  const funded = [];
  for (const addr of addrs) {
    const raw = await upstash("GET", KEYS.funded(addr));
    if (raw) funded.push(JSON.parse(raw));
  }
  return res.status(200).json({ funded });
}
