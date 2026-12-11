import { BackendUnavailableError, type MivTuvBackend } from './backend';
import type { CategoryKey } from './categories';
import { nextStatus, type StatusKey } from './status';
import type { KeyValueStorage } from './storage';
import { generateMockTrackingCode, normalizeTrackingCode } from './tracking';
import type { ReportStatusView, ReportSubmission, SubmitResult, TimelineEntry } from './types';

type ServerReport = {
  localUuid: string; trackingCode: string; category: CategoryKey; status: StatusKey;
  createdAt: string; updatedAt: string; timeline: TimelineEntry[];
};
type ServerDb = { reporterUuid: string; reports: ServerReport[] };

const KEY = 'mvt.mock.server.v1';

export type MockBackend = MivTuvBackend & {
  /** SÓ DEMO: simula o staff EDM a avançar o estado. */
  demoAdvanceStatus(code: string): Promise<void>;
};

/**
 * "Servidor" falso guardado no próprio dispositivo. Existe só para a UI poder ser desenvolvida
 * e testada antes do Supabase. É substituído por createSupabaseBackend() — ver packages/shared/README.md.
 */
export function createMockBackend(deps: {
  storage: KeyValueStorage; newId: () => string; random?: () => number; now?: () => Date;
  isOnline?: () => boolean; // opcional: simula falha de rede
}): MockBackend {
  const now = () => (deps.now ?? (() => new Date()))().toISOString();
  let chain: Promise<unknown> = Promise.resolve();
  const exclusive = <T,>(fn: () => Promise<T>): Promise<T> => {
    const run = chain.then(fn, fn);
    chain = run.catch(() => undefined);
    return run;
  };
  const guard = () => { if (deps.isOnline && !deps.isOnline()) throw new BackendUnavailableError(); };
  const load = async (): Promise<ServerDb> => {
    const raw = await deps.storage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ServerDb) : { reporterUuid: deps.newId(), reports: [] };
  };
  const save = (db: ServerDb) => deps.storage.setItem(KEY, JSON.stringify(db));
  const view = (r: ServerReport): ReportStatusView => ({
    trackingCode: r.trackingCode, category: r.category, status: r.status,
    createdAt: r.createdAt, updatedAt: r.updatedAt, timeline: r.timeline,
  });

  return {
    ensureSession: () => exclusive(async () => {
      const db = await load(); await save(db); return { reporterUuid: db.reporterUuid };
    }),
    submitReport: (input: ReportSubmission) => exclusive(async (): Promise<SubmitResult> => {
      guard();
      const db = await load();
      let r = db.reports.find((x) => x.localUuid === input.localUuid); // idempotência
      if (!r) {
        const t = now();
        r = { localUuid: input.localUuid, trackingCode: generateMockTrackingCode(deps.random),
          category: input.category, status: 'pendente', createdAt: t, updatedAt: t, timeline: [] };
        db.reports.unshift(r);
        await save(db);
      }
      return { trackingCode: r.trackingCode, status: r.status, createdAt: r.createdAt };
    }),
    lookupReportStatus: (code) => exclusive(async () => {
      guard();
      const c = normalizeTrackingCode(code);
      const r = (await load()).reports.find((x) => x.trackingCode === c);
      return r ? view(r) : null;
    }),
    listMyReports: ({ from, to }) => exclusive(async () => {
      guard();
      return (await load()).reports.slice(from, to + 1).map(view);
    }),
    demoAdvanceStatus: (code) => exclusive(async () => {
      const db = await load();
      const r = db.reports.find((x) => x.trackingCode === code);
      if (!r || r.status === 'resolvida') return;
      const to = nextStatus(r.status);
      const t = now();
      r.timeline.push({ fromStatus: r.status, toStatus: to, createdAt: t });
      r.status = to; r.updatedAt = t;
      await save(db);
    }),
  };
}
