# MivTuvNov — Minha Voz, Tua Voz, Nossa Voz

Plataforma anónima e em tempo real para denunciar roubo, vandalismo e
ligações ilegais de material elétrico em Moçambique, em parceria com
a EDM (Electricidade de Moçambique) para implementação e operação.

> **Nota sobre o slogan:** o logo oficial diz "MINHA VOZ, **TUA** VOZ,
> NOSSA VOZ". O brief antigo dizia "Sua Voz". O logo manda — ver
> `context/decisions.md` e `context/brand.md`.

## Stack (travada)

| Camada | Escolha |
|---|---|
| Mobile (cidadão) | Expo React Native SDK 50+, TypeScript strict, Expo Router, TanStack Query |
| Web (cidadão + admin) | Next.js 14 App Router, TypeScript strict, Tailwind CSS, Shadcn/UI, React Leaflet, Recharts |
| Backend | Supabase SÓ: PostgreSQL + PostGIS, Auth, Storage, Realtime, Edge Functions |
| Hospedagem | Vercel (web), EAS Build (mobile) |

Sem backend próprio (NestJS etc.) salvo necessidade estrita + aprovação.

## O que a app faz

- **Cidadão (mobile + portal web):** denúncia anónima em 4 passos
  (categoria → descrição + GPS → até 5 fotos → código de rastreamento),
  acompanhamento por código `MVT-2026-XXXXXX` com timeline
  Pendente → Em Análise → Em Fiscalização → Resolvida, mapa de zonas,
  comunidade anónima moderada. Funciona offline.
- **EDM (dashboard web):** métricas, mapa de calor PostGIS, gestão e
  atribuição a equipas técnicas, exportação CSV/PDF.

## Regras que nunca se quebram

1. Anonimato total: sem nomes, emails, telefones, IP ou MAC. Só um UUID
   anónimo. RLS sempre ligado.
2. Contexto antes do código. Plano primeiro, humano aprova.
3. Uma feature de cada vez, com revisão por outro modelo.
4. Tokens de design em `context/ui-tokens.md` — nunca inventar cores.
5. Português de Moçambique na UI, nunca "Você".
6. Se faltar um requisito, PARAR e perguntar. Nunca inventar regras da EDM.

> **CONFLITO POR DECIDIR — CTA #FFD100 (brief) vs #F97316 (board 25/11,
> a condizer com o logo laranja). Recomendação: laranja #F97316, porque
> condiz com o logo e com a EDM. Decisão final: EDM / Wilade.**
> Até decidir, os tokens mantêm #FFD100 como travado e o laranja como
> proposto. Ver `context/decisions.md`.

> **REMOÇÕES NA IMPLEMENTAÇÃO:** as telas de design têm coisas que não
> vão para a app real. Ver a caixa no topo de `context/decisions.md`.

## Como correr (desenvolvimento, sem servidor)

```bash
# Mobile (uma vez: instalar as dependências novas)
cd apps/mobile
npx expo install @react-native-async-storage/async-storage expo-network expo-image-manipulator expo-crypto
npm install
npx expo start -c

# Web (portal do cidadão)
cd apps/web
npm install
npm run dev        # http://localhost:3000
```

`packages/shared` é o núcleo comum (regras, textos, contrato com o servidor). Ver `packages/shared/README.md`.
Enquanto não há Supabase, os dados ficam no próprio dispositivo/navegador (servidor falso).

## Estrutura de pastas

```
.
├── README.md                  # este ficheiro
├── CLAUDE.md / AGENTS.md      # regras para agentes (ler primeiro)
├── .env.example               # variáveis (sem segredos nem valores reais)
├── assets/                    # logo oficial, splash e board (cópias, 25/11)
│   ├── splash-edm.png
│   ├── board-telas.png
│   ├── logo-fundo-branco.jpg
│   └── logo-fundo-preto.png   # ATENÇÃO: slogan preto sobre preto, quase ilegível
├── design-prompts-mivtuvnov.md # prompt de design adaptado do Drive (skill Design Prompts)
└── context/                   # fonte de verdade — ler antes de codar
    ├── project-overview.md    # visão, fluxos, âmbito, fora de âmbito
    ├── spec.md                # especificação consolidada (estilo Ghost)
    ├── architecture.md        # stack, pastas, modelo de dados, RLS, escala
    ├── data-model.md          # schema SQL PostgreSQL + PostGIS
    ├── api-spec.md            # API Supabase: tabelas, RPCs, Storage, Auth, Realtime, Edge Functions
    ├── user-stories.md        # histórias + critérios de aceitação
    ├── build-plan.md          # fases 0–7 e ordem das features
    ├── qa-checklist.md        # /review em 3 camadas + segurança + testes
    ├── deployment.md          # runbook de deploy + rollback
    ├── skills.md              # as 6 skills JSM e o loop /develop
    ├── decisions.md           # decisões travadas, POR DECIDIR, remoções
    ├── brand.md               # identidade: logo, slogan, paleta, splash
    ├── roadmap.md             # MVP 3 dias vs 10 dias úteis + updates contínuos
    ├── recover-runbook.md     # /recover: tipos de falha e diagnóstico
    ├── imprint-log.md         # registo /imprint por componente UI
    ├── code-standards.md      # TypeScript strict, performance
    ├── ui-context.md          # tema, cores, tipografia, componentes
    ├── ui-tokens.md           # tokens (código)
    ├── ui-rules.md            # 12 regras de UI
    ├── ui-registry.md         # padrões capturados dos mockups
    ├── ai-workflow-rules.md   # regras do workflow com agentes
    ├── library-docs.md        # padrões das bibliotecas
    └── progress-tracker.md    # estado, sessão a sessão
```

Documentos fora desta pasta:

- Documento de perguntas para a EDM (34 perguntas, PDF):
  `~/workspace/your_files/documento-perguntas-mivtuvnov/`
- Página "6 Prompts MivTuvNov para Outra Agente" (artefacto web).

## Como começar

```bash
# 1. Instalar as skills JSM (ver context/skills.md)
npx skills@latest add jsmastery-pro/skills

# 2. Ler o contexto (ordem)
#    context/project-overview.md → context/spec.md → context/architecture.md
#    → context/data-model.md → context/build-plan.md → context/decisions.md

# 3. Copiar variáveis (sem valores reais — ver .env.example)
cp .env.example .env.local   # preencher com os valores do projeto Supabase
```

## Estado actual (25/11/2026)

- **Fase 1 completa:** contexto antes do código — todos os documentos
  em `context/` criados e revistos nesta sessão.
- **Fase 2 por aprovar:** plano `/architect` — confirmar projecto
  Supabase, estrutura do repo e equipas EDM, com aprovação do Wilade
  antes de qualquer código.
- **Bloqueadores (POR DECIDIR):** respostas da EDM ao documento de
  34 perguntas; decisão do CTA; equipas e moderação da comunidade.
  Ver `context/decisions.md`.
