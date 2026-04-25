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

export default function DriverLoginScreen() {
  const [driverId, setDriverId] = useState('');
  const [password, setPassword] = useState('');
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const handleLogin = () => {
    console.log('Driver login with:', driverId, password);
    router.replace('/(tabs)');
  };

  const bgCard = isDark ? 'rgba(16, 32, 41, 0.88)' : 'rgba(255, 255, 255, 0.95)';
  const borderColor = isDark ? 'rgba(154, 171, 186, 0.14)' : 'rgba(15, 23, 42, 0.08)';
  const textPrimary = isDark ? '#FFFFFF' : '#0F172A';
  const textSecondary = isDark ? '#9AABBA' : '#64748B';
  const inputBg = isDark ? '#13212B' : '#F8FAFC';
  const inputBorder = isDark ? '#2C3D46' : '#E2E8F0';
  const placeholder = isDark ? '#6B7A82' : '#94A3B8';

  return (
    <AuthShell showBack>
      <View style={styles.hero}>
        <View style={[styles.heroBadge, { backgroundColor: isDark ? '#10232B' : '#EFF8FF', borderColor }]}>
          <Image source={require('../../assets/logo.jpeg')} style={styles.logo} resizeMode="cover" />
          <View>
            <Text style={[styles.heroBadgeLabel, { color: textSecondary }]}>Responder access</Text>
            <Text style={[styles.heroBadgeTitle, { color: textPrimary }]}>Fleet & dispatch portal</Text>
          </View>
        </View>

        <Text style={[styles.heroTitle, { color: textPrimary }]}>Built for crews already in motion.</Text>
        <Text style={[styles.heroSubtitle, { color: textSecondary }]}>
          Sign in to view assignments, update ambulance status, and stay synced with hospital dispatch.
        </Text>

        <View style={styles.infoRow}>
          <View style={[styles.infoChip, { backgroundColor: isDark ? '#13212B' : '#FFFFFF', borderColor }]}>
            <Ionicons name="radio-outline" size={16} color="#0EA5E9" />
            <Text style={[styles.infoChipText, { color: textPrimary }]}>Live unit updates</Text>
          </View>
          <View style={[styles.infoChip, { backgroundColor: isDark ? '#13212B' : '#FFFFFF', borderColor }]}>
            <MaterialCommunityIcons name="map-marker-path" size={16} color="#00676E" />
            <Text style={[styles.infoChipText, { color: textPrimary }]}>Route ready</Text>
          </View>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: bgCard, borderColor }]}>
        <Text style={[styles.cardTitle, { color: textPrimary }]}>Driver Portal</Text>
        <Text style={[styles.cardSubtitle, { color: textSecondary }]}>
          Driver accounts are usually issued by hospital administrators, but demo sign-in is open for this build.
        </Text>

        <View style={styles.form}>
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: textSecondary }]}>Driver ID or email</Text>
            <View style={[styles.inputShell, { backgroundColor: inputBg, borderColor: inputBorder }]}>
              <Ionicons name="id-card-outline" size={18} color={textSecondary} />
              <TextInput
                style={[styles.input, { color: textPrimary }]}
                placeholder="AMB-204 or driver@hospital.com"
                placeholderTextColor={placeholder}
                autoCapitalize="none"
                autoCorrect={false}
                value={driverId}
                onChangeText={setDriverId}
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
            <Text style={styles.primaryButtonText}>Enter Driver Workspace</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={[styles.infoCard, { backgroundColor: isDark ? '#0F2630' : '#F0F9FF', borderColor }]}>
            <Ionicons name="information-circle-outline" size={20} color="#0EA5E9" />
            <Text style={[styles.infoCardText, { color: textSecondary }]}>
              Dispatch coordinators can onboard new drivers and assign ambulances from the hospital dashboard.
            </Text>
          </View>
        </View>
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginBottom: 24,
  },
  heroBadge: {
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
  heroBadgeLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  heroBadgeTitle: {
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
    maxWidth: '90%',
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 23,
    maxWidth: '92%',
  },
  infoRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  infoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  infoChipText: {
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
    backgroundColor: '#0EA5E9',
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
  infoCard: {
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginTop: 4,
  },
  infoCardText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
  },
});
