import { StyleSheet, View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width: _width, height: _height } = Dimensions.get('window');

export default function HospitalsScreen() {
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const bottomSheetBg = isDark ? '#121C21' : '#CFD6DB';
  const textPrimary = isDark ? '#FFFFFF' : '#1A1A1A';
  const textSecondary = isDark ? '#A0AAB2' : '#6A4C4C';
  const cardBg = isDark ? '#1E2931' : '#E4F0F6';
  const iconMuted = isDark ? '#FFF' : '#1A1A1A';
  const trafficBg = isDark ? 'rgba(30, 41, 49, 0.95)' : 'rgba(216, 230, 236, 0.95)';

  return (
    <View style={styles.container}>
      {/* Background Map Image Placeholder */}
      <Image 
        source={{ uri: 'https://images.unsplash.com/photo-1524661135-423528f80456?w=800&q=80' }} 
        style={StyleSheet.absoluteFillObject}
        blurRadius={1}
      />
      
      {/* Overlay to darken map slightly */}
      <View style={styles.mapOverlay} />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={[styles.backButton, isDark && { backgroundColor: 'rgba(30, 41, 49, 0.85)' }]}>
            <Ionicons name="arrow-back" size={24} color={iconMuted} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDark && { color: '#FFF' }]}>Ambulance Tracking</Text>
          <View style={styles.profileImageContainer}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=11' }} style={styles.profileImage} />
          </View>
        </View>

        {/* Traffic Alert */}
        <View style={[styles.trafficAlertContainer, { backgroundColor: trafficBg }]}>
          <View style={[styles.trafficIconContainer, isDark && { backgroundColor: '#008282' }]}>
            <MaterialCommunityIcons name="traffic-light" size={20} color={isDark ? '#FFF' : '#000'} />
          </View>
          <View style={styles.trafficTextContainer}>
            <Text style={[styles.trafficTitle, { color: textPrimary }]}>Heavy traffic on Main St</Text>
            <Text style={[styles.trafficSubtitle, { color: textSecondary }]}>Rerouting via High Ave to save 3 mins</Text>
          </View>
        </View>

        {/* Floating Map Action Buttons */}
        <View style={styles.mapActions}>
          <TouchableOpacity style={[styles.mapActionButton, isDark && { backgroundColor: '#1E2931' }]}>
            <Ionicons name="locate-outline" size={22} color={isDark ? '#FFF' : '#008282'} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.mapActionButton, isDark && { backgroundColor: '#1E2931' }]}>
            <Ionicons name="layers-outline" size={22} color={isDark ? '#FFF' : '#6A4C4C'} />
          </TouchableOpacity>
        </View>

        {/* Map Pin */}
        <View style={styles.mapPin}>
          <View style={styles.mapPinInner}>
            <Ionicons name="location" size={16} color="#FFF" />
          </View>
        </View>

        {/* Bottom Sheet */}
        <View style={[styles.bottomSheet, { backgroundColor: bottomSheetBg }]}>
          {/* ETA Section */}
          <View style={styles.etaContainer}>
            <Text style={styles.etaLabel}>E T A</Text>
            <View style={styles.timeContainer}>
              <Text style={[styles.timeTextBig, { color: textPrimary }]}>04</Text>
              <Text style={[styles.timeColon, { color: textSecondary }]}>:</Text>
              <Text style={[styles.timeTextBig, { color: textPrimary }]}>32</Text>
            </View>
            <Text style={[styles.minutesLeft, { color: textSecondary }]}>MINUTES LEFT</Text>
            <View style={[styles.divider, isDark && { backgroundColor: 'rgba(255,255,255,0.1)' }]} />
          </View>

          {/* Status Section */}
          <View style={styles.statusContainer}>
            <View style={styles.statusHeader}>
              <Text style={[styles.statusTitle, { color: textPrimary }]}>Ambulance is Arriving</Text>
              <FontAwesome5 name="star-of-life" size={24} color="#D9363E" />
            </View>
            <Text style={[styles.trackingId, isDark && { color: '#6EE7E7' }]}>Tracking ID: NY-AMB-2901</Text>
          </View>

          {/* Paramedic Profile Card */}
          <View style={[styles.paramedicCard, { backgroundColor: cardBg }]}>
            <View style={styles.paramedicInfo}>
              <View style={styles.paramedicAvatarContainer}>
                <Image source={{ uri: 'https://i.pravatar.cc/100?img=33' }} style={styles.paramedicAvatar} />
                <View style={[styles.verifiedBadge, isDark && { backgroundColor: '#121C21' }]}>
                  <Ionicons name="checkmark-circle" size={18} color="#008282" />
                </View>
              </View>
              <View style={styles.paramedicText}>
                <Text style={[styles.paramedicName, { color: textPrimary }]}>David{"\n"}Chen</Text>
                <Text style={[styles.paramedicRole, { color: textSecondary }]}>Senior{"\n"}Paramedic</Text>
              </View>
            </View>
            <View style={styles.paramedicActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="call" size={20} color="#008282" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButtonDark}>
                <Ionicons name="chatbubble-ellipses" size={20} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Emergency SOS Button */}
          <TouchableOpacity style={styles.sosButton}>
            <Text style={styles.sosIconText}>SOS</Text>
            <Text style={styles.sosButtonText}>EMERGENCY HELP</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E2B33', 
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(30, 43, 51, 0.4)', 
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D9363E',
  },
  profileImageContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#D9363E',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  trafficAlertContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(216, 230, 236, 0.95)',
    marginHorizontal: 20,
    padding: 14,
    borderRadius: 18,
    alignSelf: 'center',
    width: '90%',
  },
  trafficIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4DD0E1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  trafficTextContainer: {
    flex: 1,
  },
  trafficTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  trafficSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  mapActions: {
    position: 'absolute',
    right: 20,
    top: 140,
  },
  mapActionButton: {
    width: 48,
    height: 48,
    backgroundColor: '#FFF',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
  },
  mapPin: {
    position: 'absolute',
    top: '40%',
    right: '30%',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 130, 130, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPinInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#008282',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  bottomSheet: {
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 28,
    paddingTop: 30,
    paddingBottom: 100, 
    marginTop: 'auto',
  },
  etaContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  etaLabel: {
    color: '#D9363E',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 2.5,
    marginBottom: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeTextBig: {
    fontSize: 64,
    fontWeight: '900',
  },
  timeColon: {
    fontSize: 50,
    fontWeight: 'bold',
    marginHorizontal: 4,
    alignSelf: 'center',
    marginBottom: 6,
  },
  minutesLeft: {
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 1.5,
  },
  divider: {
    width: '80%',
    alignSelf: 'center',
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginTop: 25,
  },
  statusContainer: {
    marginBottom: 25,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  trackingId: {
    fontSize: 14,
    color: '#008282',
    fontWeight: '700',
    marginTop: 6,
  },
  paramedicCard: {
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  paramedicInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paramedicAvatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  paramedicAvatar: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#1A1A1A',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    backgroundColor: '#FFF',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  paramedicText: {
    justifyContent: 'center',
  },
  paramedicName: {
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },
  paramedicRole: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
  },
  paramedicActions: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#6EE7E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  actionButtonDark: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#008282',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosButton: {
    backgroundColor: '#C51C1C',
    borderRadius: 24,
    height: 64,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosIconText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '900',
    marginRight: 8,
    fontFamily: 'monospace',
    letterSpacing: 2,
  },
  sosButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
  },
});
