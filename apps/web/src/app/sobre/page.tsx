import { ABOUT_BLOCKS } from '@mivtuvnov/shared';
import { Blocks } from '@/components/Blocks';

export const metadata = { title: 'Sobre o MivTuvNov' };

export default function Sobre() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-fundo-branco.png" alt="Logo MivTuvNov" className="logo-light mx-auto h-48" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-fundo-preto.png" alt="Logo MivTuvNov" className="logo-dark mx-auto h-48" />
      <h1 className="text-3xl font-bold">Sobre o MivTuvNov</h1>
      <Blocks blocks={ABOUT_BLOCKS} />
    </article>
  );
}
