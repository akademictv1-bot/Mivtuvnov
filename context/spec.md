# Spec — MivTuvNov (especificação consolidada)

> Estilo Ghost (JavaScript Mastery): uma especificação que um agente
> pode ler e construir sem adivinhar. Tudo o que não está decidido
> fica marcado `[POR DECIDIR — ver decisions.md]` — nunca inventado.

## 1. Visão

Uma plataforma cívica anónima e em tempo real para denunciar roubo,
vandalismo e ligações ilegais de material elétrico em Moçambique,
desenvolvida para a EDM (Electricidade de Moçambique) avançar para
implementação em produção.

O cidadão denuncia sem se identificar e acompanha o caso com um código.
A EDM recebe, prioriza por zona (mapa de calor), atribui a equipas
técnicas e resolve. A comunidade vê que denunciar funciona — e isso
traz mais denúncias.

Slogan (logo oficial): **"MINHA VOZ, TUA VOZ, NOSSA VOZ"**.
Nota: o brief antigo dizia "Sua Voz"; o logo diz "TUA VOZ". O logo
manda. Divergência registada em `decisions.md` e `brand.md`.

## 2. Actores

| Actor | Quem é | O que pode fazer |
|---|---|---|
| Cidadão | Qualquer pessoa em Moçambique, Android de entrada, internet intermitente | Denunciar (4 passos), acompanhar por código, ver mapa de zonas, ler/escrever na comunidade |
| Admin EDM | Pessoal EDM com email + palavra-passe | Ver tudo, mudar estados, atribuir equipas, moderar comunidade, exportar CSV/PDF |
| Técnico EDM | Equipa técnica no terreno | Ver as denúncias atribuídas à sua equipa, actualizar estado `[POR DECIDIR — ver decisions.md]` |
| Moderador | Quem modera a comunidade | Publicar / rejeitar posts `[POR DECIDIR — ver decisions.md]` |

## 3. Fluxos

### 3.1 Denúncia do cidadão (mobile, 4 passos)

1. **Splash** — logo EDM + logo MivTuvNov, "Denuncie, acompanhe e
   faça a diferença.", 3 promessas (Seguro e Anónimo / Em Tempo Real /
   Por uma cidade mais segura), "A carregar o MivTuvNov...".
   Ver `assets/splash-edm.png`.
2. **Home** — "Olá, Cidadão", CTA "Fazer Denúncia", estatísticas
   (Minhas Denúncias, Pendentes), 4 cartões de categoria.
   Nav real: Home, Mapa, Os meus códigos, Comunidade.
3. **Passo 1 de 4** — escolher a categoria (1 de 4, travadas):
   Roubo de Cabos, Vandalismo Transformador, Roubo de Postes,
   Ligações Ilegais.
