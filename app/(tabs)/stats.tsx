import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../src/constants/theme';
import { sf, s, hp } from '../../src/utils/responsive';
import { useGameStore } from '../../src/store/useGameStore';
import { SystemPanel } from '../../src/components/ui/SystemPanel';
import { ProgressBar } from '../../src/components/ui/ProgressBar';
import { StatsRadar } from '../../src/components/profile/StatsRadar';

const STAT_NAMES: { key: string; label: string; color: string }[] = [
  { key: 'coding', label: 'CODING', color: '#00d4ff' },
  { key: 'aptitude', label: 'APTITUDE', color: '#3d6bff' },
  { key: 'reasoning', label: 'REASONING', color: '#7c3aed' },
  { key: 'csFundamentals', label: 'CS FUNDAMENTALS', color: '#00ff7f' },
  { key: 'communication', label: 'COMMUNICATION', color: '#ff9500' },
];

export default function StatsScreen() {
  const stats = useGameStore(s => s.player.stats);
  const level = useGameStore(s => s.player.level);
  const rank = useGameStore(s => s.player.rank);

  const totalStatPoints = Object.values(stats).reduce((a, b) => a + b, 0);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerLabel}>HUNTER ANALYSIS</Text>
          <View style={styles.headerLine} />
          <Text style={styles.headerTitle}>STAT OVERVIEW</Text>
        </View>

        {/* Power Level */}
        <SystemPanel glowColor={COLORS.gold}>
          <View style={styles.powerRow}>
            <View>
              <Text style={styles.powerLabel}>TOTAL POWER</Text>
              <Text style={styles.powerValue}>{totalStatPoints}</Text>
            </View>
            <View style={styles.powerRight}>
              <Text style={styles.rankLabel}>RANK {rank}</Text>
              <Text style={styles.levelLabel2}>LV.{level}</Text>
            </View>
          </View>
        </SystemPanel>

        {/* Radar Chart */}
        <SystemPanel glowColor={COLORS.secondary}>
          <Text style={styles.sectionLabel}>ABILITY CHART</Text>
          <View style={styles.radarContainer}>
            <StatsRadar stats={stats} size={240} />
          </View>
        </SystemPanel>

        {/* Individual Stats */}
        <SystemPanel glowColor={COLORS.primary}>
          <Text style={styles.sectionLabel}>STAT BREAKDOWN</Text>
          <View style={styles.statsBreakdown}>
            {STAT_NAMES.map(({ key, label, color }) => (
              <View key={key} style={styles.statRow}>
                <ProgressBar
                  current={stats[key as keyof typeof stats]}
                  max={100}
                  color={color}
                  label={label}
                  height={8}
                />
              </View>
            ))}
          </View>
        </SystemPanel>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingTop: hp(7),
    paddingBottom: s(100),
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
    gap: s(4),
  },
  headerLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
  headerLine: {
    width: s(30),
    height: 1,
    backgroundColor: COLORS.primary + '40',
    marginVertical: s(4),
  },
  headerTitle: {
    color: COLORS.primary,
    fontSize: sf(20),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 3,
    textShadowColor: COLORS.primaryGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  powerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  powerLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
  },
  powerValue: {
    color: COLORS.gold,
    fontSize: sf(36),
    fontFamily: FONTS.headingExtra,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    letterSpacing: 2,
  },
  powerRight: {
    alignItems: 'flex-end',
    gap: s(2),
  },
  rankLabel: {
    color: COLORS.textSecondary,
    fontSize: sf(11),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  levelLabel2: {
    color: COLORS.textMuted,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
    marginBottom: SPACING.sm,
  },
  radarContainer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  statsBreakdown: {
    marginTop: SPACING.lg,
    gap: SPACING.lg,
  },
  statRow: {
    marginBottom: s(4),
  },
});
