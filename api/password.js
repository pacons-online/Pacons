import { db } from '../lib/db.js';
import { checkPassword, cookie } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json'))
    return res.status(405).json({ ok: false });
  try {
    const { email, password, newPassword } = req.body || {};
    if (![email, password, newPassword].every((v) => typeof v === 'string') ||
        newPassword.length < 10 || newPassword.length > 72 || newPassword === password)
      return res.status(400).json({ ok: false });
    const sql = db();
    const user = await checkPassword(sql, email, password);
    if (!user) return res.status(401).json({ ok: false });
    await sql`update admin_users set password_hash = crypt(${newPassword}, gen_salt('bf', 12)) where id = ${user.id}`;
    await sql`delete from admin_sessions where admin_id = ${user.id}`;
    res.setHeader('Set-Cookie', cookie('', 0));
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false });
  }
}
