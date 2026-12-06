import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { colors } from '../../src/theme';

// Navegação: Home, Mapa, Denúncias (sem Perfil, Favoritos, Notícias)
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" color={typeof color === 'string' ? color : colors.primary} size={size} />,
        }}
      />
      <Tabs.Screen
        name="mapa"
        options={{
          title: 'Mapa',
          tabBarIcon: ({ color, size }) => <Ionicons name="location-outline" color={typeof color === 'string' ? color : colors.primary} size={size} />,
        }}
      />
      <Tabs.Screen
        name="denuncias"
        options={{
          title: 'Denúncias',
          tabBarIcon: ({ color, size }) => <Ionicons name="document-text-outline" color={typeof color === 'string' ? color : colors.primary} size={size} />,
        }}
      />
    </Tabs>
  );
}
