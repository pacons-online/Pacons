import { db } from '../lib/db.js';
import { currentAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  try {
    const sql = db();
    if (req.method === 'GET') {
      const id = Number(req.query.id);
      const [p] = Number.isSafeInteger(id) ? await sql`select data from site_photos where id = ${id}` : [];
      if (!p) return res.status(404).end();
      res.setHeader('Content-Type', 'image/webp');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return res.status(200).send(Buffer.from(p.data, 'base64'));
    }
    if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json'))
      return res.status(405).json({ ok: false });
    if (!(await currentAdmin(req, sql))) return res.status(401).json({ ok: false });
    const m = /^data:image\/webp;base64,([A-Za-z0-9+/=]+)$/.exec(req.body?.data || '');
    if (!m || m[1].length > 3_000_000) return res.status(400).json({ ok: false });
    const [p] = await sql`insert into site_photos (data) values (${m[1]}) returning id`;
    res.status(200).json({ ok: true, url: `/api/photo?id=${p.id}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false });
  }
}
