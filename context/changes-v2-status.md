# Changes v2 — estado da implementação (11/12/2026)

Feito (mobile + web onde aplicável): sem "+" flutuante · nav Home/Mapa/Os meus códigos/Comunidade ·
menu ☰ na Home (Tema persistente, Sobre nós, Termos, Privacidade) · logo no splash nativo (claro/escuro) ·
sessão anónima + "Os meus códigos" local (funciona offline) · passos 1–4 · GPS automático, pin verde, bairro manual,
Chimoio por omissão · fotos comprimidas (máx. 5) · código + copiar + "Guarda este código" + timeline ·
pesquisa por código (só estado + timeline) · fila offline idempotente por `local_uuid` · portal web
(Início, Fazer Denúncia, Os meus códigos, Mapa, Comunidade, Ajuda, Sobre) · Comunidade offline/online.

Fica para o Supabase: tudo o que está em `packages/shared/README.md` (4 métodos). Mais: RLS, índices GiST,
PostGIS (zonas agregadas do mapa), rate limiting, Edge Functions, upload de fotos, EAS Update.

POR DECIDIR (não inventado): ano do código (2026 vs 2027) · notificações · moderação da comunidade ·
cor do CTA (#FFD100 vs #F97316) · paleta escura (proposta nova).
