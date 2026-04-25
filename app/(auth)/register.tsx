import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Image } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const handleRegister = () => {
    // Implement user registration logic here
    console.log('User register with:', { name, email, phone, password });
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

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgMain }]}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity 
            style={[styles.backButton, { backgroundColor: bgCard, borderColor: borderColor }]} 
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={textPrimary} />
          </TouchableOpacity>

          <View style={styles.header}>
            <Image 
              source={require('../../assets/logo.jpeg')} 
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={[styles.title, { color: textPrimary }]}>Create Account</Text>
            <Text style={[styles.subtitle, { color: textSecondary }]}>Join PulseRescue to get help fast.</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: isDark ? '#9AABBA' : '#334155' }]}>Full Name</Text>
              <TextInput
                style={[styles.input, { backgroundColor: bgCard, borderColor: borderColor, color: textPrimary }]}
                placeholder="John Doe"
                placeholderTextColor={textTertiary}
                value={name}
                onChangeText={setName}
              />
            </View>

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
              <Text style={[styles.label, { color: isDark ? '#9AABBA' : '#334155' }]}>Phone Number</Text>
              <TextInput
                style={[styles.input, { backgroundColor: bgCard, borderColor: borderColor, color: textPrimary }]}
                placeholder="+1 (555) 000-0000"
                placeholderTextColor={textTertiary}
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: isDark ? '#9AABBA' : '#334155' }]}>Password</Text>
              <TextInput
                style={[styles.input, { backgroundColor: bgCard, borderColor: borderColor, color: textPrimary }]}
                placeholder="Create a password"
                placeholderTextColor={textTertiary}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
              <Text style={styles.registerButtonText}>Sign Up</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={[styles.footerText, { color: textSecondary }]}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Text style={styles.footerLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
  },
  scrollContent: {
    padding: 24,
    flexGrow: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 16,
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
  registerButton: {
    backgroundColor: '#E11D48',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  registerButtonText: {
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
});
