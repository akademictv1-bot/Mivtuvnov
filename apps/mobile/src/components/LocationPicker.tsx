import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { MapPressEvent, Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { Coords } from '../state/ReportContext';
import { radius } from '../theme';

const MAPUTO: Region = { latitude: -25.9692, longitude: 32.5732, latitudeDelta: 0.08, longitudeDelta: 0.08 };

type Props = { value: Coords | null; onChange: (c: Coords) => void; height?: number };

// Toque no mapa (ou arraste o pino) para indicar onde aconteceu o sinistro.
export default function LocationPicker({ value, onChange, height }: Props) {
  const mapRef = useRef<MapView>(null);

  // Se ainda não há local, tenta centrar na posição atual do utilizador.
  useEffect(() => {
    if (value) return;
    let cancelled = false;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;
        const pos = await Location.getCurrentPositionAsync({});
        if (cancelled) return;
        const c = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        onChange(c);
        mapRef.current?.animateToRegion({
          latitude: c.lat,
          longitude: c.lng,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
      } catch {
        // sem permissão ou sem GPS: o utilizador toca no mapa
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initialRegion: Region = value
    ? { latitude: value.lat, longitude: value.lng, latitudeDelta: 0.01, longitudeDelta: 0.01 }
    : MAPUTO;

  const onPress = (e: MapPressEvent) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    onChange({ lat: latitude, lng: longitude });
  };

  return (
    <View style={[styles.wrap, height ? { height } : { flex: 1 }]}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={initialRegion}
        onPress={onPress}
        showsUserLocation
        showsMyLocationButton
      >
        {value && (
          <Marker
            coordinate={{ latitude: value.lat, longitude: value.lng }}
            draggable
            onDragEnd={(e) =>
              onChange({ lat: e.nativeEvent.coordinate.latitude, lng: e.nativeEvent.coordinate.longitude })
            }
          />
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: radius.lg, overflow: 'hidden' },
});
