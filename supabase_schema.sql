-- Run this SQL in Supabase SQL editor to create tables
create extension if not exists "pgcrypto";

create table profiles (
  id uuid primary key references auth.users(id),
  full_name text,
  role text default 'user',
  bio text,
  photo_url text,
  created_at timestamptz default now()
);

create table videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  external_url text not null,
  thumbnail_url text,
  created_by uuid references profiles(id),
  created_at timestamptz default now(),
  is_published boolean default true
);

create table blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  content text not null,
  created_by uuid references profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  title text,
  body text,
  created_at timestamptz default now(),
  is_answered boolean default false
);

create table answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid references questions(id) on delete cascade,
  responder_id uuid references profiles(id),
  body text,
  created_at timestamptz default now()
);
