import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/creeper.png')} style={styles.image} />
      <Text style={styles.text}>Minecraft App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00C853', alignItems: 'center', justifyContent: 'center' },
  image: { width: 80, height: 80, marginBottom: 20 },
  text: { fontSize: 24, color: '#fff' },
});
