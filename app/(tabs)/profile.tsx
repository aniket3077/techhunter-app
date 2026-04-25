import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image, Switch, Appearance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ProfileScreen() {
  const [offlineMode, setOfflineMode] = useState(true);
  const router = useRouter();
  
  // Use the hook to listen to actual system/app theme variations actively!
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const handleSignOut = () => {
    // TODO: Clear authentication tokens/storage here
    router.replace('/(auth)/login');
  };

  const toggleTheme = (val: boolean) => {
    Appearance.setColorScheme(val ? 'dark' : 'light');
  };

  // Dynamic Theme Colors
  const bgMain = isDark ? '#121C21' : '#F7F9FC';
  const bgCard = isDark ? '#1E2931' : '#FFF';
  const textPrimary = isDark ? '#FFFFFF' : '#2A3A40';
  const textSecondary = isDark ? '#9AABBA' : '#6B7A82';
  const borderSoft = isDark ? '#2A3A40' : '#F0F4F8';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: textPrimary }]}>My Profile</Text>
        <TouchableOpacity style={[styles.editButton, isDark && { backgroundColor: '#004C53' }]}>
          <Text style={[styles.editButtonText, isDark && { color: '#FFF' }]}>Edit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Primary Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: bgCard }]}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarWrapper}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?img=9' }} style={[styles.avatarLarge, { borderColor: bgMain }]} />
              <View style={styles.activeDot} />
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: textPrimary }]}>Sarah Jenkins</Text>
              <Text style={[styles.profilePhone, { color: textSecondary }]}>+1 (555) 019-8234</Text>
              <View style={[styles.verifiedBadge, isDark && { backgroundColor: '#004C53' }]}>
                <Ionicons name="shield-checkmark" size={14} color={isDark ? '#FFF' : '#00676E'} />
                <Text style={[styles.verifiedText, isDark && { color: '#FFF' }]}>Verified Patient Identity</Text>
              </View>
            </View>
          </View>
          
          <View style={[styles.vitalsRow, { backgroundColor: bgMain }]}>
            <View style={styles.vitalBox}>
              <Text style={[styles.vitalLabel, { color: textSecondary }]}>BLOOD</Text>
              <Text style={styles.vitalValueRed}>O+</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: borderSoft }]} />
            <View style={styles.vitalBox}>
              <Text style={[styles.vitalLabel, { color: textSecondary }]}>WEIGHT</Text>
              <Text style={[styles.vitalValue, { color: textPrimary }]}>62 kg</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: borderSoft }]} />
            <View style={styles.vitalBox}>
              <Text style={[styles.vitalLabel, { color: textSecondary }]}>AGE</Text>
              <Text style={[styles.vitalValue, { color: textPrimary }]}>28</Text>
            </View>
          </View>
        </View>

        {/* Emergency Medical ID Card */}
        <View style={[styles.medicalIdCard, { backgroundColor: bgCard, borderColor: isDark ? 'rgba(217, 54, 62, 0.3)' : 'rgba(217, 54, 62, 0.15)' }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <FontAwesome5 name="star-of-life" size={20} color="#D9363E" />
              <Text style={[styles.cardTitle, { color: textPrimary }]}>Emergency Medical ID</Text>
            </View>
          </View>
          
          <View style={styles.medicalGrid}>
            <View style={styles.medicalGridItem}>
              <Text style={[styles.medicalLabel, { color: textSecondary }]}>Allergies</Text>
              <Text style={[styles.medicalValue, { color: textPrimary }]}>Penicillin, Peanuts</Text>
            </View>
            <View style={styles.medicalGridItem}>
              <Text style={[styles.medicalLabel, { color: textSecondary }]}>Conditions</Text>
              <Text style={[styles.medicalValue, { color: textPrimary }]}>Mild Asthma</Text>
            </View>
          </View>
          
          <View style={styles.medicalGrid}>
            <View style={styles.medicalGridItem}>
              <Text style={[styles.medicalLabel, { color: textSecondary }]}>Medications</Text>
              <Text style={[styles.medicalValue, { color: textPrimary }]}>Albuterol Inhaler</Text>
            </View>
            <View style={styles.medicalGridItem}>
              <Text style={[styles.medicalLabel, { color: textSecondary }]}>Organ Donor</Text>
              <Text style={styles.medicalValueRed}>Yes</Text>
            </View>
          </View>
        </View>

        {/* Theme Toggle */}
        <View style={[styles.settingsToggleCard, { backgroundColor: bgCard }]}>
          <View style={styles.settingsToggleLeft}>
            <View style={[styles.iconBoxRed, { backgroundColor: isDark ? '#3E505B' : '#2A3A40' }]}>
              <Ionicons name={isDark ? "sunny" : "moon"} size={20} color="#FFF" />
            </View>
            <View>
              <Text style={[styles.menuItemText, { color: textPrimary }]}>{isDark ? 'Light Theme' : 'Dark Theme'}</Text>
              <Text style={[styles.menuItemSubtext, { color: textSecondary }]}>Switch application appearance</Text>
            </View>
          </View>
          <Switch 
            trackColor={{ false: '#E0E6ED', true: 'rgba(217, 54, 62, 0.5)' }}
            thumbColor={isDark ? '#D9363E' : '#FFF'}
            onValueChange={toggleTheme}
            value={isDark}
          />
        </View>

        {/* Settings Toggle */}
        <View style={[styles.settingsToggleCard, { backgroundColor: bgCard }]}>
          <View style={styles.settingsToggleLeft}>
            <View style={[styles.iconBoxRed, isDark && { backgroundColor: 'rgba(217, 54, 62, 0.2)' }]}>
              <MaterialCommunityIcons name="wifi-off" size={22} color="#D9363E" />
            </View>
            <View>
              <Text style={[styles.menuItemText, { color: textPrimary }]}>Offline SOS Active</Text>
              <Text style={[styles.menuItemSubtext, { color: textSecondary }]}>Caching emergency map data</Text>
            </View>
          </View>
          <Switch 
            trackColor={{ false: '#E0E6ED', true: 'rgba(217, 54, 62, 0.5)' }}
            thumbColor={offlineMode ? '#D9363E' : '#FFF'}
            onValueChange={() => setOfflineMode(!offlineMode)}
            value={offlineMode}
          />
        </View>

        {/* Menu Options */}
        <View style={[styles.menuContainer, { backgroundColor: bgCard }]}>
          <TouchableOpacity style={[styles.menuItem, { borderBottomColor: borderSoft }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconBoxTeal, isDark && { backgroundColor: '#004C53' }]}>
                <Ionicons name="document-text" size={20} color={isDark ? '#FFF' : '#00676E'} />
              </View>
              <Text style={[styles.menuItemText, { color: textPrimary }]}>Medical Records</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { borderBottomColor: borderSoft }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconBoxTeal, isDark && { backgroundColor: '#004C53' }]}>
                <MaterialCommunityIcons name="shield-account" size={22} color={isDark ? '#FFF' : '#00676E'} />
              </View>
              <Text style={[styles.menuItemText, { color: textPrimary }]}>Health Insurance</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { borderBottomColor: borderSoft }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconBoxTeal, isDark && { backgroundColor: '#004C53' }]}>
                <Ionicons name="people" size={20} color={isDark ? '#FFF' : '#00676E'} />
              </View>
              <Text style={[styles.menuItemText, { color: textPrimary }]}>Emergency Contacts</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={textSecondary} />
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconBoxLight, isDark && { backgroundColor: '#2A3A40' }]}>
                <Ionicons name="settings" size={20} color={isDark ? '#FFF' : '#6B7A82'} />
              </View>
              <Text style={[styles.menuItemText, { color: textPrimary }]}>App Settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: bgCard, borderColor: isDark ? '#D9363E' : '#FCE7E7' }]}
          onPress={handleSignOut}
        >
          <Ionicons name="log-out-outline" size={22} color="#D9363E" style={{ marginRight: 8 }} />
          <Text style={styles.logoutText}>Sign Out Securely</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
  },
  editButton: {
    backgroundColor: '#EBF4F5',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editButtonText: {
    color: '#00676E',
    fontWeight: 'bold',
    fontSize: 14,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  profileCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarLarge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
  },
  activeDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#34C759',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  profileInfo: {
    marginLeft: 18,
    flex: 1,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profilePhone: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4F5',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    color: '#00676E',
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  vitalsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    padding: 16,
  },
  vitalBox: {
    flex: 1,
    alignItems: 'center',
  },
  vitalLabel: {
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: 1,
  },
  vitalValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  vitalValueRed: {
    fontSize: 18,
    fontWeight: '900',
    color: '#D9363E',
  },
  divider: {
    width: 1,
    height: 30,
  },
  medicalIdCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    shadowColor: '#D9363E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  medicalGrid: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  medicalGridItem: {
    flex: 1,
  },
  medicalLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  medicalValue: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  medicalValueRed: {
    fontSize: 15,
    color: '#D9363E',
    fontWeight: 'bold',
  },
  settingsToggleCard: {
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
  },
  settingsToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBoxRed: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FCE7E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuContainer: {
    borderRadius: 24,
    paddingHorizontal: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBoxTeal: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EBF4F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconBoxLight: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F0F4F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  menuItemSubtext: {
    fontSize: 12,
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    paddingVertical: 18,
    borderWidth: 1,
    marginBottom: 20,
  },
  logoutText: {
    color: '#D9363E',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
