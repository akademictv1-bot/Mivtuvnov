import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import Splash from '../src/components/Splash';
import { ReportProvider } from '../src/state/ReportContext';

const SPLASH_MS = 2200;

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), SPLASH_MS);
    return () => clearTimeout(t);
  }, []);

  if (showSplash) return <Splash />;

  return (
    <ReportProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </ReportProvider>
  );
}
