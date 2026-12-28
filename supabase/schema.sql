create table if not exists places (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  latitude double precision not null,
  longitude double precision not null,
  address text,
  external_id text unique,
  source text not null default 'onemap' check (source in ('onemap','osm','user')),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('find','ask')),
  author_id uuid not null references auth.users(id),
  place_id uuid not null references places(id),
  caption text not null,
  photo_url text,
  status text not null default 'open' check (status in ('open','answered')),
  captured_at timestamptz,
  capture_lat double precision,
  capture_lng double precision,
  capture_accuracy_m real,
  capture_distance_m real,
  created_at timestamptz not null default now(),
  check ((type = 'find' and photo_url is not null and captured_at is not null and capture_lat is not null and capture_lng is not null) or (type = 'ask' and photo_url is null))
);

create table if not exists replies (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  author_id uuid not null references auth.users(id),
  photo_url text,
  text text,
  captured_at timestamptz,
  capture_lat double precision,
  capture_lng double precision,
  capture_accuracy_m real,
  capture_distance_m real,
  created_at timestamptz not null default now()
);

create table if not exists post_reactions (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  user_id uuid not null references auth.users(id),
  type text not null check (type in ('fire','still_there','gone')),
  created_at timestamptz not null default now(),
  unique (post_id,user_id,type)
);

create table if not exists resolutions (
  post_id uuid primary key references posts(id) on delete cascade,
  resolved_reply_id uuid not null references replies(id),
  resolved_by uuid not null references auth.users(id),
  resolved_at timestamptz not null default now()
);

create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  reporter_id uuid not null references auth.users(id),
  reason text,
  created_at timestamptz not null default now()
);

alter table places enable row level security;
alter table posts enable row level security;
alter table replies enable row level security;
alter table post_reactions enable row level security;
alter table resolutions enable row level security;
alter table reports enable row level security;

create policy "public places" on places for select using (true);
create policy "public posts" on posts for select using (true);
create policy "public replies" on replies for select using (true);

create policy "auth create posts" on posts for insert with check (auth.uid() = author_id);
create policy "auth create replies" on replies for insert with check (auth.uid() = author_id);
create policy "auth react" on post_reactions for insert with check (auth.uid() = user_id);
create policy "auth report" on reports for insert with check (auth.uid() = reporter_id);
