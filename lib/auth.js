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

// Verifica a senha; ao fim de 5 falhas a conta bloqueia 15 minutos.
export async function checkPassword(sql, email, password) {
  const [user] = await sql`
    update admin_users set
      failed_attempts = case when failed_attempts >= 5 then 1 else failed_attempts + 1 end,
      locked_until = case when failed_attempts = 4 then now() + interval '15 minutes' else null end
    where email = ${email.trim().toLowerCase()} and active and (locked_until is null or locked_until < now())
    returning id, password_hash`;
  if (!user) return null;
  const [match] = await sql`select crypt(${password}, ${user.password_hash}) = ${user.password_hash} as ok`;
  if (!match.ok) return null;
  await sql`update admin_users set failed_attempts = 0, locked_until = null where id = ${user.id}`;
  return user;
}
