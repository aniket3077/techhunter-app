import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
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
  hospital: { name: string } | null;
  activeAssignmentCount: number;
  recommendedAction: string;
  currentAssignment: {
    id: string;
    status: string;
    aiSeverity: string | null;
  } | null;
};

type ApiResponse<T> = { success: boolean; data?: T };

function statusColor(status: AmbulanceUnit['status']) {
  switch (status) {
    case 'DISPATCHED':
      return { bg: '#DBEAFE', text: '#1D4ED8', dot: '#3B82F6' };
    case 'AVAILABLE':
      return { bg: '#D1FAE5', text: '#047857', dot: '#10B981' };
    default:
      return { bg: '#FEF3C7', text: '#92400E', dot: '#F59E0B' };
  }
}

export default function HospitalsScreen() {
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';
  const [units, setUnits] = useState<AmbulanceUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const bg = isDark ? '#0F172A' : '#F1F5F9';
  const card = isDark ? '#1E293B' : '#FFFFFF';
  const t1 = isDark ? '#F8FAFC' : '#0F172A';
  const t2 = isDark ? '#94A3B8' : '#64748B';
  const border = isDark ? '#334155' : '#E2E8F0';

  const load = async () => {
    try {
      const r = await fetch(AMBULANCE_DRIVERS_ENDPOINT, { headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error('Unable to load tracking data.');
      const p = (await r.json()) as ApiResponse<AmbulanceUnit[]>;
      setUnits(p.data ?? []);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load tracking data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, []);

  const dispatched = units.filter(u => u.status === 'DISPATCHED');
  const available = units.filter(u => u.status === 'AVAILABLE');
  const primary = dispatched[0] ?? available[0] ?? units[0] ?? null;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.headerIcon, { backgroundColor: isDark ? '#991B1B' : '#FEE2E2' }]}>
            <MaterialCommunityIcons name="ambulance" size={20} color="#DC2626" />
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: t1 }]}>Live Tracking</Text>
            <Text style={[styles.headerSub, { color: t2 }]}>
              {loading ? 'Syncing fleet...' : `${units.length} units online`}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.refreshBtn, { backgroundColor: card, borderColor: border }]}
          onPress={() => { setLoading(true); void load(); }}
        >
          {loading
            ? <ActivityIndicator size="small" color="#DC2626" />
            : <Ionicons name="refresh" size={18} color={t2} />}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Map Placeholder */}
        <View style={[styles.mapCard, { backgroundColor: card, borderColor: border }]}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1524661135-423528f80456?w=800&q=80' }}
            style={styles.mapImage}
            blurRadius={1}
          />
          <View style={styles.mapOverlay}>
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
            <View style={styles.mapPin}>
              <Ionicons name="location" size={18} color="#FFF" />
            </View>
            <View style={styles.mapBottom}>
              <View style={[styles.mapStat, { backgroundColor: 'rgba(255,255,255,0.92)' }]}>
                <Text style={styles.mapStatNum}>{dispatched.length}</Text>
                <Text style={styles.mapStatLabel}>En Route</Text>
              </View>
              <View style={[styles.mapStat, { backgroundColor: 'rgba(255,255,255,0.92)' }]}>
                <Text style={styles.mapStatNum}>{available.length}</Text>
                <Text style={styles.mapStatLabel}>Ready</Text>
              </View>
              <View style={[styles.mapStat, { backgroundColor: 'rgba(255,255,255,0.92)' }]}>
                <Text style={styles.mapStatNum}>{units.length}</Text>
                <Text style={styles.mapStatLabel}>Total</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Primary Unit Card */}
        {primary && (
          <View style={[styles.primaryCard, { backgroundColor: card, borderColor: border }]}>
            <View style={styles.primaryHeader}>
              <Text style={[styles.primaryLabel, { color: t2 }]}>PRIMARY RESPONDER</Text>
              <View style={[styles.statusBadge, { backgroundColor: statusColor(primary.status).bg }]}>
                <View style={[styles.statusDot, { backgroundColor: statusColor(primary.status).dot }]} />
                <Text style={[styles.statusText, { color: statusColor(primary.status).text }]}>{primary.status}</Text>
              </View>
            </View>

            <View style={styles.primaryBody}>
              <Image source={{ uri: 'https://i.pravatar.cc/100?img=33' }} style={styles.avatar} />
              <View style={styles.primaryInfo}>
                <Text style={[styles.primaryName, { color: t1 }]}>{primary.driverName}</Text>
                <Text style={[styles.primaryHosp, { color: t2 }]}>{primary.hospital?.name ?? 'Hospital pending'}</Text>
                <Text style={[styles.primaryId, { color: '#0EA5E9' }]}>ID: {primary.id.slice(0, 8).toUpperCase()}</Text>
              </View>
            </View>

            <View style={styles.primaryActions}>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: isDark ? '#164E63' : '#ECFEFF', borderColor: isDark ? '#0E7490' : '#A5F3FC' }]}
                onPress={() => Alert.alert('Call', 'Driver phone not available from current API.')}
              >
                <Ionicons name="call" size={18} color="#0891B2" />
                <Text style={styles.actionBtnText}>Call</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: isDark ? '#1E293B' : '#F1F5F9', borderColor: border }]}
                onPress={() => Alert.alert('Chat', 'Responder chat coming soon.')}
              >
                <Ionicons name="chatbubble-ellipses" size={18} color={t2} />
                <Text style={[styles.actionBtnText, { color: t2 }]}>Message</Text>
              </TouchableOpacity>
            </View>

            {primary.currentAssignment && (
              <View style={[styles.assignmentInfo, { backgroundColor: isDark ? '#1E293B' : '#FFF7ED', borderColor: isDark ? '#92400E' : '#FED7AA' }]}>
                <MaterialCommunityIcons name="alert-circle" size={16} color="#EA580C" />
                <Text style={styles.assignmentText}>
                  Case {primary.currentAssignment.id.slice(0, 8)} — Severity: {primary.currentAssignment.aiSeverity ?? 'ANALYZING'}
                </Text>
              </View>
            )}
          </View>
        )}

        {error && (
          <View style={styles.errorBox}>
            <MaterialCommunityIcons name="alert-circle-outline" size={16} color="#DC2626" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Fleet List */}
        <Text style={[styles.sectionTitle, { color: t1 }]}>All Units</Text>
        {loading && units.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: card, borderColor: border }]}>
            <ActivityIndicator size="small" color="#DC2626" />
            <Text style={[styles.emptyText, { color: t2 }]}>Loading fleet data...</Text>
          </View>
        ) : units.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: card, borderColor: border }]}>
            <Text style={[styles.emptyText, { color: t2 }]}>No ambulance units found.</Text>
          </View>
        ) : (
          units.map((u) => {
            const sc = statusColor(u.status);
            return (
              <View key={u.id} style={[styles.unitCard, { backgroundColor: card, borderColor: border }]}>
                <View style={styles.unitRow}>
                  <View style={[styles.unitIcon, { backgroundColor: sc.bg }]}>
                    <FontAwesome5 name="ambulance" size={14} color={sc.text} />
                  </View>
                  <View style={styles.unitInfo}>
                    <Text style={[styles.unitName, { color: t1 }]}>{u.driverName}</Text>
                    <Text style={[styles.unitHosp, { color: t2 }]}>{u.hospital?.name ?? 'Unassigned'}</Text>
                  </View>
                  <View style={[styles.statusPill, { backgroundColor: sc.bg }]}>
                    <View style={[styles.pillDot, { backgroundColor: sc.dot }]} />
                    <Text style={[styles.pillText, { color: sc.text }]}>{u.status}</Text>
                  </View>
                </View>
                <Text style={[styles.unitAction, { color: t2 }]}>{u.recommendedAction}</Text>
              </View>
            );
          })
        )}

        {/* Emergency Feed CTA */}
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => router.push('/activity')}
        >
          <Text style={styles.ctaText}>Open Emergency Feed</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFF" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 14 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerIcon: { width: 42, height: 42, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '700' },
  headerSub: { fontSize: 13, fontWeight: '500', marginTop: 1 },
  refreshBtn: { width: 40, height: 40, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  scroll: { paddingHorizontal: 20, paddingBottom: 120 },

  mapCard: { borderRadius: 24, overflow: 'hidden', borderWidth: 1, marginBottom: 16 },
  mapImage: { width: '100%', height: 220 },
  mapOverlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'space-between', padding: 16 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#22C55E', marginRight: 6 },
  liveText: { color: '#FFF', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  mapPin: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#DC2626', justifyContent: 'center', alignItems: 'center', alignSelf: 'center', borderWidth: 3, borderColor: '#FFF' },
  mapBottom: { flexDirection: 'row', gap: 8 },
  mapStat: { flex: 1, borderRadius: 12, paddingVertical: 8, alignItems: 'center' },
  mapStatNum: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  mapStatLabel: { fontSize: 11, fontWeight: '600', color: '#64748B', marginTop: 1 },

  primaryCard: { borderRadius: 20, borderWidth: 1, padding: 18, marginBottom: 16 },
  primaryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  primaryLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  statusDot: { width: 7, height: 7, borderRadius: 4, marginRight: 6 },
  statusText: { fontSize: 11, fontWeight: '700' },
  primaryBody: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 52, height: 52, borderRadius: 16 },
  primaryInfo: { flex: 1 },
  primaryName: { fontSize: 17, fontWeight: '700' },
  primaryHosp: { fontSize: 13, fontWeight: '500', marginTop: 2 },
  primaryId: { fontSize: 12, fontWeight: '600', marginTop: 3 },
  primaryActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 11, borderRadius: 14, borderWidth: 1 },
  actionBtnText: { fontSize: 14, fontWeight: '600', color: '#0891B2' },
  assignmentInfo: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, borderWidth: 1, marginTop: 14 },
  assignmentText: { fontSize: 12, fontWeight: '600', color: '#EA580C', flex: 1 },

  errorBox: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FEF2F2', borderRadius: 14, padding: 14, marginBottom: 16 },
  errorText: { flex: 1, color: '#DC2626', fontSize: 13, fontWeight: '500' },

  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  emptyCard: { borderRadius: 16, borderWidth: 1, padding: 24, alignItems: 'center', marginBottom: 16 },
  emptyText: { fontSize: 13, fontWeight: '500' },

  unitCard: { borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 10 },
  unitRow: { flexDirection: 'row', alignItems: 'center' },
  unitIcon: { width: 38, height: 38, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  unitInfo: { flex: 1 },
  unitName: { fontSize: 15, fontWeight: '600' },
  unitHosp: { fontSize: 12, fontWeight: '500', marginTop: 1 },
  statusPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  pillDot: { width: 6, height: 6, borderRadius: 3, marginRight: 5 },
  pillText: { fontSize: 10, fontWeight: '700' },
  unitAction: { fontSize: 12, fontWeight: '500', marginTop: 8 },

  ctaButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#DC2626', borderRadius: 16, paddingVertical: 16, marginTop: 8 },
  ctaText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
