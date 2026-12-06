// As chaves coincidem com o enum report_status do Supabase.
// Só os rótulos são "amigáveis" para o cidadão.
export type StatusKey = 'pendente' | 'em_analise' | 'em_fiscalizacao' | 'resolvida';

export const STATUS_STEPS: { key: StatusKey; label: string }[] = [
  { key: 'pendente', label: 'Enviada' },
  { key: 'em_analise', label: 'Em Análise' },
  { key: 'em_fiscalizacao', label: 'Em Fiscalização' },
  { key: 'resolvida', label: 'Resolvida' },
];

export const statusIndex = (key: StatusKey) => STATUS_STEPS.findIndex((s) => s.key === key);
