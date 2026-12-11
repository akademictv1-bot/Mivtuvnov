import { ContentBlock } from '@mivtuvnov/shared';

export function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-3 leading-relaxed">
      {blocks.map((b, i) => {
        if (b.kind === 'heading') return b.level === 2
          ? <h2 key={i} className="mt-6 text-xl font-bold text-primary">{b.text}</h2>
          : <h3 key={i} className="mt-4 text-base font-bold">{b.text}</h3>;
        if (b.kind === 'paragraph') return <p key={i}>{b.text}</p>;
        return <ul key={i} className="list-disc space-y-1 pl-6 marker:text-primary">{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul>;
      })}
    </div>
  );
}
