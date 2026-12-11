import { BackendRejectedError, BackendUnavailableError, type MivTuvBackend } from './backend';
import type { KeyValueStorage } from './storage';
import type { Draft, LocalReport, ReportStatusView, ReportSubmission } from './types';
import { canSubmit, emptyDraft } from './validation';

const K_REPORTS = 'mvt.v1.reports';
const K_DRAFT = 'mvt.v1.draft';

export type ReportsState = { ready: boolean; online: boolean; syncing: boolean; reports: LocalReport[]; draft: Draft };

/**
 * Lógica de cliente partilhada (mobile + web): rascunho persistente, lista local, fila offline
 * e sincronização idempotente. Fala com o servidor só através de MivTuvBackend.
 */
export class ReportsStore {
  private state: ReportsState = { ready: false, online: true, syncing: false, reports: [], draft: emptyDraft() };
  private listeners = new Set<() => void>();
  private draftTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private deps: { backend: MivTuvBackend; storage: KeyValueStorage; newId: () => string; now?: () => Date }) {}

  // --- useSyncExternalStore ---
  subscribe = (l: () => void) => { this.listeners.add(l); return () => { this.listeners.delete(l); }; };
  getState = () => this.state;
  private set(patch: Partial<ReportsState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l());
  }
  private now = () => (this.deps.now ?? (() => new Date()))().toISOString();

  async init() {
    const [r, d] = await Promise.all([this.deps.storage.getItem(K_REPORTS), this.deps.storage.getItem(K_DRAFT)]);
    const reports: LocalReport[] = r ? JSON.parse(r) : [];
    const draft: Draft = d ? { ...emptyDraft(), ...JSON.parse(d) } : emptyDraft();
    this.set({ ready: true, reports, draft });
    try { await this.deps.backend.ensureSession(); } catch { /* offline: a sessão cria-se mais tarde */ }
    void this.sync();
  }

  setOnline(online: boolean) {
    const was = this.state.online;
    this.set({ online });
    if (online && !was) void this.sync();
  }

  // --- rascunho ---
  setDraft(patch: Partial<Draft>) {
    this.set({ draft: { ...this.state.draft, ...patch } });
    if (this.draftTimer) clearTimeout(this.draftTimer);
    this.draftTimer = setTimeout(() => void this.persistDraft(), 400);
  }
  resetDraft() {
    if (this.draftTimer) clearTimeout(this.draftTimer);
    this.set({ draft: emptyDraft() });
    return this.persistDraft();
  }
  private persistDraft() { return this.deps.storage.setItem(K_DRAFT, JSON.stringify(this.state.draft)); }
  private persistReports() { return this.deps.storage.setItem(K_REPORTS, JSON.stringify(this.state.reports)); }

  /** Guarda SEMPRE primeiro no dispositivo (nunca perde); depois tenta enviar. */
  async submitDraft(): Promise<string | null> {
    const d = this.state.draft;
    if (!canSubmit(d) || !d.category) return null;
    const t = this.now();
    const payload: ReportSubmission = {
      localUuid: this.deps.newId(), category: d.category, description: d.description.trim(),
      coords: d.coords, locationText: d.locationText.trim() || null, photoUris: d.photos, createdAt: t,
    };
    const report: LocalReport = {
      localUuid: payload.localUuid, trackingCode: null, category: d.category, status: 'pendente',
      createdAt: t, updatedAt: t, timeline: [], sync: 'pending', payload,
    };
    this.set({ reports: [report, ...this.state.reports] });
    await this.persistReports();
    await this.resetDraft();
    void this.sync();
    return report.localUuid;
  }

  private patchReport(id: string, patch: Partial<LocalReport>) {
    this.set({ reports: this.state.reports.map((r) => (r.localUuid === id ? { ...r, ...patch } : r)) });
  }

  private syncing = false;
  private resync = false;
  async sync() {
    if (!this.state.ready) return;
    // Pedido durante uma sync em curso: não se perde, repete-se no fim.
    if (this.syncing) { this.resync = true; return; }
    if (!this.state.online) return;
    this.syncing = true; this.set({ syncing: true });
    try {
      const queue = this.state.reports.filter((r) => r.sync === 'pending' && r.payload).reverse(); // mais antigas primeiro
      for (const r of queue) {
        try {
          const res = await this.deps.backend.submitReport(r.payload!);
          this.patchReport(r.localUuid, {
            trackingCode: res.trackingCode, status: res.status, updatedAt: this.now(),
            sync: 'synced', payload: undefined, error: undefined,
          });
          await this.persistReports();
        } catch (e) {
          if (e instanceof BackendRejectedError) {
            this.patchReport(r.localUuid, { sync: 'failed', error: e.message });
            await this.persistReports();
          } else if (e instanceof BackendUnavailableError) break;
          else break; // erro desconhecido: tenta mais tarde, nunca descarta
        }
      }
      await this.refreshStatuses();
    } finally {
      this.syncing = false; this.set({ syncing: false });
      if (this.resync) { this.resync = false; void this.sync(); }
    }
  }

  /** Actualiza estados (e recupera denúncias do servidor que o telefone não tem). */
  async refreshStatuses() {
    if (!this.state.online) return;
    let remote: ReportStatusView[];
    try { remote = await this.deps.backend.listMyReports({ from: 0, to: 49 }); } catch { return; }
    const byCode = new Map(remote.map((v) => [v.trackingCode, v]));
    const known = new Set<string>();
    const merged = this.state.reports.map((r) => {
      const v = r.trackingCode ? byCode.get(r.trackingCode) : undefined;
      if (r.trackingCode) known.add(r.trackingCode);
      return v ? { ...r, status: v.status, updatedAt: v.updatedAt, timeline: v.timeline } : r;
    });
    const recovered: LocalReport[] = remote.filter((v) => !known.has(v.trackingCode)).map((v) => ({
      localUuid: `remote:${v.trackingCode}`, trackingCode: v.trackingCode, category: v.category, status: v.status,
      createdAt: v.createdAt, updatedAt: v.updatedAt, timeline: v.timeline, sync: 'synced' as const,
    }));
    this.set({ reports: [...merged, ...recovered].sort((a, b) => b.createdAt.localeCompare(a.createdAt)) });
    await this.persistReports();
  }

  /** Consulta pública por código: só estado + timeline. */
  lookup(code: string) { return this.deps.backend.lookupReportStatus(code); }

  find(ref: string): LocalReport | undefined {
    return this.state.reports.find((r) => r.localUuid === ref || r.trackingCode === ref);
  }
}
