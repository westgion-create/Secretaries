import { getStore } from "@netlify/blobs";
const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
const OFFICES = ["General Secretary", "Assistant General Secretary", "Zonal Secretary"];
const norm = (v) => { let d = String(v || "").replace(/\D/g, ""); if (d.startsWith("00")) d = d.slice(2); if (d.startsWith("0")) d = "234" + d.slice(1); return d; };
const ok = (a, n, max) => Array.isArray(a) && a.length === n && a.every((v) => Number.isInteger(v) && v >= 0 && v <= max);
export default async (req) => {
  if (req.method !== "POST") return j({ error: "Method not allowed" }, 405);
  let b;
  try { b = await req.json(); } catch { return j({ error: "Bad request" }, 400); }
  const t = (v, n) => String(v || "").trim().slice(0, n);
  const name = t(b.name, 80), office = t(b.office, 40), chapter = t(b.chapter, 80), zone = t(b.zone, 40), region = t(b.region, 20), phone = norm(b.phone);
  if (!name || !OFFICES.includes(office) || !zone || !region || phone.length < 10 || phone.length > 15) return j({ error: "Invalid data" }, 400);
  if (office !== "Zonal Secretary" && !chapter) return j({ error: "Chapter is required" }, 400);
  if (!ok(b.s, 11, 3) || !ok(b.answers, 33, 3)) return j({ error: "Invalid data" }, 400);
  const store = getStore("results");
  const prev = await store.get(phone, { type: "json" });
  await store.setJSON(phone, { name, office, phone, chapter, zone, region, s: b.s, answers: b.answers, attempts: (prev?.attempts || 0) + 1, at: new Date().toISOString() });
  return j({ ok: true });
};
export const config = { path: "/api/submit" };
