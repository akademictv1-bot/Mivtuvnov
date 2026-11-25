# Recover Runbook — MivTuvNov (`/recover`)

> Quando algo parte, o agente desvia ou o contexto apodrece: parar,
> diagnosticar o TIPO de falha primeiro, e só depois corrigir.
> Nunca apagar contexto para "começar de novo" sem guardar o estado.

## Tipos de falha

| Tipo | Sintomas | O que fazer |
|---|---|---|
| Deriva do plano | O agente constrói algo que não está no `build-plan.md` / `spec.md` | Parar. Reler `spec.md` + `decisions.md`. Apagar ou reverter o que saiu do plano. Recomeçar a feature com `/develop`. |
| Contexto apodrecido | O agente "esquece" regras (cores, RLS, anonimato), repete erros, inventa APIs | `/remember restore`. Reler `AGENTS.md` + `context/project-overview.md` + `context/architecture.md`. Reduzir o contexto da sessão: só os ficheiros da feature. |
| Falha de RLS / segurança | Cidadão vê denúncia alheia; teste com 2.º UUID falha | Parar o deploy. Rever as policies em `data-model.md`. Correr o teste RLS (`qa-checklist.md`). Nunca "desligar o RLS para testar". |
| Falha de sync offline | Denúncia duplica ou perde-se sem internet | Verificar `local_uuid` (idempotência) e a fila local. Testar em modo avião. Ver `api-spec.md` §7. |
| Falha de build / deploy | EAS ou Vercel falham | Ver `deployment.md` §5 (rollback). Reverter para a última versão boa antes de investigar. |
| Decisão em falta | O agente inventa uma regra da EDM (equipa, notificação, SLA) | Parar. Marcar `[POR DECIDIR — ver decisions.md]`. Perguntar ao humano / à EDM. Nunca inventar. |

## Passos de diagnóstico (sempre nesta ordem)

1. O que é que devia acontecer? (ler `user-stories.md` — critérios
   de aceitação da feature).
2. O que é que acontece de facto? (reproduzir com passos exactos).
3. Qual é o tipo de falha? (tabela acima).
4. O que mudou desde a última vez que funcionava?
   (`progress-tracker.md`, git log).
5. Corrigir o mínimo possível. Testar. `/review`.

## Manter as specs sincronizadas

- Se o código mudar o comportamento, actualizar `spec.md`,
  `data-model.md` ou `api-spec.md` NA MESMA sessão — nunca deixar
  a spec desactualizada.
- Se uma decisão mudar, registar em `decisions.md` com data.
- Depois de cada componente UI, `/imprint` → `ui-registry.md`.
- Fim de sessão: `/remember save` → `progress-tracker.md`.

## Regra de ouro

Se não sabes se é um bug ou uma decisão em falta: é uma decisão em
falta. Pára e pergunta.
