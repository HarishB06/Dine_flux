import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AdminSignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secretKey, setSecretKey] = useState(''); // 🔥 Extra Security
  const router = useRouter();

  const handleAdminSignup = async () => {
    if (!email || !password || !secretKey) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }

    // 🔥 Yaaru venum naalum admin aaga mudiyadhu. Indha Secret Key venum!
    if (secretKey !== 'MASTER2026') {
      Alert.alert('Access Denied 🛑', 'Invalid Master Key! You cannot create an Admin account.');
      return;
    }

    try {
      // Normal user-ku 'user_' nu veppom, admin-ku 'admin_' nu peru vechu save pandrom
      const adminData = { email: email.toLowerCase(), password, role: 'admin' };
      await AsyncStorage.setItem('admin_' + email.toLowerCase(), JSON.stringify(adminData));
      
      Alert.alert('Success! 🎉', 'Admin Account Created Successfully.', [
        { text: 'Login Now', onPress: () => router.replace('/admin-login') }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Something went wrong during admin creation.');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        <View style={styles.iconWrapper}>
          <Ionicons name="shield-half-outline" size={80} color="#16a34a" />
        </View>
        <Text style={styles.title}>Register Admin</Text>
        <Text style={styles.subtitle}>Create a new secure access</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color="#6b7280" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="New Admin Email"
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
            placeholder="New Password"
            placeholderTextColor="#9ca3af"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        {/* Secret Key Input */}
        <View style={styles.inputContainer}>
          <Ionicons name="key-outline" size={20} color="#cb202d" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Master Key (Required)"
            placeholderTextColor="#9ca3af"
            value={secretKey}
            onChangeText={setSecretKey}
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.signupBtn} onPress={handleAdminSignup}>
          <Text style={styles.signupBtnText}>Create Admin Account</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkBtn} onPress={() => router.replace('/admin-login')}>
          <Text style={styles.linkText}>Already an admin? <Text style={styles.linkHighlight}>Login here</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', paddingTop: 50 },
  scrollContent: { paddingHorizontal: 30, paddingBottom: 100, flexGrow: 1, justifyContent: 'center' },
  header: { marginBottom: 20 },
  backBtn: { padding: 5, width: 40 },
  iconWrapper: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 32, fontWeight: '900', color: '#111827', textAlign: 'center', marginBottom: 5 },
  subtitle: { fontSize: 16, color: '#16a34a', textAlign: 'center', fontWeight: 'bold', marginBottom: 40, textTransform: 'uppercase', letterSpacing: 1 },
  
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, marginBottom: 20, paddingHorizontal: 15, borderWidth: 1, borderColor: '#e5e7eb', elevation: 2 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#111827' },
  
  signupBtn: { backgroundColor: '#16a34a', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10, elevation: 5 },
  signupBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  
  linkBtn: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#6b7280', fontSize: 14, fontWeight: '500' },
  linkHighlight: { color: '#cb202d', fontWeight: 'bold' }
});