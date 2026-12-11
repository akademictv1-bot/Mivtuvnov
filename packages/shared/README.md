# @mivtuvnov/shared

TypeScript puro, **sem dependências**, usado por `apps/mobile` e `apps/web`.

| O que tem | Onde |
|---|---|
| Limites (500 caracteres, 5 fotos, compressão), local-padrão Chimoio | `src/constants.ts` |
| Categorias, estados, formato/validação do código `MVT-ANO-XXXXXX` | `categories.ts`, `status.ts`, `tracking.ts` |
| Tokens de design claro/escuro | `tokens.ts` |
| Textos: Termos de Uso, Política de Privacidade, Sobre nós, FAQ | `content/` |
| **Contrato com o servidor** | `backend.ts` (`MivTuvBackend`) |
| Servidor falso (só para desenvolvimento da UI) | `mockBackend.ts` |
| Rascunho persistente, fila offline, sync idempotente | `store.ts` (`ReportsStore`) |

## Integração Supabase (para quem faz o backend)

Só é preciso **uma** coisa: implementar `MivTuvBackend` (4 métodos, comentados em `src/backend.ts`)
e trocar a linha do mock em dois sítios:

- `apps/mobile/src/lib/backend.ts`
- `apps/web/src/lib/store.ts`

```ts
// const backend = createMockBackend({ storage, newId });
const backend = createSupabaseBackend(supabaseClient);
```

| Método | Supabase |
|---|---|
| `ensureSession` | `auth.signInAnonymously()` se não houver sessão |
| `submitReport` | Edge Function `create-report` (idempotente por `localUuid`; gera o código no servidor) |
| `lookupReportStatus` | RPC `lookup_report_status` |
| `listMyReports` | `reports` + histórico, `.range(from, to)`, RLS por `auth.uid()` |

Regras: lançar `BackendUnavailableError` em falhas de rede (a denúncia fica na fila) e
`BackendRejectedError` quando o servidor recusa (validação / rate limit). Fotos: o upload para o
Storage entra dentro de `submitReport` (as URIs vêm em `photoUris`). Ecrãs, fila offline e sync **não mudam**.

Testes da lógica: `npm test` (dentro de `packages/shared`).
