import { randomBytes } from 'node:crypto';
import { db } from '../lib/db.js';
import { hash, cookie } from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json'))
    return res.status(405).json({ ok: false });
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string') return res.status(400).json({ ok: false });
    const sql = db();
    const mail = email.trim().toLowerCase();
    // Cada tentativa conta; ao fim de 5 falhas a conta bloqueia 15 minutos.
    const [user] = await sql`
      update admin_users set
        failed_attempts = case when failed_attempts >= 5 then 1 else failed_attempts + 1 end,
        locked_until = case when failed_attempts = 4 then now() + interval '15 minutes' else null end
      where email = ${mail} and active and (locked_until is null or locked_until < now())
      returning id, password_hash`;
    if (!user) return res.status(401).json({ ok: false });
    const [match] = await sql`select crypt(${password}, ${user.password_hash}) = ${user.password_hash} as ok`;
    if (!match.ok) return res.status(401).json({ ok: false });
    await sql`update admin_users set failed_attempts = 0, locked_until = null where id = ${user.id}`;
    const token = randomBytes(32).toString('hex');
    await sql`insert into admin_sessions (token_hash, admin_id, expires_at)
      values (${hash(token)}, ${user.id}, now() + interval '8 hours')`;
    res.setHeader('Set-Cookie', cookie(token, 28800));
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false });
  }
}
