'use client';
import { useEffect, useState } from 'react';
import { categoryLabel, isValidTrackingCode, MOCK_TRACKING_CODE_YEAR, normalizeTrackingCode, ReportStatusView, STATUS_STEPS, statusIndex } from '@mivtuvnov/shared';
import { useReports } from '@/components/Providers';
import { StatusStepper } from '@/components/StatusStepper';

const fmt = (iso: string) => new Date(iso).toLocaleString('pt-PT', { dateStyle: 'short', timeStyle: 'short' });

type Shown = { code: string | null; category: ReportStatusView['category']; status: ReportStatusView['status']; createdAt: string; timeline: ReportStatusView['timeline']; note?: string };

export default function Codigos() {
  const { reports, store, online } = useReports();
  const [query, setQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [ref, setRef] = useState<string | null>(null);
  const [remote, setRemote] = useState<ReportStatusView | null>(null);
  const [loading, setLoading] = useState(false);

  const local = ref ? reports.find((r) => r.localUuid === ref || r.trackingCode === ref) : undefined;

  useEffect(() => {
    setRemote(null);
    if (!ref || local) return;
    if (!online) { setError('Sem internet. Liga-te para consultar este código.'); return; }
    setLoading(true);
    store.lookup(ref).then((v) => { setRemote(v); setError(v ? null : 'Código não encontrado. Confirma se está correcto.'); })
      .catch(() => setError('Não foi possível consultar. Tenta novamente.')).finally(() => setLoading(false));
  }, [ref, local, online, store]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const code = normalizeTrackingCode(query);
    if (!isValidTrackingCode(code)) { setError(`Código inválido. O formato é MVT-${MOCK_TRACKING_CODE_YEAR}-XXXXXX.`); setRef(null); return; }
    setError(null); setRef(code);
  };

  const shown: Shown | null = local
    ? { code: local.trackingCode, category: local.category, status: local.status, createdAt: local.createdAt, timeline: local.timeline, note: local.sync === 'synced' ? undefined : local.sync === 'failed' ? local.error ?? 'Não foi possível enviar.' : 'Guardada neste navegador. O código aparece depois de enviada.' }
    : remote ? { code: remote.trackingCode, category: remote.category, status: remote.status, createdAt: remote.createdAt, timeline: remote.timeline } : null;
  const dateOf = (k: string) => (k === 'pendente' ? shown?.createdAt : shown?.timeline.find((t) => t.toStatus === k)?.createdAt);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Os meus códigos</h1>
      <form onSubmit={search} className="flex max-w-xl gap-2" role="search">
        <input value={query} onChange={(e) => { setQuery(e.target.value); setError(null); }} aria-label="Código de acompanhamento"
          placeholder={`Pesquisar código MVT-${MOCK_TRACKING_CODE_YEAR}-XXXXXX`} className="flex-1 rounded-full border border-line bg-card px-5 py-3 outline-none focus:border-primary" />
        <button className="rounded-full bg-primary px-6 font-bold text-white">Pesquisar</button>
      </form>
      {error && <p role="alert" className="text-danger">{error}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-label="As minhas denúncias" className="space-y-3">
          {reports.length === 0 && <p className="text-muted">Ainda não fizeste nenhuma denúncia neste navegador.</p>}
          {reports.map((r) => (
            <button key={r.localUuid} onClick={() => { setError(null); setRef(r.trackingCode ?? r.localUuid); }}
              className="w-full space-y-2 rounded-2xl bg-card p-4 text-left shadow-sm hover:ring-2 hover:ring-primary">
              <span className="flex justify-between"><b>{categoryLabel(r.category)}</b><span className="text-xs text-muted">{new Date(r.createdAt).toLocaleDateString('pt-PT')}</span></span>
              <span className="block font-semibold text-primary">{r.trackingCode ?? (r.sync === 'failed' ? 'Não foi possível enviar' : 'Guardada neste navegador')}</span>
              {r.trackingCode && <StatusStepper status={r.status} />}
            </button>
          ))}
        </section>

        <section aria-live="polite">
          {loading && <p className="text-muted">A consultar…</p>}
          {shown && (
            <div className="space-y-4 rounded-2xl bg-card p-6">
              <h2 className="text-xl font-bold">{categoryLabel(shown.category)}</h2>
              {shown.code && <p className="rounded-xl border-2 border-primary p-3 text-center text-xl font-bold tracking-wider text-primary">{shown.code}</p>}
              {shown.note && <p className="text-muted">{shown.note}</p>}
              {shown.code && (
                <>
                  <StatusStepper status={shown.status} />
                  <ul className="space-y-1 text-sm">
                    {STATUS_STEPS.filter((s) => statusIndex(s.key) <= statusIndex(shown.status)).map((s) => (
                      <li key={s.key} className="flex justify-between"><span className="font-semibold">✓ {s.label}</span><span className="text-muted">{dateOf(s.key) ? fmt(dateOf(s.key)!) : ''}</span></li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
