import { PRIVACY_POLICY } from '@mivtuvnov/shared';
import { Blocks } from '@/components/Blocks';

export const metadata = { title: 'Política de Privacidade — MivTuvNov' };

export default function Privacidade() {
  return (
    <article className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold">{PRIVACY_POLICY.title}</h1>
      <p className="text-sm text-muted">Última actualização: {PRIVACY_POLICY.updatedAt}</p>
      <Blocks blocks={PRIVACY_POLICY.blocks} />
    </article>
  );
}
