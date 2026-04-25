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

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const handleRegister = () => {
    console.log('User register with:', { name, email, phone, password });
    router.replace('/(tabs)');
  };

  const bgCard = isDark ? 'rgba(18, 28, 33, 0.84)' : 'rgba(255, 255, 255, 0.94)';
  const borderColor = isDark ? 'rgba(154, 171, 186, 0.14)' : 'rgba(15, 23, 42, 0.08)';
  const textPrimary = isDark ? '#FFFFFF' : '#0F172A';
  const textSecondary = isDark ? '#9AABBA' : '#64748B';
  const inputBg = isDark ? '#152129' : '#F8FAFC';
  const inputBorder = isDark ? '#2A3A40' : '#E2E8F0';
  const placeholder = isDark ? '#6B7A82' : '#94A3B8';

  return (
    <AuthShell showBack>
      <View style={styles.hero}>
        <View style={[styles.brandBadge, { backgroundColor: isDark ? '#16242B' : '#FFFFFF', borderColor }]}>
          <Image source={require('../../assets/logo.jpeg')} style={styles.logo} resizeMode="cover" />
          <View>
            <Text style={[styles.brandLabel, { color: textSecondary }]}>Set up your safety profile</Text>
            <Text style={[styles.brandSubtext, { color: textPrimary }]}>Citizen onboarding</Text>
          </View>
        </View>

        <Text style={[styles.heroTitle, { color: textPrimary }]}>Create your rescue-ready account.</Text>
        <Text style={[styles.heroSubtitle, { color: textSecondary }]}>
          Add your essentials once so SOS, contact sharing, and emergency records are always ready when you need them.
        </Text>

        <View style={styles.bulletRow}>
          <View style={[styles.bulletChip, { backgroundColor: isDark ? '#152129' : '#FFFFFF', borderColor }]}>
            <MaterialCommunityIcons name="shield-account-outline" size={16} color="#D9363E" />
            <Text style={[styles.bulletText, { color: textPrimary }]}>Medical ID later</Text>
          </View>
          <View style={[styles.bulletChip, { backgroundColor: isDark ? '#152129' : '#FFFFFF', borderColor }]}>
            <Ionicons name="call-outline" size={16} color="#00676E" />
            <Text style={[styles.bulletText, { color: textPrimary }]}>Contact alerts</Text>
          </View>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: bgCard, borderColor }]}>
        <Text style={[styles.cardTitle, { color: textPrimary }]}>Create Account</Text>
        <Text style={[styles.cardSubtitle, { color: textSecondary }]}>
          This flow is demo-friendly right now, so you can use sample details and continue.
        </Text>

        <View style={styles.form}>
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: textSecondary }]}>Full name</Text>
            <View style={[styles.inputShell, { backgroundColor: inputBg, borderColor: inputBorder }]}>
              <Ionicons name="person-outline" size={18} color={textSecondary} />
              <TextInput
                style={[styles.input, { color: textPrimary }]}
                placeholder="Sarah Jenkins"
                placeholderTextColor={placeholder}
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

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
            <Text style={[styles.label, { color: textSecondary }]}>Phone number</Text>
            <View style={[styles.inputShell, { backgroundColor: inputBg, borderColor: inputBorder }]}>
              <Ionicons name="call-outline" size={18} color={textSecondary} />
              <TextInput
                style={[styles.input, { color: textPrimary }]}
                placeholder="+1 (555) 019-8234"
                placeholderTextColor={placeholder}
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: textSecondary }]}>Password</Text>
            <View style={[styles.inputShell, { backgroundColor: inputBg, borderColor: inputBorder }]}>
              <Ionicons name="lock-closed-outline" size={18} color={textSecondary} />
              <TextInput
                style={[styles.input, { color: textPrimary }]}
                placeholder="Create a password"
                placeholderTextColor={placeholder}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.primaryButton} activeOpacity={0.9} onPress={handleRegister}>
            <Text style={styles.primaryButtonText}>Create PulseRescue Account</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: textSecondary }]}>Already signed up?</Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text style={styles.footerLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginBottom: 22,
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
    marginBottom: 22,
  },
  logo: {
    width: 46,
    height: 46,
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
  heroTitle: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
    marginBottom: 12,
    maxWidth: '92%',
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 23,
    maxWidth: '92%',
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  bulletChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bulletText: {
    fontSize: 13,
    fontWeight: '700',
  },
  card: {
    borderRadius: 30,
    borderWidth: 1,
    padding: 22,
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
    marginBottom: 18,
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
});
