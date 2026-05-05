import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AdminLoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleAdminLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password!');
      return;
    }

    try {
      // Storage-la indha admin email irukka nu check pandrom
      const adminDataStr = await AsyncStorage.getItem('admin_' + email.toLowerCase());
      
      if (adminDataStr) {
        const adminData = JSON.parse(adminDataStr);
        // Password match aagudha nu check pandrom
        if (adminData.password === password) {
          Alert.alert('Success', 'Welcome back, Boss!', [
            { text: 'Enter Dashboard', onPress: () => router.replace('/admin') }
          ]);
        } else {
          Alert.alert('Access Denied 🛑', 'Incorrect Password!');
        }
      } else {
        Alert.alert('Not Found', 'No Admin account found with this email.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong during login.');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <Ionicons name="shield-checkmark" size={80} color="#cb202d" />
        </View>
        <Text style={styles.title}>Admin Portal</Text>
        <Text style={styles.subtitle}>Authorized Personnel Only</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color="#6b7280" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Admin Email"
            placeholderTextColor="#9ca3af"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="#6b7280" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Secure Password"
            placeholderTextColor="#9ca3af"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.loginBtn} onPress={handleAdminLogin}>
          <Text style={styles.loginBtnText}>Secure Login</Text>
        </TouchableOpacity>

        {/* 🔥 Admin Signup page-ku poga link */}
        <TouchableOpacity style={styles.linkBtn} onPress={() => router.replace('/admin-signup' as any)}>
          <Text style={styles.linkText}>New Admin? <Text style={styles.linkHighlight}>Register here</Text></Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', paddingTop: 50 },
  header: { paddingHorizontal: 20, marginBottom: 20 },
  backBtn: { padding: 5, width: 40 },
  content: { flex: 1, paddingHorizontal: 30, justifyContent: 'center', paddingBottom: 100 },
  iconWrapper: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 32, fontWeight: '900', color: '#111827', textAlign: 'center', marginBottom: 5 },
  subtitle: { fontSize: 16, color: '#cb202d', textAlign: 'center', fontWeight: 'bold', marginBottom: 40, textTransform: 'uppercase', letterSpacing: 1 },
  
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, marginBottom: 20, paddingHorizontal: 15, borderWidth: 1, borderColor: '#e5e7eb', elevation: 2 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#111827' },
  
  loginBtn: { backgroundColor: '#111827', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10, elevation: 5 },
  loginBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },

  linkBtn: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#6b7280', fontSize: 14, fontWeight: '500' },
  linkHighlight: { color: '#cb202d', fontWeight: 'bold' }
});