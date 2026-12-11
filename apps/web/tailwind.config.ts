import type { Config } from 'tailwindcss';

// As cores vêm de variáveis CSS (globals.css) geradas a partir dos tokens de @mivtuvnov/shared: tema claro/escuro sem duplicar classes.
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)', card: 'var(--card)', ink: 'var(--text)', muted: 'var(--muted)', line: 'var(--border)',
        primary: 'var(--primary)', 'primary-dark': 'var(--primary-dark)', cta: 'var(--cta)', 'cta-ink': 'var(--cta-text)',
        danger: 'var(--error)', warn: 'var(--warning)',
      },
    },
  },
  plugins: [],
};
export default config;
