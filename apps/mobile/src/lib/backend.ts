import { createMockBackend, ReportsStore } from '@mivtuvnov/shared';
import * as Crypto from 'expo-crypto';
import { storage } from './storage';

const newId = () => Crypto.randomUUID();

// ───────────────────────────────────────────────────────────────────────────
// ÚNICO PONTO A TROCAR NA INTEGRAÇÃO COM O SUPABASE:
//   const backend = createSupabaseBackend(supabaseClient);   // implementa MivTuvBackend
// O resto da app (ecrãs, fila offline, sync) não muda.
// ───────────────────────────────────────────────────────────────────────────
export const backend = createMockBackend({ storage, newId });

export const store = new ReportsStore({ backend, storage, newId });
