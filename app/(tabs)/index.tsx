import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={24} color="#D9363E" />
            <Text style={styles.headerTitle}>Medical Hub</Text>
          </View>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=11' }} style={styles.avatar} />
          </View>
        </View>

        {/* SOS Section */}
        <View style={styles.sosContainer}>
          <TouchableOpacity style={styles.sosButton} activeOpacity={0.8}>
            <MaterialCommunityIcons name="asterisk" size={48} color="#FFF" />
            <Text style={styles.sosText}>SOS</Text>
            
            <View style={styles.micButton}>
              <Ionicons name="mic" size={24} color="#FFF" />
            </View>
          </TouchableOpacity>
          <Text style={styles.sosSubtext}>Tap for Immediate Assistance</Text>
        </View>

        {/* Live Location Card */}
        <View style={styles.locationCard}>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveBadgeText}>LIVE LOCATION</Text>
          </View>
          <View style={styles.targetIconContainer}>
            <MaterialCommunityIcons name="target" size={24} color="#008287" />
          </View>
          
          {/* Map placeholder */}
          <MaterialCommunityIcons name="map-marker-path" size={80} color="#E0E6ED" style={styles.mapIcon} />

          <View style={styles.ambulancesInfo}>
            <MaterialCommunityIcons name="ambulance" size={24} color="#D9363E" />
            <View style={styles.ambulancesTextContainer}>
              <Text style={styles.ambulancesTitle}>12 Ambulances nearby</Text>
              <Text style={styles.ambulancesSubtitle}>Estimated arrival: 4-6 mins</Text>
            </View>
          </View>
        </View>

        {/* Vitals Check Card */}
        <View style={styles.vitalsCard}>
          <View style={styles.vitalsHeader}>
            <Ionicons name="heart" size={20} color="#00676E" />
            <Text style={styles.vitalsTitle}>Vitals Check</Text>
          </View>
          
          <View style={styles.bpmContainer}>
            <Text style={styles.bpmValue}>72</Text>
            <Text style={styles.bpmLabel}>BPM</Text>
          </View>

          <View style={styles.chartContainer}>
            <View style={[styles.bar, { height: 15 }]} />
            <View style={[styles.bar, { height: 25 }]} />
            <View style={[styles.bar, { height: 20 }]} />
            <View style={[styles.bar, { height: 35 }]} />
            <View style={[styles.bar, { height: 25 }]} />
            <View style={[styles.bar, { height: 15 }]} />
          </View>
          
          <View style={styles.stableBadge}>
            <Text style={styles.stableBadgeText}>STABLE</Text>
          </View>
        </View>

        {/* Grid Menu */}
        <View style={styles.gridContainer}>
          <TouchableOpacity style={styles.gridItem}>
            <View style={[styles.gridIconContainer, { backgroundColor: '#FCE7E7' }]}>
              <MaterialCommunityIcons name="ambulance" size={24} color="#D9363E" />
            </View>
            <Text style={styles.gridItemText}>Book{"\n"}Ambulance</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.gridItem}>
            <View style={[styles.gridIconContainer, { backgroundColor: '#D5F0F2' }]}>
              <FontAwesome5 name="plus-square" size={20} color="#00676E" />
            </View>
            <Text style={styles.gridItemText}>Nearby{"\n"}Hospitals</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.gridItem}>
            <View style={[styles.gridIconContainer, { backgroundColor: '#D5F0F2' }]}>
              <FontAwesome5 name="briefcase-medical" size={20} color="#00676E" />
            </View>
            <Text style={styles.gridItemText}>First Aid{"\n"}Help</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.gridItem}>
            <View style={[styles.gridIconContainer, { backgroundColor: '#E0E6ED' }]}>
              <MaterialCommunityIcons name="card-account-phone" size={24} color="#2A3A40" />
            </View>
            <Text style={styles.gridItemText}>Emergency{"\n"}Contacts</Text>
          </TouchableOpacity>
        </View>

        {/* Medical Records Card */}
        <TouchableOpacity style={styles.recordsCard}>
          <View style={styles.recordsIconContainer}>
            <MaterialCommunityIcons name="clipboard-text" size={32} color="#A3AEB4" />
          </View>
          <View style={styles.recordsTextContainer}>
            <Text style={styles.recordsTitle}>Medical{"\n"}Records{"\n"}Updated</Text>
            <Text style={styles.recordsSubtitle}>Your latest blood report was synced 2 hours ago.</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#A3AEB4" />
        </TouchableOpacity>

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
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  sosContainer: {
    alignItems: 'center',
    marginVertical: 20,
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
    borderColor: '#F7F9FC',
  },
  sosSubtext: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D9363E',
  },
  locationCard: {
    backgroundColor: '#B4C0C7',
    borderRadius: 24,
    padding: 16,
    height: 180,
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
    top: 50,
    opacity: 0.2,
  },
  ambulancesInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    marginTop: 'auto',
  },
  ambulancesTextContainer: {
    marginLeft: 12,
  },
  ambulancesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2A3A40',
  },
  ambulancesSubtitle: {
    fontSize: 12,
    color: '#6B7A82',
    marginTop: 2,
  },
  vitalsCard: {
    backgroundColor: '#FFF',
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
    color: '#2A3A40',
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
    color: '#2A3A40',
    lineHeight: 40,
  },
  bpmLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6B7A82',
    marginLeft: 4,
    marginBottom: 4,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 40,
    marginTop: 10,
    backgroundColor: '#EAF6F7',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingTop: 10,
  },
  bar: {
    width: '15%',
    backgroundColor: '#00676E',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  stableBadge: {
    backgroundColor: '#D1F2F2',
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
    backgroundColor: '#FFF',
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
    color: '#2A3A40',
    textAlign: 'center',
    lineHeight: 20,
  },
  recordsCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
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
    color: '#2A3A40',
    marginBottom: 4,
  },
  recordsSubtitle: {
    fontSize: 12,
    color: '#6B7A82',
    lineHeight: 18,
  },
});