4. **Passo 2 de 4** — descrição (máx. 500 caracteres) + GPS automático.
   Local correcto: **Chimoio** (um board antigo dizia "Maputo, Bairro
   Central" e "42/200 caracteres" — errado). Pin verde no mapa, nunca
   vermelho. Se o GPS for negado, permitir bairro manual.
5. **Passo 3 de 4** — até 5 fotos (comprimir no telefone antes de enviar).
6. **Passo 4 de 4** — confirmação + código `MVT-2026-XXXXXX` + botão
   copiar + timeline dos 4 estados. Dizer "Guarda este código" — é a
   única forma de acompanhar. Nunca usar o formato curto `#XXXXXX`.
7. **Offline** — criar sem internet, guardar no telefone, sincronizar
   em segundo plano quando houver internet. Nunca perder um rascunho.

### 3.2 Acompanhamento por código

- O cidadão pesquisa o código em "Os meus códigos" e vê a timeline:
  **Pendente → Em Análise → Em Fiscalização → Resolvida**.
- Na lista "Os meus códigos", vê apenas as suas próprias denúncias
  (RLS por UUID anónimo).
- Se pesquisar directamente pelo código `MVT-2026-XXXXXX` (por exemplo,
  noutro dispositivo ou após limpar a sessão do browser), uma RPC
  dedicada devolve **apenas o estado actual e a timeline** — nunca
  descrição, fotos ou localização.
- Notificação de mudança de estado: `[POR DECIDIR — ver decisions.md]`.
  Sem contacto pessoal, não há como notificar por SMS/email. Nunca
  escrever "Serás notificado" na app real (ver caixa de remoções em
  `decisions.md`).

### 3.3 Gestão EDM (web admin)

1. Dashboard: totais, pendentes, resolvidas, tendências.
2. Mapa de calor (PostGIS, `ST_ClusterDBSCAN`) — zonas agregadas,
   nunca localização exacta.
3. Tabela de denúncias com filtros (categoria, estado, zona, data).
4. Mudar estado (regista no histórico, append-only) e atribuir a
   uma equipa técnica.
5. Exportar CSV / PDF.

### 3.4 Comunidade (mobile + web)

- Feed anónimo e moderado ("Comunidade" / "Notícias" e "Dicas").
- Regras: sem nomes, sem fotos de pessoas, sem morada exacta, sem
  telefone. Posts vão para moderação antes de publicar.
- A EDM pode destacar casos resolvidos ("Resolvido na tua zona").
- Separado do fluxo de denúncia. Não é chat com a EDM.
- Moderador e tempo de moderação: `[POR DECIDIR — ver decisions.md]`.

### 3.5 Mapa (cidadão)

- Zonas agregadas: Zona Segura / Zona com Ocorrências / Zona em
  Monitoria (conforme o board de 25/11).
- Nunca mostrar a localização exacta de uma denúncia ao público.

## 4. Telas

### Mobile (cidadão)

Splash, Home, Passo 1–4, Os meus códigos (lista + detalhe/timeline),
Mapa, Comunidade (Notícias/Dicas + escrever post).

### Web cidadão (portal)

Início, Fazer Denúncia, Os meus códigos, Mapa, Comunidade, Ajuda,
Sobre o MivTuvNov.

### Web admin (EDM)

Dashboard, Denúncias (tabela + filtros + detalhe), Mapa de calor,
Equipas, Exportações.

> **REMOÇÕES NA IMPLEMENTAÇÃO:** as telas de design têm Perfil,
> Favoritos, botão + flutuante e "Notícias" separado na nav — tudo
> isto fica FORA da app real. Ver a caixa no topo de
> `context/decisions.md`.

## 5. Dados

Ver `context/data-model.md` (schema completo) e `context/api-spec.md`.

Tabelas: `reports`, `report_photos`, `report_status_history` (append-only),
`teams`, `community_posts` (com view pública `community_posts_public`),
`citizen_sessions`. Sem PII em nenhuma tabela.

## 6. Segurança

- RLS obrigatória em todas as tabelas. Cidadão só lê as suas denúncias.
- Admin lê tudo mas nunca acede a metadados de identificação (não
  existem: sem IP, sem MAC, sem nome, sem email, sem telefone).
- Fotos privadas no Storage, URLs assinadas de curta duração.
- Histórico de estados append-only (sem UPDATE nem DELETE).
- GPS exacto guardado, nunca mostrado ao público.

## 7. Performance e escala

- Paginação em todo o lado. Índices GiST em `location`.
- Consultas geográficas só em PostGIS (`ST_DWithin`,
  `ST_ClusterDBSCAN`), nunca matemática de geo em JavaScript.
- Fotos comprimidas no telefone. TanStack Query com cache.
- Edge Functions para trabalho pesado (exportação, moderação).
- Rate limiting na criação de denúncias por UUID.

## 8. Fora de âmbito (explícito)

- Sem backend próprio. Sem contas com nome/email/telefone.
- Sem localização exacta pública. Sem pagamentos.
- Sem chat com a EDM. Sem serviço de emergência.
- Sem disputas de facturação nem pedidos de nova ligação.
- Notificações: só depois da decisão da EDM (ver `decisions.md`).

## 9. Critérios de sucesso (a confirmar com a EDM)

- Cada denúncia tem código e estado visível.
- Denúncia offline sincroniza sem perda de dados.
- Nenhuma denúncia é legível por outro cidadão; zero PII guardada.
- Admin encontra hotspots, atribui equipa e exporta dados.
- App utilizável em Android de entrada com internet intermitente.
