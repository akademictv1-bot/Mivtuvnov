# Deployment — MivTuvNov (runbook)

> Deploy só depois de `/review` passar (ver `qa-checklist.md`).
> Nunca fazer deploy com decisões POR DECIDIR inventadas.

## 0. Pré-requisitos (uma vez)

- [ ] Projecto Supabase criado. Dono do projecto:
      `[POR DECIDIR — TBD by Wilade]` (ver `decisions.md`).
- [ ] PostGIS ligado no projecto Supabase.
- [ ] Projecto Vercel criado (web cidadão + admin).
- [ ] Projecto EAS criado (mobile). Conta Expo:
      `[POR DECIDIR — TBD by Wilade]`.
- [ ] Variáveis de ambiente preenchidas a partir de `.env.example`
      (nunca commitar valores reais; nunca a service-role key no cliente).

## 1. Supabase (base de dados + RLS)

```bash
# Migrations em supabase/migrations/ — nunca editar à mão no dashboard
supabase db push
# Verificar: PostGIS on, tabelas criadas, índices GiST presentes
# Verificar: RLS ligada em TODAS as tabelas
# Correr os testes RLS com 2.º UUID (qa-checklist.md)
```

- Storage: criar o bucket privado `report-photos` (nome proposto;
  confirmar na Fase 2). Nunca bucket público.
- Edge Functions: deploy de cada função em `supabase/functions/`
  (ver lista em `api-spec.md`). A função `notify-status-change` só
  depois da decisão da EDM sobre notificações — NÃO fazer deploy
  antes.

## 2. Web (Vercel — portal cidadão + admin)

```bash
# Repo ligado à Vercel; deploy automático por push na branch principal
# Variáveis no dashboard Vercel (nunca no repo):
#   NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
```

- Verificar: portal cidadão abre, admin abre, login staff funciona.
- Verificar: mapa de calor só com zonas agregadas.

## 3. Mobile (EAS Build / EAS Update)

```bash
# Build de produção (Android primeiro — público-alvo)
eas build --platform android --profile production
# Enviar para testes internos (APK) antes da Play Store
# Updates só de JavaScript (sem mudança nativa):
eas update --branch production --message "descrição curta"
```

- EAS Update serve para corrigir rápido — é o "app nunca acaba":
  updates contínuos sem passar sempre pela loja (só JS; mudança
  nativa exige novo build).
- Testar o APK num telefone Android de entrada antes de publicar.

## 4. Variáveis de ambiente

Ver `.env.example`. Regras:

- `SUPABASE_URL` e `SUPABASE_ANON_KEY` — públicas (anon key), podem
  ir no cliente. A `SERVICE_ROLE_KEY` NUNCA vai para o cliente nem
  para o repo — só no servidor / Edge Functions.
- Nunca commitar `.env`, `.env.local`, `*.pem`, `*.key`.

## 5. Rollback

| O que falhou | Rollback |
|---|---|
| Web (Vercel) | Re-deploy da versão anterior no dashboard Vercel (1 clique) |
| Mobile JS (EAS Update) | `eas update` com o branch anterior, ou republicar o update anterior |
| Mobile nativo (EAS Build) | Novo build da versão anterior; não há "undo" na loja |
| Supabase migration | Nova migration a reverter a mudança (nunca apagar migration aplicada) |
| Edge Function | Re-deploy da versão anterior da função |

## 6. Pós-deploy (sempre)

- [ ] Criar uma denúncia de teste (código de teste) e acompanhar a
      timeline até Resolvida (com conta admin de teste).
- [ ] Verificar dashboard admin: métricas, mapa de calor, exportação.
- [ ] Verificar que o projecto Supabase não está em pausa (plano
      gratuito pausa após 7 dias sem actividade — produção usa Pro).
- [ ] Registar o deploy em `progress-tracker.md`.
