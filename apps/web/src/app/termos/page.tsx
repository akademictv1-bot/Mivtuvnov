import { TERMS_OF_USE } from '@mivtuvnov/shared';
import { Blocks } from '@/components/Blocks';

export const metadata = { title: 'Termos de Uso — MivTuvNov' };

export default function Termos() {
  return (
    <article className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold">{TERMS_OF_USE.title}</h1>
      <p className="text-sm text-muted">Última actualização: {TERMS_OF_USE.updatedAt}</p>
      <Blocks blocks={TERMS_OF_USE.blocks} />
    </article>
  );
}
