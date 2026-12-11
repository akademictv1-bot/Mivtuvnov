import { colorsFor, ColorTokens, radius, spacing, ThemeMode } from '@mivtuvnov/shared';
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance } from 'react-native';
import { storage } from '../lib/storage';

const KEY = 'mvt.theme';

type Ctx = { mode: ThemeMode; colors: ColorTokens; ready: boolean; setMode: (m: ThemeMode) => void; toggle: () => void };
const ThemeContext = createContext<Ctx | null>(null);

// O tema claro é o padrão. A escolha do utilizador fica guardada.
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    storage.getItem(KEY).then((v) => {
      if (v === 'dark' || v === 'light') setModeState(v);
    }).finally(() => setReady(true));
  }, []);

  useEffect(() => { Appearance.setColorScheme(mode); }, [mode]);

  const setMode = useCallback((m: ThemeMode) => {
    setModeState(m);
    storage.setItem(KEY, m).catch(() => {});
  }, []);
  const toggle = useCallback(() => setMode(mode === 'dark' ? 'light' : 'dark'), [mode, setMode]);

  const value = useMemo(() => ({ mode, colors: colorsFor(mode), ready, setMode, toggle }), [mode, ready, setMode, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme tem de estar dentro de ThemeProvider');
  return ctx;
}

/** const { styles, colors } = useThemedStyles(makeStyles);  com  const makeStyles = (c: ColorTokens) => StyleSheet.create({...}) */
export function useThemedStyles<T>(factory: (c: ColorTokens) => T) {
  const { colors } = useTheme();
  const styles = useMemo(() => factory(colors), [colors, factory]);
  return { styles, colors };
}

export { radius, spacing };
