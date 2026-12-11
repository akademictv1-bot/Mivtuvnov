import { createMockBackend, KeyValueStorage, ReportsStore } from '@mivtuvnov/shared';

// localStorage por trás da interface assíncrona partilhada. Nada toca em `window` até ser chamado (seguro para SSR).
const storage: KeyValueStorage = {
  getItem: async (k) => { try { return window.localStorage.getItem(k); } catch { return null; } },
  setItem: async (k, v) => { try { window.localStorage.setItem(k, v); } catch { /* quota/privado: ignora */ } },
  removeItem: async (k) => { try { window.localStorage.removeItem(k); } catch { /* ignora */ } },
};
const newId = () => crypto.randomUUID();

// ───────────────────────────────────────────────────────────────────────────
// ÚNICO PONTO A TROCAR NA INTEGRAÇÃO COM O SUPABASE (igual ao mobile):
//   const backend = createSupabaseBackend(supabaseClient);   // implementa MivTuvBackend
// ───────────────────────────────────────────────────────────────────────────
export const backend = createMockBackend({ storage, newId });
export const store = new ReportsStore({ backend, storage, newId });
export const THEME_KEY = 'mvt.theme';
