import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { supabase } from '../context/supabase';

export default function OrdersScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // I changed the line below to avoid the "||" symbols that were causing your error
      if (data) {
        setOrders(data);
      } else {
        setOrders([]);
      }
      
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#eab308" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Orders</Text>
      
      {orders.length === 0 ? (
        <ScrollView 
          contentContainerStyle={styles.center}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          <Text style={{ fontSize: 18, color: '#666' }}>No orders yet.</Text>
          <Text style={{ color: '#999', marginTop: 10 }}>Pull down to refresh</Text>
        </ScrollView>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <View style={styles.header}>
                <Text style={styles.customerName}>{item.customer_name}</Text>
                <View style={styles.tableBadge}>
                  <Text style={styles.tableText}>Table {item.table_number}</Text>
                </View>
              </View>
              <View style={styles.divider} />
              {item.items && item.items.map((food: any, index: number) => (
                <View key={index} style={styles.foodRow}>
                  <Text style={styles.foodName}>{food.name}</Text>
                  <Text style={styles.foodQty}>x{food.quantity}</Text>
                </View>
              ))}
              <View style={styles.footer}>
                <Text style={styles.totalLabel}>Total Amount:</Text>
                <Text style={styles.totalPrice}>₹{item.total_amount}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  orderCard: { backgroundColor: 'white', padding: 16, borderRadius: 15, marginBottom: 15, elevation: 3 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  customerName: { fontSize: 18, fontWeight: 'bold' },
  tableBadge: { backgroundColor: '#fef9c3', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: '#eab308' },
  tableText: { color: '#854d0e', fontWeight: 'bold', fontSize: 12 },
  divider: { height: 1, backgroundColor: '#f3f4f6', marginVertical: 10 },
  foodRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 2 },
  foodName: { fontSize: 15, color: '#4b5563' },
  foodQty: { fontWeight: '600' },
  footer: { marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#f3f4f6', flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { color: '#6b7280' },
  totalPrice: { fontSize: 18, fontWeight: 'bold' }
});