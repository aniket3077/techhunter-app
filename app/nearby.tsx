import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function NearbyScreen() {
  const router = useRouter();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#D9363E" />
          </TouchableOpacity>
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={24} color="#D9363E" />
            <Text style={styles.headerTitle}>Medical Hub</Text>
          </View>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=5' }} style={styles.avatar} />
          </View>
        </View>

        {/* Search & Filters */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#8F9BB3" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search hospitals, specialties, or..."
              placeholderTextColor="#8F9BB3"
            />
          </View>
          <View style={styles.filterRow}>
            <TouchableOpacity style={styles.filterChipLight}>
              <Ionicons name="options-outline" size={18} color="#00676E" />
              <Text style={styles.filterChipLightText}>Filters</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterChipDark}>
              <Ionicons name="navigate" size={18} color="#FFFFFF" />
              <Text style={styles.filterChipDarkText}>Nearby</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Active Emergencies Card */}
        <View style={styles.emergenciesCard}>
          <FontAwesome5 name="asterisk" size={100} color="#F0F4F8" style={styles.emergenciesIconBg} />
          <Text style={styles.emergenciesTitle}>Active Emergencies</Text>
          <Text style={styles.emergenciesSubtitle}>02 Hospitals Nearby</Text>
          <Text style={styles.emergenciesBody}>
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
          <Text style={styles.sectionTitle}>Available Facilities</Text>
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#00676E' }]} />
              <Text style={styles.legendText}>Available</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#D9363E' }]} />
              <Text style={styles.legendText}>Critical</Text>
            </View>
          </View>
        </View>

        {/* Hospital Card 1 */}
        <View style={styles.hospitalCard}>
          <View style={styles.cardImageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1587351020295-dcb2f11ed7df?w=500&q=80' }} 
              style={styles.cardImage} 
            />
            <View style={styles.tagsContainer}>
              <View style={styles.tagLight}>
                <Text style={styles.tagLightText}>Trauma Center</Text>
              </View>
              <View style={styles.tagRedLight}>
                <Text style={styles.tagRedLightText}>Emergency Care</Text>
              </View>
            </View>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.hospitalName}>St. Jude Medical Center</Text>
              <Text style={styles.hospitalDistance}>1.2 km</Text>
            </View>
            <View style={styles.cardAddressRow}>
              <Ionicons name="location" size={14} color="#5C4D4D" />
              <Text style={styles.hospitalAddress}>122 Medical Plaza, Sector 4</Text>
              <Text style={styles.hospitalEta}> - 8 mins ETA</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <View style={styles.statIconContainerLightBlue}>
                  <Ionicons name="bed" size={20} color="#00676E" />
                </View>
                <View>
                  <Text style={styles.statLabel}>ICU BEDS</Text>
                  <Text style={styles.statValue}>14 Available</Text>
                </View>
              </View>
              <View style={styles.statItem}>
                <View style={styles.statIconContainerLightBlue}>
                  <MaterialCommunityIcons name="doctor" size={20} color="#00676E" />
                </View>
                <View>
                  <Text style={styles.statLabel}>DOCTORS</Text>
                  <Text style={styles.statValue}>08 On-Duty</Text>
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
        <View style={styles.hospitalCard}>
          <View style={styles.cardImageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1519494026892-80ba3ee97022?w=500&q=80' }} 
              style={styles.cardImage} 
            />
            <View style={styles.tagsContainer}>
              <View style={styles.tagLight}>
                <Text style={styles.tagLightText}>Cardiac Care</Text>
              </View>
              <View style={styles.tagRedLight}>
                <Text style={styles.tagRedLightText}>Specialized</Text>
              </View>
            </View>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.hospitalName}>City General Health</Text>
              <Text style={styles.hospitalDistance}>3.5 km</Text>
            </View>
            <View style={styles.cardAddressRow}>
              <Ionicons name="location" size={14} color="#5C4D4D" />
              <Text style={styles.hospitalAddress} numberOfLines={1}>Downtown Central, Block B</Text>
              <Text style={styles.hospitalEta}> - 15 mins ETA</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <View style={styles.statIconContainerLightRed}>
                  <Ionicons name="bed" size={20} color="#D9363E" />
                </View>
                <View>
                  <Text style={styles.statLabel}>ICU BEDS</Text>
                  <Text style={[styles.statValue, { color: '#D9363E' }]}>03 Available</Text>
                </View>
              </View>
              <View style={styles.statItem}>
                <View style={styles.statIconContainerLightBlue}>
                  <MaterialCommunityIcons name="doctor" size={20} color="#00676E" />
                </View>
                <View>
                  <Text style={styles.statLabel}>DOCTORS</Text>
                  <Text style={styles.statValue}>12 On-Duty</Text>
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
        <View style={styles.mapBannerContainer}>
          <Image 
             source={{uri: 'https://images.unsplash.com/photo-1524661135-423528f80456?w=800&q=80'}}
             style={{...StyleSheet.absoluteFillObject, opacity: 0.3}}
          />
          <TouchableOpacity style={styles.mapButton}>
            <FontAwesome5 name="map" size={14} color="#2A3A40" />
            <Text style={styles.mapButtonText}>View Full Map</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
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
    backgroundColor: '#E0E6ED',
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
    backgroundColor: '#FFF',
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
    color: '#2A3A40',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChipLight: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6EFEF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
  },
  filterChipLightText: {
    color: '#00676E',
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
    backgroundColor: '#FFF',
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
    color: '#00676E',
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
    color: '#6B7A82',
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
    color: '#2A3A40',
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
    color: '#6B7A82',
    fontWeight: 'bold',
  },
  hospitalCard: {
    backgroundColor: '#FFF',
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
    color: '#2A3A40',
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
    color: '#6B7A82',
    marginLeft: 4,
  },
  hospitalEta: {
    fontSize: 12,
    color: '#6B7A82',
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
    backgroundColor: '#E6EFEF',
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
    color: '#2A3A40',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 12,
    color: '#2A3A40',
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
    backgroundColor: '#D1D7DC',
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
    backgroundColor: '#FFF',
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
    color: '#2A3A40',
  },
});
