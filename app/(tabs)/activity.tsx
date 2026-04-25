import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  Modal,
  RefreshControl,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { CASES_ENDPOINT, SOS_ENDPOINT } from '@/constants/api';
import { useColorScheme } from '@/hooks/use-color-scheme';

type EmergencyCase = {
  id: string;
  status: 'PENDING' | 'DISPATCHED' | 'RESOLVED';
  locationLat: number;
  locationLng: number;
  aiSeverity: string | null;
  aiDescription: string | null;
  createdAt: string;
  user: {
    name: string;
    phone: string;
  } | null;
  assignedDriver: {
    driverName: string;
    hospital: {
      name: string;
    } | null;
  } | null;
};

type ApiResponse<T> = {
  success: boolean;
  data?: T;
};

function formatEventTime(value: string) {
  return new Date(value).toLocaleString([], {
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
    day: 'numeric',
  });
}

function getSeverityColors(severity: string | null, isDark: boolean) {
  switch (severity?.toUpperCase()) {
    case 'CRITICAL':
      return {
        backgroundColor: isDark ? 'rgba(217, 54, 62, 0.22)' : '#FCE7E7',
        color: '#D9363E',
      };
    case 'HIGH':
      return {
        backgroundColor: isDark ? 'rgba(249, 115, 22, 0.22)' : '#FFF1E8',
        color: '#EA580C',
      };
    default:
      return {
        backgroundColor: isDark ? '#24333A' : '#EAF6F7',
        color: isDark ? '#9AABBA' : '#00676E',
      };
  }
}

function getStatusColors(status: EmergencyCase['status'], isDark: boolean) {
  switch (status) {
    case 'DISPATCHED':
      return {
        backgroundColor: isDark ? 'rgba(14, 165, 233, 0.2)' : '#E0F2FE',
        color: '#0284C7',
      };
    case 'RESOLVED':
      return {
        backgroundColor: isDark ? 'rgba(16, 185, 129, 0.2)' : '#DCFCE7',
        color: '#059669',
      };
    default:
      return {
        backgroundColor: isDark ? 'rgba(217, 54, 62, 0.2)' : '#FCE7E7',
        color: '#D9363E',
      };
  }
}

