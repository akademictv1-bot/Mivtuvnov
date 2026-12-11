import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import Splash from '../src/components/Splash';
import { ReportsProvider } from '../src/state/ReportsProvider';
import { ThemeProvider, useTheme } from '../src/theme/ThemeProvider';

// Mantém o splash NATIVO (logo sobre fundo branco) até o tema guardado estar carregado.
SplashScreen.preventAutoHideAsync().catch(() => {});

const SPLASH_MS = 2200;

function Root() {
  const { ready, colors } = useTheme();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), SPLASH_MS);
    return () => clearTimeout(t);
  }, []);

  if (!ready) return null;
  if (showSplash) return <Splash />;

  return (
    <ReportsProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
    </ReportsProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Root />
    </ThemeProvider>
  );
}
