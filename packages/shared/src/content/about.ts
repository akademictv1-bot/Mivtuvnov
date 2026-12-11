import type { ContentBlock } from './types';

// Texto (v2). Não editar sem aprovação. Decisão final: EDM/Wilade.
export const ABOUT_TITLE = 'Sobre nós';

export const ABOUT_BLOCKS: ContentBlock[] = [
  { kind: 'heading', level: 2, text: 'O que é o MivTuvNov' },
  { kind: 'paragraph', text: 'MivTuvNov — Minha Voz, Tua Voz, Nossa Voz — é uma aplicação digital que facilita a participação dos cidadãos na identificação e comunicação de problemas nas infra-estruturas eléctricas: roubo de cabos, vandalismo de transformadores, roubo de postes e ligações ilegais.' },
  { kind: 'heading', level: 2, text: 'Patrocinador' },
  { kind: 'paragraph', text: 'O MivTuvNov tem como patrocinador oficial a EDM — Electricidade de Moçambique.' },
  { kind: 'heading', level: 2, text: 'Objectivos' },
  { kind: 'bullets', items: [
    'Promover a participação cívica de forma anónima, sem exigir nome, telefone ou email.',
    'Melhorar a comunicação de ocorrências, com descrição, fotografias e localização.',
    'Permitir acompanhar cada ocorrência através de um código: Pendente, Em Análise, Em Fiscalização e Resolvida.',
    'Contribuir para a identificação de zonas que necessitam de atenção, através de informação agregada por zonas.',
    'Dar à comunidade um espaço para partilhar informações relevantes sobre energia na sua cidade.',
  ] },
  { kind: 'heading', level: 2, text: 'Importante' },
  { kind: 'paragraph', text: 'O MivTuvNov não é um serviço de emergência. Em situações de perigo imediato, contacta directamente as autoridades ou serviços competentes.' },
];
