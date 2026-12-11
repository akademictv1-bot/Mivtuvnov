export type FaqItem = { q: string; a: string };

export const FAQ: FaqItem[] = [
  { q: 'Preciso de criar uma conta?', a: 'Não. O MivTuvNov não pede nome, telefone nem email para submeter uma denúncia.' },
  { q: 'Como denuncio?', a: 'Em 4 passos: escolhes o tipo de ocorrência, descreves o que aconteceu (até 500 caracteres) e indicas o local, juntas até 5 fotografias e recebes o código da denúncia.' },
  { q: 'Para que serve o código?', a: 'É o teu código de acompanhamento (formato MVT-ANO-XXXXXX) e a única forma de identificar a tua denúncia. Guarda-o.' },
  { q: 'Que estados pode ter uma denúncia?', a: 'Pendente, Em Análise, Em Fiscalização e Resolvida. A actualização depende da entidade responsável pelo acompanhamento.' },
  { q: 'O que aparece se alguém pesquisar o meu código?', a: 'Apenas o estado e o histórico de acompanhamento. Nunca a descrição, as fotografias ou a localização exacta.' },
  { q: 'Posso denunciar sem internet?', a: 'Na aplicação móvel sim: a denúncia fica guardada no telefone e é enviada automaticamente quando houver internet. O código aparece depois de enviada.' },
  { q: 'A minha localização exacta fica pública?', a: 'Não. O mapa público mostra apenas informação agregada por zonas.' },
  { q: 'O MivTuvNov é um serviço de emergência?', a: 'Não. Em situações de perigo imediato, contacta directamente as autoridades ou serviços competentes.' },
];
