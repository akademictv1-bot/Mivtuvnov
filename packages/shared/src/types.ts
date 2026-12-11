import type { CategoryKey } from './categories';
import type { StatusKey } from './status';

export type Coords = { lat: number; lng: number };

export type Draft = {
  step: 1 | 2 | 3;
  category: CategoryKey | null;
  description: string;
  coords: Coords | null;
  locationText: string; // bairro manual (quando o GPS é negado)
  photos: string[]; // URIs locais já comprimidas (máx. 5)
};

/** O que o cliente envia. `localUuid` é a chave de idempotência (sync offline). */
export type ReportSubmission = {
  localUuid: string;
  category: CategoryKey;
  description: string;
  coords: Coords | null;
  locationText: string | null;
  photoUris: string[];
  createdAt: string;
};

/** Só o que o servidor decide. */
export type SubmitResult = { trackingCode: string; status: StatusKey; createdAt: string };

export type TimelineEntry = { fromStatus: StatusKey | null; toStatus: StatusKey; createdAt: string };

/** Vista pública de um código: NUNCA descrição, fotos ou localização. */
export type ReportStatusView = {
  trackingCode: string;
  category: CategoryKey;
  status: StatusKey;
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEntry[];
};

export type SyncState = 'pending' | 'synced' | 'failed';

/** Denúncia como o cidadão a vê neste dispositivo. */
export type LocalReport = {
  localUuid: string;
  trackingCode: string | null; // null até sincronizar
  category: CategoryKey;
  status: StatusKey;
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEntry[];
  sync: SyncState;
  payload?: ReportSubmission; // só enquanto pending/failed
  error?: string;
};
