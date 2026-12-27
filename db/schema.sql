create table if not exists projects (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  location text,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id bigint generated always as identity primary key,
  name text not null,
  phone text,
  email text,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists candidaturas (
  id bigint generated always as identity primary key,
  name text not null,
  phone text not null,
  email text,
  location text not null,
  area text not null,
  job text not null,
  experience_years int not null check (experience_years >= 0),
  message text,
  photo_url text,
  cv_url text,
  privacy_accepted boolean not null check (privacy_accepted),
  created_at timestamptz not null default now()
);
