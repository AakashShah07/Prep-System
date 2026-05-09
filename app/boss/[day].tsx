import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Text, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withRepeat,
  withSpring,
  FadeIn,
  Easing,
} from 'react-native-reanimated';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SPACING } from '../../src/constants/theme';
import { sf, s, hp, wp } from '../../src/utils/responsive';
import { useGameStore } from '../../src/store/useGameStore';
import { useSound } from '../../src/hooks/useSound';
import { QUEST_DATA } from '../../src/constants/quests';
import { SystemPanel } from '../../src/components/ui/SystemPanel';
import { SubQuestItem } from '../../src/components/quests/SubQuestItem';
import { LevelUpOverlay } from '../../src/components/animations/LevelUpOverlay';

export default function BossFightScreen() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const router = useRouter();
  const dayNum = parseInt(day, 10);
  const quest = QUEST_DATA.find(q => q.day === dayNum);

  const completedSubQuests = useGameStore(s => s.questProgress[dayNum]?.completedSubQuests) ?? [];
  const player = useGameStore(s => s.player);
  const pendingLevelUp = useGameStore(s => s.pendingLevelUp);
  const dismissLevelUp = useGameStore(s => s.dismissLevelUp);
  const hapticsEnabled = useGameStore(s => s.settings.hapticsEnabled);
  const { playSound } = useSound();

  const [showIntro, setShowIntro] = useState(true);

  const introOpacity = useSharedValue(1);
  const bossNameScale = useSharedValue(0);
  const bossTitleOpacity = useSharedValue(0);
  const lineWidth = useSharedValue(0);
  const screenFlash = useSharedValue(0);
  const bossGlow = useSharedValue(0.2);
  const warningPulse = useSharedValue(0);

  useEffect(() => {
    if (showIntro) {
      if (hapticsEnabled) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      playSound('boss_intro');

      screenFlash.value = withSequence(
        withTiming(0.9, { duration: 80 }),
        withTiming(0, { duration: 400 })
      );
      warningPulse.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 500 }),
          withTiming(0.3, { duration: 500 })
        ),
        3
      );
      bossNameScale.value = withDelay(500, withSpring(1, { damping: 6, stiffness: 100 }));
      lineWidth.value = withDelay(700, withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) }));
      bossTitleOpacity.value = withDelay(1000, withTiming(1, { duration: 400 }));

      const timer = setTimeout(() => {
        introOpacity.value = withTiming(0, { duration: 600 });
        setTimeout(() => setShowIntro(false), 600);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showIntro]);

  useEffect(() => {
    bossGlow.value = withRepeat(withTiming(0.6, { duration: 1500 }), -1, true);
  }, []);

  const introStyle = useAnimatedStyle(() => ({ opacity: introOpacity.value }));
  const flashStyle = useAnimatedStyle(() => ({ opacity: screenFlash.value }));
  const nameStyle = useAnimatedStyle(() => ({ transform: [{ scale: bossNameScale.value }] }));
  const titleStyle = useAnimatedStyle(() => ({ opacity: bossTitleOpacity.value }));
  const lineStyle = useAnimatedStyle(() => ({ transform: [{ scaleX: lineWidth.value }] }));
  const glowStyle = useAnimatedStyle(() => ({ shadowOpacity: bossGlow.value }));
  const warningStyle = useAnimatedStyle(() => ({ opacity: warningPulse.value }));

  if (!quest) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>BOSS DATA NOT FOUND</Text>
      </View>
    );
  }

  const completedCount = completedSubQuests.length;
  const totalCount = quest.subQuests.length;
  const isDefeated = completedCount >= totalCount;
  const bossHpPercent = ((totalCount - completedCount) / totalCount) * 100;

  if (showIntro) {
    return (
      <View style={styles.container}>
        <Animated.View style={[styles.flash, flashStyle]} />
        <Animated.View style={[styles.introContainer, introStyle]}>
          {/* Corner brackets */}
          <View style={styles.introCornerTL} />
          <View style={styles.introCornerTR} />
          <View style={styles.introCornerBL} />
          <View style={styles.introCornerBR} />

          <Animated.View style={warningStyle}>
            <Text style={styles.warningText}>{'! ! !'} BOSS RAID INITIATED {'! ! !'}</Text>
          </Animated.View>

          <Animated.View style={[styles.introLine, lineStyle]} />

          <Animated.View style={nameStyle}>
            <Text style={styles.bossNameIntro}>{quest.bossName}</Text>
          </Animated.View>

          <Animated.View style={[styles.introLine, lineStyle]} />

          <Animated.View style={titleStyle}>
            <Text style={styles.bossSubtitle}>DAY {quest.day} // {quest.title.toUpperCase()}</Text>
          </Animated.View>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>{'<<<'} RETREAT</Text>
        </TouchableOpacity>

        {/* Boss Header */}
        <Animated.View style={[styles.bossHeader, { shadowColor: COLORS.danger }, glowStyle]}>
          <View style={styles.bossCornerTL} />
          <View style={styles.bossCornerBR} />

          <Text style={styles.bossStatusLabel}>
            {isDefeated ? 'BOSS DEFEATED' : 'BOSS RAID IN PROGRESS'}
          </Text>

          <Text style={styles.bossNameText}>{quest.bossName}</Text>

          {/* Boss HP Bar */}
          <View style={styles.bossHpSection}>
            <View style={styles.bossHpHeader}>
              <Text style={styles.bossHpLabel}>BOSS HP</Text>
              <Text style={[styles.bossHpValue, isDefeated && { color: COLORS.success }]}>
                {isDefeated ? 'ELIMINATED' : `${totalCount - completedCount}/${totalCount}`}
              </Text>
            </View>
            <View style={styles.bossHpTrack}>
              <Animated.View
                style={[
                  styles.bossHpFill,
                  {
                    width: `${bossHpPercent}%`,
                    backgroundColor: isDefeated ? COLORS.success :
                      bossHpPercent > 50 ? COLORS.danger : COLORS.warning,
                  },
                ]}
              />
              {quest.subQuests.map((_, i) => (
                <View
                  key={i}
                  style={[styles.hpSegment, { left: `${((i + 1) / totalCount) * 100}%` }]}
                />
              ))}
            </View>
          </View>
        </Animated.View>

        {/* Attack Phases */}
        <View style={styles.phasesSection}>
          <Text style={styles.sectionLabel}>ATTACK PHASES</Text>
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

        {/* Victory Banner */}
        {isDefeated && (
          <Animated.View entering={FadeIn.delay(300).duration(500)}>
            <SystemPanel glowColor={COLORS.gold}>
              <View style={styles.victoryBanner}>
                <Text style={styles.victoryText}>VICTORY</Text>
                <View style={styles.victoryLine} />
                <Text style={styles.victorySubtext}>{quest.bossName} has been eliminated</Text>
                <View style={styles.rewardsRow}>
                  <View style={styles.rewardItem}>
                    <Text style={styles.rewardLabel}>XP</Text>
                    <Text style={styles.rewardValue}>+{quest.xpReward}</Text>
                  </View>
                  {quest.statRewards && Object.entries(quest.statRewards).map(([stat, val]) => (
                    <View key={stat} style={styles.rewardItem}>
                      <Text style={styles.rewardLabel}>{stat.slice(0, 4).toUpperCase()}</Text>
                      <Text style={[styles.rewardValue, { color: COLORS.accent }]}>+{val}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </SystemPanel>
          </Animated.View>
        )}
      </ScrollView>

      <LevelUpOverlay visible={pendingLevelUp} newLevel={player.level} onDismiss={dismissLevelUp} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: sf(14),
    fontFamily: FONTS.heading,
    textAlign: 'center',
    marginTop: hp(40),
    letterSpacing: 3,
  },
  flash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.danger,
    zIndex: 10,
  },
  introContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: s(18),
  },
  introCornerTL: { position: 'absolute', top: s(50), left: s(25), width: s(25), height: s(25), borderTopWidth: 1, borderLeftWidth: 1, borderColor: COLORS.danger, opacity: 0.4 },
  introCornerTR: { position: 'absolute', top: s(50), right: s(25), width: s(25), height: s(25), borderTopWidth: 1, borderRightWidth: 1, borderColor: COLORS.danger, opacity: 0.4 },
  introCornerBL: { position: 'absolute', bottom: s(50), left: s(25), width: s(25), height: s(25), borderBottomWidth: 1, borderLeftWidth: 1, borderColor: COLORS.danger, opacity: 0.4 },
  introCornerBR: { position: 'absolute', bottom: s(50), right: s(25), width: s(25), height: s(25), borderBottomWidth: 1, borderRightWidth: 1, borderColor: COLORS.danger, opacity: 0.4 },
  warningText: {
    color: COLORS.danger,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
  introLine: {
    width: wp(70),
    height: 1,
    backgroundColor: COLORS.danger,
    shadowColor: COLORS.danger,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  bossNameIntro: {
    color: COLORS.danger,
    fontSize: sf(24),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 3,
    textAlign: 'center',
    textShadowColor: COLORS.dangerGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  bossSubtitle: {
    color: COLORS.textSecondary,
    fontSize: sf(11),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingTop: hp(7),
    paddingBottom: s(100),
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
  bossHeader: {
    backgroundColor: COLORS.surface,
    borderRadius: s(4),
    borderWidth: 1,
    borderColor: COLORS.danger + '30',
    padding: SPACING.xl,
    marginBottom: SPACING.xl,
    alignItems: 'center',
    gap: s(8),
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
    elevation: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  bossCornerTL: { position: 'absolute', top: 0, left: 0, width: s(14), height: s(14), borderTopWidth: 2, borderLeftWidth: 2, borderColor: COLORS.danger, opacity: 0.5 },
  bossCornerBR: { position: 'absolute', bottom: 0, right: 0, width: s(14), height: s(14), borderBottomWidth: 2, borderRightWidth: 2, borderColor: COLORS.danger, opacity: 0.5 },
  bossStatusLabel: {
    color: COLORS.danger,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
  bossNameText: {
    color: COLORS.danger,
    fontSize: sf(20),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 2,
    textAlign: 'center',
    textShadowColor: COLORS.dangerGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  bossHpSection: { width: '100%', marginTop: SPACING.md },
  bossHpHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: s(6) },
  bossHpLabel: { color: COLORS.danger, fontSize: sf(9), fontFamily: FONTS.heading, letterSpacing: 3 },
  bossHpValue: { color: COLORS.danger, fontSize: sf(10), fontFamily: FONTS.heading, letterSpacing: 1 },
  bossHpTrack: {
    height: s(18),
    backgroundColor: COLORS.background,
    borderRadius: s(2),
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  bossHpFill: {
    height: '100%',
    borderRadius: s(2),
    shadowColor: COLORS.danger,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  hpSegment: {
    position: 'absolute', top: 0, bottom: 0, width: 2,
    backgroundColor: COLORS.background + '88',
  },
  phasesSection: { marginBottom: SPACING.xl },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
    marginBottom: SPACING.md,
  },
  victoryBanner: { alignItems: 'center', gap: s(8) },
  victoryText: {
    color: COLORS.gold,
    fontSize: sf(30),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 6,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  victoryLine: { width: wp(40), height: 1, backgroundColor: COLORS.gold + '60' },
  victorySubtext: { color: COLORS.textSecondary, fontSize: sf(11), fontFamily: FONTS.body, letterSpacing: 1 },
  rewardsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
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
  rewardLabel: { color: COLORS.textMuted, fontSize: sf(7), fontFamily: FONTS.heading, letterSpacing: 2 },
  rewardValue: {
    color: COLORS.gold,
    fontSize: sf(13),
    fontFamily: FONTS.headingExtra,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
});
