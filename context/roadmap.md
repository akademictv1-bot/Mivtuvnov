# Roadmap — MivTuvNov

> Um app nunca acaba: depois do MVP, updates contínuos com base no
> feedback dos cidadãos e da EDM (EAS Update para mudanças só de
> JavaScript, sem passar sempre pela loja).

## Pré-requisito (antes de construir)

Fechar o documento de 34 perguntas com a EDM e aprovar a Fase 2
(`/architect`). Sem as respostas, constrói-se a adivinhar — e o
AGENTS.md manda parar e perguntar.

## MVP em 3 dias (com cortes)

Para testar já no mercado. Só funciona se trabalharmos focados e
só nisto, e se as respostas da EDM já estiverem fechadas.

| Dia | Entrega |
|---|---|
| 1 | Supabase, base de dados, RLS, login anónimo + formulário de denúncia a funcionar |
| 2 | Código de rastreamento `MVT-2026-XXXXXX` + acompanhar por timeline + lista simples no admin |
| 3 | Testar num telefone real, corrigir os erros graves, publicar para testar com 5 a 10 pessoas |

**Cortes nos 3 dias (ficam para depois):** offline a sério, mapa de
calor, comunidade, exportação CSV/PDF, notificações, design completo,
teste de segurança a fundo. É um MVP para validar se as pessoas
percebem e usam — não é o produto final para a EDM.

## MVP bem trabalhado — 10 dias úteis

A tempo inteiro, tu + agente, focados. A meio tempo (escola + Akademic
TV pelo meio), contar 2 a 3 semanas de calendário.

| Dia | Entrega |
|---|---|
| 1 | Setup + schema + RLS |
| 2–3 | Denúncia em 4 passos, com fotos |
| 4 | Acompanhar por código + fila offline |
| 5 | Portal web do cidadão |
| 6–7 | Dashboard admin, mapa de calor, atribuição, exportação |
| 8 | Comunidade |
| 9 | Testes, segurança, performance em Android de entrada |
| 10 | Deploy e teste no mercado com pessoas reais |

Ordem das features (detalhe): `build-plan.md` Fase 5 (13 features).
Critérios de aceitação: `user-stories.md`.

## Depois do MVP — updates contínuos

1. Recolher feedback do teste no mercado (cidadãos + EDM).
2. Corrigir bugs e fricção no fluxo de 4 passos.
3. Completar o que ficou cortado no MVP de 3 dias (se for esse o caminho).
4. Novas features só depois da decisão da EDM (notificações, equipas,
   moderação — ver `decisions.md`).
5. Cada update: `/develop` → `/review` → deploy → `/remember save`.

## Custos (referência, 12/11)

Infraestrutura quase toda pay-as-you-go, a começar perto de $0
(Supabase grátis, Vercel grátis, EAS grátis; Pro ~$25/mês quando for
produção). 50 mil (moeda por confirmar) chegam para meses de
infraestrutura. Ver memória do projecto para o detalhe.
