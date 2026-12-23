// api/stats.js
import { upstash, KEYS } from "../lib/upstash.js";

export default async function handler(req, res) {
  const stats = (await upstash("HGETALL", KEYS.stats)) || {};
  const fundedAddrs = (await upstash("SMEMBERS", KEYS.fundedList)) || [];
  return res.status(200).json({
    keys: Number(stats.keys || 0),
    funded: fundedAddrs.length,
    fundedAddrs,
  });
}
