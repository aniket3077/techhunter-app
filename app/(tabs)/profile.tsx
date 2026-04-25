import { useState } from 'react';
import { Appearance, Image, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View, Modal, TextInput, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const defaultProfile = {
  name: 'Sarah Jenkins',
  phone: '+1 (555) 019-8234',
  email: 'sarah.jenkins@email.com',
  bloodType: 'O+',
  weight: '62',
  age: '28',
  allergies: 'Penicillin, peanuts',
  conditions: 'Mild asthma',
  medications: 'Albuterol inhaler',
  isOrganDonor: true,
};

const resourceItems = [
  {
    icon: 'document-text-outline',
    title: 'Medical records',
    subtitle: 'Vitals, reports, and synced documents',
  },
  {
    icon: 'shield-checkmark-outline',
    title: 'Insurance coverage',
    subtitle: 'Policy details for faster admission',
  },
  {
    icon: 'people-outline',
    title: 'Emergency contacts',
    subtitle: '3 people will receive live SOS updates',
  },
  {
    icon: 'settings-outline',
    title: 'App settings',
    subtitle: 'Permissions, alerts, and privacy controls',
  },
];

export default function ProfileScreen() {
  const [offlineMode, setOfflineMode] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState(defaultProfile);
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const [editForm, setEditForm] = useState(defaultProfile);

  const profileStats = [
    { label: 'Blood', value: profileData.bloodType, tone: 'danger' as const },
    { label: 'Weight', value: `${profileData.weight} kg`, tone: 'default' as const },
    { label: 'Age', value: profileData.age, tone: 'default' as const },
  ];

  const medicalItems = [
    { label: 'Allergies', value: profileData.allergies },
    { label: 'Conditions', value: profileData.conditions },
    { label: 'Medications', value: profileData.medications },
    { label: 'Organ donor', value: profileData.isOrganDonor ? 'Yes' : 'No' },
  ];

  const handleSignOut = () => {
    router.replace('/(auth)/login');
  };

  const toggleTheme = (value: boolean) => {
    Appearance.setColorScheme(value ? 'dark' : 'light');
  };
  
  const handleEditProfile = () => {
    setEditForm(profileData);
    setEditModalVisible(true);
  };
  
  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      
      // TODO: Connect to backend API to save profile
      console.log('Saving profile:', editForm);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      setProfileData(editForm);
      setEditModalVisible(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch {
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const bgMain = isDark ? '#0B1418' : '#F6F9FC';
  const bgCard = isDark ? '#172128' : '#FFFFFF';
  const bgMuted = isDark ? '#10191F' : '#EEF3F7';
  const textPrimary = isDark ? '#FFFFFF' : '#10212B';
  const textSecondary = isDark ? '#9AAAB7' : '#64748B';
  const borderSoft = isDark ? 'rgba(154, 171, 186, 0.12)' : 'rgba(15, 23, 42, 0.08)';
  const shadowColor = isDark ? '#000000' : '#0F172A';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.headerEyebrow, { color: textSecondary }]}>Emergency Profile</Text>
            <Text style={[styles.headerTitle, { color: textPrimary }]}>Profile</Text>
          </View>
          <View style={styles.headerActions}>
            <View style={[styles.headerBadge, { backgroundColor: isDark ? '#11363A' : '#E1F3F2' }]}>
              <MaterialCommunityIcons name="shield-check-outline" size={16} color="#00676E" />
              <Text style={styles.headerBadgeText}>Protected</Text>
            </View>
            <TouchableOpacity 
              style={[styles.editButton, { backgroundColor: isDark ? '#1E2931' : '#F1F5F9' }]} 
              onPress={handleEditProfile}
            >
              <Ionicons name="create-outline" size={18} color={isDark ? '#FFFFFF' : '#475569'} />
              <Text style={[styles.editButtonText, { color: isDark ? '#FFFFFF' : '#475569' }]}>Edit profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: bgCard,
              borderColor: borderSoft,
              shadowColor,
            },
          ]}
        >
          <View style={[styles.heroOrb, styles.heroOrbPrimary, { backgroundColor: isDark ? 'rgba(217,54,62,0.16)' : 'rgba(217,54,62,0.12)' }]} />
          <View style={[styles.heroOrb, styles.heroOrbSecondary, { backgroundColor: isDark ? 'rgba(0,103,110,0.16)' : 'rgba(0,103,110,0.12)' }]} />

          <View style={styles.heroTop}>
            <View style={styles.avatarWrapper}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?img=9' }} style={styles.avatarLarge} />
              <View style={styles.activeDot} />
            </View>

            <View style={styles.heroIdentity}>
              <Text style={[styles.profileName, { color: textPrimary }]}>{profileData.name}</Text>
              <Text style={[styles.profilePhone, { color: textSecondary }]}>{profileData.phone}</Text>
              <View style={[styles.verifiedPill, { backgroundColor: isDark ? '#11363A' : '#EAF6F7' }]}>
                <Ionicons name="shield-checkmark" size={14} color="#00676E" />
                <Text style={styles.verifiedPillText}>Verified patient identity</Text>
              </View>
            </View>
          </View>

          <View style={styles.statusRow}>
            <View style={[styles.statusCard, { backgroundColor: bgMuted, borderColor: borderSoft }]}>
              <Text style={[styles.statusValue, { color: textPrimary }]}>3</Text>
              <Text style={[styles.statusLabel, { color: textSecondary }]}>Emergency contacts</Text>
            </View>
            <View style={[styles.statusCard, { backgroundColor: bgMuted, borderColor: borderSoft }]}>
              <Text style={[styles.statusValue, { color: textPrimary }]}>ON</Text>
              <Text style={[styles.statusLabel, { color: textSecondary }]}>Offline SOS</Text>
            </View>
            <View style={[styles.statusCard, { backgroundColor: bgMuted, borderColor: borderSoft }]}>
              <Text style={[styles.statusValue, { color: textPrimary }]}>4.8</Text>
              <Text style={[styles.statusLabel, { color: textSecondary }]}>Care score</Text>
            </View>
          </View>

          <View style={styles.statRow}>
            {profileStats.map((item) => (
              <View key={item.label} style={[styles.statPill, { backgroundColor: bgMuted, borderColor: borderSoft }]}>
                <Text style={[styles.statLabel, { color: textSecondary }]}>{item.label}</Text>
                <Text
                  style={[
                    styles.statValue,
                    {
                      color: item.tone === 'danger' ? '#D9363E' : textPrimary,
                    },
                  ]}
                >
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.sectionCard, { backgroundColor: bgCard, borderColor: borderSoft, shadowColor }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: textPrimary }]}>Emergency Medical ID</Text>
            <View style={[styles.sectionBadge, { backgroundColor: isDark ? '#28181A' : '#FCE7E7' }]}>
              <Text style={styles.sectionBadgeText}>High priority</Text>
            </View>
          </View>

          <View style={styles.medicalGrid}>
            {medicalItems.map((item) => (
              <View key={item.label} style={[styles.medicalItem, { backgroundColor: bgMuted, borderColor: borderSoft }]}>
                <Text style={[styles.medicalLabel, { color: textSecondary }]}>{item.label}</Text>
                <Text
                  style={[
                    styles.medicalValue,
                    { color: item.value === 'Yes' ? '#D9363E' : textPrimary },
                  ]}
                >
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.sectionCard, { backgroundColor: bgCard, borderColor: borderSoft, shadowColor }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Preferences</Text>

          <View style={[styles.preferenceRow, { borderBottomColor: borderSoft }]}>
            <View style={styles.preferenceLeft}>
              <View style={[styles.preferenceIcon, { backgroundColor: isDark ? '#2A3138' : '#10191F' }]}>
                <Ionicons name={isDark ? 'sunny' : 'moon'} size={18} color="#FFFFFF" />
              </View>
              <View>
                <Text style={[styles.preferenceTitle, { color: textPrimary }]}>
                  {isDark ? 'Light theme' : 'Dark theme'}
                </Text>
                <Text style={[styles.preferenceSubtitle, { color: textSecondary }]}>
                  Match the app look to your environment
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: '#D7DFE8', true: 'rgba(217, 54, 62, 0.45)' }}
              thumbColor={isDark ? '#D9363E' : '#FFFFFF'}
              onValueChange={toggleTheme}
              value={isDark}
            />
          </View>

          <View style={styles.preferenceRow}>
            <View style={styles.preferenceLeft}>
              <View style={[styles.preferenceIcon, { backgroundColor: isDark ? '#28181A' : '#FCE7E7' }]}>
                <MaterialCommunityIcons name="wifi-off" size={18} color="#D9363E" />
              </View>
              <View>
                <Text style={[styles.preferenceTitle, { color: textPrimary }]}>Offline SOS active</Text>
                <Text style={[styles.preferenceSubtitle, { color: textSecondary }]}>
                  Cache help tools and share your location faster
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: '#D7DFE8', true: 'rgba(217, 54, 62, 0.45)' }}
              thumbColor={offlineMode ? '#D9363E' : '#FFFFFF'}
              onValueChange={() => setOfflineMode((value) => !value)}
              value={offlineMode}
            />
          </View>
        </View>

        <View style={[styles.sectionCard, { backgroundColor: bgCard, borderColor: borderSoft, shadowColor }]}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Profile Resources</Text>
          <View style={styles.resourceList}>
            {resourceItems.map((item, index) => (
              <View
                key={item.title}
                style={[
                  styles.resourceItem,
                  { borderBottomColor: borderSoft },
                  index === resourceItems.length - 1 && styles.resourceItemLast,
                ]}
              >
                <View style={[styles.resourceIcon, { backgroundColor: isDark ? '#102F33' : '#EAF6F7' }]}>
                  <Ionicons name={item.icon as never} size={18} color="#00676E" />
                </View>
                <View style={styles.resourceContent}>
                  <Text style={[styles.resourceTitle, { color: textPrimary }]}>{item.title}</Text>
                  <Text style={[styles.resourceSubtitle, { color: textSecondary }]}>{item.subtitle}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: bgCard, borderColor: borderSoft, shadowColor }]}
          activeOpacity={0.88}
          onPress={handleSignOut}
        >
          <Ionicons name="log-out-outline" size={20} color="#D9363E" />
          <Text style={styles.logoutText}>Sign out securely</Text>
        </TouchableOpacity>
      </ScrollView>

        {/* Edit Profile Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={editModalVisible}
          onRequestClose={() => setEditModalVisible(false)}
        >
          <View style={[styles.modalOverlay, { backgroundColor: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,0.5)' }]}>
            <View style={[styles.modalContent, { backgroundColor: bgCard }]}>
              <View style={styles.modalHeader}>
                <Text style={[styles.modalTitle, { color: textPrimary }]}>Edit Profile</Text>
                <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                  <Ionicons name="close" size={24} color={textSecondary} />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
                {/* Personal Information */}
                <View style={styles.formSection}>
                  <Text style={[styles.sectionLabel, { color: textPrimary }]}>Personal Information</Text>
                  
                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: textSecondary }]}>Full Name</Text>
                    <TextInput
                      style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                      value={editForm.name}
                      onChangeText={(text) => setEditForm({...editForm, name: text})}
                      placeholder="Enter your full name"
                      placeholderTextColor={textSecondary}
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: textSecondary }]}>Phone Number</Text>
                    <TextInput
                      style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                      value={editForm.phone}
                      onChangeText={(text) => setEditForm({...editForm, phone: text})}
                      placeholder="Enter your phone number"
                      placeholderTextColor={textSecondary}
                      keyboardType="phone-pad"
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: textSecondary }]}>Email</Text>
                    <TextInput
                      style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                      value={editForm.email}
                      onChangeText={(text) => setEditForm({...editForm, email: text})}
                      placeholder="Enter your email"
                      placeholderTextColor={textSecondary}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                </View>

                {/* Medical Information */}
                <View style={styles.formSection}>
                  <Text style={[styles.sectionLabel, { color: textPrimary }]}>Medical Information</Text>
                  
                  <View style={styles.inputRow}>
                    <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                      <Text style={[styles.inputLabel, { color: textSecondary }]}>Blood Type</Text>
                      <TextInput
                        style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                        value={editForm.bloodType}
                        onChangeText={(text) => setEditForm({...editForm, bloodType: text})}
                        placeholder="O+"
                        placeholderTextColor={textSecondary}
                        maxLength={3}
                      />
                    </View>

                    <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                      <Text style={[styles.inputLabel, { color: textSecondary }]}>Age</Text>
                      <TextInput
                        style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                        value={editForm.age}
                        onChangeText={(text) => setEditForm({...editForm, age: text})}
                        placeholder="28"
                        placeholderTextColor={textSecondary}
                        keyboardType="numeric"
                        maxLength={3}
                      />
                    </View>
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: textSecondary }]}>Weight (kg)</Text>
                    <TextInput
                      style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                      value={editForm.weight}
                      onChangeText={(text) => setEditForm({...editForm, weight: text})}
                      placeholder="62"
                      placeholderTextColor={textSecondary}
                      keyboardType="numeric"
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: textSecondary }]}>Allergies</Text>
                    <TextInput
                      style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                      value={editForm.allergies}
                      onChangeText={(text) => setEditForm({...editForm, allergies: text})}
                      placeholder="List any allergies"
                      placeholderTextColor={textSecondary}
                      multiline
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: textSecondary }]}>Medical Conditions</Text>
                    <TextInput
                      style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                      value={editForm.conditions}
                      onChangeText={(text) => setEditForm({...editForm, conditions: text})}
                      placeholder="List any medical conditions"
                      placeholderTextColor={textSecondary}
                      multiline
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={[styles.inputLabel, { color: textSecondary }]}>Medications</Text>
                    <TextInput
                      style={[styles.textInput, { backgroundColor: bgMuted, color: textPrimary, borderColor: borderSoft }]}
                      value={editForm.medications}
                      onChangeText={(text) => setEditForm({...editForm, medications: text})}
                      placeholder="List current medications"
                      placeholderTextColor={textSecondary}
                      multiline
                    />
                  </View>
                </View>

                {/* Organ Donor */}
                <View style={[styles.inputGroup, styles.switchGroup]}>
                  <View style={styles.switchLabelContainer}>
                    <Text style={[styles.inputLabel, { color: textPrimary, marginBottom: 0 }]}>Organ Donor</Text>
                    <Text style={[styles.switchSubtext, { color: textSecondary }]}>Register as an organ donor</Text>
                  </View>
                  <Switch
                    value={editForm.isOrganDonor}
                    onValueChange={(value) => setEditForm({...editForm, isOrganDonor: value})}
                    trackColor={{ false: '#E5E7EB', true: 'rgba(217, 54, 62, 0.3)' }}
                    thumbColor={editForm.isOrganDonor ? '#D9363E' : '#FFFFFF'}
                  />
                </View>
              </ScrollView>

              {/* Modal Actions */}
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton, { backgroundColor: bgMuted, borderColor: borderSoft }]}
                  onPress={() => setEditModalVisible(false)}
                >
                  <Text style={[styles.cancelButtonText, { color: textSecondary }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton, { backgroundColor: '#D9363E' }]}
                  onPress={handleSaveProfile}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Text style={styles.saveButtonText}>Save Changes</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 18,
  },
  headerEyebrow: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.1,
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  headerBadgeText: {
    color: '#00676E',
    fontSize: 12,
    fontWeight: '800',
  },
  heroCard: {
    borderRadius: 30,
    borderWidth: 1,
    padding: 22,
    overflow: 'hidden',
    marginBottom: 18,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 4,
  },
  heroOrb: {
    position: 'absolute',
    borderRadius: 999,
  },
  heroOrbPrimary: {
    width: 160,
    height: 160,
    top: -40,
    right: -30,
  },
  heroOrbSecondary: {
    width: 140,
    height: 140,
    bottom: -36,
    left: -26,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarLarge: {
    width: 84,
    height: 84,
    borderRadius: 24,
  },
  activeDot: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  heroIdentity: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
    marginBottom: 4,
  },
  profilePhone: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  verifiedPillText: {
    color: '#00676E',
    fontSize: 12,
    fontWeight: '800',
  },
  statusRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  statusCard: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  statusValue: {
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 4,
  },
  statusLabel: {
    fontSize: 12,
    lineHeight: 18,
  },
  statRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  statPill: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 17,
    fontWeight: '900',
  },
  sectionCard: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 20,
    marginBottom: 18,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
  },
  sectionBadge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  sectionBadgeText: {
    color: '#D9363E',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  medicalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  medicalItem: {
    width: '48%',
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
  },
  medicalLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  medicalValue: {
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 21,
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  preferenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 16,
  },
  preferenceIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  preferenceTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 3,
  },
  preferenceSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    maxWidth: 220,
  },
  resourceList: {
    marginTop: 6,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingVertical: 16,
  },
  resourceItemLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  resourceIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  resourceContent: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  resourceSubtitle: {
    fontSize: 13,
    lineHeight: 19,
  },
  logoutButton: {
    borderRadius: 24,
    borderWidth: 1,
    minHeight: 58,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
  },
  logoutText: {
    color: '#D9363E',
    fontSize: 15,
    fontWeight: '800',
  },
  // Header Actions
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  editButton: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    justifyContent: 'center',
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: '800',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    width: '100%',
    maxHeight: '90%',
    borderRadius: 24,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalScroll: {
    flex: 1,
    paddingHorizontal: 24,
  },
  formSection: {
    marginTop: 24,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#64748B',
  },
  textInput: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
  },
  switchGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  switchLabelContainer: {
    flex: 1,
  },
  switchSubtext: {
    fontSize: 12,
    marginTop: 4,
  },
  modalActions: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  modalButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    borderWidth: 1,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#D9363E',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
