-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run more than once.
-- Partner teacher programme: the table of teacher applications and the private folder for their documents.

create table if not exists teacher_applications (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  status text not null default 'stage1_pending', -- stage1_pending | stage1_approved | id_pending | approved | rejected
  full_name text not null,
  mobile text not null,
  city text,
  form jsonb not null default '{}'::jsonb,
  id_form jsonb,
  files jsonb not null default '{}'::jsonb,      -- private storage paths
  score int not null default 0,
  tick text not null default 'blue',             -- green | blue | red
  score_parts jsonb,
  doc_check jsonb,
  permissions jsonb,                             -- what an approved teacher may teach and do
  admin_note text,
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  notified_at timestamptz
);

-- Only the website's server may read or write this table.
alter table teacher_applications enable row level security;

-- Private folder for photos, marksheets, CV and ID proof.
insert into storage.buckets (id, name, public) values ('teacher-docs', 'teacher-docs', false) on conflict (id) do nothing;

-- Check: should show one row for the table and one for the folder.
select 'table' as what, count(*) from information_schema.tables where table_name = 'teacher_applications'
union all select 'folder', count(*) from storage.buckets where id = 'teacher-docs';
