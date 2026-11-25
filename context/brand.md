# Brand — MivTuvNov

> **AS TELAS DE DESIGN TÊM COISAS QUE NÃO VÃO PARA A APP REAL. NA IMPLEMENTAÇÃO, TIRAR: (1) Perfil — não há conta nem PII, anonimato total; (2) Favoritos — não há conta nem favoritos; (3) botão + flutuante na Home — duplica o CTA 'Fazer Denúncia'; (4) bottom nav 'Notícias' como item separado — fica dentro de Comunidade; (5) qualquer texto 'Serás notificado' — sem contacto, a notificação depende da decisão da EDM. NAV REAL: Home, Mapa, Os meus códigos, Comunidade. Deixar isto nas imagens de design, tirar só no código.**

## Logo oficial

Ficheiros de origem (cópias em `assets/` — nunca editar os originais):

| Versão | Ficheiro | Uso |
|---|---|---|
| Fundo branco | `assets/logo-fundo-branco.jpg` | Uso geral, fundos claros |
| Fundo preto | `assets/logo-fundo-preto.png` | Fundos escuros — ver defeito abaixo |
| Splash (com logo EDM) | `assets/splash-edm.png` | Ecrã de carregamento da app |
| Board de telas | `assets/board-telas.png` | Referência de design (8 telas + paleta) |

### O logo

- **Símbolo:** 3 rostos em perfil (verde, verde+laranja, laranja) +
  balão de fala laranja/verde com raio.
- **Wordmark:** "Mivtu" em verde + "vnov" em laranja.
  Ortografia exacta: **MivTuvNov** (M-i-v-T-u-v-N-o-v).
- **Slogan exacto:** **"MINHA VOZ, TUA VOZ, NOSSA VOZ"**
  (o brief antigo dizia "Sua Voz" — o logo diz "TUA VOZ"; ver
  `decisions.md`).

### Regras de uso do logo (obrigatórias)

- Nunca redesenhar o logo. Nunca mudar as cores nem a ortografia.
- Extrair dos ficheiros de origem e colocar no cabeçalho exactamente
  como na referência.
- Não esticar, não cortar o símbolo, não pôr texto por cima.

### DEFEITO — versão fundo preto

Na versão `logo-fundo-preto.png`, o slogan "MINHA VOZ, TUA VOZ,
NOSSA VOZ" está em **preto sobre preto — quase ilegível**.
Nunca usar esta versão assim. Corrigir antes de usar: slogan em
branco (ou pedir versão corrigida ao autor do logo). A versão de
fundo branco não tem este problema.

## EDM

- **EDM — Electricidade de Moçambique.** Logo laranja (círculo com
  torre/insulator) + "EDM" verde, presente no splash.
- Assinatura do splash: **"EDM • ENERGIA PARA TODOS"**.

## Paleta (board de 25/11)

| Token | Valor | Uso |
|---|---|---|
| Primário | `#00A651` | Verde principal, headers, marca |
| Secundário | `#008F45` | Verde secundário, gradiente |
| CTA | `#F97316` | **PROPOSTO (board) — laranja. Ver conflito abaixo.** |
| Fundo | `#F6F8FA` | Fundo da app |
| Cartões | `#FFFFFF` | Cards |
| Texto Principal | `#1F2937` | Títulos, corpo |
| Texto Secundário | `#6B7280` | Labels, meta |
| Sucesso | `#10B981` | Resolvida, sucesso |
| Aviso | `#F97316` | Aviso (mesmo valor do CTA proposto) |
| Erro | `#DC2626` | Erros |
| Em Análise | `#3B82F6` | Badge Em Análise |
| Em Fiscalização | `#F97316` | Badge Em Fiscalização |
| Pendente | `#FFD100` | Badge Pendente (texto escuro) |

### CONFLITO POR DECIDIR — CTA #FFD100 (brief) vs #F97316 (board 25/11, a condizer com o logo laranja). Recomendação: laranja #F97316, porque condiz com o logo e com a EDM. Decisão final: EDM / Wilade.

Até decidir, os tokens mantêm #FFD100 como travado e o laranja como
proposto. O laranja #F97316 já é usado, sem conflito, como cor de
"Em Fiscalização" e de "Aviso".

## Tipografia

**Poppins** em todo o lado.

| Papel | Estilo | Tamanho |
|---|---|---|
| H1 | Bold | 24px |
| H2 | Semibold | 16px |
| Body | Regular | 14px |
| Labels | Medium | 12px |

## Splash

Ver `assets/splash-edm.png`: logo EDM no topo, logo MivTuvNov ao
centro, "Denuncie, acompanhe e faça a diferença.", 3 promessas
(Seguro e Anónimo / Em Tempo Real / Por uma cidade mais segura),
"A carregar o MivTuvNov...", "EDM • ENERGIA PARA TODOS", foto de
cidade ao pôr-do-sol com poste e cadeado (escudo) em verde/laranja.

## Tom da marca

Cívico, profissional, de confiança. Português de Moçambique, tom
neutro, nunca "Você". Frases do board: "Denuncie, acompanhe e faça
a diferença.", "Reporte de forma anónima", "Acompanhe com um código",
"Siga as notícias da sua cidade", "Funciona offline".
