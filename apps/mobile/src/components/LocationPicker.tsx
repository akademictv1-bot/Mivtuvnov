import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { MapPressEvent, Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { Coords, DEFAULT_MAP_CENTER, DEFAULT_MAP_DELTA, radius } from '@mivtuvnov/shared';
import { useTheme } from '../theme/ThemeProvider';

export type GpsStatus = 'idle' | 'locating' | 'ok' | 'denied' | 'error';

// Local-padrão: Chimoio (nunca Maputo).
const CHIMOIO: Region = {
  latitude: DEFAULT_MAP_CENTER.lat, longitude: DEFAULT_MAP_CENTER.lng,
  latitudeDelta: DEFAULT_MAP_DELTA, longitudeDelta: DEFAULT_MAP_DELTA,
};

type Props = {
  value: Coords | null;
  onChange: (c: Coords) => void;
  height?: number;
  onGpsStatus?: (s: GpsStatus) => void;
};

// GPS automático (se ainda não há local) + toque no mapa / arrastar o pino. Pino sempre verde.
export default function LocationPicker({ value, onChange, height, onGpsStatus }: Props) {
  const mapRef = useRef<MapView>(null);
  const { colors } = useTheme();

  useEffect(() => {
    if (value) { onGpsStatus?.('ok'); return; }
    let cancelled = false;
    (async () => {
      try {
        onGpsStatus?.('locating');
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') { if (!cancelled) onGpsStatus?.('denied'); return; }
        const pos = await Location.getCurrentPositionAsync({});
        if (cancelled) return;
        const c = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        onChange(c);
        onGpsStatus?.('ok');
        mapRef.current?.animateToRegion({ latitude: c.lat, longitude: c.lng, latitudeDelta: 0.01, longitudeDelta: 0.01 });
      } catch {
        if (!cancelled) onGpsStatus?.('error');
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initialRegion: Region = value
    ? { latitude: value.lat, longitude: value.lng, latitudeDelta: 0.01, longitudeDelta: 0.01 }
    : CHIMOIO;

  const onPress = (e: MapPressEvent) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    onChange({ lat: latitude, lng: longitude });
    onGpsStatus?.('ok');
  };

  return (
    <View style={[styles.wrap, height ? { height } : { flex: 1 }]}>
      <MapView ref={mapRef} style={StyleSheet.absoluteFill} initialRegion={initialRegion} onPress={onPress} showsUserLocation showsMyLocationButton>
        {value && (
          <Marker
            coordinate={{ latitude: value.lat, longitude: value.lng }}
            pinColor={colors.primary}
            draggable
            onDragEnd={(e) => onChange({ lat: e.nativeEvent.coordinate.latitude, lng: e.nativeEvent.coordinate.longitude })}
          />
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({ wrap: { borderRadius: radius.lg, overflow: 'hidden' } });
