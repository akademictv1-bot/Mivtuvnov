# QA Checklist — MivTuvNov (`/review`)

> Usar no fim de cada feature (`/develop` loop) e antes de cada deploy.
> Uma feature só está "feita" quando as 3 camadas passam.

## Camada 1 — Alinhamento com o plano

- [ ] A feature é a que o `build-plan.md` pede, nesta ordem, sem extras.
- [ ] Cumpre os critérios de aceitação em `user-stories.md`.
- [ ] Não inventa regras da EDM. Tudo o que era POR DECIDIR continua
      POR DECIDIR (ver `decisions.md`).
- [ ] Textos em português de Moçambique, sem "Você".
- [ ] Código e comentários em inglês. TypeScript strict, sem `any`
      sem justificação escrita.

## Camada 2 — Integridade do sistema

- [ ] RLS ligada e testada (ver "Testes RLS" abaixo).
- [ ] Nenhum campo novo guarda PII (nome, email, telefone, IP, MAC).
- [ ] GPS exacto nunca é devolvido ao cidadão nem ao público.
- [ ] Histórico de estados append-only (sem UPDATE/DELETE).
- [ ] Máx. 5 fotos, descrição ≤ 500 chars — validado na app E na DB.
- [ ] Offline: denúncia criada sem internet sincroniza sem duplicar
      (idempotência por `local_uuid`).
- [ ] Consultas geográficas só em PostGIS, nunca em JavaScript.
- [ ] Paginação em todas as listas. Sem `SELECT *` sem limite.
- [ ] Fotos comprimidas no telefone antes do upload.
- [ ] Tokens de `ui-tokens.md` usados — nenhuma cor/fonte inventada.
- [ ] Remoções aplicadas: sem Perfil, sem Favoritos, sem botão +
      flutuante, sem "Notícias" separado na nav, sem "Serás notificado".
      Nav real: Home, Mapa, Os meus códigos, Comunidade.

## Camada 3 — Prontidão para produção

- [ ] Testado num telefone Android de entrada (não só emulador),
      com internet fraca/intermitente.
- [ ] Estados todos testados: Normal, Loading, Erro, Vazio, Offline.
- [ ] Splash, Home e Passo 1 abrem em menos de 3s em Android de entrada.
- [ ] Sem segredos no código (`.env*`, chaves, service-role) — ver
      `.claude/settings.json` (deny).
- [ ] `.env.example` actualizado se houver variável nova.
- [ ] `progress-tracker.md` e `ui-registry.md` actualizados.
- [ ] Build EAS e deploy Vercel passam; rollback testado (ver
      `deployment.md`).

## Revisão de segurança / PR

- [ ] PR revisto por **outro modelo** (regra JSM) antes de merge.
- [ ] Revisão de segurança: RLS, Storage privado, URLs assinadas,
      sem service-role key no cliente, sem logs com dados pessoais.
- [ ] Nenhum dado de exemplo real (códigos, moradas) nos testes.

## Testes RLS (obrigatório — com 2.º UUID)

1. Criar sessão anónima A, criar uma denúncia, guardar o código.
2. Criar sessão anónima B (outro telefone / limpar dados da app).
3. B pesquisa o código de A na lista directa da tabela `reports` → NÃO pode ver a denúncia (RLS bloqueia).
4. B consulta o código de A via RPC `lookup_report_status` → vê APENAS estado e timeline, nunca descrição, fotos ou localização.
5. B lista "Os meus códigos" → NÃO vê a denúncia de A.
6. B tenta mudar o estado via API → rejeitado.
7. Admin vê a denúncia de A e de B, muda o estado → A vê o novo
   estado na timeline, B não vê na sua lista.
8. Comunidade: post `pending_moderation` não aparece em `community_posts_public`;
   só aparece depois de publicado pelo admin, e nunca expõe `reporter_uuid`.

## Testes em Android de entrada

- [ ] Instalar via EAS Build (APK) num telefone real de gama baixa.
- [ ] Criar denúncia com GPS + 5 fotos, com 3G fraco.
- [ ] Criar denúncia offline (modo avião) → sync ao ligar a net.
- [ ] Verificar legibilidade ao sol, botões ≥ 48px, texto legível.
