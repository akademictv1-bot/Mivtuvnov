import React, { ReactNode, useEffect, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';
import { useNetworkState } from 'expo-network';
import { store } from '../lib/backend';

export function ReportsProvider({ children }: { children: ReactNode }) {
  const net = useNetworkState();

  useEffect(() => { void store.init(); }, []);

  // isInternetReachable pode ser undefined enquanto o SO ainda não sabe: só consideramos offline quando é certo.
  const online = net.isConnected !== false && net.isInternetReachable !== false;
  useEffect(() => { store.setOnline(online); }, [online]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') void store.sync(); });
    return () => sub.remove();
  }, []);

  return <>{children}</>;
}

export function useReports() {
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getState);
  return { ...state, store };
}
