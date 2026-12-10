import React, { createContext, ReactNode, useCallback, useContext, useState } from 'react';
import { CategoryKey } from '../data/categories';
import { STATUS_STEPS, StatusKey, statusIndex } from '../data/status';

export type Coords = { lat: number; lng: number };

export type Draft = {
  category: CategoryKey | null;
  description: string;
  coords: Coords | null;
  photos: string[]; // URIs locais (máx. 5)
};

export type SubmittedReport = {
  code: string;
  category: CategoryKey;
  createdAt: string;
  status: StatusKey;
};

const emptyDraft: Draft = { category: null, description: '', coords: null, photos: [] };

type Ctx = {
  draft: Draft;
  setDraft: (patch: Partial<Draft>) => void;
  resetDraft: () => void;
  submitted: SubmittedReport[];
  submit: () => string | null;
  advanceStatus: (code: string) => void; // SÓ PARA DEMONSTRAÇÃO
};

const ReportContext = createContext<Ctx | null>(null);

// TODO(supabase): o código definitivo é gerado no servidor, nunca no cliente.
// Isto é só um código de TESTE.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function mockCode() {
  let s = '';
  for (let i = 0; i < 6; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return `MVT-2026-${s}`;
}

export function ReportProvider({ children }: { children: ReactNode }) {
  const [draft, setDraftState] = useState<Draft>(emptyDraft);
  const [submitted, setSubmitted] = useState<SubmittedReport[]>([]);

  const setDraft = useCallback((patch: Partial<Draft>) => {
    setDraftState((d) => ({ ...d, ...patch }));
  }, []);

  const resetDraft = useCallback(() => setDraftState(emptyDraft), []);

  const submit = useCallback(() => {
    if (!draft.category) return null;
    const code = mockCode();
    setSubmitted((prev) => [
      {
        code,
        category: draft.category as CategoryKey,
        createdAt: new Date().toISOString(),
        status: 'pendente',
      },
      ...prev,
    ]);
    return code;
  }, [draft.category]);

  // TODO(supabase): o estado passa a vir do servidor (muda o staff EDM).
  const advanceStatus = useCallback((code: string) => {
    setSubmitted((prev) =>
      prev.map((r) => {
        if (r.code !== code) return r;
        const next = Math.min(statusIndex(r.status) + 1, STATUS_STEPS.length - 1);
        return { ...r, status: STATUS_STEPS[next].key };
      })
    );
  }, []);

  return (
    <ReportContext.Provider
      value={{ draft, setDraft, resetDraft, submitted, submit, advanceStatus }}
    >
      {children}
    </ReportContext.Provider>
  );
}

export function useReport() {
  const ctx = useContext(ReportContext);
  if (!ctx) throw new Error('useReport tem de estar dentro de ReportProvider');
  return ctx;
}