export default function ActivityScreen() {
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';
  const [sendingSOS, setSendingSOS] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingCases, setLoadingCases] = useState(true);
  const [firstAidModalVisible, setFirstAidModalVisible] = useState(false);
  const [recentCases, setRecentCases] = useState<EmergencyCase[]>([]);
  const [casesError, setCasesError] = useState<string | null>(null);

  const bgMain = isDark ? '#0A1217' : '#F3F9FF';
  const bgCard = isDark ? '#1E2931' : '#FFF';
  const bgHeader = isDark ? '#121C21' : '#FFF';
  const textPrimary = isDark ? '#FFFFFF' : '#1A1A1A';
  const textSecondary = isDark ? '#9AABBA' : '#6A6A6A';
  const borderSoft = isDark ? '#2A3A40' : '#E8EEF2';

  const loadRecentCases = async () => {
    try {
      const response = await fetch(CASES_ENDPOINT, {
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Unable to load recent emergency activity.');
      }

      const payload = (await response.json()) as ApiResponse<EmergencyCase[]>;
      setRecentCases((payload.data ?? []).slice(0, 4));
      setCasesError(null);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to load recent emergency activity.';
      setCasesError(message);
    } finally {
      setLoadingCases(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void loadRecentCases();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    void loadRecentCases();
  };

  const handleSOS = async () => {
    try {
      setSendingSOS(true);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Location Required',
          'Please enable location permissions to send an accurate emergency alert.'
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const response = await fetch(SOS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPhone: '+15551234567',
          userName: 'Emergency User',
          locationLat: latitude,
          locationLng: longitude,
          aiSeverity: 'HIGH',
          aiDescription: 'Emergency SOS triggered from mobile app',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send emergency alert');
      }

      Alert.alert(
        'Emergency Alert Sent',
        'Help is on the way. Your location has been shared with emergency services.',
        [{ text: 'OK' }]
      );
      void loadRecentCases();
    } catch (error) {
      console.error('SOS Error:', error);
      Alert.alert('Emergency Alert Failed', 'Unable to send SOS. Please call emergency services directly: 911');
    } finally {
      setSendingSOS(false);
    }
  };

  const handleQuickDial = async () => {
    const emergencyUrl = 'tel:911';
    const supported = await Linking.canOpenURL(emergencyUrl);

    if (!supported) {
      Alert.alert('Dialer Unavailable', 'This device cannot open the phone dialer right now.');
      return;
    }

    await Linking.openURL(emergencyUrl);
  };

  const handleShareStatus = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      let locationText = 'Live location unavailable';

      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        locationText = `https://maps.google.com/?q=${location.coords.latitude},${location.coords.longitude}`;
      }

      await Share.share({
        message: `PulseRescue status update: I may need assistance. Current location: ${locationText}`,
      });
    } catch (error) {
      console.error('Share status error:', error);
      Alert.alert('Share Failed', 'Unable to share your current status right now.');
    }
  };

  const firstAidData = [
    {
      title: 'CPR',
      icon: 'heart-pulse',
      steps: [
        'Check if the person is responsive',
        'Call emergency services immediately',
        'Start chest compressions: 100-120 per minute',
        'Push hard and fast in center of chest',
        'Give 2 rescue breaths after every 30 compressions',
        'Continue until help arrives',
      ],
    },
    {
      title: 'Bleeding',
      icon: 'band-aid',
      steps: [
        'Apply direct pressure to wound',
        'Use clean cloth or bandage',
        'Elevate the injured area above heart level',
        'Apply pressure for at least 10 minutes',
        'Do not remove embedded objects',
        'Seek medical attention if bleeding is severe',
      ],
    },
    {
      title: 'Choking',
      icon: 'hands-helping',
      steps: [
        'Ask: "Are you choking?"',
        "If they can't speak, perform Heimlich maneuver",
        'Stand behind person, wrap arms around waist',
        'Make fist above belly button, grab with other hand',
        'Pull upward sharply 6-10 times',
        'Continue until object is expelled or help arrives',
      ],
    },
    {
      title: 'Burns',
      icon: 'fire-extinguisher',
      steps: [
        'Cool the burn under cool (not cold) water',
        'Keep under water for 10-20 minutes',
        'Remove jewelry or tight items',
        'Do not break blisters',
        'Do not apply butter or ointments',
        'Cover with sterile gauze bandage',
      ],
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: bgHeader }]}>
        <View style={styles.headerLeft}>
          <Ionicons name="pulse" size={22} color="#D9363E" />
          <View>
            <Text style={[styles.headerTitle, isDark && { color: '#FFF' }]}>Emergency Activity</Text>
            <Text style={[styles.headerSubtitle, { color: textSecondary }]}>Refresh for latest dispatch updates</Text>
          </View>
        </View>
        <Image source={{ uri: 'https://i.pravatar.cc/100?img=9' }} style={styles.profileImage} />
      </View>

      <View style={styles.offlineBanner}>
        <View style={styles.offlineBannerLeft}>
          <MaterialCommunityIcons name="wifi-off" size={24} color="#FFF" style={styles.offlineIcon} />
          <Text style={styles.offlineBannerText}>OFFLINE HELP{'\n'}TOOLS READY</Text>
        </View>
        <View style={styles.offlineModePill}>
          <Text style={styles.offlineModeText}>GPS{'\n'}ENABLED</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      >
        <View style={[styles.sosCard, { backgroundColor: bgCard }]}>
          <TouchableOpacity
            style={[styles.sosCircleOuter, isDark && { backgroundColor: 'rgba(217, 54, 62, 0.15)' }]}
            onPress={handleSOS}
            disabled={sendingSOS}
          >
            <View style={styles.sosCircleInner}>
              {sendingSOS ? (
                <ActivityIndicator size="large" color="#FFF" />
              ) : (
                <>
                  <MaterialCommunityIcons name="phone-alert" size={32} color="#FFF" />
                  <Text style={styles.sosTextBig}>SOS</Text>
                </>
              )}
            </View>
          </TouchableOpacity>

          <Text style={[styles.sosCardTitle, { color: textPrimary }]}>
            {sendingSOS ? 'Sending Emergency Alert...' : 'Send Emergency Alert'}
          </Text>
          <Text style={[styles.sosCardSubtitle, { color: textSecondary }]}>
            Tap the red button to alert emergency services with your GPS location.
          </Text>

          <View style={[styles.gpsPill, isDark && { backgroundColor: 'rgba(217, 54, 62, 0.2)' }]}>
            <MaterialCommunityIcons name="crosshairs-gps" size={16} color="#D9363E" />
            <Text style={styles.gpsPillText}>Live GPS tracking enabled</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.firstAidCard, { backgroundColor: isDark ? '#1E2931' : '#FFF' }]}
          onPress={() => setFirstAidModalVisible(true)}
        >
          <View style={styles.actionCardLeft}>
            <View style={[styles.iconBoxRed, isDark && { backgroundColor: 'rgba(217, 54, 62, 0.2)' }]}>
              <FontAwesome5 name="first-aid" size={24} color="#D9363E" />
            </View>
            <View>
              <Text style={[styles.actionSubtitleDark, isDark && { color: 'rgba(255, 255, 255, 0.7)' }]}>
                EMERGENCY GUIDE
              </Text>
              <Text style={[styles.actionTitleDark, isDark && { color: '#FFF' }]}>First Aid Help</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={24} color={isDark ? '#FFF' : '#00676E'} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickDialCard} activeOpacity={0.8} onPress={handleQuickDial}>
          <View style={styles.actionCardLeft}>
            <Ionicons name="call" size={28} color="#FFF" style={styles.actionIcon} />
            <View>
              <Text style={styles.actionSubtitleLight}>QUICK DIAL</Text>
              <Text style={styles.actionTitleLight}>Emergency Helpline</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.shareStatusCard, { backgroundColor: isDark ? '#2A3A40' : '#FFF' }]}
          activeOpacity={0.8}
          onPress={handleShareStatus}
        >
          <View style={styles.actionCardLeft}>
            <MaterialCommunityIcons
              name="map-marker-radius-outline"
              size={28}
              color={isDark ? '#FFF' : '#00676E'}
              style={styles.actionIcon}
            />
            <View>
              <Text style={[styles.actionSubtitleDark, isDark && { color: 'rgba(255, 255, 255, 0.7)' }]}>
                SHARE STATUS
              </Text>
              <Text style={[styles.actionTitleDark, isDark && { color: '#FFF' }]}>Emergency Contacts</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={24} color={isDark ? '#FFF' : '#00676E'} />
        </TouchableOpacity>

        <View style={[styles.liveCasesCard, { backgroundColor: bgCard }]}>
          <View style={styles.liveCasesHeader}>
            <View>
              <Text style={[styles.liveCasesEyebrow, { color: textSecondary }]}>LIVE FEED</Text>
              <Text style={[styles.liveCasesTitle, { color: textPrimary }]}>Recent dispatch activity</Text>
            </View>
            <TouchableOpacity style={[styles.refreshButton, { borderColor: borderSoft }]} onPress={handleRefresh}>
              <Ionicons name="refresh" size={18} color={textPrimary} />
            </TouchableOpacity>
          </View>

          {casesError ? (
            <View style={styles.caseErrorBanner}>
              <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#D9363E" />
              <Text style={styles.caseErrorText}>{casesError}</Text>
            </View>
          ) : null}

          {loadingCases && recentCases.length === 0 ? (
            <View style={styles.caseState}>
              <ActivityIndicator size="small" color="#D9363E" />
              <Text style={[styles.caseStateText, { color: textSecondary }]}>Loading recent emergency activity...</Text>
            </View>
          ) : recentCases.length === 0 ? (
            <View style={styles.caseState}>
              <Text style={[styles.caseStateText, { color: textSecondary }]}>
                No recent emergency cases yet. New SOS requests will appear here.
              </Text>
            </View>
          ) : (
            recentCases.map((emergencyCase, index) => {
              const severityColors = getSeverityColors(emergencyCase.aiSeverity, isDark);
              const statusColors = getStatusColors(emergencyCase.status, isDark);

              return (
                <View
                  key={emergencyCase.id}
                  style={[
                    styles.caseItem,
                    { borderBottomColor: borderSoft },
                    index === recentCases.length - 1 && styles.caseItemLast,
                  ]}
                >
                  <View style={styles.caseTopRow}>
                    <View style={styles.caseIdentity}>
                      <Text style={[styles.caseName, { color: textPrimary }]}>
                        {emergencyCase.user?.name ?? 'Unknown caller'}
                      </Text>
                      <Text style={[styles.caseMeta, { color: textSecondary }]}>
                        {formatEventTime(emergencyCase.createdAt)}
                      </Text>
                    </View>

                    <View style={styles.caseBadges}>
                      <View style={[styles.caseBadge, { backgroundColor: severityColors.backgroundColor }]}>
                        <Text style={[styles.caseBadgeText, { color: severityColors.color }]}>
                          {emergencyCase.aiSeverity ?? 'ANALYZING'}
                        </Text>
                      </View>
                      <View style={[styles.caseBadge, { backgroundColor: statusColors.backgroundColor }]}>
                        <Text style={[styles.caseBadgeText, { color: statusColors.color }]}>
                          {emergencyCase.status}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <Text style={[styles.caseDetail, { color: textSecondary }]}>
                    {emergencyCase.aiDescription?.trim() ||
                      'Live case summary pending. Dispatch teams can enrich this with voice and location data.'}
                  </Text>
                  <Text style={[styles.caseMeta, { color: textSecondary }]}>
                    {emergencyCase.locationLat.toFixed(4)}, {emergencyCase.locationLng.toFixed(4)}
                  </Text>
                  <Text style={[styles.caseAssignment, { color: textPrimary }]}>
                    {emergencyCase.assignedDriver
                      ? `${emergencyCase.assignedDriver.driverName} • ${emergencyCase.assignedDriver.hospital?.name ?? 'Hospital assigning'}`
                      : 'Awaiting ambulance assignment'}
                  </Text>
                </View>
              );
            })
          )}
        </View>

        <Modal
          animationType="slide"
          transparent
          visible={firstAidModalVisible}
          onRequestClose={() => setFirstAidModalVisible(false)}
        >
          <View
            style={[
              styles.modalOverlay,
              { backgroundColor: isDark ? 'rgba(0,0,0,0.9)' : 'rgba(0,0,0,0.7)' },
            ]}
          >
            <View style={[styles.modalContent, { backgroundColor: bgCard }]}>
              <View style={styles.modalHeader}>
                <Text style={[styles.modalTitle, { color: textPrimary }]}>First Aid Guide</Text>
                <TouchableOpacity onPress={() => setFirstAidModalVisible(false)}>
                  <Ionicons name="close" size={28} color={textSecondary} />
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false} style={styles.modalScroll}>
                {firstAidData.map((item, index) => (
                  <View
                    key={index}
                    style={[
                      styles.firstAidItem,
                      { borderBottomColor: isDark ? '#2A3A40' : '#E0E0E0' },
                    ]}
                  >
                    <View style={styles.firstAidHeader}>
                      <View
                        style={[
                          styles.firstAidIcon,
                          { backgroundColor: isDark ? '#2A3A40' : '#FCE7E7' },
                        ]}
                      >
                        <FontAwesome5 name={item.icon} size={20} color="#D9363E" />
                      </View>
                      <Text style={[styles.firstAidTitle, { color: textPrimary }]}>{item.title}</Text>
                    </View>
                    {item.steps.map((step, stepIndex) => (
                      <View key={stepIndex} style={styles.stepRow}>
                        <Text style={styles.stepNumberText}>{stepIndex + 1}.</Text>
                        <Text style={[styles.stepText, { color: textSecondary }]}>{step}</Text>
                      </View>
                    ))}
                  </View>
                ))}

                <View style={styles.disclaimerBox}>
                  <MaterialCommunityIcons name="information" size={20} color="#D9363E" />
                  <Text style={[styles.disclaimerText, { color: textSecondary }]}>
                    This guide is for emergency situations only. Always call professional medical help when available.
                  </Text>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>

        <View style={[styles.instructionsCard, { backgroundColor: bgCard }]}>
          <Text style={[styles.instructionsTitle, { color: textPrimary }]}>Offline Instructions</Text>

          <View style={styles.instructionStep}>
            <View style={[styles.stepNumberContainer, isDark && { backgroundColor: '#2A3A40' }]}>
              <Text style={styles.stepNumber}>1</Text>
            </View>
            <Text style={[styles.stepText, { color: textSecondary }]}>
              Press the large red <Text style={[styles.boldText, { color: textPrimary }]}>SOS</Text> button to send a location-based emergency alert.
            </Text>
          </View>

          <View style={styles.instructionStep}>
            <View style={[styles.stepNumberContainer, isDark && { backgroundColor: '#2A3A40' }]}>
              <Text style={styles.stepNumber}>2</Text>
            </View>
            <Text style={[styles.stepText, { color: textSecondary }]}>
              Use the status share card to send your location link to emergency contacts even if the app is not fully synced.
            </Text>
          </View>

          <View style={styles.instructionStep}>
            <View style={[styles.stepNumberContainer, isDark && { backgroundColor: '#2A3A40' }]}>
              <Text style={styles.stepNumber}>3</Text>
            </View>
            <Text style={[styles.stepText, { color: textSecondary }]}>
              Stay in an open area when possible so GPS and emergency response teams can find you faster.
            </Text>
          </View>
        </View>

        <View style={styles.cachedMapCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1596443586036-7c91d848773e?w=800&q=80' }}
            style={styles.cachedMapImage}
            resizeMode="cover"
          />
          <View style={styles.cachedMapGradient}>
            <View style={[styles.cachedMapFooter, isDark && { backgroundColor: 'rgba(30, 41, 49, 0.9)' }]}>
              <View style={[styles.mapDot, isDark && { backgroundColor: '#FFF' }]} />
              <Text style={[styles.cachedMapText, { color: textPrimary }]}>Offline cached map data</Text>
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
    gap: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D9363E',
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '600',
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
  liveCasesCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  liveCasesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  liveCasesEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  liveCasesTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  refreshButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  caseErrorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FCE7E7',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
  },
  caseErrorText: {
    flex: 1,
    color: '#B42318',
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
  },
  caseState: {
    minHeight: 96,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 103, 110, 0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 10,
  },
  caseStateText: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 20,
  },
  caseItem: {
    borderBottomWidth: 1,
    paddingVertical: 14,
  },
  caseItemLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  caseTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  caseIdentity: {
    flex: 1,
    paddingRight: 12,
  },
  caseBadges: {
    alignItems: 'flex-end',
    gap: 6,
  },
  caseBadge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  caseBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  caseName: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  caseMeta: {
    fontSize: 12,
    fontWeight: '600',
  },
  caseDetail: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 8,
  },
  caseAssignment: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '700',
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
  stepNumberText: {
    color: '#D9363E',
    fontSize: 12,
    fontWeight: '900',
    width: 20,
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
  firstAidCard: {
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  iconBoxRed: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#FCE7E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxHeight: '80%',
    borderRadius: 24,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalScroll: {
    maxHeight: '70%',
  },
  firstAidItem: {
    borderBottomWidth: 1,
    paddingVertical: 16,
  },
  firstAidHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  firstAidIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  firstAidTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingLeft: 52,
  },
  disclaimerBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(217, 54, 62, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    gap: 12,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
});
