# User Stories — MivTuvNov

> Ordem = ordem das features no `build-plan.md` (Fase 5).
> Cada história tem critérios de aceitação. "Feito" = critérios
> passam + `/review` + RLS testado (ver `qa-checklist.md`).
>
> Língua da UI: português de Moçambique, sem "Você".

## 1. Auth + sessão anónima + "Os meus códigos" (local)

- **Como cidadão**, quero abrir a app sem criar conta, para denunciar
  sem me identificar.
  - Aceitação: ao abrir, a app cria uma sessão anónima (UUID) sem pedir
    nome, email ou telefone; a sessão sobrevive a fechar a app.
- **Como cidadão**, quero ver as minhas denúncias guardadas no telefone.
  - Aceitação: "Os meus códigos" lista os meus códigos e estados,
    mesmo offline.

## 2. Passo 1 — categoria

- **Como cidadão**, quero escolher o tipo de denúncia numa lista clara.
  - Aceitação: as 4 categorias aparecem (Roubo de Cabos, Vandalismo
    Transformador, Roubo de Postes, Ligações Ilegais); só uma pode ser
    escolhida; "Continuar" só fica activo depois de escolher.

## 3. Passo 2 — descrição + GPS

- **Como cidadão**, quero descrever o que aconteceu e enviar a
  localização automática, sem escrever a morada.
  - Aceitação: descrição até 500 caracteres (contador visível);
    GPS captado automaticamente, pin verde no mapa; se negar o GPS,
    posso escolher o bairro manualmente; "Continuar" avança.
  - Local de exemplo correcto: Chimoio (não Maputo).

## 4. Passo 3 — fotos (máx. 5)

- **Como cidadão**, quero juntar fotos do local para provar a denúncia.
  - Aceitação: até 5 fotos, tirar ou escolher da galeria; cada foto
    pode ser removida; fotos comprimidas antes do envio; contador
    "X de 5 fotos" visível.

## 5. Passo 4 — confirmação + código

- **Como cidadão**, quero receber um código único para acompanhar a
  minha denúncia.
  - Aceitação: após enviar, vejo "Denúncia submetida com sucesso",
    o código `MVT-2026-XXXXXX`, botão copiar, e a timeline dos
    4 estados; a app diz "Guarda este código"; nunca o formato `#XXXXXX`.

## 6. Acompanhar por código — timeline

- **Como cidadão**, quero pesquisar o meu código e ver em que estado
  está o caso.
  - Aceitação: pesquisar por código mostra a timeline (Pendente →
    Em Análise → Em Fiscalização → Resolvida) com o estado actual
    destacado; a lista "Os meus códigos" mostra só as minhas denúncias,
    e a consulta directa por código via RPC devolve apenas estado e
    timeline (nunca descrição, fotos ou localização).

## 7. Fila offline + sync

- **Como cidadão**, quero criar uma denúncia sem internet e ela ser
  enviada depois, sem eu fazer nada.
  - Aceitação: offline, a denúncia fica "Guardada no telefone";
    com internet, sincroniza em segundo plano; não duplica (idempotente
    por `local_uuid`); o código aparece depois do sync.

## 8. Portal web do cidadão

- **Como cidadão**, quero denunciar e acompanhar também no computador.
  - Aceitação: portal com Início, Fazer Denúncia, Os meus códigos,
    Mapa, Comunidade; mesmo fluxo de 4 passos; mesmo código.

## 9. Comunidade

- **Como cidadão**, quero ler e escrever sobre problemas de energia
  na minha cidade, sem me identificar.
  - Aceitação: feed com Notícias/Dicas; escrever um post vai para
    moderação (não publica logo); sem nomes, sem fotos de pessoas,
    sem morada exacta; a EDM pode destacar casos resolvidos.
  - Moderação: `[POR DECIDIR — ver decisions.md]`.

## 10. Dashboard admin — métricas, mapa de calor, tabela

- **Como admin EDM**, quero ver totais, zonas com mais casos e a lista
  de denúncias, para priorizar o trabalho.
  - Aceitação: métricas (Total, Pendentes, Resolvidas); mapa de calor
    com zonas agregadas (nunca localização exacta); tabela com filtros
    (categoria, estado, zona, data) e paginação.

## 11. Gestão admin — mudar estado, atribuir equipa, histórico

- **Como admin EDM**, quero mudar o estado de uma denúncia e atribuí-la
  a uma equipa, com registo de tudo.
  - Aceitação: mudar estado regista no histórico (append-only, com
    quem mudou e quando); atribuição a equipa funciona; o cidadão vê
    o novo estado na timeline.
  - Equipas e quem atribui: `[POR DECIDIR — TBD by EDM]`.

## 12. Exportação admin — CSV / PDF

- **Como admin EDM**, quero exportar os dados para decisões e relatórios.
  - Aceitação: exportar CSV e PDF com filtros aplicados; exportação
    nunca inclui dados de identificação (não existem).

## 13. Notificações — mudança de estado

- **Como cidadão**, quero saber quando o estado da minha denúncia muda.
  - Aceitação: `[POR DECIDIR — ver decisions.md]`. Sem contacto
    pessoal, o mecanismo ainda não está definido. Não implementar
    antes da decisão da EDM. Nunca escrever "Serás notificado" na app.
