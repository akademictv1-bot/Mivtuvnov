'use client';
import { useRouter } from 'next/navigation';
import { LocationPicker } from '@/components/LocationPicker';
import { useReports } from '@/components/Providers';

export default function Mapa() {
  const router = useRouter();
  const { draft, store } = useReports();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Mapa</h1>
      <p className="text-muted">Clica no mapa para indicar onde aconteceu o sinistro. Por segurança, o mapa público mostrará apenas zonas, nunca a localização exacta de uma denúncia.</p>
      <LocationPicker value={draft.coords} onChange={(c) => store.setDraft({ coords: c })} height={480} />
      <button disabled={!draft.coords} className="rounded-full bg-cta px-8 py-3 font-bold text-cta-ink disabled:opacity-40"
        onClick={() => { store.setDraft({ step: draft.category ? 2 : 1 }); router.push('/denuncia'); }}>
        Denunciar neste local
      </button>
    </div>
  );
}
