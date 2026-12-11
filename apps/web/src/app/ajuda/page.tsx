import { FAQ } from '@mivtuvnov/shared';

export const metadata = { title: 'Ajuda — MivTuvNov' };

export default function Ajuda() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold">Ajuda</h1>
      {FAQ.map((f) => (
        <details key={f.q} className="group rounded-2xl bg-card p-5 open:shadow-sm">
          <summary className="cursor-pointer list-none font-bold marker:hidden">
            <span className="mr-2 text-primary group-open:hidden">＋</span><span className="mr-2 hidden text-primary group-open:inline">－</span>{f.q}
          </summary>
          <p className="mt-3 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
