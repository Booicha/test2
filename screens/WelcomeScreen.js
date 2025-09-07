import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/creeper.png')} style={styles.image} />
      <Text style={styles.text}>Minecraft App</Text>
      <View style={styles.button}>
        <Button title="Log In" color="#fff" onPress={() => navigation.navigate('Login')} />
      </View>
      <View style={[styles.button, { backgroundColor: '#BBDEFB' }]}>
        <Button title="Sign Up" color="#000" onPress={() => navigation.navigate('Signup')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00C853', alignItems: 'center', justifyContent: 'center' },
  image: { width: 80, height: 80, marginBottom: 20 },
  text: { fontSize: 24, color: '#fff', marginBottom: 20 },
  button: { marginTop: 10, borderRadius: 10, overflow: 'hidden', width: '60%' },
});
