import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ImageBackground, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Error', 'Please fill all fields!');

    try {
      // Local storage la andha email ku account irukka nu thedurom
      const storedUser = await AsyncStorage.getItem('user_' + email.toLowerCase());
      
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        if (userData.password === password) {
          // Password correct na active user ah set panni ulla anuppurom
          await AsyncStorage.setItem('activeUserEmail', email.toLowerCase());
          router.replace('/');
        } else {
          Alert.alert('Login Failed', 'Incorrect password!');
        }
      } else {
        Alert.alert('Account Not Found', 'No account found with this email. Please Sign Up.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong.');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000' }} style={styles.background}>
          <View style={styles.overlay}>
            <View style={styles.card}>
              <Text style={styles.title}>DineFlux</Text>
              <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#9ca3af" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
              <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#9ca3af" value={password} onChangeText={setPassword} secureTextEntry />
              <TouchableOpacity style={styles.btn} onPress={handleLogin}><Text style={styles.btnText}>Login</Text></TouchableOpacity>
              <TouchableOpacity style={styles.linkBtn} onPress={() => router.push('/signup')}><Text style={styles.linkText}>Don't have an account? <Text style={styles.linkHighlight}>Sign Up</Text></Text></TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }, background: { flex: 1, justifyContent: 'center' }, overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 }, card: { width: '100%', backgroundColor: '#ffffff', padding: 30, borderRadius: 20, elevation: 10 }, title: { fontSize: 32, fontWeight: '900', color: '#111827', marginBottom: 30, textAlign: 'center' }, input: { backgroundColor: '#f3f4f6', padding: 15, borderRadius: 12, fontSize: 16, marginBottom: 15, color: '#111827' }, btn: { backgroundColor: '#cb202d', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10 }, btnText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' }, linkBtn: { marginTop: 20, alignItems: 'center' }, linkText: { color: '#6b7280', fontSize: 14 }, linkHighlight: { color: '#cb202d', fontWeight: 'bold' }
});