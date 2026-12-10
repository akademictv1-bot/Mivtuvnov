import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Imagem do design (assets/splash-edm.png do repositório) sem a barra de estado do mockup.
export default function Splash() {
  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Image source={require('../../assets/splash.jpg')} style={styles.image} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  image: { width: '100%', height: '100%' },
});
