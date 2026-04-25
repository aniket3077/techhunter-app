import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView, Image } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function DriverLoginScreen() {
  const [driverId, setDriverId] = useState('');
  const [password, setPassword] = useState('');
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const handleLogin = () => {
    // Implement driver login logic here
    console.log('Driver login with:', driverId, password);
    // On success, navigate to driver-specific tabs or main tabs with driver role
    router.replace('/(tabs)');
  };

  // Theme colors
  const bgMain = isDark ? '#121C21' : '#F8FAFC';
  const bgCard = isDark ? '#1E2931' : '#FFFFFF';
  const textPrimary = isDark ? '#FFFFFF' : '#0F172A';
  const textSecondary = isDark ? '#9AABBA' : '#64748B';
  const textTertiary = isDark ? '#6B7A82' : '#94A3B8';
  const borderColor = isDark ? '#2A3A40' : '#E2E8F0';
  const infoBg = isDark ? '#1E2931' : '#F0F9FF';
  const infoBorder = isDark ? '#3E505B' : '#BAE6FD';
  const infoText = isDark ? '#9AABBA' : '#0369A1';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgMain }]}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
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
          <Text style={[styles.title, { color: textPrimary }]}>Driver Portal</Text>
          <Text style={[styles.subtitle, { color: textSecondary }]}>Authorized personnel only</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: isDark ? '#9AABBA' : '#334155' }]}>Driver ID / Email</Text>
            <TextInput
              style={[styles.input, { backgroundColor: bgCard, borderColor: borderColor, color: textPrimary }]}
              placeholder="Enter your driver ID"
              placeholderTextColor={textTertiary}
              autoCapitalize="none"
              value={driverId}
              onChangeText={setDriverId}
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
            <Text style={styles.loginButtonText}>Sign In as Driver</Text>
          </TouchableOpacity>

          <View style={[styles.infoBox, { backgroundColor: infoBg, borderColor: infoBorder }]}>
            <Ionicons name="information-circle-outline" size={20} color="#0EA5E9" />
            <Text style={[styles.infoText, { color: infoText }]}>
              Driver accounts are created by hospital administrators. If you cannot log in, please contact dispatch.
            </Text>
          </View>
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
    padding: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 24,
    borderWidth: 1,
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
    backgroundColor: '#0EA5E9',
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
  infoBox: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 16,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
});
