// As chaves coincidem com o enum report_status do Supabase.
export type StatusKey = 'pendente' | 'em_analise' | 'em_fiscalizacao' | 'resolvida';

export const STATUS_STEPS: { key: StatusKey; label: string }[] = [
  { key: 'pendente', label: 'Pendente' },
  { key: 'em_analise', label: 'Em Análise' },
  { key: 'em_fiscalizacao', label: 'Em Fiscalização' },
  { key: 'resolvida', label: 'Resolvida' },
];

export const statusIndex = (key: StatusKey) => STATUS_STEPS.findIndex((s) => s.key === key);
export const statusLabel = (key: StatusKey) => STATUS_STEPS[statusIndex(key)]?.label ?? key;
export const nextStatus = (key: StatusKey): StatusKey =>
  STATUS_STEPS[Math.min(statusIndex(key) + 1, STATUS_STEPS.length - 1)].key;
