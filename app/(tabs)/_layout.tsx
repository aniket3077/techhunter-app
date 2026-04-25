import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false, // Turned off labels globally out of all options to fully control them in the custom layout
        headerShown: false,
        tabBarStyle: [styles.tabBar, { backgroundColor: isDark ? '#1E2931' : '#FFFFFF' }],
        tabBarItemStyle: styles.tabBarItem,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOME',
          tabBarIcon: ({ focused }) => (
            focused ? (
              <View style={styles.activeTabPill}>
                <Ionicons size={16} name="home" color="#FFFFFF" />
                <Text style={styles.activeTabText} numberOfLines={1} adjustsFontSizeToFit>HOME</Text>
              </View>
            ) : (
              <View style={styles.inactiveTabContainer}>
                <View style={styles.iconWrapper}>
                  <Ionicons size={22} name="home-outline" color={isDark ? '#9AABBA' : '#8E9AAB'} />
                </View>
                <Text style={[styles.inactiveLabel, isDark && { color: '#9AABBA' }]} numberOfLines={1} adjustsFontSizeToFit>HOME</Text>
              </View>
            )
          ),
        }}
      />
      <Tabs.Screen
        name="hospitals"
        options={{
          title: 'AMBULANCE',
          tabBarIcon: ({ focused }) => (
            focused ? (
              <View style={styles.activeTabPill}>
                <View style={styles.medicalCrossBg}>
                  <FontAwesome5 size={10} name="plus" color="#D9363E" />
                </View>
                <Text style={styles.activeTabText} numberOfLines={1} adjustsFontSizeToFit>AMBULANCE</Text>
              </View>
            ) : (
              <View style={styles.inactiveTabContainer}>
                <View style={styles.iconWrapper}>
                  <FontAwesome5 size={20} name="plus-square" color={isDark ? '#9AABBA' : '#8E9AAB'} />
                </View>
                <Text style={[styles.inactiveLabel, isDark && { color: '#9AABBA' }]} numberOfLines={1} adjustsFontSizeToFit>AMBULANCE</Text>
              </View>
            )
          ),
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: 'ACTIVITY',
          tabBarIcon: ({ focused }) => (
            focused ? (
              <View style={styles.activeTabPill}>
                <MaterialCommunityIcons size={16} name="history" color="#FFFFFF" />
                <Text style={styles.activeTabText} numberOfLines={1} adjustsFontSizeToFit>ACTIVITY</Text>
              </View>
            ) : (
              <View style={styles.inactiveTabContainer}>
                <View style={styles.iconWrapper}>
                  <MaterialCommunityIcons size={24} name="history" color={isDark ? '#9AABBA' : '#8E9AAB'} />
                </View>
                <Text style={[styles.inactiveLabel, isDark && { color: '#9AABBA' }]} numberOfLines={1} adjustsFontSizeToFit>ACTIVITY</Text>
              </View>
            )
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'PEOPLE',
          tabBarIcon: ({ focused }) => (
            focused ? (
              <View style={styles.activeTabPill}>
                <Ionicons size={16} name="person" color="#FFFFFF" />
                <Text style={styles.activeTabText} numberOfLines={1} adjustsFontSizeToFit>PEOPLE</Text>
              </View>
            ) : (
              <View style={styles.inactiveTabContainer}>
                <View style={styles.iconWrapper}>
                  <Ionicons size={22} name="person-outline" color={isDark ? '#9AABBA' : '#8E9AAB'} />
                </View>
                <Text style={[styles.inactiveLabel, isDark && { color: '#9AABBA' }]} numberOfLines={1} adjustsFontSizeToFit>PEOPLE</Text>
              </View>
            )
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0,
    elevation: 20, 
    height: 70, // Slightly reduced to fit floating effect gracefully
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    position: 'absolute',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  tabBarItem: {
    // Let it use full height for centering
    justifyContent: 'center',
    alignItems: 'center',
  },
  inactiveTabContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50, // Fixed height to assure alignment
    width: '100%',
  },
  iconWrapper: {
    height: 24, // Fixed height so the text below always starts at the exact same Y position!
    justifyContent: 'center',
    alignItems: 'center',
  },
  inactiveLabel: {
    fontSize: 9, // Slightly smaller
    fontWeight: '800',
    color: '#8E9AAB',
    marginTop: 4,
  },
  activeTabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D9363E',
    paddingHorizontal: 8, // Tighter to prevent line break
    paddingVertical: 8,
    borderRadius: 20,
    height: 38,
    shadowColor: '#D9363E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  medicalCrossBg: {
    backgroundColor: '#FFFFFF',
    width: 14,
    height: 14,
    borderRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 10,
    marginLeft: 6, // Tighter gap
  },
});
