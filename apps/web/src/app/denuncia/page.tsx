'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { canContinue, CATEGORIES, LIMITS } from '@mivtuvnov/shared';
import { LocationPicker } from '@/components/LocationPicker';
import { useReports } from '@/components/Providers';
import { StatusStepper } from '@/components/StatusStepper';
import { compressPhoto } from '@/lib/image';

const TITLES = { 1: 'Tipo de denúncia', 2: 'Descrição e local', 3: 'Fotografias' } as const;
const btn = 'rounded-full px-8 py-3 font-bold disabled:opacity-40';

export default function Denuncia() {
  const { draft, store, online, reports } = useReports();
  const [gps, setGps] = useState<'idle' | 'locating' | 'ok' | 'denied'>('idle');
  const [sentId, setSentId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const step = draft.step;

  // Passo 2: pede o GPS automaticamente (se negado, bairro manual).
  useEffect(() => {
    if (step !== 2 || draft.coords || gps !== 'idle' || !('geolocation' in navigator)) return;
    setGps('locating');
    navigator.geolocation.getCurrentPosition(
      (p) => { store.setDraft({ coords: { lat: p.coords.latitude, lng: p.coords.longitude } }); setGps('ok'); },
      () => setGps('denied'),
      { timeout: 10000 },
    );
  }, [step, draft.coords, gps, store]);

  const report = sentId ? reports.find((r) => r.localUuid === sentId) : undefined;

  if (sentId) {
    const code = report?.trackingCode;
    return (
      <div className="mx-auto max-w-xl space-y-6 text-center">
        <p className="text-sm font-semibold text-muted">Passo 4 de 4</p>
        {code ? (
          <>
            <h1 className="text-3xl font-bold">Denúncia submetida com sucesso</h1>
            <p className="text-xl font-extrabold text-primary">Guarda este código</p>
            <p className="text-muted">É a única forma de acompanhar a tua denúncia.</p>
            <p className="rounded-2xl border-2 border-primary bg-card p-6 text-3xl font-bold tracking-wider text-primary">{code}</p>
            <button className={`${btn} border-2 border-primary text-primary`} onClick={async () => { await navigator.clipboard.writeText(code); setCopied(true); }}>
              {copied ? 'Código copiado' : 'Copiar código'}
            </button>
            <div className="rounded-2xl bg-card p-5"><StatusStepper status={report!.status} /></div>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold">{report?.sync === 'failed' ? 'Não foi possível enviar' : 'A enviar…'}</h1>
            <p className="text-muted">{report?.sync === 'failed' ? report.error : online ? 'O código vai aparecer dentro de instantes.' : 'Sem internet. Envia assim que te ligares: a denúncia está guardada neste navegador.'}</p>
          </>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/codigos" className={`${btn} bg-primary text-white`}>Ver Os meus códigos</Link>
          <Link href="/" className={`${btn} border-2 border-primary text-primary`}>Voltar ao início</Link>
        </div>
      </div>
    );
  }

  const ok = canContinue(step, draft);
  const addFiles = async (files: FileList | null) => {
    if (!files) return;
    setBusy(true);
    const room = LIMITS.maxPhotos - store.getState().draft.photos.length;
    const out: string[] = [];
    for (const f of Array.from(files).slice(0, room)) out.push(await compressPhoto(f));
    store.setDraft({ photos: [...store.getState().draft.photos, ...out] });
    setBusy(false);
  };
  const send = async () => { setBusy(true); const id = await store.submitDraft(); setBusy(false); if (id) setSentId(id); };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <p className="text-sm font-semibold text-muted">Passo {step} de 4</p>
        <div className="mt-2 flex gap-1" aria-hidden>{[1, 2, 3, 4].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= step ? 'bg-primary' : 'bg-line'}`} />)}</div>
      </div>
      <h1 className="text-3xl font-bold">{TITLES[step]}</h1>

      {step === 1 && (
        <div role="radiogroup" className="space-y-3">
          {CATEGORIES.map((c) => (
            <button key={c.key} role="radio" aria-checked={draft.category === c.key} onClick={() => store.setDraft({ category: c.key })}
              className={`flex w-full items-center justify-between rounded-2xl border-2 bg-card p-5 text-left text-lg font-bold ${draft.category === c.key ? 'border-primary' : 'border-transparent'}`}>
              {c.label}<span aria-hidden>{draft.category === c.key ? '●' : '○'}</span>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-card p-4">
            <label htmlFor="desc" className="sr-only">Descrição</label>
            <textarea id="desc" rows={5} maxLength={LIMITS.descriptionMaxChars} value={draft.description} placeholder="Descreve o que aconteceu..."
              onChange={(e) => store.setDraft({ description: e.target.value })} className="w-full resize-y bg-transparent outline-none" />
            <p className="text-right text-xs text-muted">{draft.description.length} / {LIMITS.descriptionMaxChars}</p>
          </div>
          <p className="text-sm text-muted">
            {gps === 'locating' ? 'A obter a tua localização…' : gps === 'denied' ? 'Não foi possível usar o GPS. Clica no mapa ou escreve o bairro.' : 'Clica no mapa ou arrasta o pino para indicar o local.'}
          </p>
          <LocationPicker value={draft.coords} onChange={(c) => store.setDraft({ coords: c })} />
          {(!draft.coords || gps === 'denied') && (
            <input value={draft.locationText} maxLength={80} onChange={(e) => store.setDraft({ locationText: e.target.value })}
              placeholder="Bairro (ex.: nome do bairro em Chimoio)" aria-label="Bairro" className="w-full rounded-2xl bg-card p-4 outline-none" />
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <p className="font-semibold">{draft.photos.length} de {LIMITS.maxPhotos} fotos</p>
          <label className={`${btn} inline-block cursor-pointer border-2 border-primary text-primary ${draft.photos.length >= LIMITS.maxPhotos || busy ? 'pointer-events-none opacity-40' : ''}`}>
            Escolher fotos
            <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { void addFiles(e.target.files); e.target.value = ''; }} />
          </label>
          <ul className="flex flex-wrap gap-3">
            {draft.photos.map((u) => (
              <li key={u} className="relative h-24 w-24">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={u} alt="Foto da denúncia" className="h-24 w-24 rounded-xl object-cover" />
                <button aria-label="Remover foto" onClick={() => store.setDraft({ photos: draft.photos.filter((p) => p !== u) })}
                  className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/70 text-xs text-white">✕</button>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">As fotos são opcionais. Evita fotografar rostos de pessoas.</p>
          {!online && <p role="alert" className="text-danger">Sem internet. Liga-te para enviar a denúncia.</p>}
        </div>
      )}

      <div className="flex justify-between gap-3">
        <button className={`${btn} border-2 border-primary text-primary ${step === 1 ? 'invisible' : ''}`} onClick={() => store.setDraft({ step: (step - 1) as 1 | 2 })}>Voltar</button>
        {step < 3
          ? <button className={`${btn} bg-primary text-white`} disabled={!ok} onClick={() => store.setDraft({ step: (step + 1) as 2 | 3 })}>Continuar</button>
          : <button className={`${btn} bg-cta text-cta-ink`} disabled={!ok || busy || !online} onClick={send}>Enviar denúncia</button>}
      </div>
    </div>
  );
}
