import React, { useEffect } from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withDelay,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS } from '../../constants/theme';
import { sf, s, wp } from '../../utils/responsive';
import { useSound } from '../../hooks/useSound';

const { width } = Dimensions.get('window');

interface QuestCompletePopupProps {
  visible: boolean;
  questTitle: string;
  xpGained: number;
  onDismiss: () => void;
}

export function QuestCompletePopup({ visible, questTitle, xpGained, onDismiss }: QuestCompletePopupProps) {
  const { playSound } = useSound();
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const lineWidth = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const flashOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      playSound('quest_complete');

      flashOpacity.value = withSequence(
        withTiming(0.6, { duration: 80 }),
        withTiming(0, { duration: 300 })
      );
      opacity.value = withTiming(1, { duration: 200 });
      scale.value = withSequence(
        withSpring(1.15, { damping: 8, stiffness: 200 }),
        withTiming(1, { duration: 200 })
      );
      lineWidth.value = withDelay(250, withTiming(1, { duration: 400, easing: Easing.out(Easing.cubic) }));
      textOpacity.value = withDelay(450, withTiming(1, { duration: 300 }));

      const timer = setTimeout(() => {
        opacity.value = withTiming(0, { duration: 400 });
        scale.value = withTiming(0.9, { duration: 400 });
        setTimeout(onDismiss, 400);
      }, 3500);
      return () => clearTimeout(timer);
    } else {
      scale.value = 0;
      opacity.value = 0;
      lineWidth.value = 0;
      textOpacity.value = 0;
      flashOpacity.value = 0;
    }
  }, [visible]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));
  const lineStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: lineWidth.value }],
  }));
  const detailStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));
  const flashStyle = useAnimatedStyle(() => ({
    opacity: flashOpacity.value,
  }));

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <Animated.View style={[styles.flash, flashStyle]} />
      <Animated.View style={[styles.container, containerStyle]}>
        <Animated.View style={[styles.line, lineStyle]} />

        <View style={styles.titleRow}>
          <View style={styles.bracket}>
            <Text style={styles.bracketText}>{'['}</Text>
          </View>
          <Text style={styles.mainText}>QUEST COMPLETE</Text>
          <View style={styles.bracket}>
            <Text style={styles.bracketText}>{']'}</Text>
          </View>
        </View>

        <Animated.View style={[styles.line, lineStyle]} />

        <Animated.View style={[styles.details, detailStyle]}>
          <Text style={styles.questTitle}>{questTitle}</Text>
          <View style={styles.xpRow}>
            <Text style={styles.xpLabel}>REWARD</Text>
            <Text style={styles.xpValue}>+{xpGained} XP</Text>
          </View>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5,6,15,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  flash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.success,
  },
  container: {
    alignItems: 'center',
    padding: s(40),
  },
  line: {
    width: wp(75),
    height: 1,
    backgroundColor: COLORS.success,
    marginVertical: s(14),
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  bracket: {
    opacity: 0.5,
  },
  bracketText: {
    color: COLORS.success,
    fontSize: sf(28),
    fontFamily: FONTS.headingRegular,
  },
  mainText: {
    color: COLORS.success,
    fontSize: sf(22),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 4,
    textShadowColor: COLORS.successGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  details: {
    alignItems: 'center',
    gap: s(10),
  },
  questTitle: {
    color: COLORS.textSecondary,
    fontSize: sf(13),
    fontFamily: FONTS.body,
    letterSpacing: 1,
  },
  xpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  xpLabel: {
    color: COLORS.textMuted,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
  },
  xpValue: {
    color: COLORS.gold,
    fontSize: sf(20),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 2,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});
