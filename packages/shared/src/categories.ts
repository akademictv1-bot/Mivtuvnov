// 4 categorias travadas. As chaves coincidem com o enum report_category do Supabase.
export type CategoryKey =
  | 'roubo_cabos'
  | 'vandalismo_transformador'
  | 'roubo_postes'
  | 'ligacoes_ilegais';

export const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'roubo_cabos', label: 'Roubo de Cabos' },
  { key: 'vandalismo_transformador', label: 'Vandalismo Transformador' },
  { key: 'roubo_postes', label: 'Roubo de Postes' },
  { key: 'ligacoes_ilegais', label: 'Ligações Ilegais' },
];

export const isCategoryKey = (v: unknown): v is CategoryKey =>
  CATEGORIES.some((c) => c.key === v);

export const categoryLabel = (key: CategoryKey) =>
  CATEGORIES.find((c) => c.key === key)?.label ?? key;
