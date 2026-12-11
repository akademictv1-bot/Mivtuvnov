'use client';
import Link from 'next/link';
import { CATEGORIES } from '@mivtuvnov/shared';
import { useReports } from '@/components/Providers';

export default function Inicio() {
  const { reports, store } = useReports();
  const pendentes = reports.filter((r) => r.status !== 'resolvida').length;
  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-card p-8 shadow-sm md:p-12">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Minha Voz, Tua Voz, Nossa Voz</p>
        <h1 className="mt-2 text-3xl font-bold md:text-5xl">Denuncia, acompanha e faz a diferença.</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">Sem conta, sem nome, sem telefone. Denuncia roubo de cabos, vandalismo de transformadores, roubo de postes e ligações ilegais, e acompanha com um código.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/denuncia" className="rounded-full bg-cta px-8 py-4 text-lg font-bold text-cta-ink shadow">Fazer Denúncia</Link>
          <Link href="/codigos" className="rounded-full border-2 border-primary px-8 py-4 text-lg font-bold text-primary">Acompanhar um código</Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2" aria-label="Estatísticas neste navegador">
        <div className="rounded-2xl bg-card p-6 text-center"><p className="text-5xl font-extrabold text-primary">{reports.length}</p><p className="font-semibold">Minhas Denúncias</p></div>
        <div className="rounded-2xl bg-card p-6 text-center"><p className="text-5xl font-extrabold text-warn">{pendentes}</p><p className="font-semibold">Pendentes</p></div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-primary">Tipos de Denúncia</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link key={c.key} href="/denuncia" onClick={() => store.setDraft({ category: c.key, step: 2 })}
              className="flex items-center justify-between rounded-2xl bg-card p-5 font-bold shadow-sm transition hover:-translate-y-0.5">
              {c.label}<span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-primary text-white">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[['Seguro e Anónimo', 'Sem nome, email ou telefone.'], ['Acompanha com um código', 'Pendente → Em Análise → Em Fiscalização → Resolvida.'], ['Por uma cidade mais segura', 'O mapa mostra só zonas, nunca a localização exacta.']].map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-card p-5"><h3 className="font-bold">{t}</h3><p className="mt-1 text-muted">{d}</p></div>
        ))}
      </section>
    </div>
  );
}
