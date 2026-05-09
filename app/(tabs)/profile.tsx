import React from 'react';
import { View, StyleSheet, ScrollView, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS, SPACING, CATEGORY_COLORS } from '../../src/constants/theme';
import { sf, s, hp } from '../../src/utils/responsive';
import { useGameStore } from '../../src/store/useGameStore';
import { QUEST_DATA } from '../../src/constants/quests';
import { getCurrentDay, formatQuestDate } from '../../src/utils/dates';
import { GlowingText } from '../../src/components/ui/GlowingText';
import { SystemPanel } from '../../src/components/ui/SystemPanel';
import { ProgressBar } from '../../src/components/ui/ProgressBar';
import { RankBadge } from '../../src/components/profile/RankBadge';
import { StatsRadar } from '../../src/components/profile/StatsRadar';
import { LevelUpOverlay } from '../../src/components/animations/LevelUpOverlay';
import { QuestCompletePopup } from '../../src/components/animations/QuestCompletePopup';

export default function ProfileScreen() {
  const router = useRouter();
  const player = useGameStore(s => s.player);
  const pendingLevelUp = useGameStore(s => s.pendingLevelUp);
  const pendingQuestComplete = useGameStore(s => s.pendingQuestComplete);
  const dismissLevelUp = useGameStore(s => s.dismissLevelUp);
  const dismissQuestComplete = useGameStore(s => s.dismissQuestComplete);
  const questProgress = useGameStore(s => s.questProgress);

  const currentDay = getCurrentDay();
  const todayQuest = QUEST_DATA.find(q => q.day === currentDay);
  const todayProgress = todayQuest ? questProgress[todayQuest.day] : undefined;
  const todayStatus = todayProgress?.status ?? 'available';
  const todayCompleted = todayProgress?.completedSubQuests.length ?? 0;

  const completedQuestTitle = pendingQuestComplete
    ? QUEST_DATA.find(q => q.day === pendingQuestComplete)?.title || ''
    : '';

  const { level, xp, xpToNextLevel, rank, hp: playerHp, maxHp, mp, maxMp, stats, streak } = player;

  let totalXpEarned = 0;
  for (let l = 1; l < level; l++) totalXpEarned += l * 150;
  totalXpEarned += xp;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* System Header */}
        <View style={styles.header}>
          <Text style={styles.headerLabel}>HUNTER STATUS WINDOW</Text>
          <View style={styles.headerLine} />
        </View>

        {/* Rank & Level Card */}
        <SystemPanel glowColor={COLORS.primary}>
          <View style={styles.rankSection}>
            <RankBadge rank={rank} level={level} />
            <View style={styles.levelInfo}>
              <Text style={styles.levelLabel}>LEVEL</Text>
              <Text style={styles.levelValue}>{level}</Text>
              <Text style={styles.totalXp}>{totalXpEarned} TOTAL XP</Text>
            </View>
            <View style={styles.streakBadge}>
              <View style={styles.streakCircle}>
                <Text style={styles.streakValue}>{streak}</Text>
              </View>
              <Text style={styles.streakLabel}>STREAK</Text>
            </View>
          </View>

          <View style={styles.xpSection}>
            <ProgressBar
              current={xp}
              max={xpToNextLevel}
              color={COLORS.gold}
              label="EXPERIENCE"
              height={10}
            />
          </View>
        </SystemPanel>

        {/* HP & MP */}
        <View style={styles.barsRow}>
          <SystemPanel style={styles.barPanel} glowColor={COLORS.danger}>
            <ProgressBar current={playerHp} max={maxHp} color={COLORS.danger} label="HP" height={8} />
          </SystemPanel>
          <SystemPanel style={styles.barPanel} glowColor={COLORS.primary}>
            <ProgressBar current={mp} max={maxMp} color={COLORS.accent} label="MP" height={8} />
          </SystemPanel>
        </View>

        {/* Stats Radar */}
        <SystemPanel glowColor={COLORS.secondary}>
          <Text style={styles.sectionLabel}>ABILITY CHART</Text>
          <StatsRadar stats={stats} size={220} />
        </SystemPanel>

        {/* Today's Quest */}
        {todayQuest && (
          <TouchableOpacity
            onPress={() => {
              if (todayQuest.isBossFight) {
                router.push(`/boss/${todayQuest.day}`);
              } else {
                router.push(`/quest/${todayQuest.day}`);
              }
            }}
            activeOpacity={0.7}
          >
            <SystemPanel
              glowColor={todayQuest.isBossFight ? COLORS.danger : CATEGORY_COLORS[todayQuest.category]}
            >
              <View style={styles.todayHeader}>
                <Text style={[styles.sectionLabel, todayQuest.isBossFight && { color: COLORS.danger }]}>
                  {todayQuest.isBossFight ? 'BOSS RAID AVAILABLE' : "TODAY'S QUEST"}
                </Text>
                <Text style={[styles.todayStatus, { color: todayStatus === 'completed' ? COLORS.success : COLORS.warning }]}>
                  {todayStatus === 'completed' ? 'CLEAR' : `${todayCompleted}/${todayQuest.subQuests.length}`}
                </Text>
              </View>

              <Text
                style={[
                  styles.todayTitle,
                  { color: todayQuest.isBossFight ? COLORS.danger : CATEGORY_COLORS[todayQuest.category] },
                ]}
              >
                {todayQuest.title}
              </Text>

              {todayQuest.isBossFight && todayQuest.bossName && (
                <Text style={styles.bossName}>{todayQuest.bossName}</Text>
              )}

              <Text style={styles.todayDesc}>{todayQuest.description}</Text>

              <View style={styles.todayFooter}>
                <Text style={styles.todayXp}>+{todayQuest.xpReward} XP</Text>
                <Text style={styles.tapHint}>ENTER {'>>>'}</Text>
              </View>
            </SystemPanel>
          </TouchableOpacity>
        )}
      </ScrollView>

      <LevelUpOverlay visible={pendingLevelUp} newLevel={level} onDismiss={dismissLevelUp} />
      <QuestCompletePopup
        visible={pendingQuestComplete !== null}
        questTitle={completedQuestTitle}
        xpGained={pendingQuestComplete ? (QUEST_DATA.find(q => q.day === pendingQuestComplete)?.xpReward || 0) : 0}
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
  header: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
    gap: s(8),
  },
  headerLabel: {
    color: COLORS.textSystem,
    fontSize: sf(11),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
  headerLine: {
    width: s(40),
    height: 1,
    backgroundColor: COLORS.primary + '40',
  },
  rankSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  levelInfo: {
    alignItems: 'center',
  },
  levelLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
  levelValue: {
    color: COLORS.primary,
    fontSize: sf(38),
    fontFamily: FONTS.headingExtra,
    textShadowColor: COLORS.primaryGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    letterSpacing: 2,
  },
  totalXp: {
    color: COLORS.textMuted,
    fontSize: sf(8),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
    marginTop: s(2),
  },
  streakBadge: {
    alignItems: 'center',
    gap: s(4),
  },
  streakCircle: {
    width: s(44),
    height: s(44),
    borderRadius: s(22),
    borderWidth: 1.5,
    borderColor: COLORS.warning,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.warning + '10',
  },
  streakValue: {
    color: COLORS.warning,
    fontSize: sf(18),
    fontFamily: FONTS.headingExtra,
    textShadowColor: COLORS.warningGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  streakLabel: {
    color: COLORS.textMuted,
    fontSize: sf(7),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  xpSection: {
    marginTop: SPACING.sm,
  },
  barsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  barPanel: {
    flex: 1,
  },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
    marginBottom: SPACING.sm,
  },
  todayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  todayStatus: {
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  todayTitle: {
    fontSize: sf(17),
    fontFamily: FONTS.heading,
    letterSpacing: 1,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  bossName: {
    color: COLORS.danger,
    fontSize: sf(11),
    fontFamily: FONTS.body,
    letterSpacing: 1,
    marginTop: s(2),
    opacity: 0.8,
  },
  todayDesc: {
    color: COLORS.textMuted,
    fontSize: sf(11),
    fontFamily: FONTS.bodyRegular,
    marginTop: s(6),
    lineHeight: sf(17),
  },
  todayFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  todayXp: {
    color: COLORS.gold,
    fontSize: sf(13),
    fontFamily: FONTS.heading,
    letterSpacing: 1,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  tapHint: {
    color: COLORS.primary,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
  },
});
