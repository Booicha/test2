import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const mockData = [
  { id: '1', title: 'Steve mined 10 diamonds' },
  { id: '2', title: 'Alex built a house' },
  { id: '3', title: 'Zombie attacked village' },
];

export default function ActivityScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Activity Feed</Text>
      <FlatList
        data={mockData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.item}>{item.title}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#00C853' },
  heading: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  item: { backgroundColor: '#fff', padding: 15, marginVertical: 6, borderRadius: 10 },
});
