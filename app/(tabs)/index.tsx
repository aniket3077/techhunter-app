import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { DASHBOARD_SUMMARY_ENDPOINT, SOS_ENDPOINT } from '@/constants/api';
import { useColorScheme } from '@/hooks/use-color-scheme';

type DashboardSummary = {
  activeEmergencies: number;
  pendingDispatch: number;
  criticalAlerts: number;
  resolvedToday: number;
  availableAmbulances: number;
  totalAmbulances: number;
  connectedHospitals: number;
  averageResolutionMinutes: number | null;
  fleetReadiness: number | null;
};

type ApiResponse<T> = {
  success: boolean;
  data?: T;
};

function formatMinutes(minutes: number | null | undefined) {
  return typeof minutes === 'number' ? `${minutes} mins` : 'Learning';
}

export default function DashboardScreen() {
  const router = useRouter();
  const [sendingSOS, setSendingSOS] = useState(false);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const bgMain = isDark ? '#121C21' : '#F7F9FC';
  const bgCard = isDark ? '#1E2931' : '#FFF';
  const bgCardSecondary = isDark ? '#24333A' : '#DFF1F4';
  const textPrimary = isDark ? '#FFFFFF' : '#2A3A40';
  const textSecondary = isDark ? '#9AABBA' : '#6B7A82';
  const bgTeal = isDark ? '#004C53' : '#D5F0F2';
  const bgRedLight = isDark ? 'rgba(217, 54, 62, 0.2)' : '#FCE7E7';
  const bgGrey = isDark ? '#2A3A40' : '#E0E6ED';
  const accentBlue = isDark ? '#6EE7E7' : '#008287';

  const loadSummary = async () => {
    try {
      const response = await fetch(DASHBOARD_SUMMARY_ENDPOINT, {
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Unable to load live dashboard data.');
      }

      const payload = (await response.json()) as ApiResponse<DashboardSummary>;
      setSummary(payload.data ?? null);
      setSummaryError(null);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to load live dashboard data.';
      setSummaryError(message);
    } finally {
      setLoadingSummary(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void loadSummary();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    void loadSummary();
  };

  const handleSOS = async () => {
    try {
      setSendingSOS(true);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Location Required',
          'Please enable location permissions to send an accurate emergency alert.',
          [{ text: 'OK' }]
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const response = await fetch(SOS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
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

      await response.json();
      void loadSummary();

      Alert.alert(
        'Emergency Alert Sent',
        'Help is on the way. Your location has been shared with emergency services.',
        [
          {
            text: 'View Status',
            onPress: () => router.push('/activity'),
          },
          { text: 'OK', style: 'cancel' },
        ]
      );
    } catch (error) {
      console.error('SOS Error:', error);
      Alert.alert(
        'Emergency Alert Failed',
        'Unable to send SOS. Please call emergency services directly: 911',
        [{ text: 'OK' }]
      );
    } finally {
      setSendingSOS(false);
    }
  };

  const liveCases = summary?.activeEmergencies ?? 0;
  const pendingDispatch = summary?.pendingDispatch ?? 0;
  const ambulancesReady = summary?.availableAmbulances ?? 0;
  const responseLoop = formatMinutes(summary?.averageResolutionMinutes);
  const fleetReadiness = summary?.fleetReadiness ?? 0;
  const connectedHospitals = summary?.connectedHospitals ?? 0;
  const criticalAlerts = summary?.criticalAlerts ?? 0;
  const resolvedToday = summary?.resolvedToday ?? 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      >
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={24} color="#D9363E" />
            <View>
              <Text style={[styles.headerTitle, { color: '#D9363E' }]}>Medical Hub</Text>
              <Text style={[styles.headerSubtitle, { color: textSecondary }]}>
                {loadingSummary ? 'Syncing response network' : 'Live emergency overview'}
              </Text>
            </View>
          </View>
          <View style={[styles.avatarContainer, { backgroundColor: bgGrey }]}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=11' }} style={styles.avatar} />
          </View>
        </View>

        <View style={styles.overviewRow}>
          <View style={[styles.overviewCard, { backgroundColor: bgCard }]}>
            <Text style={[styles.overviewLabel, { color: textSecondary }]}>Live cases</Text>
            <Text style={[styles.overviewValue, { color: textPrimary }]}>{liveCases}</Text>
          </View>
          <View style={[styles.overviewCard, { backgroundColor: bgCard }]}>
            <Text style={[styles.overviewLabel, { color: textSecondary }]}>Dispatch queue</Text>
            <Text style={[styles.overviewValue, { color: textPrimary }]}>{pendingDispatch}</Text>
          </View>
          <View style={[styles.overviewCard, { backgroundColor: bgCard }]}>
            <Text style={[styles.overviewLabel, { color: textSecondary }]}>Readiness</Text>
            <Text style={[styles.overviewValue, { color: textPrimary }]}>{fleetReadiness}%</Text>
          </View>
        </View>

        {summaryError ? (
          <View style={styles.errorBanner}>
            <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#D9363E" />
            <Text style={styles.errorBannerText}>{summaryError}</Text>
          </View>
        ) : null}

        <View style={styles.sosContainer}>
          <TouchableOpacity
            style={styles.sosButton}
            activeOpacity={0.8}
            onPress={handleSOS}
            disabled={sendingSOS}
          >
            {sendingSOS ? (
              <ActivityIndicator size="large" color="#FFF" />
            ) : (
              <>
                <MaterialCommunityIcons name="asterisk" size={48} color="#FFF" />
                <Text style={styles.sosText}>SOS</Text>
                <View style={[styles.micButton, { borderColor: bgMain }]}>
                  <Ionicons name="mic" size={24} color="#FFF" />
                </View>
              </>
            )}
          </TouchableOpacity>
          <Text style={[styles.sosSubtext, { color: '#D9363E' }]}>
            {sendingSOS ? 'Sending Emergency Alert...' : 'Tap for Immediate Assistance'}
          </Text>
        </View>

        <View style={[styles.locationCard, { backgroundColor: bgCardSecondary }]}>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveBadgeText}>LIVE DISPATCH</Text>
          </View>
          <View style={styles.targetIconContainer}>
            <MaterialCommunityIcons name="crosshairs-gps" size={22} color={accentBlue} />
          </View>

          <MaterialCommunityIcons
            name="map-marker-path"
            size={84}
            color={isDark ? '#3E505B' : '#B8CED4'}
            style={styles.mapIcon}
          />

          <View style={styles.liveCopy}>
            <Text style={[styles.liveTitle, { color: textPrimary }]}>
              {loadingSummary
                ? 'Connecting to dispatch network...'
                : summary
                  ? `${connectedHospitals} hospitals linked for live routing`
                  : 'Backend connection needed for live routing'}
            </Text>
            <Text style={[styles.liveSubtitle, { color: textSecondary }]}>
              {summary
                ? `${criticalAlerts} critical alerts are being monitored right now.`
                : 'Pull to refresh after starting the backend service.'}
            </Text>
          </View>

          <View style={[styles.ambulancesInfo, { backgroundColor: bgCard }]}>
            <MaterialCommunityIcons name="ambulance" size={24} color="#D9363E" />
            <View style={styles.ambulancesTextContainer}>
              <Text style={[styles.ambulancesTitle, { color: textPrimary }]}>
                {ambulancesReady} ambulances ready
              </Text>
              <Text style={[styles.ambulancesSubtitle, { color: textSecondary }]}>
                Average response loop: {responseLoop}
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.vitalsCard, { backgroundColor: bgCard }]}>
          <View style={styles.vitalsHeader}>
            <Ionicons name="pulse" size={20} color={isDark ? '#FFF' : '#00676E'} />
            <Text style={[styles.vitalsTitle, { color: textPrimary }]}>Response Pulse</Text>
          </View>

          <View style={styles.bpmContainer}>
            <Text style={[styles.bpmValue, { color: textPrimary }]}>
              {loadingSummary ? '--' : liveCases}
            </Text>
            <Text style={[styles.bpmLabel, { color: textSecondary }]}>ACTIVE CASES</Text>
          </View>

          <View style={[styles.chartContainer, { backgroundColor: isDark ? '#121C21' : '#EAF6F7' }]}>
            <View style={[styles.bar, { height: 20 }]} />
            <View style={[styles.bar, { height: 30 }]} />
            <View style={[styles.bar, { height: Math.max(18, pendingDispatch * 8) }]} />
            <View style={[styles.bar, { height: Math.max(24, criticalAlerts * 9) }]} />
            <View style={[styles.bar, { height: Math.max(18, ambulancesReady * 4) }]} />
            <View style={[styles.bar, { height: Math.max(16, resolvedToday * 5) }]} />
          </View>

          <View style={[styles.stableBadge, { backgroundColor: bgTeal }]}>
            <Text style={[styles.stableBadgeText, isDark && { color: '#FFF' }]}>
              {summary ? 'LIVE DATA' : 'STANDBY'}
            </Text>
          </View>
        </View>

        <View style={styles.gridContainer}>
          <TouchableOpacity
            style={[styles.gridItem, { backgroundColor: bgCard }]}
            onPress={() => router.push('/hospitals')}
          >
            <View style={[styles.gridIconContainer, { backgroundColor: bgRedLight }]}>
              <MaterialCommunityIcons name="ambulance" size={24} color="#D9363E" />
            </View>
            <Text style={[styles.gridItemText, { color: textPrimary }]}>Track{'\n'}Ambulance</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridItem, { backgroundColor: bgCard }]}
            onPress={() => router.push('/nearby')}
          >
            <View style={[styles.gridIconContainer, { backgroundColor: bgTeal }]}>
              <FontAwesome5 name="plus-square" size={20} color={isDark ? '#FFF' : '#00676E'} />
            </View>
            <Text style={[styles.gridItemText, { color: textPrimary }]}>Nearby{'\n'}Hospitals</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridItem, { backgroundColor: bgCard }]}
            onPress={() => router.push('/activity')}
          >
            <View style={[styles.gridIconContainer, { backgroundColor: bgTeal }]}>
              <FontAwesome5
                name="briefcase-medical"
                size={20}
                color={isDark ? '#FFF' : '#00676E'}
              />
            </View>
            <Text style={[styles.gridItemText, { color: textPrimary }]}>First Aid{'\n'}Help</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridItem, { backgroundColor: bgCard }]}
            onPress={() => router.push('/profile')}
          >
            <View style={[styles.gridIconContainer, { backgroundColor: bgGrey }]}>
              <MaterialCommunityIcons
                name="card-account-phone"
                size={24}
                color={isDark ? '#FFF' : '#2A3A40'}
              />
            </View>
            <Text style={[styles.gridItemText, { color: textPrimary }]}>
              Emergency{'\n'}Contacts
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.recordsCard, { backgroundColor: bgCard }]}
          onPress={() => router.push('/activity')}
        >
          <View style={styles.recordsIconContainer}>
            <MaterialCommunityIcons
              name="clipboard-pulse-outline"
              size={32}
              color={isDark ? '#6B7A82' : '#A3AEB4'}
            />
          </View>
          <View style={styles.recordsTextContainer}>
            <Text style={[styles.recordsTitle, { color: textPrimary }]}>Response{'\n'}Insights</Text>
            <Text style={[styles.recordsSubtitle, { color: textSecondary }]}>
              {summary
                ? `${resolvedToday} emergencies resolved today and ${criticalAlerts} high-priority alerts remain active.`
                : 'Open the activity feed to review recent emergency activity and support guidance.'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={textSecondary} />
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
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '600',
  },
  avatarContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  overviewRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  overviewCard: {
    flex: 1,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  overviewLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  overviewValue: {
    marginTop: 10,
    fontSize: 24,
    fontWeight: '900',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FCE7E7',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  errorBannerText: {
    flex: 1,
    color: '#B42318',
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
  },
  sosContainer: {
    alignItems: 'center',
    marginVertical: 12,
  },
  sosButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#D16666',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D16666',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
    position: 'relative',
  },
  sosText: {
    color: '#FFF',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: -5,
  },
  micButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#008B8B',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
  },
  sosSubtext: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
  },
  locationCard: {
    borderRadius: 24,
    padding: 16,
    minHeight: 220,
    position: 'relative',
    marginVertical: 15,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00D1FF',
    marginRight: 6,
  },
  liveBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#008B8B',
  },
  targetIconContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapIcon: {
    position: 'absolute',
    alignSelf: 'center',
    top: 62,
    opacity: 0.28,
  },
  liveCopy: {
    marginTop: 20,
    paddingRight: 24,
  },
  liveTitle: {
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
  },
  liveSubtitle: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 20,
    maxWidth: '78%',
  },
  ambulancesInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 12,
    marginTop: 20,
  },
  ambulancesTextContainer: {
    marginLeft: 12,
  },
  ambulancesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  ambulancesSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  vitalsCard: {
    borderRadius: 24,
    padding: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  vitalsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vitalsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  bpmContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 15,
  },
  bpmValue: {
    fontSize: 36,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  bpmLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    marginLeft: 6,
    marginBottom: 5,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 54,
    marginTop: 14,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingTop: 10,
  },
  bar: {
    width: '15%',
    backgroundColor: '#00676E',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    maxHeight: 42,
  },
  stableBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 15,
  },
  stableBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#00676E',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  gridItem: {
    width: '48%',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  gridIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  gridItemText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 20,
  },
  recordsCard: {
    flexDirection: 'row',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  recordsIconContainer: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordsTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  recordsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  recordsSubtitle: {
    fontSize: 12,
    lineHeight: 18,
  },
});
