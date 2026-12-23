// lib/upstash.js
// كل ملفات API تستعمل هاد الملف فقط، باش ما نعاودوش التوكن في كل مكان

const URL = process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;

export async function upstash(command, ...args) {
  const res = await fetch(URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([command, ...args]),
  });
  const j = await res.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

// مفاتيح قاعدة البيانات
export const KEYS = {
  // كل المفاتيح المولدة: SET kangaroo:keys:<address> = JSON
  key: (addr) => `kangaroo:keys:${addr}`,
  // الممولة فقط: SET kangaroo:funded:<address> = JSON
  funded: (addr) => `kangaroo:funded:${addr}`,
  // قائمة عناوين الممولة: SET kangaroo:funded:list
  fundedList: `kangaroo:funded:list`,
  // الإحصائيات: HASH kangaroo:stats
  stats: `kangaroo:stats`,
  // آخر تقدم: STRING kangaroo:progress
  progress: `kangaroo:progress`,
};
