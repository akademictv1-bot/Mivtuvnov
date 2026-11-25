# API Spec — MivTuvNov (Supabase)

> Backend: Supabase SÓ. Sem backend próprio. Toda a lógica pesada
> vive em SQL / RPC / Edge Functions. O mobile nunca liga directo
> à base de dados (Supavisor / PostgREST via cliente Supabase).

## 1. Tabelas (PostgREST)

Cliente Supabase JS v2 (`@supabase/supabase-js`). Todas as tabelas
têm RLS — ver `data-model.md`.

| Tabela | Operações do cidadão | Operações do admin |
|---|---|---|
| `citizen_sessions` | SELECT própria linha | — |
| `reports` | SELECT próprias; INSERT própria | SELECT todas; UPDATE estado/atribuição |
| `report_photos` | SELECT/INSERT próprias (máx. 5) | SELECT todas |
| `report_status_history` | SELECT do próprio report | SELECT todas; INSERT |
| `teams` | — | SELECT |
| `community_posts` | SELECT próprios; INSERT próprio | SELECT todas; UPDATE estado |
| `community_posts_public` | SELECT `published` (sem `reporter_uuid`) | SELECT todas |

Nunca `SELECT *` sem limite. Paginação sempre
(`.range(from, to)`), ordenação por `created_at desc`.

## 2. Auth

- **Cidadão:** Supabase Auth — sign-in anónimo.
  `supabase.auth.signInAnonymously()`. O `auth.uid()` é o
  `reporter_uuid`. Sessão guardada localmente no telefone.
  Sem nome, email ou telefone.
- **Admin / Técnico:** Supabase Auth email + palavra-passe, só
  pessoal EDM. Papel (`admin` / `technician`) em `app_metadata`
  do `auth.users`. `[POR DECIDIR — TBD by EDM: quem cria as
  contas de staff e como]`

## 3. RPCs PostGIS (nunca geo em JavaScript)

```sql
-- Reports near a point (citizen map, aggregated zones only)
-- Params: lat float, lng float, radius_meters int (default 5000)
select id, tracking_code, category, status, created_at
from reports
where ST_DWithin(
  location,
  ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography,
  radius_meters
)
order by created_at desc
limit 100;
-- NOTE: the exact point is NEVER returned to citizens.
-- The map shows aggregated zones only (see spec.md 3.5).

-- Hotspots for the admin heatmap (DBSCAN clustering)
-- ST_ClusterDBSCAN is a window function: compute cluster_id first, then aggregate.
-- Params: eps_meters float (default 500), min_points int (default 3)
with clustered as (
  select
    location,
    category,
    ST_ClusterDBSCAN(location::geometry, eps_meters, min_points) over () as cluster_id
  from reports
  where status <> 'resolvida'
    and location is not null
)
select
  cluster_id,
  ST_Centroid(ST_Collect(location::geometry)) as cluster_centre,
  count(*) as report_count,
  category
from clustered
where cluster_id is not null
group by cluster_id, category;
```

## 3.1 RPC de consulta por código (`lookup_report_status`)

Permite acompanhar o estado de um código `MVT-2026-XXXXXX` mesmo que o cidadão
mude de dispositivo ou limpe a sessão do browser, **sem nunca expor descrição,
fotos, GPS ou zona**:

```sql
-- Returns ONLY status, category and timeline for a valid tracking_code.
-- Never returns description, location, location_text or photo paths.
create or replace function lookup_report_status(p_tracking_code text)
returns jsonb
language plpgsql
security definer
as $$
declare
  v_report record;
  v_history jsonb;
begin
  select id, tracking_code, category, status, created_at, updated_at
  into v_report
  from reports
  where tracking_code = upper(trim(p_tracking_code));

  if not found then
    return null;
  end if;

  select coalesce(jsonb_agg(
    jsonb_build_object(
      'from_status', from_status,
      'to_status', to_status,
      'created_at', created_at
    ) order by created_at asc
  ), '[]'::jsonb)
  into v_history
  from report_status_history
  where report_id = v_report.id;

  return jsonb_build_object(
    'tracking_code', v_report.tracking_code,
    'category', v_report.category,
    'status', v_report.status,
    'created_at', v_report.created_at,
    'updated_at', v_report.updated_at,
    'timeline', v_history
  );
end;
$$;
```

## 4. Storage (fotos, máx. 5 por denúncia)

- Bucket privado: `report-photos` (nome proposto; confirmar na Fase 2).
- Caminho: `<reporter_uuid>/<report_id>/<n>.jpg` (n = 1..5).
- Comprimir no telefone antes do upload (máx. lado 1600px, JPEG ~80%).
- Limites no Storage/Edge Function: apenas `image/jpeg`, `image/png`, `image/webp`; máximo 2 MB por foto após compressão.
- Upload só depois da denúncia criada (ou em fila offline, com retry); após upload, registar o caminho em `report_photos` (RLS garante dono e máx. 5 fotos).
- Leitura: URL assinada de curta duração, só dono ou admin.
- Nunca URL pública. Nunca foto com rosto de pessoa identificável
  na comunidade.

## 5. Realtime

| Canal | Quem recebe |
|---|---|
| Admin dashboard: novos reports + mudanças de estado | Admin / técnico |
| Cidadão: mudança de estado dos SEUS reports | Só o dono (canal filtrado por `reporter_uuid`) |
| Comunidade: novos posts publicados | Todos |

## 6. Edge Functions a criar

| Função | Propósito |
|---|---|
| `generate-tracking-code` | Gerar `MVT-2026-XXXXXX` único no servidor, na criação da denúncia. Nunca gerar o código no cliente. |
| `create-report` | Criar denúncia + validar (categoria, ≤500 chars, rate limit por UUID, proteção anti-bot no portal web com Turnstile). Idempotente por `local_uuid` (sync offline). |
| `create-community-post` | Criar post na comunidade (vai para `pending_moderation`), com rate limit por UUID e idempotência por `local_uuid`. |
| `change-status` | Mudar estado + inserir em `report_status_history` (append-only, registando `changed_by_user_id` e `changed_by_role`). Só staff. |
| `assign-team` | Atribuir denúncia a uma equipa. Só admin. `[POR DECIDIR: quem atribui — TBD by EDM]` |
| `moderate-post` | Publicar / rejeitar post da comunidade. Só staff. |
| `export-reports` | Exportar CSV / PDF (admin). Trabalho pesado fora do request handler. |
| `notify-status-change` | Notificar mudança de estado — **SÓ depois da decisão da EDM** sobre notificações (ver `decisions.md`). Sem contacto pessoal, o mecanismo ainda está POR DECIDIR. Não implementar antes. |
| `rate-limit` | Limitar criação de denúncias e posts por UUID (anti-spam). Pode viver dentro de `create-report` / `create-community-post`. |

## 7. Erros e limites

- Descrição > 500 chars → rejeitar (app + DB).
- Mais de 5 fotos → rejeitar.
- GPS ausente → permitir, com `location_text` (bairro manual).
- Offline → fila local, sync em segundo plano, idempotente.
- Foto a falhar → guardar a denúncia, retry das fotos em separado.
