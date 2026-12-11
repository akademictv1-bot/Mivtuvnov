import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useTheme } from '../../src/theme/ThemeProvider';

type IconName = keyof typeof Ionicons.glyphMap;
const icon = (name: IconName) => ({ color, size }: { color: any; size: number }) => (
  <Ionicons name={name} color={color ?? undefined} size={size} />
);

// Navegação: Home, Mapa, Os meus códigos, Comunidade.
export default function TabLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('home') }} />
      <Tabs.Screen name="mapa" options={{ title: 'Mapa', tabBarIcon: icon('location-outline') }} />
      <Tabs.Screen name="codigos" options={{ title: 'Os meus códigos', tabBarIcon: icon('document-text-outline') }} />
      <Tabs.Screen name="comunidade" options={{ title: 'Comunidade', tabBarIcon: icon('people-outline') }} />
    </Tabs>
  );
}