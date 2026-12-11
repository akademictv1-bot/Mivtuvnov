'use client';
import { useEffect, useState } from 'react';
import { THEME_KEY } from '@/lib/store';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === 'dark'); }, []);
  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* ignora */ }
    setDark(!dark);
  };
  return (
    <button onClick={toggle} aria-label="Alternar tema escuro" aria-pressed={dark}
      className="rounded-full border border-white/40 px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/10">
      {dark ? '☀️ Claro' : '🌙 Escuro'}
    </button>
  );
}
