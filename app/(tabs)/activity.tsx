import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ActivityScreen() {
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const bgMain = isDark ? '#0A1217' : '#F3F9FF';
  const bgCard = isDark ? '#1E2931' : '#FFF';
  const bgHeader = isDark ? '#121C21' : '#FFF';
  const textPrimary = isDark ? '#FFFFFF' : '#1A1A1A';
  const textSecondary = isDark ? '#9AABBA' : '#6A6A6A';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: bgHeader }]}>
        <View style={styles.headerLeft}>
          <Ionicons name="location-sharp" size={24} color="#D9363E" />
          <Text style={[styles.headerTitle, isDark && { color: '#FFF' }]}>Medical Hub</Text>
        </View>
        <Image source={{ uri: 'https://i.pravatar.cc/100?img=9' }} style={styles.profileImage} />
      </View>

      {/* Offline Banner */}
      <View style={styles.offlineBanner}>
        <View style={styles.offlineBannerLeft}>
          <MaterialCommunityIcons name="wifi-off" size={24} color="#FFF" style={styles.offlineIcon} />
          <Text style={styles.offlineBannerText}>NO INTERNET{'\n'}CONNECTION</Text>
        </View>
        <View style={styles.offlineModePill}>
          <Text style={styles.offlineModeText}>OFFLINE{'\n'}MODE</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* SOS Card */}
        <View style={[styles.sosCard, { backgroundColor: bgCard }]}>
          <View style={[styles.sosCircleOuter, isDark && { backgroundColor: 'rgba(217, 54, 62, 0.15)' }]}>
            <View style={styles.sosCircleInner}>
              <MaterialCommunityIcons name="comment-text-outline" size={32} color="#FFF" />
              <Text style={styles.sosTextBig}>SOS</Text>
            </View>
          </View>
          
          <Text style={[styles.sosCardTitle, { color: textPrimary }]}>Send SOS via SMS</Text>
          <Text style={[styles.sosCardSubtitle, { color: textSecondary }]}>
            Alert emergency services and contacts with your precise data even without cellular data.
          </Text>

          <View style={[styles.gpsPill, isDark && { backgroundColor: 'rgba(217, 54, 62, 0.2)' }]}>
            <MaterialCommunityIcons name="crosshairs-gps" size={16} color="#D9363E" />
            <Text style={styles.gpsPillText}>Auto-sharing GPS coordinates via SMS</Text>
          </View>
        </View>

        {/* Quick Dial Card */}
        <TouchableOpacity style={styles.quickDialCard} activeOpacity={0.8}>
          <View style={styles.actionCardLeft}>
            <Ionicons name="call" size={28} color="#FFF" style={styles.actionIcon} />
            <View>
              <Text style={styles.actionSubtitleLight}>QUICK DIAL</Text>
              <Text style={styles.actionTitleLight}>Local Helpline</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#FFF" />
        </TouchableOpacity>

        {/* Share Status Card */}
        <TouchableOpacity style={[styles.shareStatusCard, { backgroundColor: isDark ? '#2A3A40' : '#FFF' }]} activeOpacity={0.4}>
          <View style={styles.actionCardLeft}>
            <MaterialCommunityIcons name="map-marker-radius-outline" size={28} color={isDark ? '#FFF' : '#00676E'} style={styles.actionIcon} />
            <View>
              <Text style={[styles.actionSubtitleDark, isDark && { color: 'rgba(255, 255, 255, 0.7)' }]}>SHARE STATUS</Text>
              <Text style={[styles.actionTitleDark, isDark && { color: '#FFF' }]}>Emergency Contacts</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={24} color={isDark ? '#FFF' : '#00676E'} />
        </TouchableOpacity>

        {/* Offline Instructions */}
        <View style={[styles.instructionsCard, { backgroundColor: bgCard }]}>
          <Text style={[styles.instructionsTitle, { color: textPrimary }]}>Offline Instructions</Text>
          
          <View style={styles.instructionStep}>
            <View style={[styles.stepNumberContainer, isDark && { backgroundColor: '#2A3A40' }]}>
              <Text style={styles.stepNumber}>1</Text>
            </View>
            <Text style={[styles.stepText, { color: textSecondary }]}>
              Press the large red <Text style={[styles.boldText, { color: textPrimary }]}>SOS</Text> button to automatically format an SMS with your location and medical ID.
            </Text>
          </View>

          <View style={styles.instructionStep}>
            <View style={[styles.stepNumberContainer, isDark && { backgroundColor: '#2A3A40' }]}>
              <Text style={styles.stepNumber}>2</Text>
            </View>
            <Text style={[styles.stepText, { color: textSecondary }]}>
              The app will use satellite-assisted GPS if available to pinpoint your location without Wi-Fi.
            </Text>
          </View>

          <View style={styles.instructionStep}>
            <View style={[styles.stepNumberContainer, isDark && { backgroundColor: '#2A3A40' }]}>
              <Text style={styles.stepNumber}>3</Text>
            </View>
            <Text style={[styles.stepText, { color: textSecondary }]}>
              Stay in an open area to ensure clear communication with emergency towers.
            </Text>
          </View>
        </View>

        {/* Cached Map View */}
        <View style={styles.cachedMapCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1596443586036-7c91d848773e?w=800&q=80' }} // Topo map placeholder
            style={styles.cachedMapImage} 
            resizeMode="cover"
          />
          <View style={styles.cachedMapGradient}>
            <View style={[styles.cachedMapFooter, isDark && { backgroundColor: 'rgba(30, 41, 49, 0.9)' }]}>
              <View style={[styles.mapDot, isDark && { backgroundColor: '#FFF' }]} />
              <Text style={[styles.cachedMapText, { color: textPrimary }]}>Offline Cached Map Data</Text>
            </View>
          </View>
        </View>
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
    paddingVertical: 15,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D9363E',
    marginLeft: 8,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  offlineBanner: {
    flexDirection: 'row',
    backgroundColor: '#BA1F24',
    paddingHorizontal: 20,
    paddingVertical: 14,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offlineBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  offlineIcon: {
    marginRight: 10,
    opacity: 0.9,
  },
  offlineBannerText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    lineHeight: 14,
  },
  offlineModePill: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  offlineModeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 110,
  },
  sosCard: {
    borderRadius: 28,
    alignItems: 'center',
    paddingVertical: 35,
    paddingHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  sosCircleOuter: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FCEAEA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  sosCircleInner: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#BA1F24',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#BA1F24',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  sosTextBig: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: '900',
    marginTop: -2,
    letterSpacing: 1,
  },
  sosCardTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
  },
  sosCardSubtitle: {
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 15,
    lineHeight: 20,
    marginBottom: 25,
  },
  gpsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FCEAEA',
  },
  gpsPillText: {
    color: '#D9363E',
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 8,
  },
  quickDialCard: {
    backgroundColor: '#00676E',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#00676E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  actionCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    marginRight: 16,
  },
  actionSubtitleLight: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 2,
  },
  actionTitleLight: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  shareStatusCard: {
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#00676E',
  },
  actionSubtitleDark: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 2,
  },
  actionTitleDark: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  instructionsCard: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  instructionStep: {
    flexDirection: 'row',
    marginBottom: 18,
    alignItems: 'flex-start',
  },
  stepNumberContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E6EFF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    marginTop: 2,
  },
  stepNumber: {
    color: '#D9363E',
    fontSize: 12,
    fontWeight: '900',
  },
  stepText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
  },
  boldText: {
    fontWeight: 'bold',
  },
  cachedMapCard: {
    width: '100%',
    height: 140,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#D1DBD8',
  },
  cachedMapImage: {
    width: '100%',
    height: '100%',
    opacity: 0.4,
  },
  cachedMapGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'flex-end',
  },
  cachedMapFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  mapDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1A1A1A',
    marginRight: 10,
  },
  cachedMapText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});
