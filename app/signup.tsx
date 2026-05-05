import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ImageBackground, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // 🔥 Error messages save panna pudhu state!
  const [errors, setErrors] = useState({ name: '', mobile: '', email: '', password: '' });

  const router = useRouter();

  const handleSignup = async () => {
    let isValid = true;
    let newErrors = { name: '', mobile: '', email: '', password: '' };

    // Validations
    if (!name) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else if (!name.match(/^[A-Za-z\s]+$/)) {
      newErrors.name = 'Only alphabets are allowed';
      isValid = false;
    }

    if (!mobile) {
      newErrors.mobile = 'Mobile number is required';
      isValid = false;
    } else if (!mobile.match(/^[0-9]{10}$/)) {
      newErrors.mobile = 'Must be exactly 10 digits';
      isValid = false;
    }

    if (!email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!email.includes('@') || !email.includes('.')) {
      newErrors.email = 'Enter a valid email address';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6 || !password.match(/[!@#$%^&*(),.?":{}|<>]/)) {
      newErrors.password = 'Min 6 chars + 1 special character';
      isValid = false;
    }

    // Set all errors to state
    setErrors(newErrors);

    // Thappu irundha code ingaye ninnudum, mela pogadhu
    if (!isValid) return;

    try {
      const userData = { name, mobile, email: email.toLowerCase(), password };
      await AsyncStorage.setItem('user_' + email.toLowerCase(), JSON.stringify(userData));
      await AsyncStorage.setItem('activeUserEmail', email.toLowerCase());
      
      Alert.alert('Success!', 'Account created successfully.', [{ text: 'OK', onPress: () => router.replace('/') }]);
    } catch (error) {
      Alert.alert('Error', 'Something went wrong during sign up.');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000' }} style={styles.background}>
          <View style={styles.overlay}>
            <View style={styles.card}>
              <Text style={styles.title}>Create Account</Text>

              {/* Name Input */}
              <View style={styles.inputContainer}>
                <TextInput 
                  style={[styles.input, errors.name ? styles.inputError : null]} 
                  placeholder="Full Name" 
                  placeholderTextColor="#9ca3af" 
                  value={name} 
                  // Type pannumbodhe error gaali aagidum
                  onChangeText={(text) => { setName(text); setErrors({...errors, name: ''}); }} 
                />
                {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
              </View>

              {/* Mobile Input */}
              <View style={styles.inputContainer}>
                <TextInput 
                  style={[styles.input, errors.mobile ? styles.inputError : null]} 
                  placeholder="Mobile Number" 
                  placeholderTextColor="#9ca3af" 
                  value={mobile} 
                  onChangeText={(text) => { setMobile(text); setErrors({...errors, mobile: ''}); }} 
                  keyboardType="phone-pad" 
                  maxLength={10} 
                />
                {errors.mobile ? <Text style={styles.errorText}>{errors.mobile}</Text> : null}
              </View>

              {/* Email Input */}
              <View style={styles.inputContainer}>
                <TextInput 
                  style={[styles.input, errors.email ? styles.inputError : null]} 
                  placeholder="Email Address" 
                  placeholderTextColor="#9ca3af" 
                  value={email} 
                  onChangeText={(text) => { setEmail(text); setErrors({...errors, email: ''}); }} 
                  keyboardType="email-address" 
                  autoCapitalize="none" 
                />
                {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
              </View>

              {/* Password Input */}
              <View style={styles.inputContainer}>
                <TextInput 
                  style={[styles.input, errors.password ? styles.inputError : null]} 
                  placeholder="Password" 
                  placeholderTextColor="#9ca3af" 
                  value={password} 
                  onChangeText={(text) => { setPassword(text); setErrors({...errors, password: ''}); }} 
                  secureTextEntry 
                />
                {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
              </View>

              <TouchableOpacity style={styles.btn} onPress={handleSignup}><Text style={styles.btnText}>Sign Up</Text></TouchableOpacity>
              <TouchableOpacity style={styles.linkBtn} onPress={() => router.back()}><Text style={styles.linkText}>Already have an account? <Text style={styles.linkHighlight}>Login</Text></Text></TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }, 
  background: { flex: 1, justifyContent: 'center' }, 
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 }, 
  card: { width: '100%', backgroundColor: '#ffffff', padding: 30, borderRadius: 20, elevation: 10 }, 
  title: { fontSize: 28, fontWeight: '900', color: '#111827', marginBottom: 25, textAlign: 'center' }, 
  
  // 🔥 Pudhusa add panna error styles
  inputContainer: { marginBottom: 15 },
  input: { backgroundColor: '#f3f4f6', padding: 15, borderRadius: 12, fontSize: 16, color: '#111827', borderWidth: 1, borderColor: 'transparent' }, 
  inputError: { borderColor: '#ef4444', backgroundColor: '#fef2f2' }, // Box sivappu color la maaridum!
  errorText: { color: '#ef4444', fontSize: 12, marginTop: 4, marginLeft: 5 }, // Kela varra text
  
  btn: { backgroundColor: '#cb202d', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10 }, 
  btnText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' }, 
  linkBtn: { marginTop: 20, alignItems: 'center' }, 
  linkText: { color: '#6b7280', fontSize: 14 }, 
  linkHighlight: { color: '#cb202d', fontWeight: 'bold' }
});