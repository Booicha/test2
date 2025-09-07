import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function ProfileScreen({ navigation }) {
  // กำหนดข้อมูล user แบบตายตัวไว้ทดสอบ
  const user = {
    name: "John Doe",
    avatar: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  };

  const handleLogout = () => {
    navigation.replace('Login'); // กลับไปหน้า Login
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      <View style={styles.avatarContainer}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <View style={styles.editIcon}>
          <Icon name="pencil" size={20} color="#4caf50" />
        </View>
      </View>

      <Text style={styles.name}>{user.name}</Text>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem} onPress={() => alert('Profile pressed')}>
          <View style={styles.menuIcon}>
            <Icon name="account" size={20} color="#fff" />
          </View>
          <Text style={styles.menuText}>Profile</Text>
          <Icon name="chevron-right" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
          <View style={styles.menuIcon}>
            <Icon name="logout" size={20} color="#fff" />
          </View>
          <Text style={styles.menuText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00C853',
    padding: 20,
  },
  title: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  avatarContainer: {
    alignSelf: 'center',
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#a5d6a7',
    borderRadius: 12,
    padding: 3,
  },
  name: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  menu: {
    marginTop: 30,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2e7d32',
    padding: 15,
    borderRadius: 8,
    marginVertical: 8,
  },
  menuIcon: {
    backgroundColor: '#388e3c',
    padding: 10,
    borderRadius: 20,
    marginRight: 15,
  },
  menuText: {
    flex: 1,
    color: '#fff',
    fontSize: 18,
  },
});
