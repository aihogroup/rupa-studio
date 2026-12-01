-- =============================================================================
-- Rupa Studio catalog — initial schema
--   projects  : public catalog of design showcases (read-only for visitors)
--   inquiries : client order requests (insert-only for visitors)
-- =============================================================================

-- ---------------------------------------------------------------- projects
create table if not exists public.projects (
  slug          text primary key check (slug ~ '^[a-z0-9-]{3,80}$'),
  brand         text not null check (char_length(brand) between 2 and 80),
  concept       text not null check (char_length(concept) between 2 and 80),
  sector        text not null check (sector in ('kesehatan','keuangan','teknologi','restoran','pendidikan','kerajinan','tambang','manufaktur')),
  sector_label  text not null,
  summary       text not null check (char_length(summary) <= 400),
  features      text[] not null default '{}',
  palette       text[] not null default '{}',
  cover         text not null,
  cover_alt     text not null,
  sort_order    integer not null default 100,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

comment on table public.projects is 'Design showcases listed in the public catalog.';

create index if not exists projects_published_order_idx
  on public.projects (sort_order) where is_published;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- --------------------------------------------------------------- inquiries
create table if not exists public.inquiries (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 2 and 80),
  email        text not null check (char_length(email) <= 120 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone        text not null check (phone ~ '^(\+62|62|0)8[0-9]{7,12}$'),
  company      text check (company is null or char_length(company) <= 100),
  design_slug  text references public.projects (slug) on update cascade on delete set null,
  budget       text not null check (budget in ('lt5','5to15','15to30','gt30')),
  message      text not null check (char_length(message) between 20 and 2000),
  status       text not null default 'baru' check (status in ('baru','dihubungi','deal','batal'))
);

comment on table public.inquiries is 'Website order requests submitted from the catalog form.';

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status);
create index if not exists inquiries_design_slug_idx on public.inquiries (design_slug);

-- ---------------------------------------------------- Row Level Security
alter table public.projects  enable row level security;
alter table public.inquiries enable row level security;

-- Visitors may read published projects only.
drop policy if exists "Published projects are readable" on public.projects;
create policy "Published projects are readable"
  on public.projects for select
  to anon, authenticated
  using (is_published);

-- Visitors may submit inquiries but can never read, update or delete them.
-- New rows must start in the 'baru' status.
drop policy if exists "Anyone can submit an inquiry" on public.inquiries;
create policy "Anyone can submit an inquiry"
  on public.inquiries for insert
  to anon, authenticated
  with check (status = 'baru');

-- Least privilege at the grant level as well.
revoke all on public.inquiries from anon, authenticated;
grant insert (name, email, phone, company, design_slug, budget, message) on public.inquiries to anon, authenticated;
revoke all on public.projects from anon, authenticated;
grant select on public.projects to anon, authenticated;
