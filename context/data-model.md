# Data Model — MivTuvNov (PostgreSQL + PostGIS)

> Schema completo. SQL válido para migrations Supabase
> (`supabase/migrations/`). Sem dados inventados: equipas, zonas e
> contactos internos só existem depois da decisão da EDM
> (ver `decisions.md`).
>
> Regras: sem PII em nenhuma tabela. GPS exacto guardado, nunca
> mostrado ao público. Histórico de estados append-only.

## Extensões

```sql
-- Enable PostGIS and UUID generation
create extension if not exists postgis;
create extension if not exists pgcrypto;
```

## Enums

```sql
create type report_category as enum (
  'roubo_cabos',
  'vandalismo_transformador',
  'roubo_postes',
  'ligacoes_ilegais'
);

create type report_status as enum (
  'pendente',
  'em_analise',
  'em_fiscalizacao',
  'resolvida'
);

create type community_post_status as enum (
  'pending_moderation',
  'published',
  'rejected'
);

create type staff_role as enum (
  'admin',
  'technician'
);
```

## `citizen_sessions` — sessão anónima (sem PII)

```sql
create table citizen_sessions (
  reporter_uuid uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
-- No name, no email, no phone, no IP, no MAC, no device id.
-- The reporter_uuid is the ONLY identity of a citizen.

-- Auto-create citizen_sessions row when an anonymous user signs in
create or replace function handle_new_citizen_session()
returns trigger language plpgsql security definer as $$
begin
  if new.is_anonymous is true then
    insert into public.citizen_sessions (reporter_uuid)
    values (new.id)
    on conflict (reporter_uuid) do nothing;
  end if;
  return new;
end;
$$;

create trigger on_auth_user_created_citizen_session
  after insert on auth.users
  for each row execute function handle_new_citizen_session();
```

## `teams` — equipas técnicas EDM

```sql
create table teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  zone text not null, -- e.g. bairro / district the team covers
  contact_internal text, -- internal only, NEVER shown to citizens
  created_at timestamptz not null default now()
);
-- Which teams exist and their zones: [POR DECIDIR — TBD by EDM]
```

## `reports` — denúncias

```sql
create table reports (
  id uuid primary key default gen_random_uuid(),
  tracking_code text not null unique,
  -- Format MVT-2026-XXXXXX, generated server-side (Edge Function or trigger).
  -- XXXXXX = 6 chars, uppercase letters + digits, no ambiguous chars.
  reporter_uuid uuid not null references citizen_sessions (reporter_uuid),
  category report_category not null,
  description text not null check (char_length(description) <= 500),
  location geography(Point, 4326), -- exact GPS, NEVER shown publicly
  location_text text, -- bairro / zone, free text, optional
  status report_status not null default 'pendente',
  assigned_team_id uuid references teams (id),
  -- Idempotency key for offline sync: one local UUID per report draft.
  local_uuid uuid unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index reports_tracking_code_idx on reports (tracking_code);
create index reports_status_idx on reports (status);
create index reports_category_idx on reports (category);
create index reports_created_at_idx on reports (created_at desc);
create index reports_reporter_idx on reports (reporter_uuid);
create index reports_location_gist_idx on reports using gist (location);
```

## `report_photos` — fotos da denúncia (máx. 5, upload/retry separado)

```sql
create table report_photos (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references reports (id) on delete cascade,
  reporter_uuid uuid not null references citizen_sessions (reporter_uuid),
  storage_path text not null unique,
  created_at timestamptz not null default now()
);

create index report_photos_report_idx on report_photos (report_id);

-- Enforce max 5 photos per report at DB level
create or replace function enforce_max_report_photos()
returns trigger language plpgsql as $$
begin
  if (select count(*) from report_photos where report_id = new.report_id) >= 5 then
    raise exception 'Maximum of 5 photos per report exceeded';
  end if;
  return new;
end;
$$;

create trigger report_photos_max_five
  before insert on report_photos
  for each row execute function enforce_max_report_photos();
```

## `report_status_history` — histórico (append-only)

```sql
create table report_status_history (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references reports (id) on delete cascade,
  from_status report_status,
  to_status report_status not null,
  changed_by_role staff_role not null,
  changed_by_user_id uuid not null references auth.users (id),
  -- Citizens NEVER change status. Only admin / technician.
  note text,
  created_at timestamptz not null default now()
);

create index report_status_history_report_idx
  on report_status_history (report_id, created_at);
-- Append-only: NO update / delete policy is granted on this table (see RLS).
```

## `community_posts` — comunidade (anónima, moderada)

```sql
create table community_posts (
  id uuid primary key default gen_random_uuid(),
  reporter_uuid uuid references citizen_sessions (reporter_uuid),
  -- Nullable for official EDM posts. NEVER exposed in public queries/views.
  author_label text not null,
  -- e.g. 'Cidadao — Bairro da Soalpo'. NEVER a real name.
  bairro text,
  body text not null check (char_length(body) <= 500),
  status community_post_status not null default 'pending_moderation',
  likes_count integer not null default 0,
  local_uuid uuid unique,
  created_at timestamptz not null default now()
);

create index community_posts_status_idx
  on community_posts (status, created_at desc);
create index community_posts_reporter_idx
  on community_posts (reporter_uuid, created_at desc);

-- Public read-only view (omits reporter_uuid and local_uuid)
create view community_posts_public as
select id, author_label, bairro, body, status, likes_count, created_at
from community_posts
where status = 'published';
-- No location point, no reporter UUID exposed, no PII.
```

## Updated-at trigger

```sql
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger reports_set_updated_at
  before update on reports
  for each row execute function set_updated_at();
```

## Row Level Security (resumo por tabela)

RLS ligado em todas as tabelas (`alter table ... enable row level security`).
As policies completas vivem nas migrations; o resumo:

| Tabela | Cidadão (UUID anónimo) | Admin / Técnico |
|---|---|---|
| `citizen_sessions` | SELECT só a sua própria linha | Sem acesso |
| `reports` | SELECT só onde `reporter_uuid = auth.uid()`; INSERT só com o seu UUID; nunca UPDATE de `status` | SELECT todos; UPDATE `status` / `assigned_team_id`; INSERT de histórico |
| `report_photos` | SELECT/INSERT só onde `reporter_uuid = auth.uid()` e o `report_id` é seu (máx. 5) | SELECT todos |
| `report_status_history` | SELECT só do seu próprio report | SELECT todos; INSERT; nunca UPDATE/DELETE |
| `teams` | Sem acesso | SELECT (admin); gestão `[POR DECIDIR — TBD by EDM]` |
| `community_posts` | SELECT só os seus próprios posts (para ver estado `pending_moderation`); INSERT com o seu UUID (vai para `pending_moderation`) | SELECT todos; UPDATE `status` (publicar/rejeitar) |
| `community_posts_public` | SELECT todos (view pública só com `published`, sem `reporter_uuid`) | SELECT todos |

Storage (fotos): bucket privado. URLs assinadas de curta duração,
só para o dono ou admin. Nunca bucket público.

## Invariantes (nunca quebrar)

1. Histórico de estados é append-only.
2. Uma denúncia tem exactamente um estado e um código.
3. Uma denúncia tem no máximo 5 fotos.
4. Um cidadão vê só as suas denúncias.
5. GPS exacto nunca é mostrado ao público nem a outros cidadãos.
6. Nenhum campo pode guardar PII — se puder, o campo não existe.
7. Sincronização offline é idempotente pela `local_uuid`.
