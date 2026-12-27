import { db } from '../lib/db.js';
import { currentAdmin } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const sql = db();
    const admin = await currentAdmin(req, sql);
    if (!admin) return res.status(401).json({ ok: false });
    const [c] = await sql`select
      (select count(*)::int from projects) as projects,
      (select count(*)::int from contact_messages) as messages`;
    res.status(200).json({ ok: true, ...admin, ...c });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false });
  }
}
