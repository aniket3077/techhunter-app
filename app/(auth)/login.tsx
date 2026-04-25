import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { AuthShell } from '@/components/auth-shell';
import { Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const handleLogin = () => {
    console.log('User login with:', email, password);
    router.replace('/(tabs)');
  };

  const bgCard = isDark ? 'rgba(18, 28, 33, 0.82)' : 'rgba(255, 255, 255, 0.92)';
  const borderColor = isDark ? 'rgba(154, 171, 186, 0.14)' : 'rgba(15, 23, 42, 0.08)';
  const textPrimary = isDark ? '#FFFFFF' : '#0F172A';
  const textSecondary = isDark ? '#9AABBA' : '#64748B';
  const inputBg = isDark ? '#152129' : '#F8FAFC';
  const inputBorder = isDark ? '#2A3A40' : '#E2E8F0';
  const placeholder = isDark ? '#6B7A82' : '#94A3B8';

  return (
    <AuthShell>
      <View style={styles.hero}>
        <View style={[styles.brandBadge, { backgroundColor: isDark ? '#16242B' : '#FFFFFF', borderColor }]}>
          <Image source={require('../../assets/logo.jpeg')} style={styles.logo} resizeMode="cover" />
          <View>
            <Text style={[styles.brandLabel, { color: textSecondary }]}>PulseRescue</Text>
            <Text style={[styles.brandSubtext, { color: textPrimary }]}>Emergency response network</Text>
          </View>
        </View>

        <Text style={[styles.heroEyebrow, { color: '#D9363E' }]}>Citizen Access</Text>
        <Text style={[styles.heroTitle, { color: textPrimary }]}>Ready when every second counts.</Text>
        <Text style={[styles.heroSubtitle, { color: textSecondary }]}>
          Sign in to launch SOS, follow ambulance movement, and keep your emergency profile one tap away.
        </Text>

        <View style={styles.featureRow}>
          <View style={[styles.featureChip, { backgroundColor: isDark ? '#152129' : '#FFFFFF', borderColor }]}>
            <MaterialCommunityIcons name="shield-check-outline" size={16} color="#00676E" />
            <Text style={[styles.featureChipText, { color: textPrimary }]}>24/7 dispatch</Text>
          </View>
          <View style={[styles.featureChip, { backgroundColor: isDark ? '#152129' : '#FFFFFF', borderColor }]}>
            <Ionicons name="navigate-circle-outline" size={16} color="#D9363E" />
            <Text style={[styles.featureChipText, { color: textPrimary }]}>Live GPS</Text>
          </View>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: bgCard, borderColor }]}>
        <View style={styles.cardHeader}>
          <Text style={[styles.cardTitle, { color: textPrimary }]}>Sign In</Text>
          <Text style={[styles.cardSubtitle, { color: textSecondary }]}>
            Demo mode is enabled, so any credentials will take you into the app.
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: textSecondary }]}>Email address</Text>
            <View style={[styles.inputShell, { backgroundColor: inputBg, borderColor: inputBorder }]}>
              <Ionicons name="mail-outline" size={18} color={textSecondary} />
              <TextInput
                style={[styles.input, { color: textPrimary }]}
                placeholder="name@example.com"
                placeholderTextColor={placeholder}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: textSecondary }]}>Password</Text>
            <View style={[styles.inputShell, { backgroundColor: inputBg, borderColor: inputBorder }]}>
              <Ionicons name="lock-closed-outline" size={18} color={textSecondary} />
              <TextInput
                style={[styles.input, { color: textPrimary }]}
                placeholder="Enter your password"
                placeholderTextColor={placeholder}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.primaryButton} activeOpacity={0.9} onPress={handleLogin}>
            <Text style={styles.primaryButtonText}>Open Command Center</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: textSecondary }]}>New to PulseRescue?</Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text style={styles.footerLink}>Create an account</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.secondaryCard, { backgroundColor: isDark ? '#102029' : '#EFF8FF', borderColor }]}
        activeOpacity={0.88}
        onPress={() => router.push('/(auth)/driver-login')}
      >
        <View style={[styles.secondaryIcon, { backgroundColor: isDark ? '#0EA5E9' : '#D9F1FF' }]}>
          <Ionicons name="car-sport-outline" size={20} color={isDark ? '#081217' : '#0369A1'} />
        </View>
        <View style={styles.secondaryContent}>
          <Text style={[styles.secondaryTitle, { color: textPrimary }]}>Driver or hospital responder?</Text>
          <Text style={[styles.secondarySubtitle, { color: textSecondary }]}>
            Use the dedicated portal for fleet updates and dispatch actions.
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={textSecondary} />
      </TouchableOpacity>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: 18,
    marginBottom: 24,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    alignSelf: 'flex-start',
    borderRadius: 28,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 26,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 16,
  },
  brandLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  brandSubtext: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '800',
  },
  heroEyebrow: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.6,
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 23,
    maxWidth: '92%',
  },
  featureRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  featureChipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  card: {
    borderRadius: 30,
    borderWidth: 1,
    padding: 22,
    marginBottom: 16,
  },
  cardHeader: {
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
  },
  cardSubtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
  },
  form: {
    gap: 16,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
  },
  inputShell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    minHeight: 58,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 16,
  },
  primaryButton: {
    backgroundColor: '#D9363E',
    borderRadius: 18,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    flexWrap: 'wrap',
  },
  footerText: {
    fontSize: 14,
  },
  footerLink: {
    color: '#D9363E',
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
    gap: 14,
    marginBottom: 8,
  },
  secondaryIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryContent: {
    flex: 1,
  },
  secondaryTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  secondarySubtitle: {
    fontSize: 13,
    lineHeight: 19,
  },
});
