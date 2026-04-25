import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

type TabIconProps = {
  focused: boolean;
  isDark: boolean;
  label: string;
  renderIcon: (color: string, size: number) => React.ReactNode;
};

function TabIcon({ focused, isDark, label, renderIcon }: TabIconProps) {
  const iconColor = focused ? '#FFFFFF' : isDark ? '#9AABBA' : '#64748B';
  const labelColor = focused ? (isDark ? '#FFFFFF' : '#0F172A') : isDark ? '#8DA0AF' : '#6B7A82';

  return (
    <View style={styles.tabIconRoot}>
      <View
        style={[
          styles.iconBubble,
          focused && styles.iconBubbleActive,
          !focused && { backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.04)' },
        ]}
      >
        {renderIcon(iconColor, focused ? 19 : 20)}
      </View>
      <Text style={[styles.tabLabel, { color: labelColor }]}>{label}</Text>
    </View>
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: [
          styles.tabBar,
          {
            backgroundColor: isDark ? 'rgba(18, 28, 33, 0.96)' : 'rgba(255, 255, 255, 0.96)',
            borderColor: isDark ? 'rgba(154, 171, 186, 0.12)' : 'rgba(15, 23, 42, 0.08)',
          },
        ],
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              isDark={isDark}
              label="Home"
              renderIcon={(color, size) => <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="hospitals"
        options={{
          title: 'Track',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              isDark={isDark}
              label="Track"
              renderIcon={(color, size) => (
                <FontAwesome5 name={focused ? 'ambulance' : 'plus-square'} size={size - 1} color={color} />
              )}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: 'Feed',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              isDark={isDark}
              label="Feed"
              renderIcon={(color, size) => (
                <MaterialCommunityIcons name={focused ? 'pulse' : 'history'} size={size + 1} color={color} />
              )}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              isDark={isDark}
              label="Profile"
              renderIcon={(color, size) => (
                <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />
              )}
            />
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
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 16,
    height: 84,
    borderRadius: 30,
    borderWidth: 1,
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 8,
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 18,
  },
  tabBarItem: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconRoot: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  iconBubble: {
    width: 44,
    height: 44,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBubbleActive: {
    backgroundColor: '#D9363E',
    shadowColor: '#D9363E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.24,
    shadowRadius: 14,
    elevation: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '800',
  },
});
