// screens/HomeScreen.js

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function HomeScreen({ route }) {
  const { userEmail } = route.params || { userEmail: 'Guest' };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>ยินดีต้อนรับ</Text>
      <Text style={styles.email}>{userEmail}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00c853', // เขียวสไตล์ Minecraft
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },
  email: {
    fontSize: 18,
    color: '#fff',
    marginTop: 10,
  },
});
