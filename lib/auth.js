import { createHash } from 'node:crypto';

export const hash = (t) => createHash('sha256').update(t).digest('hex');

export const cookie = (value, maxAge) =>
  `pacons_admin=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;

export async function currentAdmin(req, sql) {
  const token = req.cookies?.pacons_admin;
  if (!token) return null;
  const [admin] = await sql`
    select u.email, u.display_name from admin_sessions s
    join admin_users u on u.id = s.admin_id
    where s.token_hash = ${hash(token)} and s.expires_at > now() and u.active`;
  return admin || null;
}
