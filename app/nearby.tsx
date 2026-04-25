import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const hospitalData = [
  {
    name: 'St. Jude Medical Center',
    distance: '1.2 km',
    eta: '8 min ETA',
    address: '122 Medical Plaza, Sector 4',
    specialty: 'Trauma center',
    status: 'Emergency care',
    beds: '14 available',
    doctors: '08 on duty',
    note: 'Fastest route available',
    image: 'https://images.unsplash.com/photo-1587351020295-dcb2f11ed7df?w=800&q=80',
    accent: 'safe' as const,
  },
  {
    name: 'City General Health',
    distance: '3.5 km',
    eta: '15 min ETA',
    address: 'Downtown Central, Block B',
    specialty: 'Cardiac care',
    status: 'Specialized',
    beds: '03 available',
    doctors: '12 on duty',
    note: 'Best for advanced cardiac monitoring',
    image: 'https://images.unsplash.com/photo-1519494026892-80ba3ee97022?w=800&q=80',
    accent: 'critical' as const,
  },
];

const summaryCards = [
  { label: 'Verified', value: '2', note: 'Hospitals online' },
  { label: 'Average ETA', value: '11m', note: 'Dynamic routing' },
  { label: 'ICU Beds', value: '17', note: 'Live availability' },
];

export default function NearbyScreen() {
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const bgMain = isDark ? '#0B1418' : '#F6F9FC';
  const bgCard = isDark ? '#172128' : '#FFFFFF';
  const bgMuted = isDark ? '#10191F' : '#EEF3F7';
  const textPrimary = isDark ? '#FFFFFF' : '#10212B';
  const textSecondary = isDark ? '#9AAAB7' : '#64748B';
  const borderSoft = isDark ? 'rgba(154, 171, 186, 0.12)' : 'rgba(15, 23, 42, 0.08)';
  const shadowColor = isDark ? '#000000' : '#0F172A';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={[styles.circleButton, { backgroundColor: bgCard, borderColor: borderSoft }]}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={textPrimary} />
          </TouchableOpacity>

          <View style={styles.headerTitleWrap}>
            <Text style={[styles.headerEyebrow, { color: textSecondary }]}>Care Discovery</Text>
            <Text style={[styles.headerTitle, { color: textPrimary }]}>Nearby Hospitals</Text>
          </View>

          <View style={[styles.avatarContainer, { backgroundColor: bgCard, borderColor: borderSoft }]}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=5' }} style={styles.avatar} />
          </View>
        </View>

        <View style={[styles.heroCard, { backgroundColor: bgCard, borderColor: borderSoft, shadowColor }]}>
          <View style={[styles.heroGlow, styles.heroGlowPrimary, { backgroundColor: isDark ? 'rgba(217,54,62,0.15)' : 'rgba(217,54,62,0.10)' }]} />
          <View style={[styles.heroGlow, styles.heroGlowSecondary, { backgroundColor: isDark ? 'rgba(0,103,110,0.15)' : 'rgba(0,103,110,0.10)' }]} />

          <Text style={[styles.heroEyebrow, { color: '#D9363E' }]}>Live care network</Text>
          <Text style={[styles.heroTitle, { color: textPrimary }]}>Find the fastest verified facility around you.</Text>
          <Text style={[styles.heroSubtitle, { color: textSecondary }]}>
            Search nearby hospitals, compare emergency readiness, and jump into dispatch support when timing matters most.
          </Text>

          <View style={[styles.searchShell, { backgroundColor: bgMuted, borderColor: borderSoft }]}>
            <Ionicons name="search-outline" size={18} color={textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: textPrimary }]}
              placeholder="Search hospitals, trauma care, ICU beds..."
              placeholderTextColor={textSecondary}
            />
          </View>

          <View style={styles.chipRow}>
            <View style={[styles.filterChip, { backgroundColor: isDark ? '#102F33' : '#EAF6F7' }]}>
              <Ionicons name="options-outline" size={16} color="#00676E" />
              <Text style={styles.filterChipText}>Filters</Text>
            </View>
            <View style={styles.activeChip}>
              <Ionicons name="navigate" size={16} color="#FFFFFF" />
              <Text style={styles.activeChipText}>Closest first</Text>
            </View>
            <TouchableOpacity
              style={[styles.filterChip, { backgroundColor: isDark ? '#2B1A1D' : '#FCE7E7' }]}
              onPress={() => router.push('/activity')}
            >
              <MaterialCommunityIcons name="phone-alert-outline" size={16} color="#D9363E" />
              <Text style={[styles.filterChipText, { color: '#D9363E' }]}>Quick SOS</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.summaryRow}>
          {summaryCards.map((item) => (
            <View
              key={item.label}
              style={[styles.summaryCard, { backgroundColor: bgCard, borderColor: borderSoft, shadowColor }]}
            >
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>{item.label}</Text>
              <Text style={[styles.summaryValue, { color: textPrimary }]}>{item.value}</Text>
              <Text style={[styles.summaryNote, { color: textSecondary }]}>{item.note}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.dispatchCard, { backgroundColor: '#D9363E', shadowColor: '#D9363E' }]}
          activeOpacity={0.9}
          onPress={() => router.push('/activity')}
        >
          <View>
            <Text style={styles.dispatchEyebrow}>Emergency Shortcut</Text>
            <Text style={styles.dispatchTitle}>Need help immediately?</Text>
            <Text style={styles.dispatchSubtitle}>Open the activity feed and send an SOS with your live location.</Text>
          </View>
          <Ionicons name="arrow-forward-circle" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Available Facilities</Text>
          <Text style={[styles.sectionMeta, { color: textSecondary }]}>Updated just now</Text>
        </View>

        {hospitalData.map((hospital) => {
          const isCritical = hospital.accent === 'critical';

          return (
            <View
              key={hospital.name}
              style={[styles.hospitalCard, { backgroundColor: bgCard, borderColor: borderSoft, shadowColor }]}
            >
              <View style={styles.cardImageContainer}>
                <Image source={{ uri: hospital.image }} style={styles.cardImage} />
                <View style={styles.imageOverlay} />

                <View style={styles.cardBadgeRow}>
                  <View style={[styles.tagLight, { backgroundColor: isDark ? '#102F33' : '#EAF6F7' }]}>
                    <Text style={styles.tagLightText}>{hospital.specialty}</Text>
                  </View>
                  <View style={[styles.tagAlert, { backgroundColor: isCritical ? '#FCE7E7' : '#EFFAF5' }]}>
                    <Text style={[styles.tagAlertText, { color: isCritical ? '#D9363E' : '#15803D' }]}>
                      {hospital.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.imageFooter}>
                  <Text style={styles.distanceText}>{hospital.distance}</Text>
                  <Text style={styles.etaText}>{hospital.eta}</Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <Text style={[styles.hospitalName, { color: textPrimary }]}>{hospital.name}</Text>

                <View style={styles.addressRow}>
                  <Ionicons name="location-outline" size={14} color={textSecondary} />
                  <Text style={[styles.addressText, { color: textSecondary }]}>{hospital.address}</Text>
                </View>

                <Text style={[styles.hospitalNote, { color: textSecondary }]}>{hospital.note}</Text>

                <View style={styles.statsRow}>
                  <View style={[styles.statCard, { backgroundColor: bgMuted, borderColor: borderSoft }]}>
                    <View style={[styles.statIconWrap, { backgroundColor: isDark ? '#11363A' : '#E1F3F2' }]}>
                      <Ionicons name="bed-outline" size={16} color="#00676E" />
                    </View>
                    <View>
                      <Text style={[styles.statLabel, { color: textSecondary }]}>ICU beds</Text>
                      <Text style={[styles.statValue, { color: isCritical ? '#D9363E' : textPrimary }]}>
                        {hospital.beds}
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.statCard, { backgroundColor: bgMuted, borderColor: borderSoft }]}>
                    <View style={[styles.statIconWrap, { backgroundColor: isDark ? '#11363A' : '#E1F3F2' }]}>
                      <MaterialCommunityIcons name="doctor" size={16} color="#00676E" />
                    </View>
                    <View>
                      <Text style={[styles.statLabel, { color: textSecondary }]}>Doctors</Text>
                      <Text style={[styles.statValue, { color: textPrimary }]}>{hospital.doctors}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.actionRow}>
                  <TouchableOpacity
                    style={[styles.primaryAction, { backgroundColor: '#00676E' }]}
                    activeOpacity={0.9}
                    onPress={() => router.push('/hospitals')}
                  >
                    <Text style={styles.primaryActionText}>Select hospital</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.secondaryAction, { borderColor: borderSoft, backgroundColor: bgMuted }]}
                    activeOpacity={0.9}
                    onPress={() => router.push('/hospitals')}
                  >
                    <Ionicons name="map-outline" size={16} color={textPrimary} />
                    <Text style={[styles.secondaryActionText, { color: textPrimary }]}>Route</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}

        <TouchableOpacity
          style={[styles.mapBannerContainer, { backgroundColor: bgCard, borderColor: borderSoft, shadowColor }]}
          activeOpacity={0.9}
          onPress={() => router.push('/hospitals')}
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1524661135-423528f80456?w=800&q=80' }}
            style={styles.mapBannerImage}
          />
          <View style={styles.mapBannerOverlay} />
          <View style={styles.mapBannerContent}>
            <Text style={styles.mapBannerEyebrow}>Map view</Text>
            <Text style={styles.mapBannerTitle}>Open the full tracking map</Text>
            <Text style={styles.mapBannerSubtitle}>Switch to the live ambulance tracking screen for route status and dispatch context.</Text>
          </View>
          <View style={styles.mapBannerButton}>
            <FontAwesome5 name="map" size={14} color="#10212B" />
            <Text style={styles.mapBannerButtonText}>Open map</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 44,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingBottom: 18,
  },
  circleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  headerTitleWrap: {
    flex: 1,
    marginLeft: 14,
  },
  headerEyebrow: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.1,
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
  },
  avatarContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: 'hidden',
    borderWidth: 1,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  heroCard: {
    borderWidth: 1,
    borderRadius: 30,
    padding: 22,
    overflow: 'hidden',
    marginBottom: 18,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 4,
  },
  heroGlow: {
    position: 'absolute',
    borderRadius: 999,
  },
  heroGlowPrimary: {
    width: 170,
    height: 170,
    top: -40,
    right: -36,
  },
  heroGlowSecondary: {
    width: 150,
    height: 150,
    bottom: -36,
    left: -26,
  },
  heroEyebrow: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 32,
    lineHeight: 39,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
    marginBottom: 12,
    maxWidth: '92%',
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 18,
  },
  searchShell: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    minHeight: 56,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    paddingVertical: 16,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 14,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  filterChipText: {
    color: '#00676E',
    fontSize: 13,
    fontWeight: '800',
  },
  activeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#00676E',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  activeChipText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  summaryCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 16,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 4,
  },
  summaryNote: {
    fontSize: 12,
    lineHeight: 18,
  },
  dispatchCard: {
    borderRadius: 26,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
    marginBottom: 22,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.24,
    shadowRadius: 18,
    elevation: 6,
  },
  dispatchEyebrow: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  dispatchTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
    marginBottom: 8,
    fontFamily: Fonts.rounded,
  },
  dispatchSubtitle: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 250,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
  },
  sectionMeta: {
    fontSize: 12,
    fontWeight: '700',
  },
  hospitalCard: {
    borderWidth: 1,
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 18,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 4,
  },
  cardImageContainer: {
    position: 'relative',
    height: 190,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(16, 33, 43, 0.16)',
  },
  cardBadgeRow: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagLight: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tagLightText: {
    color: '#00676E',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  tagAlert: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tagAlertText: {
    fontSize: 12,
    fontWeight: '800',
  },
  imageFooter: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  distanceText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
  },
  etaText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  cardBody: {
    padding: 20,
  },
  hospitalName: {
    fontSize: 22,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
    marginBottom: 8,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressText: {
    fontSize: 13,
    marginLeft: 6,
  },
  hospitalNote: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 10,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  statIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '800',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  primaryAction: {
    flex: 1,
    minHeight: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryAction: {
    minWidth: 108,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  secondaryActionText: {
    fontSize: 14,
    fontWeight: '800',
  },
  mapBannerContainer: {
    borderWidth: 1,
    borderRadius: 28,
    overflow: 'hidden',
    minHeight: 190,
    marginTop: 4,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 4,
  },
  mapBannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  mapBannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(16, 33, 43, 0.35)',
  },
  mapBannerContent: {
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingRight: 110,
  },
  mapBannerEyebrow: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  mapBannerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
    fontFamily: Fonts.rounded,
    marginBottom: 10,
  },
  mapBannerSubtitle: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 14,
    lineHeight: 20,
  },
  mapBannerButton: {
    position: 'absolute',
    left: 20,
    bottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  mapBannerButtonText: {
    color: '#10212B',
    fontSize: 13,
    fontWeight: '800',
  },
});
