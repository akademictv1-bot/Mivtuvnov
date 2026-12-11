import type { ReportStatusView, ReportSubmission, SubmitResult } from './types';

/**
 * CONTRATO COM O SERVIDOR — o único ponto que a integração Supabase precisa de implementar.
 * mobile e web só falam com esta interface (via ReportsStore). Ver context/api-spec.md.
 */
export interface MivTuvBackend {
  /** supabase.auth.signInAnonymously() se não houver sessão. Sem nome, email ou telefone. */
  ensureSession(): Promise<{ reporterUuid: string }>;
  /** Edge Function `create-report`. Idempotente por localUuid. O código é gerado no servidor. */
  submitReport(input: ReportSubmission): Promise<SubmitResult>;
  /** RPC `lookup_report_status`. null se não existir. Nunca devolve descrição/fotos/GPS. */
  lookupReportStatus(code: string): Promise<ReportStatusView | null>;
  /** SELECT paginado das minhas denúncias (RLS por auth.uid()). `to` inclusivo, como .range(). */
  listMyReports(range: { from: number; to: number }): Promise<ReportStatusView[]>;
}

/** Sem rede / servidor em baixo: o item fica na fila e tenta-se mais tarde. */
export class BackendUnavailableError extends Error {
  constructor(message = 'Sem ligação ao servidor') { super(message); this.name = 'BackendUnavailableError'; }
}
/** O servidor recusou (validação, rate limit): repetir não ajuda. */
export class BackendRejectedError extends Error {
  constructor(message = 'Pedido recusado pelo servidor') { super(message); this.name = 'BackendRejectedError'; }
}
