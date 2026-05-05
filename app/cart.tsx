import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } = useCart() || { 
    cartItems: [], 
    increaseQuantity: () => {},
    decreaseQuantity: () => {},
    removeFromCart: () => {} 
  };
  const router = useRouter();

  // Total calculation with quantity
  const totalAmount = cartItems.reduce((total: number, item: any) => 
    total + ((item.price || 0) * (item.quantity || 1)), 0
  );

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add some food before checkout!');
      return;
    }
    router.push('/payment' as any);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Cart 🛒</Text>
        <View style={{ width: 24 }} />
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty!</Text>
          <Text style={styles.emptySubText}>Looks like you haven't added any food yet.</Text>
          <TouchableOpacity style={styles.browseBtn} onPress={() => router.push('/')}>
            <Text style={styles.browseBtnText}>Browse Menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item, index) => item.id + index.toString()}
            contentContainerStyle={styles.listContainer}
            renderItem={({ item }) => {
              const quantity = item.quantity || 1; 
              return (
                <View style={styles.cartCard}>
                  <Image source={item.image} style={styles.cartImage} />
                  
                  {/* Swiggy Style Details Container */}
                  <View style={styles.cartDetails}>
                    
                    {/* Top Row: Name and Trash Button */}
                    <View style={styles.nameTrashRow}>
                      <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                      <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.trashIcon}>
                        <Ionicons name="trash-outline" size={22} color="#ef4444" />
                      </TouchableOpacity>
                    </View>

                    {/* Bottom Row: Price and Plus/Minus Buttons */}
                    <View style={styles.priceQtyRow}>
                      <Text style={styles.itemPrice}>₹{item.price * quantity}</Text>
                      
                      {/* 🔥 Inga dhan unga Plus / Minus Button Irukku! */}
                      <View style={styles.quantityContainer}>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQuantity(item.id)}>
                          <Ionicons name="remove" size={16} color="#cb202d" />
                        </TouchableOpacity>
                        
                        <Text style={styles.qtyText}>{quantity}</Text>
                        
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => increaseQuantity(item.id)}>
                          <Ionicons name="add" size={16} color="#cb202d" />
                        </TouchableOpacity>
                      </View>

                    </View>
                  </View>
                </View>
              );
            }}
          />

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount:</Text>
              <Text style={styles.totalValue}>₹{totalAmount}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
              <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', paddingTop: 50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 15 },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  emptyText: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginBottom: 10 },
  emptySubText: { fontSize: 14, color: '#6b7280', marginBottom: 20, textAlign: 'center' },
  browseBtn: { backgroundColor: '#cb202d', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8 },
  browseBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  
  listContainer: { paddingHorizontal: 15, paddingBottom: 20 },
  
  // 🔥 New Professional Card Style
  cartCard: { flexDirection: 'row', backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 15, elevation: 2 },
  cartImage: { width: 80, height: 80, borderRadius: 10, marginRight: 15 },
  cartDetails: { flex: 1, justifyContent: 'space-between' },
  nameTrashRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#111827', flex: 1, marginRight: 10 },
  trashIcon: { padding: 2 },
  priceQtyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  itemPrice: { fontSize: 16, fontWeight: '900', color: '#16a34a' },
  
  // 🔥 New Plus/Minus Button Style (Swiggy Style)
  quantityContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fef2f2', borderRadius: 8, borderWidth: 1, borderColor: '#fca5a5' },
  qtyBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  qtyText: { fontSize: 16, fontWeight: 'bold', color: '#cb202d', paddingHorizontal: 5 },

  footer: { backgroundColor: '#fff', padding: 20, borderTopWidth: 1, borderTopColor: '#e5e7eb', elevation: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  totalLabel: { fontSize: 16, color: '#6b7280', fontWeight: '600' },
  totalValue: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  checkoutBtn: { backgroundColor: '#16a34a', paddingVertical: 15, borderRadius: 10, alignItems: 'center' },
  checkoutBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});