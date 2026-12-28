import { randomBytes } from 'node:crypto';
import { db } from '../lib/db.js';
import { hash, cookie, checkPassword } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json'))
    return res.status(405).json({ ok: false });
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string') return res.status(400).json({ ok: false });
    const sql = db();
    const user = await checkPassword(sql, email, password);
    if (!user) return res.status(401).json({ ok: false });
    const token = randomBytes(32).toString('hex');
    await sql`insert into admin_sessions (token_hash, admin_id, expires_at)
      values (${hash(token)}, ${user.id}, now() + interval '1 hour')`;
    // cookie de sessão: desaparece ao fechar o navegador
    res.setHeader('Set-Cookie', cookie(token, 3600).replace(/; Max-Age=\d+/, ''));
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false });
  }
}
