import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { sf, s } from '../../utils/responsive';

interface ProgressBarProps {
  current: number;
  max: number;
  color: string;
  glowColor?: string;
  height?: number;
  label?: string;
  showValue?: boolean;
  animated?: boolean;
}

export function ProgressBar({
  current,
  max,
  color,
  glowColor,
  height = 12,
  label,
  showValue = true,
  animated = true,
}: ProgressBarProps) {
  const progress = useSharedValue(0);
  const glowOpacity = useSharedValue(0.3);
  const percentage = max > 0 ? Math.min(current / max, 1) : 0;
  const scaledHeight = s(height);

  useEffect(() => {
    progress.value = withTiming(percentage, {
      duration: animated ? 800 : 0,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, [percentage]);

  useEffect(() => {
    glowOpacity.value = withRepeat(
      withTiming(0.8, { duration: 1500 }),
      -1,
      true
    );
  }, []);

  const barStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%` as any,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <View style={styles.container}>
      {(label || showValue) && (
        <View style={styles.labelRow}>
          {label && <Text style={styles.label}>{label}</Text>}
          {showValue && (
            <Text style={[styles.value, { color }]}>
              {current}/{max}
            </Text>
          )}
        </View>
      )}
      <View style={[styles.track, { height: scaledHeight }]}>
        {/* Segment markers for SL feel */}
        {scaledHeight >= s(10) && Array.from({ length: 10 }, (_, i) => (
          <View
            key={i}
            style={[
              styles.segment,
              { left: `${(i + 1) * 10}%` },
            ]}
          />
        ))}
        <Animated.View style={[styles.fill, barStyle, { height: scaledHeight }]}>
          <LinearGradient
            colors={[color + 'dd', color, color + 'bb']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
          <Animated.View
            style={[
              styles.glow,
              glowStyle,
              {
                backgroundColor: glowColor || color,
                shadowColor: glowColor || color,
              },
            ]}
          />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  label: {
    color: COLORS.textMuted,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: sf(11),
    fontFamily: FONTS.bodyBold,
    letterSpacing: 1,
  },
  track: {
    backgroundColor: COLORS.background,
    borderRadius: s(2),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    position: 'relative',
  },
  fill: {
    borderRadius: s(2),
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: s(20),
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },
  segment: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: COLORS.surfaceBorder,
    zIndex: 2,
  },
});
