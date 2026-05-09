import React, { useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  FadeInDown,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Quest, QuestStatus } from '../../types';
import { COLORS, FONTS, SPACING, CATEGORY_COLORS } from '../../constants/theme';
import { sf, s } from '../../utils/responsive';
import { GlowingText } from '../ui/GlowingText';
import { formatQuestDate, isDayToday } from '../../utils/dates';

interface QuestCardProps {
  quest: Quest;
  status: QuestStatus;
  completedCount: number;
  onPress: () => void;
  index: number;
}

export function QuestCard({ quest, status, completedCount, onPress, index }: QuestCardProps) {
  const glowPulse = useSharedValue(0.1);
  const isToday = isDayToday(quest.day);
  const categoryColor = CATEGORY_COLORS[quest.category] || COLORS.primary;

  const statusConfig = {
    locked: { color: COLORS.textMuted, label: 'LOCKED' },
    available: { color: isToday ? COLORS.accent : COLORS.primary, label: isToday ? 'TODAY' : 'AVAILABLE' },
    'in-progress': { color: COLORS.warning, label: 'IN PROGRESS' },
    completed: { color: COLORS.success, label: 'CLEAR' },
  }[status];

  useEffect(() => {
    if ((status === 'available' && isToday) || status === 'in-progress') {
      glowPulse.value = withRepeat(withTiming(0.4, { duration: 1500 }), -1, true);
    }
  }, [status, isToday]);

  const glowStyle = useAnimatedStyle(() => ({
    shadowOpacity: status === 'locked' ? 0 : glowPulse.value,
  }));

  return (
    <Animated.View entering={FadeInDown.delay(index * 60).duration(400)}>
      <TouchableOpacity
        onPress={onPress}
        disabled={status === 'locked'}
        activeOpacity={0.7}
      >
        <Animated.View
          style={[
            styles.container,
            status === 'locked' && styles.locked,
            {
              borderColor: status === 'completed' ? COLORS.success + '30' :
                          status === 'in-progress' ? COLORS.warning + '30' :
                          isToday ? COLORS.accent + '40' : COLORS.surfaceBorder,
              shadowColor: statusConfig.color,
            },
            glowStyle,
          ]}
        >
          {quest.isBossFight && (
            <LinearGradient
              colors={[COLORS.danger + '15', 'transparent', COLORS.danger + '08']}
              style={StyleSheet.absoluteFill}
            />
          )}

          {/* Top scan line */}
          <View style={[styles.scanLine, { backgroundColor: statusConfig.color }]} />

          {/* Corner accents */}
          <View style={[styles.cornerTL, { borderColor: statusConfig.color }]} />
          <View style={[styles.cornerBR, { borderColor: statusConfig.color }]} />

          <View style={styles.header}>
            <View style={[styles.dayBadge, { borderColor: categoryColor + '40' }]}>
              <Text style={[styles.dayText, { color: categoryColor }]}>
                DAY {quest.day}
              </Text>
            </View>
            <Text style={styles.dateText}>{formatQuestDate(quest.date)}</Text>
            <View style={[styles.statusBadge, { borderColor: statusConfig.color + '60', backgroundColor: statusConfig.color + '10' }]}>
              <Text style={[styles.statusText, { color: statusConfig.color }]}>
                {statusConfig.label}
              </Text>
            </View>
          </View>

          <View style={styles.titleRow}>
            {quest.isBossFight && (
              <View style={styles.bossIndicator}>
                <Text style={styles.bossIcon}>!</Text>
              </View>
            )}
            <Text
              style={[
                styles.title,
                {
                  color: status === 'locked' ? COLORS.textMuted : categoryColor,
                  textShadowColor: status === 'locked' ? 'transparent' : categoryColor,
                },
                quest.isBossFight && styles.bossTitle,
              ]}
              numberOfLines={1}
            >
              {quest.title}
            </Text>
          </View>

          <Text style={styles.description} numberOfLines={1}>
            {quest.description}
          </Text>

          <View style={styles.footer}>
            <View style={styles.progressInfo}>
              <Text style={styles.progressText}>
                {completedCount}/{quest.subQuests.length} TASKS
              </Text>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${(completedCount / quest.subQuests.length) * 100}%`,
                      backgroundColor: statusConfig.color,
                    },
                  ]}
                />
              </View>
            </View>
            <Text style={styles.xpText}>+{quest.xpReward} XP</Text>
          </View>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: s(4),
    borderWidth: 1,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
    position: 'relative',
  },
  locked: {
    opacity: 0.4,
  },
  scanLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    opacity: 0.3,
  },
  cornerTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: s(10),
    height: s(10),
    borderTopWidth: 2,
    borderLeftWidth: 2,
    opacity: 0.5,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: s(10),
    height: s(10),
    borderBottomWidth: 2,
    borderRightWidth: 2,
    opacity: 0.5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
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
  statusBadge: {
    borderWidth: 1,
    borderRadius: s(2),
    paddingHorizontal: s(6),
    paddingVertical: s(2),
  },
  statusText: {
    fontSize: sf(8),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
    marginBottom: s(4),
  },
  bossIndicator: {
    width: s(20),
    height: s(20),
    borderRadius: s(10),
    backgroundColor: COLORS.danger + '20',
    borderWidth: 1,
    borderColor: COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bossIcon: {
    color: COLORS.danger,
    fontSize: sf(12),
    fontFamily: FONTS.headingExtra,
  },
  title: {
    fontSize: sf(15),
    fontFamily: FONTS.bodyBold,
    letterSpacing: 0.5,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
    flex: 1,
  },
  bossTitle: {
    fontFamily: FONTS.heading,
    letterSpacing: 1,
  },
  description: {
    color: COLORS.textMuted,
    fontSize: sf(11),
    fontFamily: FONTS.bodyRegular,
    marginBottom: SPACING.md,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressInfo: {
    flex: 1,
    marginRight: SPACING.lg,
  },
  progressText: {
    color: COLORS.textMuted,
    fontSize: sf(8),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
    marginBottom: s(4),
  },
  progressTrack: {
    height: s(3),
    backgroundColor: COLORS.background,
    borderRadius: s(1),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
  },
  progressFill: {
    height: '100%',
    borderRadius: s(1),
  },
  xpText: {
    color: COLORS.gold,
    fontSize: sf(12),
    fontFamily: FONTS.heading,
    letterSpacing: 1,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
});
