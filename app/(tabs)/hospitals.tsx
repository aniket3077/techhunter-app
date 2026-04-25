import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { AMBULANCE_DRIVERS_ENDPOINT } from '@/constants/api';
import { useColorScheme } from '@/hooks/use-color-scheme';

type AmbulanceUnit = {
  id: string;
  driverName: string;
  status: 'AVAILABLE' | 'DISPATCHED' | 'OFF_DUTY';
  hospital: {
    name: string;
  } | null;
  activeAssignmentCount: number;
  recommendedAction: string;
  currentAssignment: {
    id: string;
    status: string;
    aiSeverity: string | null;
  } | null;
};

type ApiResponse<T> = {
  success: boolean;
  data?: T;
};

export default function HospitalsScreen() {
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';
  const [units, setUnits] = useState<AmbulanceUnit[]>([]);
  const [loadingUnits, setLoadingUnits] = useState(true);
  const [unitsError, setUnitsError] = useState<string | null>(null);

  const bottomSheetBg = isDark ? '#121C21' : '#CFD6DB';
  const textPrimary = isDark ? '#FFFFFF' : '#1A1A1A';
  const textSecondary = isDark ? '#A0AAB2' : '#6A4C4C';
  const cardBg = isDark ? '#1E2931' : '#E4F0F6';
  const iconMuted = isDark ? '#FFF' : '#1A1A1A';
  const trafficBg = isDark ? 'rgba(30, 41, 49, 0.95)' : 'rgba(216, 230, 236, 0.95)';

  const loadUnits = async () => {
    try {
      const response = await fetch(AMBULANCE_DRIVERS_ENDPOINT, {
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Unable to load ambulance tracking data.');
      }

      const payload = (await response.json()) as ApiResponse<AmbulanceUnit[]>;
      setUnits(payload.data ?? []);
      setUnitsError(null);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to load ambulance tracking data.';
      setUnitsError(message);
    } finally {
      setLoadingUnits(false);
    }
  };

  useEffect(() => {
    void loadUnits();
  }, []);

  const primaryUnit =
    units.find((unit) => unit.status === 'DISPATCHED') ??
    units.find((unit) => unit.status === 'AVAILABLE') ??
    units[0] ??
    null;

  const availableUnits = units.filter((unit) => unit.status === 'AVAILABLE').length;
  const activeUnits = units.filter((unit) => unit.status === 'DISPATCHED').length;

  const statusTitle = primaryUnit
    ? primaryUnit.status === 'DISPATCHED'
      ? `${primaryUnit.driverName} is en route`
      : primaryUnit.status === 'AVAILABLE'
        ? 'Closest unit ready for dispatch'
        : 'Responder currently off duty'
    : 'Waiting for live unit sync';

  const trackingLabel = primaryUnit
    ? `Tracking ID: ${primaryUnit.id.slice(0, 8).toUpperCase()}`
    : 'Tracking ID: SYNCING';

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1524661135-423528f80456?w=800&q=80' }}
        style={StyleSheet.absoluteFillObject}
        blurRadius={1}
      />

      <View style={styles.mapOverlay} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            style={[styles.backButton, isDark && { backgroundColor: 'rgba(30, 41, 49, 0.85)' }]}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={iconMuted} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, isDark && { color: '#FFF' }]}>Ambulance Tracking</Text>
          <TouchableOpacity
            style={[styles.refreshHeaderButton, isDark && { backgroundColor: 'rgba(30, 41, 49, 0.85)' }]}
            onPress={() => void loadUnits()}
          >
            {loadingUnits ? (
              <ActivityIndicator size="small" color={isDark ? '#FFF' : '#008282'} />
            ) : (
              <Ionicons name="refresh" size={20} color={isDark ? '#FFF' : '#008282'} />
            )}
          </TouchableOpacity>
        </View>

        <View style={[styles.trafficAlertContainer, { backgroundColor: trafficBg }]}>
          <View style={[styles.trafficIconContainer, isDark && { backgroundColor: '#008282' }]}>
            <MaterialCommunityIcons name="traffic-light" size={20} color={isDark ? '#FFF' : '#000'} />
          </View>
          <View style={styles.trafficTextContainer}>
            <Text style={[styles.trafficTitle, { color: textPrimary }]}>
              {primaryUnit ? primaryUnit.recommendedAction : 'Connecting to dispatch stream'}
            </Text>
            <Text style={[styles.trafficSubtitle, { color: textSecondary }]}>
              {primaryUnit?.currentAssignment
                ? `Current case severity: ${primaryUnit.currentAssignment.aiSeverity ?? 'ANALYZING'}`
                : 'Pull to refresh if backend data has just started.'}
            </Text>
          </View>
        </View>

        <View style={styles.mapActions}>
          <TouchableOpacity
            style={[styles.mapActionButton, isDark && { backgroundColor: '#1E2931' }]}
            onPress={() => void loadUnits()}
          >
            <Ionicons name="radio-outline" size={22} color={isDark ? '#FFF' : '#008282'} />
          </TouchableOpacity>
          <View style={[styles.mapActionButton, isDark && { backgroundColor: '#1E2931' }]}>
            <Text style={[styles.mapActionCount, { color: isDark ? '#FFF' : '#6A4C4C' }]}>{units.length}</Text>
          </View>
        </View>

        <View style={styles.mapPin}>
          <View style={styles.mapPinInner}>
            <Ionicons name="location" size={16} color="#FFF" />
          </View>
        </View>

        <View style={[styles.bottomSheet, { backgroundColor: bottomSheetBg }]}>
          <View style={styles.etaContainer}>
            <Text style={styles.etaLabel}>LIVE UNITS</Text>
            <View style={styles.timeContainer}>
              <Text style={[styles.timeTextBig, { color: textPrimary }]}>
                {String(availableUnits).padStart(2, '0')}
              </Text>
              <Text style={[styles.timeColon, { color: textSecondary }]}>:</Text>
              <Text style={[styles.timeTextBig, { color: textPrimary }]}>
                {String(activeUnits).padStart(2, '0')}
              </Text>
            </View>
            <Text style={[styles.minutesLeft, { color: textSecondary }]}>READY / ACTIVE</Text>
            <View style={[styles.divider, isDark && { backgroundColor: 'rgba(255,255,255,0.1)' }]} />
          </View>

          <View style={styles.statusContainer}>
            <View style={styles.statusHeader}>
              <Text style={[styles.statusTitle, { color: textPrimary }]}>{statusTitle}</Text>
              <FontAwesome5 name="star-of-life" size={24} color="#D9363E" />
            </View>
            <Text style={[styles.trackingId, isDark && { color: '#6EE7E7' }]}>{trackingLabel}</Text>
          </View>

          {unitsError ? (
            <View style={styles.errorBanner}>
              <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#D9363E" />
              <Text style={styles.errorText}>{unitsError}</Text>
            </View>
          ) : null}

          <View style={[styles.paramedicCard, { backgroundColor: cardBg }]}>
            <View style={styles.paramedicInfo}>
              <View style={styles.paramedicAvatarContainer}>
                <Image source={{ uri: 'https://i.pravatar.cc/100?img=33' }} style={styles.paramedicAvatar} />
                <View style={[styles.verifiedBadge, isDark && { backgroundColor: '#121C21' }]}>
                  <Ionicons name="checkmark-circle" size={18} color="#008282" />
                </View>
              </View>
              <View style={styles.paramedicText}>
                <Text style={[styles.paramedicName, { color: textPrimary }]}>
                  {primaryUnit?.driverName ?? 'Dispatch'}{'\n'}
                  {primaryUnit ? 'Lead Unit' : 'Network'}
                </Text>
                <Text style={[styles.paramedicRole, { color: textSecondary }]}>
                  {primaryUnit?.hospital?.name ?? 'Hospital assignment pending'}
                </Text>
                <Text style={[styles.paramedicMeta, { color: textSecondary }]}>
                  {primaryUnit
                    ? `Assignments: ${primaryUnit.activeAssignmentCount}`
                    : 'Waiting for ambulance data'}
                </Text>
              </View>
            </View>
            <View style={styles.paramedicActions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() =>
                  Alert.alert('Driver Line', 'Driver phone numbers are not available from the current API yet.')
                }
              >
                <Ionicons name="call" size={20} color="#008282" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButtonDark}
                onPress={() =>
                  Alert.alert('Dispatch Chat', 'Secure responder chat can be added once driver messaging is connected.')
                }
              >
                <Ionicons name="chatbubble-ellipses" size={20} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.sosButton} onPress={() => router.push('/activity')}>
            <Text style={styles.sosIconText}>LIVE</Text>
            <Text style={styles.sosButtonText}>OPEN EMERGENCY FEED</Text>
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
  refreshHeaderButton: {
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
  mapActionCount: {
    fontSize: 15,
    fontWeight: '900',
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
    marginBottom: 16,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTitle: {
    flex: 1,
    fontSize: 22,
    fontWeight: 'bold',
    paddingRight: 12,
  },
  trackingId: {
    fontSize: 14,
    color: '#008282',
    fontWeight: '700',
    marginTop: 6,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCE7E7',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
    gap: 8,
  },
  errorText: {
    flex: 1,
    color: '#B42318',
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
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
    flex: 1,
    paddingRight: 16,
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
    flex: 1,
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
    marginTop: 2,
  },
  paramedicMeta: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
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
