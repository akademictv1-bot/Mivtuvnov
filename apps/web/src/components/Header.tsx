'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';

const NAV = [
  { href: '/', label: 'Início' },
  { href: '/denuncia', label: 'Fazer Denúncia' },
  { href: '/codigos', label: 'Os meus códigos' },
  { href: '/mapa', label: 'Mapa' },
  { href: '/comunidade', label: 'Comunidade' },
  { href: '/ajuda', label: 'Ajuda' },
  { href: '/sobre', label: 'Sobre o MivTuvNov' },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="bg-gradient-to-br from-primary to-primary-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-2xl font-bold">MivTuvNov</Link>
        <ThemeToggle />
      </div>
      <nav aria-label="Principal" className="mx-auto max-w-6xl overflow-x-auto px-4 pb-3">
        <ul className="flex gap-1 whitespace-nowrap">
          {NAV.map((n) => {
            const on = n.href === '/' ? path === '/' : path.startsWith(n.href);
            return (
              <li key={n.href}>
                <Link href={n.href} aria-current={on ? 'page' : undefined}
                  className={`block rounded-full px-4 py-2 text-sm font-semibold ${on ? 'bg-white text-primary-dark' : 'hover:bg-white/15'}`}>
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
