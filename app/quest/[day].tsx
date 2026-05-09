import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { COLORS, FONTS, SPACING, CATEGORY_COLORS } from '../../src/constants/theme';
import { sf, s, hp, wp } from '../../src/utils/responsive';
import { useGameStore } from '../../src/store/useGameStore';
import { QUEST_DATA } from '../../src/constants/quests';
import { formatQuestDate } from '../../src/utils/dates';
import { SystemPanel } from '../../src/components/ui/SystemPanel';
import { ProgressBar } from '../../src/components/ui/ProgressBar';
import { SubQuestItem } from '../../src/components/quests/SubQuestItem';
import { QuestCompletePopup } from '../../src/components/animations/QuestCompletePopup';
import { LevelUpOverlay } from '../../src/components/animations/LevelUpOverlay';
import { useCountdown } from '../../src/hooks/useCountdown';
import { NeonButton } from '../../src/components/ui/NeonButton';

export default function QuestDetailScreen() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const router = useRouter();
  const dayNum = parseInt(day, 10);
  const quest = QUEST_DATA.find(q => q.day === dayNum);

  const completedSubQuests = useGameStore(s => s.questProgress[dayNum]?.completedSubQuests) ?? [];
  const player = useGameStore(s => s.player);
  const pendingLevelUp = useGameStore(s => s.pendingLevelUp);
  const pendingQuestComplete = useGameStore(s => s.pendingQuestComplete);
  const dismissLevelUp = useGameStore(s => s.dismissLevelUp);
  const dismissQuestComplete = useGameStore(s => s.dismissQuestComplete);

  // Find first timed sub-quest for timer
  const timedQuest = quest?.subQuests.find(sq => sq.timerMinutes && !completedSubQuests.includes(sq.id));
  const timer = useCountdown(timedQuest?.timerMinutes || 0);

  if (!quest) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>QUEST DATA NOT FOUND</Text>
      </View>
    );
  }

  const categoryColor = CATEGORY_COLORS[quest.category] || COLORS.primary;
  const completedCount = completedSubQuests.length;
  const totalCount = quest.subQuests.length;
  const isComplete = completedCount >= totalCount;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>{'<<<'} RETREAT</Text>
        </TouchableOpacity>

        {/* Quest Header */}
        <SystemPanel glowColor={categoryColor}>
          <View style={styles.questMeta}>
            <View style={[styles.dayBadge, { borderColor: categoryColor + '40' }]}>
              <Text style={[styles.dayText, { color: categoryColor }]}>DAY {quest.day}</Text>
            </View>
            <Text style={styles.dateText}>{formatQuestDate(quest.date)}</Text>
            <View style={[styles.categoryBadge, { backgroundColor: categoryColor + '15', borderColor: categoryColor + '30' }]}>
              <Text style={[styles.categoryText, { color: categoryColor }]}>{quest.category.toUpperCase()}</Text>
            </View>
          </View>

          <Text style={[styles.questTitle, { color: categoryColor, textShadowColor: categoryColor }]}>
            {quest.title}
          </Text>

          <Text style={styles.description}>{quest.description}</Text>

          {/* Progress */}
          <View style={styles.progressSection}>
            <ProgressBar
              current={completedCount}
              max={totalCount}
              color={isComplete ? COLORS.success : categoryColor}
              label={isComplete ? 'QUEST CLEAR' : 'PROGRESS'}
              height={10}
            />
          </View>

          {/* Rewards */}
          <View style={styles.rewardsRow}>
            <View style={styles.rewardItem}>
              <Text style={styles.rewardLabel}>XP</Text>
              <Text style={styles.rewardValue}>+{quest.xpReward}</Text>
            </View>
            {quest.statRewards && Object.entries(quest.statRewards).map(([stat, val]) => (
              <View key={stat} style={styles.rewardItem}>
                <Text style={styles.rewardLabel}>{stat.replace(/([A-Z])/g, ' $1').trim().toUpperCase().slice(0, 6)}</Text>
                <Text style={[styles.rewardValue, { color: COLORS.accent }]}>+{val}</Text>
              </View>
            ))}
          </View>
        </SystemPanel>

        {/* Timer (if quest has timed tasks) */}
        {timedQuest && (
          <SystemPanel glowColor={COLORS.warning}>
            <View style={styles.timerSection}>
              <Text style={styles.timerLabel}>COUNTDOWN TIMER</Text>
              <Text style={styles.timerDisplay}>{timer.display}</Text>
              <View style={styles.timerButtons}>
                {!timer.isRunning ? (
                  <NeonButton title="START" onPress={timer.start} color={COLORS.success} style={styles.timerBtn} />
                ) : (
                  <NeonButton title="PAUSE" onPress={timer.pause} color={COLORS.warning} style={styles.timerBtn} />
                )}
                <NeonButton title="RESET" onPress={timer.reset} color={COLORS.textMuted} variant="outline" style={styles.timerBtn} />
              </View>
              {timer.isComplete && (
                <Text style={styles.timerDone}>TIME'S UP!</Text>
              )}
            </View>
          </SystemPanel>
        )}

        {/* Sub Quests */}
        <View style={styles.subQuestsSection}>
          <Text style={styles.sectionLabel}>
            OBJECTIVES ({completedCount}/{totalCount})
          </Text>
          <View style={styles.subQuestsList}>
            {quest.subQuests.map((sq, index) => (
              <SubQuestItem
                key={sq.id}
                subQuest={sq}
                day={dayNum}
                index={index}
                isCompleted={completedSubQuests.includes(sq.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <LevelUpOverlay visible={pendingLevelUp} newLevel={player.level} onDismiss={dismissLevelUp} />
      <QuestCompletePopup
        visible={pendingQuestComplete === dayNum}
        questTitle={quest.title}
        xpGained={quest.xpReward}
        onDismiss={dismissQuestComplete}
      />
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
  errorText: {
    color: COLORS.danger,
    fontSize: sf(14),
    fontFamily: FONTS.heading,
    textAlign: 'center',
    marginTop: hp(40),
    letterSpacing: 3,
  },
  backButton: {
    marginBottom: SPACING.lg,
    alignSelf: 'flex-start',
  },
  backText: {
    color: COLORS.textSecondary,
    fontSize: sf(11),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  questMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  dayBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: s(2),
    borderRadius: s(2),
    borderWidth: 1,
    backgroundColor: COLORS.background,
  },
  dayText: {
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  dateText: {
    color: COLORS.textMuted,
    fontSize: sf(10),
    fontFamily: FONTS.bodyRegular,
    flex: 1,
  },
  categoryBadge: {
    paddingHorizontal: s(6),
    paddingVertical: s(2),
    borderRadius: s(2),
    borderWidth: 1,
  },
  categoryText: {
    fontSize: sf(7),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  questTitle: {
    fontSize: sf(20),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 1,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: sf(12),
    fontFamily: FONTS.body,
    marginTop: SPACING.sm,
    lineHeight: sf(19),
    letterSpacing: 0.3,
  },
  progressSection: {
    marginTop: SPACING.lg,
  },
  rewardsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  rewardItem: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingVertical: s(4),
    borderRadius: s(2),
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    alignItems: 'center',
    gap: s(2),
  },
  rewardLabel: {
    color: COLORS.textMuted,
    fontSize: sf(7),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  rewardValue: {
    color: COLORS.gold,
    fontSize: sf(13),
    fontFamily: FONTS.headingExtra,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
  timerSection: {
    alignItems: 'center',
    gap: s(10),
  },
  timerLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
  },
  timerDisplay: {
    color: COLORS.warning,
    fontSize: sf(44),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 4,
    textShadowColor: COLORS.warningGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  timerButtons: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  timerBtn: {
    minWidth: s(90),
  },
  timerDone: {
    color: COLORS.danger,
    fontSize: sf(14),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 4,
    textShadowColor: COLORS.dangerGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  subQuestsSection: {
    marginTop: SPACING.xl,
  },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
    marginBottom: SPACING.md,
  },
  subQuestsList: {
    gap: 0,
  },
});
