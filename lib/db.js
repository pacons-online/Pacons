import { neon } from '@neondatabase/serverless';

// Ligação à Neon: só no servidor, nunca no index.html.
export function db() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não definida');
  return neon(process.env.DATABASE_URL);
}
