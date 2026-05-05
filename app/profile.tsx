import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>({ name: 'Loading...', mobile: '', email: '' });
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const email = await AsyncStorage.getItem('activeUserEmail');
        if (email) {
          // 1. User details-ah thedi edukurom
          const storedUser = await AsyncStorage.getItem('user_' + email);
          if (storedUser) {
            setUserData(JSON.parse(storedUser));
          }

          // 2. Exact-a indha user-oda orders mattum thedurom
          const storedOrders = await AsyncStorage.getItem('orders_' + email);
          if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
          } else {
            // Order illana strict-a empty aakkirom (Vera user order varadhu)
            setOrders([]); 
          }
        }
      } catch (error) {
        console.log("Error fetching user data");
      }
    };
    fetchUserProfile();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('activeUserEmail');
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={24} color="#cb202d" />
        </TouchableOpacity>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}><Ionicons name="person" size={40} color="#cb202d" /></View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.userDetail}>{userData.mobile ? `+91 ${userData.mobile}` : ''}</Text>
          <Text style={styles.userDetail}>{userData.email}</Text>
        </View>
      </View>

      <View style={styles.historyHeader}>
        <Text style={styles.historyTitle}>Your Orders</Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        // 🔥 Order illana indha message kaatum!
        ListEmptyComponent={
          <Text style={styles.emptyText}>You haven't placed any orders yet!</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <View>
                <Text style={styles.orderId}>Order #{item.id}</Text>
                <Text style={styles.orderDate}>{item.date}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: item.status === 'Served' ? '#dcfce7' : '#fef3c7' }]}>
                <Text style={[styles.statusText, { color: item.status === 'Served' ? '#16a34a' : '#d97706' }]}>
                  {item.status}
                </Text>
              </View>
            </View>
            <View style={styles.divider} />
            <Text style={styles.itemsText}>{item.items}</Text>
            <Text style={styles.totalText}>Total: ₹{item.total}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  backBtn: { padding: 5 }, logoutBtn: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  profileCard: { backgroundColor: '#fff', marginHorizontal: 20, padding: 20, borderRadius: 15, flexDirection: 'row', alignItems: 'center', gap: 20, elevation: 3 },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#fef2f2', justifyContent: 'center', alignItems: 'center' },
  userInfo: { flex: 1 }, userName: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 5 }, userDetail: { fontSize: 14, color: '#6b7280', marginBottom: 2 },
  historyHeader: { paddingHorizontal: 20, marginTop: 30, marginBottom: 15 }, historyTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  listContainer: { paddingHorizontal: 20, paddingBottom: 40 },
  orderCard: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 15, elevation: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  orderId: { fontSize: 16, fontWeight: 'bold', color: '#111827' }, orderDate: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 }, statusText: { fontSize: 12, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#f3f4f6', marginVertical: 15 }, itemsText: { fontSize: 14, color: '#4b5563', lineHeight: 22, marginBottom: 10 }, totalText: { fontSize: 16, fontWeight: 'bold', color: '#111827', textAlign: 'right' },
  // Empty text style pudhusa add pannirukken
  emptyText: { textAlign: 'center', color: '#6b7280', marginTop: 30, fontSize: 16, fontStyle: 'italic' }
});