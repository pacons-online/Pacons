import { db } from '../lib/db.js';
import { hash, cookie } from '../lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  try {
    const token = req.cookies?.pacons_admin;
    if (token) await db()`delete from admin_sessions where token_hash = ${hash(token)}`;
    res.setHeader('Set-Cookie', cookie('', 0));
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false });
  }
}
