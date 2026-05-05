import { Stack } from 'expo-router';
import React from 'react';
import Toast, { BaseToast } from 'react-native-toast-message';
import { CartProvider } from '../context/CartContext';

// 🔥 Toast-oda design-ah inga customize pandrom
const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#16a34a', height: 80, width: '90%' }} // Box size
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 18, // 🔥 Title Font Size (e.g., Added to Cart)
        fontWeight: 'bold',
        color: '#111827'
      }}
      text2Style={{
        fontSize: 16, // 🔥 Subtitle Font Size (e.g., Mutton Biryani is added...)
        color: '#4b5563'
      }}
    />
  ),
};

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerShown: false }} />
      
      {/* 🔥 Customized config-ah Toast kulla anuppurom */}
      <Toast config={toastConfig} />
    </CartProvider>
  );
}