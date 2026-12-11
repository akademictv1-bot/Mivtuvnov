// Tokens de design (board de 25/11). A paleta ESCURA é uma proposta nova: validar com o autor do design.
export type ThemeMode = 'light' | 'dark';

export type ColorTokens = {
  primary: string; primaryDark: string; background: string; card: string;
  text: string; textMuted: string; success: string; error: string; border: string;
  cta: string; ctaText: string; warning: string; info: string;
};

export const lightColors: ColorTokens = {
  primary: '#00A651', primaryDark: '#008F45', background: '#F6F8FA', card: '#FFFFFF',
  text: '#1F2937', textMuted: '#6B7280', success: '#10B981', error: '#DC2626',
  border: '#E5E7EB', cta: '#FFD100', ctaText: '#1F2937', warning: '#F97316', info: '#3B82F6',
};

export const darkColors: ColorTokens = {
  ...lightColors,
  background: '#0B1220', card: '#151E2E', text: '#F3F4F6', textMuted: '#9CA3AF',
  border: '#27324A', error: '#F87171',
};

export const colorsFor = (mode: ThemeMode) => (mode === 'dark' ? darkColors : lightColors);

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { md: 12, lg: 16, xl: 28, pill: 999 } as const;
