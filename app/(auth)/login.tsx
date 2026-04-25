import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView, Image } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const handleLogin = () => {
    // Implement user login logic here
    console.log('User login with:', email, password);
    // On success, navigate to main tabs
    router.replace('/(tabs)');
  };

  // Theme colors
  const bgMain = isDark ? '#121C21' : '#F8FAFC';
  const bgCard = isDark ? '#1E2931' : '#FFFFFF';
  const textPrimary = isDark ? '#FFFFFF' : '#0F172A';
  const textSecondary = isDark ? '#9AABBA' : '#64748B';
  const textTertiary = isDark ? '#6B7A82' : '#94A3B8';
  const borderColor = isDark ? '#2A3A40' : '#E2E8F0';
  const driverBg = isDark ? '#1E2931' : '#F0F9FF';
  const driverBorder = isDark ? '#3E505B' : '#BAE6FD';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgMain }]}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.header}>
          <Image 
            source={require('../../assets/logo.jpeg')} 
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={[styles.title, { color: textPrimary }]}>PulseRescue</Text>
          <Text style={[styles.subtitle, { color: textSecondary }]}>Sign in to your account</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? '#9AABBA' : '#334155' }]}>Email Address</Text>
            <TextInput
              style={[styles.input, { backgroundColor: bgCard, borderColor: borderColor, color: textPrimary }]}
              placeholder="Enter your email"
              placeholderTextColor={textTertiary}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? '#9AABBA' : '#334155' }]}>Password</Text>
            <TextInput
              style={[styles.input, { backgroundColor: bgCard, borderColor: borderColor, color: textPrimary }]}
              placeholder="Enter your password"
              placeholderTextColor={textTertiary}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Sign In</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: textSecondary }]}>Don&apos;t have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text style={styles.footerLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.driverSection}>
          <TouchableOpacity 
            style={[styles.driverButton, { backgroundColor: driverBg, borderColor: driverBorder }]}
            onPress={() => router.push('/(auth)/driver-login')}
          >
            <Ionicons name="car-outline" size={20} color="#0EA5E9" />
            <Text style={styles.driverButtonText}>Driver Login</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#E11D48',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  footerText: {
    fontSize: 14,
  },
  footerLink: {
    color: '#E11D48',
    fontSize: 14,
    fontWeight: '600',
  },
  driverSection: {
    marginTop: 48,
    alignItems: 'center',
  },
  driverButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 100,
    borderWidth: 1,
  },
  driverButtonText: {
    color: '#0EA5E9',
    fontSize: 14,
    fontWeight: '600',
  },
});
