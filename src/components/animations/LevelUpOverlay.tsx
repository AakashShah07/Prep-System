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

interface LevelUpOverlayProps {
  visible: boolean;
  newLevel: number;
  onDismiss: () => void;
}

export function LevelUpOverlay({ visible, newLevel, onDismiss }: LevelUpOverlayProps) {
  const { playSound } = useSound();
  const bgOpacity = useSharedValue(0);
  const flashOpacity = useSharedValue(0);
  const titleScale = useSharedValue(0);
  const levelScale = useSharedValue(0);
  const ringScale = useSharedValue(0);
  const ringOpacity = useSharedValue(1);
  const ring2Scale = useSharedValue(0);
  const ring2Opacity = useSharedValue(1);
  const lineWidth = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      playSound('level_up');

      flashOpacity.value = withSequence(
        withTiming(1, { duration: 80 }),
        withTiming(0, { duration: 400 })
      );
      bgOpacity.value = withTiming(1, { duration: 300 });

      ringScale.value = withDelay(150, withTiming(4, { duration: 800, easing: Easing.out(Easing.cubic) }));
      ringOpacity.value = withDelay(150, withTiming(0, { duration: 800 }));
      ring2Scale.value = withDelay(300, withTiming(3, { duration: 700, easing: Easing.out(Easing.cubic) }));
      ring2Opacity.value = withDelay(300, withTiming(0, { duration: 700 }));

      titleScale.value = withDelay(250, withSpring(1, { damping: 8, stiffness: 150 }));
      lineWidth.value = withDelay(400, withTiming(1, { duration: 400 }));
      levelScale.value = withDelay(550, withSpring(1, { damping: 6, stiffness: 120 }));

      const timer = setTimeout(() => {
        bgOpacity.value = withTiming(0, { duration: 500 });
        titleScale.value = withTiming(0.8, { duration: 300 });
        levelScale.value = withTiming(0, { duration: 300 });
        setTimeout(onDismiss, 500);
      }, 4000);
      return () => clearTimeout(timer);
    } else {
      bgOpacity.value = 0;
      flashOpacity.value = 0;
      titleScale.value = 0;
      levelScale.value = 0;
      ringScale.value = 0;
      ringOpacity.value = 1;
      ring2Scale.value = 0;
      ring2Opacity.value = 1;
      lineWidth.value = 0;
    }
  }, [visible]);

  const bgStyle = useAnimatedStyle(() => ({ opacity: bgOpacity.value }));
  const flashStyle = useAnimatedStyle(() => ({ opacity: flashOpacity.value }));
  const titleStyle = useAnimatedStyle(() => ({ transform: [{ scale: titleScale.value }] }));
  const levelStyle = useAnimatedStyle(() => ({ transform: [{ scale: levelScale.value }] }));
  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: ringScale.value }],
    opacity: ringOpacity.value,
  }));
  const ring2Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring2Scale.value }],
    opacity: ring2Opacity.value,
  }));
  const lineStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: lineWidth.value }],
  }));

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <Animated.View style={[styles.flash, flashStyle]} />
      <Animated.View style={[styles.bg, bgStyle]}>
        <Animated.View style={[styles.ring, ringStyle]} />
        <Animated.View style={[styles.ring2, ring2Style]} />

        <Animated.View style={titleStyle}>
          <Text style={styles.titleText}>LEVEL UP</Text>
        </Animated.View>

        <Animated.View style={[styles.line, lineStyle]} />

        <Animated.View style={[styles.levelContainer, levelStyle]}>
          <Text style={styles.levelLabel}>LV.</Text>
          <Text style={styles.levelText}>{newLevel}</Text>
        </Animated.View>

        <Animated.View style={[styles.line, lineStyle]} />

        <Animated.View style={titleStyle}>
          <Text style={styles.subText}>YOUR POWER GROWS STRONGER</Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 200,
  },
  flash: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.gold,
  },
  bg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5,6,15,0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: s(12),
  },
  ring: {
    position: 'absolute',
    width: s(80),
    height: s(80),
    borderRadius: s(40),
    borderWidth: 2,
    borderColor: COLORS.gold,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 20,
  },
  ring2: {
    position: 'absolute',
    width: s(60),
    height: s(60),
    borderRadius: s(30),
    borderWidth: 1,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
  },
  titleText: {
    color: COLORS.gold,
    fontSize: sf(30),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 8,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  line: {
    width: wp(50),
    height: 1,
    backgroundColor: COLORS.gold + '80',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  levelContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: s(4),
  },
  levelLabel: {
    color: COLORS.textMuted,
    fontSize: sf(18),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  levelText: {
    color: COLORS.gold,
    fontSize: sf(64),
    fontFamily: FONTS.headingExtra,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 25,
    letterSpacing: 4,
  },
  subText: {
    color: COLORS.textMuted,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
});
