import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Providers } from '@/components/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'MivTuvNov — Minha Voz, Tua Voz, Nossa Voz',
  description: 'Denuncia de forma anónima roubo, vandalismo e ligações ilegais de material eléctrico. Acompanha com um código.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

// Aplica o tema guardado ANTES de pintar (sem "flash"). Padrão: claro.
const themeScript = `try{var t=localStorage.getItem('mvt.theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-MZ" data-theme="light" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="min-h-screen">
        <Providers>
          <Header />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          <footer className="mx-auto max-w-6xl px-4 pb-10 text-sm text-muted">
            <p>MivTuvNov — patrocinador oficial: EDM — Electricidade de Moçambique. Não é um serviço de emergência.</p>
            <p className="mt-1 space-x-4">
              <Link href="/termos" className="underline">Termos de Uso</Link>
              <Link href="/privacidade" className="underline">Política de Privacidade</Link>
            </p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
