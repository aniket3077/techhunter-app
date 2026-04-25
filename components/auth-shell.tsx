import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';

type AuthShellProps = {
  children: ReactNode;
  showBack?: boolean;
};

export function AuthShell({ children, showBack = false }: AuthShellProps) {
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: isDark ? '#081217' : '#F5F8FC' }]}>
      <View style={styles.backgroundLayer}>
        <View
          style={[
            styles.orb,
            styles.orbPrimary,
            { backgroundColor: isDark ? 'rgba(217, 54, 62, 0.18)' : 'rgba(217, 54, 62, 0.12)' },
          ]}
        />
        <View
          style={[
            styles.orb,
            styles.orbSecondary,
            { backgroundColor: isDark ? 'rgba(0, 130, 130, 0.18)' : 'rgba(0, 130, 130, 0.12)' },
          ]}
        />
        <View
          style={[
            styles.orb,
            styles.orbAccent,
            { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.6)' },
          ]}
        />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {showBack ? (
            <TouchableOpacity
              style={[
                styles.backButton,
                {
                  backgroundColor: isDark ? 'rgba(30, 41, 49, 0.88)' : 'rgba(255, 255, 255, 0.88)',
                  borderColor: isDark ? 'rgba(154, 171, 186, 0.18)' : 'rgba(15, 23, 42, 0.08)',
                },
              ]}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={20} color={isDark ? '#FFFFFF' : '#0F172A'} />
            </TouchableOpacity>
          ) : null}
          {children}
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
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  orb: {
    position: 'absolute',
    borderRadius: 999,
  },
  orbPrimary: {
    width: 240,
    height: 240,
    top: -70,
    right: -40,
  },
  orbSecondary: {
    width: 220,
    height: 220,
    bottom: 110,
    left: -90,
  },
  orbAccent: {
    width: 150,
    height: 150,
    top: '42%',
    right: 18,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 24,
    borderWidth: 1,
  },
});
