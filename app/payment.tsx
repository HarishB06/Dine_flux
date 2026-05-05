import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { useCart } from '../context/CartContext';

// 🔥 SUPABASE DATABASE IMPORT
import { supabase } from '../context/supabase';

const PAYMENT_METHODS = [
  { id: 'gpay', name: 'Google Pay', icon: 'logo-google' },
  { id: 'phonepe', name: 'PhonePe', icon: 'phone-portrait-outline' },
  { id: 'paytm', name: 'Paytm', icon: 'wallet-outline' },
  { id: 'upi', name: 'Other UPI', icon: 'apps-outline' },
];

export default function PaymentScreen() {
  const router = useRouter();
  const { cartItems, clearCart } = useCart() || { cartItems: [], clearCart: () => {} };
  const totalAmount = cartItems?.reduce((sum: number, item: any) => sum + item.price, 0) || 0;

  const [selectedMethod, setSelectedMethod] = useState('gpay');
  const [showPinModal, setShowPinModal] = useState(false);
  const [pin, setPin] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayClick = () => {
    setShowPinModal(true);
  };

  const processPaymentAndOrder = async () => {
    if (pin.length !== 4) {
      Alert.alert('Invalid PIN', 'Please enter a 4-digit PIN.');
      return;
    }

    setIsProcessing(true);

    try {
      const email = await AsyncStorage.getItem('activeUserEmail');
      
      // Special Code Generate Pandrom
      const specialCode = `DF-${Math.floor(100000 + Math.random() * 900000)}`; 
      const orderItemsText = cartItems.map((item: any) => `1x ${item.name}`).join(', ');
      
      // 🔥 SUPABASE-KU DIRECT-A ANUPPUROM
      const { error } = await supabase
        .from('live_orders')
        .insert([
          {
            id: specialCode,
            user_email: email,
            items: orderItemsText,
            total: totalAmount,
            status: 'Preparing',
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
          }
        ]);

      if (error) {
        throw error;
      }

      setIsProcessing(false);
      setShowPinModal(false);
      setPin(''); 

      if(clearCart) clearCart(); 

      Toast.show({
        type: 'success',
        text1: 'Order Placed Successfully! 🎉',
        text2: `Your Special Code: ${specialCode}`,
        position: 'top',
        visibilityTime: 4000,
      });

      // 🔥 Success page-ku anuppurom
      router.replace({
        pathname: '/order-success',
        params: { orderId: specialCode }
      });

    } catch (error) {
      console.log(error);
      setIsProcessing(false);
      Alert.alert('Error', 'Payment failed or Database Error. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Options</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.amountCard}>
        <Text style={styles.amountLabel}>Amount to Pay</Text>
        <Text style={styles.amountValue}>₹{totalAmount}</Text>
      </View>

      <Text style={styles.sectionTitle}>Select Payment Method</Text>

      <View style={styles.methodsContainer}>
        {PAYMENT_METHODS.map((method) => (
          <TouchableOpacity 
            key={method.id} 
            style={[styles.methodBtn, selectedMethod === method.id && styles.activeMethodBtn]}
            onPress={() => setSelectedMethod(method.id)}
          >
            <View style={styles.methodLeft}>
              <Ionicons name={method.icon as any} size={24} color={selectedMethod === method.id ? '#cb202d' : '#4b5563'} />
              <Text style={[styles.methodText, selectedMethod === method.id && styles.activeMethodText]}>
                {method.name}
              </Text>
            </View>
            {selectedMethod === method.id && (
              <Ionicons name="checkmark-circle" size={24} color="#cb202d" />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.payBtn} onPress={handlePayClick}>
        <Text style={styles.payBtnText}>Pay ₹{totalAmount}</Text>
      </TouchableOpacity>

      <Modal visible={showPinModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Enter UPI PIN</Text>
            <Text style={styles.modalSubtitle}>Paying ₹{totalAmount} via {PAYMENT_METHODS.find(m => m.id === selectedMethod)?.name}</Text>
            
            <TextInput
              style={styles.pinInput}
              keyboardType="number-pad"
              maxLength={4}
              secureTextEntry
              autoFocus
              value={pin}
              onChangeText={setPin}
              placeholder="* * * *"
              placeholderTextColor="#9ca3af"
              editable={!isProcessing}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowPinModal(false)} disabled={isProcessing}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.submitBtn} onPress={processPaymentAndOrder} disabled={isProcessing}>
                {isProcessing ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.submitBtnText}>Submit</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  
  amountCard: { backgroundColor: '#fff', marginHorizontal: 20, padding: 25, borderRadius: 15, alignItems: 'center', elevation: 2, marginBottom: 30 },
  amountLabel: { fontSize: 16, color: '#6b7280', marginBottom: 5 },
  amountValue: { fontSize: 36, fontWeight: '900', color: '#111827' },
  
  sectionTitle: { paddingHorizontal: 20, fontSize: 16, fontWeight: 'bold', color: '#4b5563', marginBottom: 10 },
  methodsContainer: { paddingHorizontal: 20 },
  methodBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', padding: 18, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  activeMethodBtn: { borderColor: '#cb202d', backgroundColor: '#fef2f2' },
  methodLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  methodText: { fontSize: 16, fontWeight: '600', color: '#4b5563' },
  activeMethodText: { color: '#cb202d' },

  payBtn: { backgroundColor: '#16a34a', marginHorizontal: 20, marginTop: 20, paddingVertical: 18, borderRadius: 12, alignItems: 'center', elevation: 3 },
  payBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 30, alignItems: 'center' },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 5 },
  modalSubtitle: { fontSize: 14, color: '#6b7280', marginBottom: 25 },
  pinInput: { backgroundColor: '#f3f4f6', width: '60%', fontSize: 32, letterSpacing: 15, textAlign: 'center', padding: 15, borderRadius: 12, color: '#111827', marginBottom: 30 },
  modalActions: { flexDirection: 'row', gap: 15, width: '100%' },
  cancelBtn: { flex: 1, padding: 15, borderRadius: 12, backgroundColor: '#f3f4f6', alignItems: 'center' },
  cancelBtnText: { color: '#4b5563', fontSize: 16, fontWeight: 'bold' },
  submitBtn: { flex: 1, padding: 15, borderRadius: 12, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});