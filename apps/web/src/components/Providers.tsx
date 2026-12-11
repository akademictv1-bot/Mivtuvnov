'use client';
import { ReactNode, useEffect, useSyncExternalStore } from 'react';
import { store } from '@/lib/store';

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    void store.init().then(() => {
      // Fotos são object URLs: não sobrevivem a recarregar a página.
      if (store.getState().draft.photos.length) store.setDraft({ photos: [] });
    });
    const update = () => store.setOnline(navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update); };
  }, []);
  return <>{children}</>;
}

export function useReports() {
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getState);
  return { ...state, store };
}
