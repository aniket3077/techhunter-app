import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';
import * as Location from 'expo-location';
import { SOS_ENDPOINT } from '@/constants/api';

export default function DashboardScreen() {
  const router = useRouter();
  const [sendingSOS, setSendingSOS] = useState(false);
  
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const bgMain = isDark ? '#121C21' : '#F7F9FC';
  const bgCard = isDark ? '#1E2931' : '#FFF';
  const bgCardSecondary = isDark ? '#2A3A40' : '#B4C0C7';
  const textPrimary = isDark ? '#FFFFFF' : '#2A3A40';
  const textSecondary = isDark ? '#9AABBA' : '#6B7A82';
  const bgTeal = isDark ? '#004C53' : '#D5F0F2';
  const bgRedLight = isDark ? 'rgba(217, 54, 62, 0.2)' : '#FCE7E7';
  const bgGrey = isDark ? '#2A3A40' : '#E0E6ED';

  const handleSOS = async () => {
    try {
      setSendingSOS(true);
      
      // Request location permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Location Required',
          'Please enable location permissions to send an accurate emergency alert.',
          [{ text: 'OK' }]
        );
        return;
      }

      // Get current location
      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      // Send SOS to backend
      const response = await fetch(SOS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userPhone: '+15551234567', // TODO: Get from user profile
          userName: 'Emergency User', // TODO: Get from user profile
          locationLat: latitude,
          locationLng: longitude,
          aiSeverity: 'HIGH',
          aiDescription: 'Emergency SOS triggered from mobile app',
        }),
      });

      if (response.ok) {
        await response.json();
        Alert.alert(
          'Emergency Alert Sent',
          'Help is on the way! Your location has been shared with emergency services.',
          [
            { 
              text: 'View Status', 
              onPress: () => router.push('/activity')
            },
            { text: 'OK', style: 'cancel' }
          ]
        );
      } else {
        throw new Error('Failed to send emergency alert');
      }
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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgMain }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={24} color="#D9363E" />
            <Text style={[styles.headerTitle, isDark && { color: '#FFF' }]}>Medical Hub</Text>
          </View>
          <View style={[styles.avatarContainer, { backgroundColor: bgGrey }]}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=11' }} style={styles.avatar} />
          </View>
        </View>

        {/* SOS Section */}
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
          <Text style={[styles.sosSubtext, isDark && { color: '#FFF' }]}>
            {sendingSOS ? 'Sending Emergency Alert...' : 'Tap for Immediate Assistance'}
          </Text>
        </View>

        {/* Live Location Card */}
        <View style={[styles.locationCard, { backgroundColor: bgCardSecondary }]}>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveBadgeText}>LIVE LOCATION</Text>
          </View>
          <View style={styles.targetIconContainer}>
            <MaterialCommunityIcons name="target" size={24} color="#008287" />
          </View>
          
          {/* Map placeholder */}
          <MaterialCommunityIcons name="map-marker-path" size={80} color={isDark ? '#3E505B' : '#E0E6ED'} style={styles.mapIcon} />

          <View style={[styles.ambulancesInfo, { backgroundColor: bgCard }]}>
            <MaterialCommunityIcons name="ambulance" size={24} color="#D9363E" />
            <View style={styles.ambulancesTextContainer}>
              <Text style={[styles.ambulancesTitle, { color: textPrimary }]}>12 Ambulances nearby</Text>
              <Text style={[styles.ambulancesSubtitle, { color: textSecondary }]}>Estimated arrival: 4-6 mins</Text>
            </View>
          </View>
        </View>

        {/* Vitals Check Card */}
        <View style={[styles.vitalsCard, { backgroundColor: bgCard }]}>
          <View style={styles.vitalsHeader}>
            <Ionicons name="heart" size={20} color={isDark ? '#FFF' : '#00676E'} />
            <Text style={[styles.vitalsTitle, { color: textPrimary }]}>Vitals Check</Text>
          </View>
          
          <View style={styles.bpmContainer}>
            <Text style={[styles.bpmValue, { color: textPrimary }]}>72</Text>
            <Text style={[styles.bpmLabel, { color: textSecondary }]}>BPM</Text>
          </View>

          <View style={[styles.chartContainer, { backgroundColor: isDark ? '#121C21' : '#EAF6F7' }]}>
            <View style={[styles.bar, { height: 15 }]} />
            <View style={[styles.bar, { height: 25 }]} />
            <View style={[styles.bar, { height: 20 }]} />
            <View style={[styles.bar, { height: 35 }]} />
            <View style={[styles.bar, { height: 25 }]} />
            <View style={[styles.bar, { height: 15 }]} />
          </View>
          
          <View style={[styles.stableBadge, { backgroundColor: bgTeal }]}>
            <Text style={[styles.stableBadgeText, isDark && { color: '#FFF' }]}>STABLE</Text>
          </View>
        </View>

        {/* Grid Menu */}
        <View style={styles.gridContainer}>
          <TouchableOpacity style={[styles.gridItem, { backgroundColor: bgCard }]} onPress={() => router.push('/hospitals')}>
            <View style={[styles.gridIconContainer, { backgroundColor: bgRedLight }]}>
              <MaterialCommunityIcons name="ambulance" size={24} color="#D9363E" />
            </View>
            <Text style={[styles.gridItemText, { color: textPrimary }]}>Book{"\n"}Ambulance</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.gridItem, { backgroundColor: bgCard }]} onPress={() => router.push('/nearby')}>
            <View style={[styles.gridIconContainer, { backgroundColor: bgTeal }]}>
              <FontAwesome5 name="plus-square" size={20} color={isDark ? '#FFF' : '#00676E'} />
            </View>
            <Text style={[styles.gridItemText, { color: textPrimary }]}>Nearby{"\n"}Hospitals</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.gridItem, { backgroundColor: bgCard }]} onPress={() => router.push('/profile')}>
            <View style={[styles.gridIconContainer, { backgroundColor: bgTeal }]}>
              <FontAwesome5 name="briefcase-medical" size={20} color={isDark ? '#FFF' : '#00676E'} />
            </View>
            <Text style={[styles.gridItemText, { color: textPrimary }]}>First Aid{"\n"}Help</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.gridItem, { backgroundColor: bgCard }]} onPress={() => router.push('/profile')}>
            <View style={[styles.gridIconContainer, { backgroundColor: bgGrey }]}>
              <MaterialCommunityIcons name="card-account-phone" size={24} color={isDark ? '#FFF' : '#2A3A40'} />
            </View>
            <Text style={[styles.gridItemText, { color: textPrimary }]}>Emergency{"\n"}Contacts</Text>
          </TouchableOpacity>
        </View>

        {/* Medical Records Card */}
        <TouchableOpacity style={[styles.recordsCard, { backgroundColor: bgCard }]} onPress={() => router.push('/profile')}>
          <View style={styles.recordsIconContainer}>
            <MaterialCommunityIcons name="clipboard-text" size={32} color={isDark ? '#6B7A82' : '#A3AEB4'} />
          </View>
          <View style={styles.recordsTextContainer}>
            <Text style={[styles.recordsTitle, { color: textPrimary }]}>Medical{"\n"}Records{"\n"}Updated</Text>
            <Text style={[styles.recordsSubtitle, { color: textSecondary }]}>Your latest blood report was synced 2 hours ago.</Text>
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
  },
  sosSubtext: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D9363E',
  },
  locationCard: {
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
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
    marginBottom: 4,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 40,
    marginTop: 10,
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
