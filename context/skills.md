# Skills — MivTuvNov (JavaScript Mastery)

> Framework: Agentic Engineering / Spec-Driven Development
> (JavaScript Mastery, Adrian Hajdin — NÃO "GS Master").
> Tese: "Não dês ao agente um desejo, dá-lhe um plano de engenharia."

## Instalação

```bash
npx skills@latest add jsmastery-pro/skills
```

## As 6 skills

| Skill | O que faz | Quando usar |
|---|---|---|
| `/architect` | Faz o plano de arquitectura: stack final, repo, Supabase, funções, fases com critérios de done. Pára e pergunta nas decisões por tomar. | Fase 2 — antes de qualquer código. Precisa de aprovação humana. |
| `/develop` | Loop de uma feature: 1 linha do humano → a skill escreve o prompt → humano revê → agente constrói → **outro modelo revê** → ship. | Fase 5 — uma feature de cada vez, na ordem do `build-plan.md`. |
| `/review` | Revê em 3 camadas: (1) alinhamento com o plano, (2) integridade do sistema, (3) prontidão para produção. + revisão de segurança/PR. | Fim de cada feature e antes de cada deploy. Ver `qa-checklist.md`. |
| `/recover` | Diagnostica o tipo de falha e recupera sem perder o contexto. | Quando algo parte, o agente desvia ou o contexto apodrece. Ver `recover-runbook.md`. |
| `/imprint` | Captura o padrão de um componente UI depois de construído e regista-o em `ui-registry.md`. | Depois de CADA componente UI. |
| `/remember` | Guarda (`save`) e restaura (`restore`) o progresso da sessão em `progress-tracker.md`. | Início e fim de cada sessão. |

## Loop `/develop` passo a passo

1. Humano diz a feature numa linha (ex.: "Passo 2 — descrição + GPS").
2. A skill escreve o prompt completo (contexto + critérios de aceitação).
3. Humano revê o prompt. Sem revisão, não se constrói.
4. O agente constrói — uma feature, diff pequeno.
5. **Outro modelo revê** (nunca o mesmo que construiu).
6. Correções, `/review` (3 camadas), ship.
7. `/imprint` se houver componente UI novo. `/remember save` no fim.

## Regras que as skills impõem

- Menos contexto = melhor resultado. Apanhar o desvio no loop 3,
  não no loop 30.
- Orientação (CLAUDE.md) ≠ imposição (permissões/deny de segredos).
- Contexto apodrece (~50k tokens numa janela de 200k) — `/remember`
  e `/recover` existem para isso.
- Auth, dados e analytics reais, ou não conta.
