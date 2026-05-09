import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, {
  FadeInLeft,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { SubQuest } from '../../types';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { sf, s } from '../../utils/responsive';
import { useGameStore } from '../../store/useGameStore';
import { useSound } from '../../hooks/useSound';

interface SubQuestItemProps {
  subQuest: SubQuest;
  day: number;
  index: number;
  isCompleted: boolean;
}

export function SubQuestItem({ subQuest, day, index, isCompleted }: SubQuestItemProps) {
  const completeSubQuest = useGameStore(s => s.completeSubQuest);
  const hapticsEnabled = useGameStore(s => s.settings.hapticsEnabled);
  const { playSound } = useSound();
  const checkScale = useSharedValue(1);
  const rowScale = useSharedValue(1);

  const typeLabels: Record<string, string> = {
    problem: 'SOLVE',
    study: 'STUDY',
    quiz: 'QUIZ',
    'timed-practice': 'TIMED',
    mock: 'MOCK',
  };

  const typeColors: Record<string, string> = {
    problem: COLORS.accent,
    study: COLORS.primary,
    quiz: COLORS.secondary,
    'timed-practice': COLORS.warning,
    mock: COLORS.danger,
  };

  const handleToggle = () => {
    if (isCompleted) return;

    if (hapticsEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    playSound('sub_quest');

    checkScale.value = withSequence(
      withSpring(1.4, { damping: 4 }),
      withSpring(1, { damping: 8 })
    );
    rowScale.value = withSequence(
      withSpring(0.97, { damping: 10 }),
      withSpring(1, { damping: 8 })
    );

    completeSubQuest(day, subQuest.id);
  };

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const rowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: rowScale.value }],
  }));

  const typeColor = typeColors[subQuest.type] || COLORS.primary;

  return (
    <Animated.View entering={FadeInLeft.delay(index * 50).duration(300)}>
      <Animated.View style={rowStyle}>
        <TouchableOpacity
          onPress={handleToggle}
          disabled={isCompleted}
          activeOpacity={0.7}
          style={[styles.container, isCompleted && styles.completed]}
        >
          {/* Left accent line */}
          <View style={[styles.leftAccent, { backgroundColor: isCompleted ? COLORS.success : typeColor }]} />

          <Animated.View style={[styles.checkbox, isCompleted && styles.checked, checkStyle]}>
            {isCompleted ? (
              <Text style={styles.checkmark}>{'///'}</Text>
            ) : (
              <View style={styles.checkEmpty} />
            )}
          </Animated.View>

          <View style={styles.content}>
            <View style={styles.titleRow}>
              <View style={[styles.typeBadge, { borderColor: typeColor + '40' }]}>
                <Text style={[styles.typeText, { color: typeColor }]}>
                  {typeLabels[subQuest.type]}
                </Text>
              </View>
              <Text style={[styles.title, isCompleted && styles.completedText]} numberOfLines={1}>
                {subQuest.title}
              </Text>
            </View>
            {subQuest.timerMinutes && !isCompleted && (
              <Text style={styles.timer}>{subQuest.timerMinutes} MIN</Text>
            )}
          </View>

          <Text style={styles.xp}>+25</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: s(4),
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    padding: SPACING.md,
    paddingLeft: SPACING.lg,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
    position: 'relative',
  },
  completed: {
    borderColor: COLORS.success + '20',
    backgroundColor: COLORS.success + '05',
  },
  leftAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: s(3),
    opacity: 0.6,
  },
  checkbox: {
    width: s(22),
    height: s(22),
    borderRadius: s(3),
    borderWidth: 1.5,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  checked: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.success + '20',
  },
  checkEmpty: {
    width: s(8),
    height: s(8),
    borderRadius: s(1),
    backgroundColor: COLORS.surfaceBorder,
  },
  checkmark: {
    color: COLORS.success,
    fontSize: sf(8),
    fontFamily: FONTS.heading,
    letterSpacing: -1,
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(6),
  },
  typeBadge: {
    paddingHorizontal: s(4),
    paddingVertical: s(1),
    borderRadius: s(2),
    borderWidth: 1,
  },
  typeText: {
    fontSize: sf(7),
    fontFamily: FONTS.heading,
    letterSpacing: 1.5,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: sf(12),
    fontFamily: FONTS.body,
    flex: 1,
    letterSpacing: 0.3,
  },
  completedText: {
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
  },
  timer: {
    color: COLORS.warning,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
    marginTop: s(3),
  },
  xp: {
    color: COLORS.gold,
    fontSize: sf(11),
    fontFamily: FONTS.heading,
    marginLeft: SPACING.sm,
    letterSpacing: 1,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
});
