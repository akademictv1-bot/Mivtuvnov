import { STATUS_STEPS, StatusKey, statusIndex } from '@mivtuvnov/shared';

export function StatusStepper({ status }: { status: StatusKey }) {
  const cur = statusIndex(status);
  return (
    <ol className="flex" aria-label={`Estado: ${STATUS_STEPS[cur]?.label}`}>
      {STATUS_STEPS.map((s, i) => (
        <li key={s.key} className="flex flex-1 flex-col items-center">
          <div className="flex w-full items-center">
            <span className={`h-1 flex-1 ${i === 0 ? 'opacity-0' : ''} ${i <= cur ? 'bg-primary' : 'bg-line'}`} />
            <span className={`rounded-full ${i === cur ? 'h-5 w-5 ring-4 ring-card' : 'h-3.5 w-3.5'} ${i <= cur ? 'bg-primary' : 'bg-line'}`} />
            <span className={`h-1 flex-1 ${i === STATUS_STEPS.length - 1 ? 'opacity-0' : ''} ${i < cur ? 'bg-primary' : 'bg-line'}`} />
          </div>
          <span className={`mt-1.5 text-center text-xs ${i === cur ? 'font-bold text-ink' : 'text-muted'}`}>{s.label}</span>
        </li>
      ))}
    </ol>
  );
}
