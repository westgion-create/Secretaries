import { getStore } from "@netlify/blobs";
const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
export default async (req) => {
  const pw = process.env.STAFF_PASSWORD;
  if (!pw) return j({ error: "STAFF_PASSWORD is not set in Netlify" }, 500);
  if (req.headers.get("x-staff-password") !== pw) return j({ error: "Wrong password" }, 401);
  const results = getStore("results"), meta = getStore("meta");
  if (req.method === "POST") {
    let b;
    try { b = await req.json(); } catch { return j({ error: "Bad request" }, 400); }
    if (!Array.isArray(b.groups)) return j({ error: "Invalid data" }, 400);
    await meta.setJSON("groups", b.groups);
    return j({ ok: true });
  }
  const { blobs } = await results.list();
  const rows = (await Promise.all(blobs.map((x) => results.get(x.key, { type: "json" })))).filter(Boolean);
  const groups = (await meta.get("groups", { type: "json" })) || null;
  return j({ results: rows, groups });
};
export const config = { path: "/api/staff" };
