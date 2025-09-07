import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => setIsEnabled((prev) => !prev);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enable Notifications</Text>
      <Switch
        trackColor={{ false: '#767577', true: '#A5D6A7' }}
        thumbColor={isEnabled ? '#1B5E20' : '#f4f3f4'}
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#00C853', padding: 20, justifyContent: 'center' },
  label: { color: '#fff', fontSize: 18, marginBottom: 10 },
});
