import { db } from '../lib/db.js';
import { currentAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const sql = db();
    if (req.method === 'GET') {
      const rows = await sql`select key, value from site_content`;
      return res.status(200).json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
    }
    if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json'))
      return res.status(405).json({ ok: false });
    if (!(await currentAdmin(req, sql))) return res.status(401).json({ ok: false });
    const { key, value } = req.body || {};
    if (typeof key !== 'string' || !/^(t:|p:|new:|contactos$|vagas$|projectos$)/.test(key)) return res.status(400).json({ ok: false });
    if ((key === 'vagas' || key === 'projectos') && value !== null && (!Array.isArray(value) || value.length > 60 || JSON.stringify(value).length > 100_000))
      return res.status(400).json({ ok: false });
    if (value === null) await sql`delete from site_content where key = ${key}`;
    else await sql`insert into site_content (key, value) values (${key}, ${JSON.stringify(value)}::jsonb)
      on conflict (key) do update set value = excluded.value`;
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false });
  }
}
