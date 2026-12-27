
create table if not exists site_content (key text primary key, value jsonb not null);
create table if not exists site_photos (id bigint generated always as identity primary key, data text not null, created_at timestamptz not null default now());
