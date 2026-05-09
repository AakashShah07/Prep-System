import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '../../src/constants/theme';
import { sf, s } from '../../src/utils/responsive';

function TabIcon({ name, focused, icon }: { name: string; focused: boolean; icon: string }) {
  return (
    <View style={styles.tabItem}>
      <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>{icon}</Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{name}</Text>
      {focused && (
        <View style={styles.activeIndicator}>
          <View style={styles.activeDot} />
        </View>
      )}
    </View>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  // Ensure tab bar sits above Android nav bar / iPhone home indicator
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'android' ? s(12) : 0);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: [styles.tabBar, { height: s(60) + bottomPadding, paddingBottom: bottomPadding }],
        tabBarShowLabel: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
      }}
    >
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="STATUS" focused={focused} icon="II" />,
        }}
      />
      <Tabs.Screen
        name="quests"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="QUESTS" focused={focused} icon="III" />,
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="STATS" focused={focused} icon="IV" />,
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="ITEMS" focused={focused} icon="V" />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="GEAR" focused={focused} icon="VI" />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.surface,
    borderTopColor: COLORS.surfaceBorder,
    borderTopWidth: 1,
    paddingTop: s(8),
    elevation: 20,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(3),
    position: 'relative',
  },
  tabIcon: {
    fontSize: sf(14),
    fontFamily: FONTS.heading,
    color: COLORS.textMuted,
    letterSpacing: 1,
    opacity: 0.5,
  },
  tabIconActive: {
    opacity: 1,
    color: COLORS.primary,
    textShadowColor: COLORS.primaryGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  tabLabel: {
    fontSize: sf(7),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
    color: COLORS.textMuted,
  },
  tabLabelActive: {
    color: COLORS.primary,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: s(-6),
    alignItems: 'center',
  },
  activeDot: {
    width: s(16),
    height: s(2),
    backgroundColor: COLORS.primary,
    borderRadius: 1,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
});
