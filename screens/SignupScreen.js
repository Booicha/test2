import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState('');

  const handleSignup = () => {
    Alert.alert('Signup Success', 'You can now log in');
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Full Name" />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry />
      <TextInput style={styles.input} placeholder="Email" />
      <TextInput style={styles.input} placeholder="Mobile Number" />
      <TextInput style={styles.input} placeholder="Date of Birth" />
      <Button title="Sign Up" onPress={handleSignup} color="#1B5E20" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00C853', padding: 20, justifyContent: 'center' },
  input: { backgroundColor: '#fff', borderRadius: 10, marginBottom: 15, padding: 10 },
});
