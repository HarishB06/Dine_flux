import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function OrderSuccessScreen() {
  const router = useRouter();
  // 🔥 Payment page-la irundhu varra Special Code-ah inga vangikurom
  const { orderId } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      {/* Green Tick Icon */}
      <View style={styles.iconContainer}>
        <Ionicons name="checkmark-circle" size={100} color="#16a34a" />
      </View>

      <Text style={styles.title}>Order Placed!</Text>
      <Text style={styles.subtitle}>Your food is being prepared deliciously.</Text>

      {/* Order Code & QR Box */}
      <View style={styles.codeBox}>
        <Text style={styles.codeLabel}>Your Order Code</Text>
        <Text style={styles.codeText}>{orderId || 'DF-XXXXXX'}</Text>
        
        {/* 🔥 Magic API: Ippo idhu unmaiyana QR code! Scan panna ID varum! */}
        <Image 
          source={{ uri: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${orderId || 'DineFlux'}` }} 
          style={styles.qrCode} 
        />
        <Text style={styles.qrHint}>Show this QR code at the counter</Text>
      </View>

      {/* Action Buttons */}
      <TouchableOpacity style={styles.homeBtn} onPress={() => router.replace('/')}>
        <Text style={styles.homeBtnText}>Back to Menu</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.profileBtn} onPress={() => router.push('/profile')}>
        <Text style={styles.profileBtnText}>View Order History</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', padding: 20 },
  iconContainer: { marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '900', color: '#111827', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#6b7280', marginBottom: 30 },
  
  codeBox: { backgroundColor: '#f9fafb', padding: 30, borderRadius: 20, alignItems: 'center', width: '100%', borderWidth: 1, borderColor: '#e5e7eb', borderStyle: 'dashed', marginBottom: 30 },
  codeLabel: { fontSize: 14, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  codeText: { fontSize: 32, fontWeight: '900', color: '#cb202d', letterSpacing: 2, marginBottom: 20 },
  qrCode: { width: 150, height: 150, marginBottom: 15 },
  qrHint: { fontSize: 12, color: '#9ca3af', fontStyle: 'italic' },

  homeBtn: { backgroundColor: '#cb202d', paddingVertical: 15, width: '100%', borderRadius: 12, alignItems: 'center', marginBottom: 15 },
  homeBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  profileBtn: { backgroundColor: '#f3f4f6', paddingVertical: 15, width: '100%', borderRadius: 12, alignItems: 'center' },
  profileBtnText: { color: '#4b5563', fontSize: 18, fontWeight: 'bold' }
});