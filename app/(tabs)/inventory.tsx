import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { COLORS, FONTS, SPACING } from '../../src/constants/theme';
import { sf, s, hp } from '../../src/utils/responsive';
import { useGameStore } from '../../src/store/useGameStore';
import { ACHIEVEMENTS } from '../../src/constants/achievements';
import { SystemPanel } from '../../src/components/ui/SystemPanel';

const ACHIEVEMENT_ICONS: Record<string, string> = {
  sword: '\u2694',
  fire: '\u2739',
  flame: '\u2737',
  crown: '\u265B',
  'arrow-up': '\u2191',
  star: '\u2605',
  trophy: '\u2654',
  shield: '\u2616',
  zap: '\u26A1',
  skull: '\u2620',
  code: '</>',
  'check-circle': '\u2713',
};

export default function InventoryScreen() {
  const player = useGameStore(s => s.player);
  const questProgress = useGameStore(s => s.questProgress);
  const completedQuests = Object.values(questProgress).filter(p => p.status === 'completed').length;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerLabel}>HUNTER INVENTORY</Text>
          <View style={styles.headerLine} />
          <Text style={styles.headerTitle}>ACHIEVEMENTS</Text>
        </View>

        {/* Streak Tracker */}
        <SystemPanel glowColor={COLORS.warning}>
          <Text style={styles.sectionLabel}>DAILY CHECK-IN</Text>
          <View style={styles.streakRow}>
            {Array.from({ length: 14 }, (_, i) => {
              const day = i + 1;
              const isCompleted = questProgress[day]?.status === 'completed';
              const isActive = day <= player.streak;
              return (
                <View key={day} style={styles.streakItem}>
                  <View
                    style={[
                      styles.streakDot,
                      isCompleted && styles.streakCompleted,
                      isActive && !isCompleted && styles.streakActive,
                    ]}
                  >
                    {isCompleted ? (
                      <Text style={styles.streakCheck}>{'\u2713'}</Text>
                    ) : (
                      <Text style={styles.streakDayNum}>{day}</Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
          <View style={styles.streakInfo}>
            <View style={styles.streakStat}>
              <Text style={styles.streakStatValue}>{player.streak}</Text>
              <Text style={styles.streakStatLabel}>STREAK</Text>
            </View>
            <View style={styles.streakDivider} />
            <View style={styles.streakStat}>
              <Text style={styles.streakStatValue}>{completedQuests}</Text>
              <Text style={styles.streakStatLabel}>CLEARED</Text>
            </View>
            <View style={styles.streakDivider} />
            <View style={styles.streakStat}>
              <Text style={styles.streakStatValue}>{player.achievements.length}</Text>
              <Text style={styles.streakStatLabel}>BADGES</Text>
            </View>
          </View>
        </SystemPanel>

        {/* Achievement Grid */}
        <SystemPanel glowColor={COLORS.gold}>
          <Text style={styles.sectionLabel}>
            BADGES ({player.achievements.length}/{ACHIEVEMENTS.length})
          </Text>
          <View style={styles.grid}>
            {ACHIEVEMENTS.map((ach, index) => {
              const unlocked = player.achievements.includes(ach.id);
              return (
                <Animated.View
                  key={ach.id}
                  entering={FadeInUp.delay(index * 50).duration(300)}
                  style={[styles.badge, unlocked && styles.badgeUnlocked]}
                >
                  <View style={[styles.badgeIconCircle, unlocked && styles.badgeIconUnlocked]}>
                    <Text style={[styles.badgeIcon, !unlocked && styles.badgeIconLocked]}>
                      {ACHIEVEMENT_ICONS[ach.icon] || '\u2605'}
                    </Text>
                  </View>
                  <Text style={[styles.badgeTitle, !unlocked && styles.badgeTitleLocked]}>
                    {unlocked ? ach.title : '???'}
                  </Text>
                  <Text style={styles.badgeDesc}>
                    {unlocked ? ach.description : 'LOCKED'}
                  </Text>
                </Animated.View>
              );
            })}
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
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
    marginBottom: SPACING.md,
  },
  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: s(4),
  },
  streakItem: {
    alignItems: 'center',
  },
  streakDot: {
    width: s(22),
    height: s(22),
    borderRadius: s(3),
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakCompleted: {
    backgroundColor: COLORS.success + '20',
    borderColor: COLORS.success,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  streakActive: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warning + '10',
  },
  streakCheck: {
    color: COLORS.success,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
  },
  streakDayNum: {
    color: COLORS.textMuted,
    fontSize: sf(7),
    fontFamily: FONTS.heading,
  },
  streakInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceBorder,
  },
  streakStat: {
    alignItems: 'center',
    gap: s(2),
  },
  streakStatValue: {
    color: COLORS.warning,
    fontSize: sf(20),
    fontFamily: FONTS.headingExtra,
    textShadowColor: COLORS.warningGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  streakStatLabel: {
    color: COLORS.textMuted,
    fontSize: sf(7),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  streakDivider: {
    width: 1,
    height: s(30),
    backgroundColor: COLORS.surfaceBorder,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  badge: {
    width: '31%',
    backgroundColor: COLORS.background,
    borderRadius: s(4),
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    padding: SPACING.md,
    alignItems: 'center',
  },
  badgeUnlocked: {
    borderColor: COLORS.gold + '30',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  badgeIconCircle: {
    width: s(36),
    height: s(36),
    borderRadius: s(18),
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    marginBottom: s(6),
  },
  badgeIconUnlocked: {
    borderColor: COLORS.gold + '40',
    backgroundColor: COLORS.gold + '10',
  },
  badgeIcon: {
    fontSize: sf(16),
    color: COLORS.gold,
  },
  badgeIconLocked: {
    opacity: 0.15,
    color: COLORS.textMuted,
  },
  badgeTitle: {
    color: COLORS.gold,
    fontSize: sf(8),
    fontFamily: FONTS.heading,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  badgeTitleLocked: {
    color: COLORS.textMuted,
  },
  badgeDesc: {
    color: COLORS.textMuted,
    fontSize: sf(7),
    fontFamily: FONTS.bodyRegular,
    textAlign: 'center',
    marginTop: s(2),
  },
});
