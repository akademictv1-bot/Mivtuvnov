# Decisions — MivTuvNov

> **AS TELAS DE DESIGN TÊM COISAS QUE NÃO VÃO PARA A APP REAL. NA IMPLEMENTAÇÃO, TIRAR: (1) Perfil — não há conta nem PII, anonimato total; (2) Favoritos — não há conta nem favoritos; (3) botão + flutuante na Home — duplica o CTA 'Fazer Denúncia'; (4) bottom nav 'Notícias' como item separado — fica dentro de Comunidade; (5) qualquer texto 'Serás notificado' — sem contacto, a notificação depende da decisão da EDM. NAV REAL: Home, Mapa, Os meus códigos, Comunidade. Deixar isto nas imagens de design, tirar só no código.**

## Decisões travadas

| Data | Decisão |
|---|---|
| 2026-11-05 | Stack: Expo React Native (mobile) + Next.js 14 (web) + Supabase SÓ. Sem backend próprio. |
| 2026-11-05 | Anonimato total: UUID anónimo, sem PII (sem nome, email, telefone, IP, MAC). RLS obrigatória. |
| 2026-11-05 | 4 categorias travadas: Roubo de Cabos, Vandalismo Transformador, Roubo de Postes, Ligações Ilegais. |
| 2026-11-05 | 4 estados travados: Pendente → Em Análise → Em Fiscalização → Resolvida. |
| 2026-11-05 | Código de rastreamento `MVT-2026-XXXXXX` (nunca `#XXXXXX`). |
| 2026-11-05 | Offline-first: criar sem internet, sync em segundo plano, idempotente. |
| 2026-11-05 | Duas webs separadas: portal cidadão E dashboard admin. |
| 2026-11-05 | Comunidade separada da denúncia, anónima, moderada, marketing do sistema. |
| 2026-11-05 | Framework JSM: contexto antes do código, plano aprovado por humano, uma feature de cada vez, outro modelo revê. |
| 2026-11-05 | Descrição máx. 500 caracteres; máx. 5 fotos por denúncia. |
| 2026-11-25 | Logo oficial recebido (25/11): 3 rostos + balão com raio, "Mivtu" verde + "vnov" laranja, slogan "MINHA VOZ, TUA VOZ, NOSSA VOZ". Ver `brand.md`. |
| 2026-11-25 | Paleta do board (25/11): Primário #00A651, Secundário #008F45, Fundo #F6F8FA, Cartões #FFFFFF, Texto Principal #1F2937, Texto Secundário #6B7280, Sucesso #10B981, Erro #DC2626. Tipografia Poppins (H1 24px Bold, H2 16px Semibold, Body 14px Regular, Labels 12px Medium). |
| 2026-11-25 | Local correcto: Chimoio. Um board antigo dizia "Maputo, Bairro Central" e "42/200 caracteres" — errado. O correcto é Chimoio e 500 caracteres. |
| 2026-11-25 | Remoções na implementação (caixa no topo deste ficheiro). |

## POR DECIDIR (não inventar — bloqueia a implementação)

| # | Decisão | Quem decide |
|---|---|---|
| 1 | **CONFLITO POR DECIDIR — CTA #FFD100 (brief) vs #F97316 (board 25/11, a condizer com o logo laranja). Recomendação: laranja #F97316, porque condiz com o logo e com a EDM. Decisão final: EDM / Wilade.** Até decidir, os tokens mantêm #FFD100 como travado e o laranja como proposto. | EDM / Wilade |
| 2 | Equipas técnicas EDM: quais existem, que zonas cobrem, quem atribui denúncias a equipas. | EDM |
| 3 | Moderação da comunidade: quem modera, em quanto tempo, quem publica/rejeita. | Wilade / EDM |
| 4 | Notificações de mudança de estado: como avisar o cidadão sem contacto pessoal. Sem decisão, não se implementa e não se escreve "Serás notificado". | EDM |
| 5 | Critérios de sucesso / SLAs: o que é "sucesso" para a EDM (tempos, metas). | EDM |
| 6 | Dono do projecto Supabase (quem cria, quem paga, que conta). | Wilade |
| 7 | Processo actual da EDM: existe sistema/processo de suporte para re-baseline (brownfield)? | EDM |
| 8 | Contas staff (admin/técnico): quem as cria e como. | EDM |

As perguntas 1–8 estão no documento de 34 perguntas para a EDM
(PDF em `~/workspace/your_files/documento-perguntas-mivtuvnov/`).

## Divergências registadas (não resolvidas sozinho)

- **Slogan:** brief antigo dizia "Minha Voz, Sua Voz, Nossa Voz";
  o logo oficial diz "MINHA VOZ, TUA VOZ, NOSSA VOZ". O logo manda
  para a identidade visual. Se a EDM preferir "Sua Voz", decide a EDM.
- **CTA amarelo vs laranja:** ver #1 acima.
- **Amarelo #FFD53D (mockup antigo) vs #FFD100 (brief):** #FFD100
  continua travado; #FFD53D está descartado.
