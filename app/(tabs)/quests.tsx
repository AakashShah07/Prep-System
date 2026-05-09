import React from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS, SPACING } from '../../src/constants/theme';
import { sf, s, hp } from '../../src/utils/responsive';
import { useGameStore } from '../../src/store/useGameStore';
import { QUEST_DATA } from '../../src/constants/quests';
import { isDayUnlocked } from '../../src/utils/dates';
import { QuestCard } from '../../src/components/quests/QuestCard';
import { QuestStatus } from '../../src/types';

export default function QuestsScreen() {
  const router = useRouter();
  const questProgress = useGameStore(s => s.questProgress);

  const getStatus = (day: number): QuestStatus => {
    const progress = questProgress[day];
    if (progress) return progress.status;
    if (!isDayUnlocked(day)) return 'locked';
    return 'available';
  };

  const getCompletedCount = (day: number): number => {
    return questProgress[day]?.completedSubQuests.length || 0;
  };

  const completedCount = Object.values(questProgress).filter(p => p.status === 'completed').length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>QUEST BOARD</Text>
        <View style={styles.headerLine} />
        <Text style={styles.headerTitle}>14-DAY CAMPAIGN</Text>
        <Text style={styles.headerSub}>{completedCount}/14 QUESTS CLEARED</Text>

        {/* Overall progress bar */}
        <View style={styles.overallProgress}>
          <View style={styles.overallTrack}>
            <View style={[styles.overallFill, { width: `${(completedCount / 14) * 100}%` }]} />
          </View>
        </View>
      </View>

      <FlatList
        data={QUEST_DATA}
        keyExtractor={item => `quest-${item.day}`}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const status = getStatus(item.day);
          return (
            <QuestCard
              quest={item}
              status={status}
              completedCount={getCompletedCount(item.day)}
              index={index}
              onPress={() => {
                if (item.isBossFight) {
                  router.push(`/boss/${item.day}`);
                } else {
                  router.push(`/quest/${item.day}`);
                }
              }}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: hp(7),
    paddingBottom: SPACING.lg,
    gap: s(4),
    paddingHorizontal: SPACING.lg,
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
  headerSub: {
    color: COLORS.textSecondary,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
  },
  overallProgress: {
    width: '80%',
    marginTop: s(8),
  },
  overallTrack: {
    height: s(3),
    backgroundColor: COLORS.surfaceBorder,
    borderRadius: s(1),
    overflow: 'hidden',
  },
  overallFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: s(1),
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  list: {
    padding: SPACING.lg,
    paddingBottom: s(100),
  },
});
