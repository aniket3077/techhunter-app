import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function NearbyScreen() {
  const router = useRouter();
  
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const bgMain = isDark ? '#121C21' : '#F7F9FC';
  const bgCard = isDark ? '#1E2931' : '#FFF';
  const textPrimary = isDark ? '#FFFFFF' : '#2A3A40';
  const textSecondary = isDark ? '#A0AAB2' : '#6B7A82';
  const iconBg = isDark ? '#004C53' : '#E6EFEF';
  const iconActive = isDark ? '#FFF' : '#00676E';
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#D9363E" />
          </TouchableOpacity>
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={24} color="#D9363E" />
            <Text style={[styles.headerTitle, isDark && { color: '#FFF' }]}>Medical Hub</Text>
          </View>
          <View style={[styles.avatarContainer, isDark && { backgroundColor: '#2A3A40' }]}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=5' }} style={styles.avatar} />
          </View>
        </View>

        {/* Search & Filters */}
        <View style={styles.searchSection}>
          <View style={[styles.searchBar, { backgroundColor: bgCard }]}>
            <Ionicons name="search" size={20} color={textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: textPrimary }]}
              placeholder="Search hospitals, specialties, or..."
              placeholderTextColor={textSecondary}
            />
          </View>
          <View style={styles.filterRow}>
            <TouchableOpacity style={[styles.filterChipLight, { backgroundColor: isDark ? '#004C53' : '#E6EFEF' }]}>
              <Ionicons name="options-outline" size={18} color={iconActive} />
              <Text style={[styles.filterChipLightText, { color: iconActive }]}>Filters</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.filterChipDark, isDark && { backgroundColor: '#2A3A40' }]}>
              <Ionicons name="navigate" size={18} color="#FFFFFF" />
              <Text style={styles.filterChipDarkText}>Nearby</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Active Emergencies Card */}
        <View style={[styles.emergenciesCard, { backgroundColor: bgCard }]}>
          <FontAwesome5 name="asterisk" size={100} color={isDark ? '#2A3A40' : '#F0F4F8'} style={styles.emergenciesIconBg} />
          <Text style={[styles.emergenciesTitle, { color: iconActive }]}>Active Emergencies</Text>
          <Text style={styles.emergenciesSubtitle}>02 Hospitals Nearby</Text>
          <Text style={[styles.emergenciesBody, { color: textSecondary }]}>
            Currently showing hospitals within 10km radius with verified bed availability.
          </Text>
        </View>

        {/* Quick SOS Banner */}
        <TouchableOpacity style={styles.sosBanner}>
          <View>
            <Text style={styles.sosBannerTitle}>SOS</Text>
            <Text style={styles.sosBannerSubtitle}>Quick SOS</Text>
            <Text style={styles.sosBannerSubtitle}>Connect to Dispatch</Text>
          </View>
          <View style={styles.liveBadge}>
            <Text style={styles.liveBadgeText}>LIVE MONITORING</Text>
          </View>
        </TouchableOpacity>

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textPrimary }]}>Available Facilities</Text>
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: iconActive }]} />
              <Text style={[styles.legendText, { color: textSecondary }]}>Available</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#D9363E' }]} />
              <Text style={[styles.legendText, { color: textSecondary }]}>Critical</Text>
            </View>
          </View>
        </View>

        {/* Hospital Card 1 */}
        <View style={[styles.hospitalCard, { backgroundColor: bgCard }]}>
          <View style={styles.cardImageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1587351020295-dcb2f11ed7df?w=500&q=80' }} 
              style={styles.cardImage} 
            />
            <View style={styles.tagsContainer}>
              <View style={[styles.tagLight, isDark && { backgroundColor: 'rgba(0, 103, 110, 0.9)' }]}>
                <Text style={[styles.tagLightText, isDark && { color: '#FFF' }]}>Trauma Center</Text>
              </View>
              <View style={styles.tagRedLight}>
                <Text style={styles.tagRedLightText}>Emergency Care</Text>
              </View>
            </View>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.hospitalName, { color: textPrimary }]}>St. Jude Medical Center</Text>
              <Text style={[styles.hospitalDistance, isDark && { color: '#00D1FF' }]}>1.2 km</Text>
            </View>
            <View style={styles.cardAddressRow}>
              <Ionicons name="location" size={14} color={textSecondary} />
              <Text style={[styles.hospitalAddress, { color: textSecondary }]}>122 Medical Plaza, Sector 4</Text>
              <Text style={[styles.hospitalEta, { color: textSecondary }]}> - 8 mins ETA</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <View style={[styles.statIconContainerLightBlue, { backgroundColor: iconBg }]}>
                  <Ionicons name="bed" size={20} color={iconActive} />
                </View>
                <View>
                  <Text style={[styles.statLabel, { color: textPrimary }]}>ICU BEDS</Text>
                  <Text style={[styles.statValue, { color: textPrimary }]}>14 Available</Text>
                </View>
              </View>
              <View style={styles.statItem}>
                <View style={[styles.statIconContainerLightBlue, { backgroundColor: iconBg }]}>
                  <MaterialCommunityIcons name="doctor" size={20} color={iconActive} />
                </View>
                <View>
                  <Text style={[styles.statLabel, { color: textPrimary }]}>DOCTORS</Text>
                  <Text style={[styles.statValue, { color: textPrimary }]}>08 On-Duty</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.selectButton}>
              <Text style={styles.selectButtonText}>Select Hospital</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Hospital Card 2 */}
        <View style={[styles.hospitalCard, { backgroundColor: bgCard }]}>
          <View style={styles.cardImageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1519494026892-80ba3ee97022?w=500&q=80' }} 
              style={styles.cardImage} 
            />
            <View style={styles.tagsContainer}>
              <View style={[styles.tagLight, isDark && { backgroundColor: 'rgba(0, 103, 110, 0.9)' }]}>
                <Text style={[styles.tagLightText, isDark && { color: '#FFF' }]}>Cardiac Care</Text>
              </View>
              <View style={styles.tagRedLight}>
                <Text style={styles.tagRedLightText}>Specialized</Text>
              </View>
            </View>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.hospitalName, { color: textPrimary }]}>City General Health</Text>
              <Text style={[styles.hospitalDistance, isDark && { color: '#00D1FF' }]}>3.5 km</Text>
            </View>
            <View style={styles.cardAddressRow}>
              <Ionicons name="location" size={14} color={textSecondary} />
              <Text style={[styles.hospitalAddress, { color: textSecondary }]} numberOfLines={1}>Downtown Central, Block B</Text>
              <Text style={[styles.hospitalEta, { color: textSecondary }]}> - 15 mins ETA</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <View style={[styles.statIconContainerLightRed, isDark && { backgroundColor: 'rgba(217, 54, 62, 0.2)' }]}>
                  <Ionicons name="bed" size={20} color="#D9363E" />
                </View>
                <View>
                  <Text style={[styles.statLabel, { color: textPrimary }]}>ICU BEDS</Text>
                  <Text style={[styles.statValue, { color: '#D9363E' }]}>03 Available</Text>
                </View>
              </View>
              <View style={styles.statItem}>
                <View style={[styles.statIconContainerLightBlue, { backgroundColor: iconBg }]}>
                  <MaterialCommunityIcons name="doctor" size={20} color={iconActive} />
                </View>
                <View>
                  <Text style={[styles.statLabel, { color: textPrimary }]}>DOCTORS</Text>
                  <Text style={[styles.statValue, { color: textPrimary }]}>12 On-Duty</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.selectButton}>
              <Text style={styles.selectButtonText}>Select Hospital</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* View Full Map Card */}
        <View style={[styles.mapBannerContainer, isDark && { backgroundColor: '#2A3A40' }]}>
          <Image 
             source={{uri: 'https://images.unsplash.com/photo-1524661135-423528f80456?w=800&q=80'}}
             style={{...StyleSheet.absoluteFillObject, opacity: 0.3}}
          />
          <TouchableOpacity style={[styles.mapButton, { backgroundColor: bgCard }]}>
            <FontAwesome5 name="map" size={14} color={textPrimary} />
            <Text style={[styles.mapButtonText, { color: textPrimary }]}>View Full Map</Text>
          </TouchableOpacity>
        </View>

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
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  backButton: {
    paddingRight: 10,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D9363E',
    marginLeft: 4,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  searchSection: {
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChipLight: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
  },
  filterChipLightText: {
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 14,
  },
  filterChipDark: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00676E',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  filterChipDarkText: {
    color: '#FFF',
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 14,
  },
  emergenciesCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  emergenciesIconBg: {
    position: 'absolute',
    right: -20,
    top: -10,
    opacity: 0.8,
  },
  emergenciesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  emergenciesSubtitle: {
    color: '#D9363E',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 2,
  },
  emergenciesBody: {
    fontSize: 13,
    marginTop: 8,
    lineHeight: 18,
    width: '80%',
  },
  sosBanner: {
    backgroundColor: '#D9363E',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 25,
    shadowColor: '#D9363E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  sosBannerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  sosBannerSubtitle: {
    color: '#FFF',
    fontSize: 13,
    marginTop: 2,
    opacity: 0.9,
  },
  liveBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  legendContainer: {
    flexDirection: 'row',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  legendText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  hospitalCard: {
    borderRadius: 24,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardImageContainer: {
    height: 140,
    width: '100%',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  tagsContainer: {
    position: 'absolute',
    top: 15,
    left: 15,
    flexDirection: 'row',
  },
  tagLight: {
    backgroundColor: 'rgba(213, 240, 242, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  tagLightText: {
    color: '#00676E',
    fontSize: 10,
    fontWeight: 'bold',
  },
  tagRedLight: {
    backgroundColor: 'rgba(252, 231, 231, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagRedLightText: {
    color: '#D9363E',
    fontSize: 10,
    fontWeight: 'bold',
  },
  cardBody: {
    padding: 20,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hospitalName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  hospitalDistance: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00676E',
  },
  cardAddressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 16,
  },
  hospitalAddress: {
    fontSize: 12,
    marginLeft: 4,
  },
  hospitalEta: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statIconContainerLightBlue: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  statIconContainerLightRed: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FCE7E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  selectButton: {
    backgroundColor: '#00676E',
    borderRadius: 20,
    height: 44,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 8,
  },
  mapBannerContainer: {
    borderRadius: 24,
    height: 160,
    marginVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  mapButton: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mapButtonText: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
