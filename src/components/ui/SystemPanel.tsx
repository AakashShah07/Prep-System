import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING } from '../../constants/theme';
import { s } from '../../utils/responsive';

interface SystemPanelProps {
  children: React.ReactNode;
  style?: ViewStyle;
  glowColor?: string;
  noBorder?: boolean;
  animated?: boolean;
}

export function SystemPanel({
  children,
  style,
  glowColor = COLORS.primary,
  noBorder,
  animated = true,
}: SystemPanelProps) {
  const borderGlow = useSharedValue(0.15);

  useEffect(() => {
    if (animated) {
      borderGlow.value = withRepeat(
        withTiming(0.35, { duration: 2500 }),
        -1,
        true
      );
    }
  }, [animated]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: borderGlow.value,
  }));

  return (
    <View style={[styles.outerContainer, style]}>
      {/* Corner accents - SL system window style */}
      <View style={[styles.cornerTL, { borderColor: glowColor }]} />
      <View style={[styles.cornerTR, { borderColor: glowColor }]} />
      <View style={[styles.cornerBL, { borderColor: glowColor }]} />
      <View style={[styles.cornerBR, { borderColor: glowColor }]} />

      {!noBorder && (
        <Animated.View style={[StyleSheet.absoluteFill, glowStyle]}>
          <LinearGradient
            colors={[glowColor + '40', 'transparent', glowColor + '20']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
      )}

      <View style={[styles.innerContainer, noBorder && styles.noBorder]}>
        {/* Top scan line effect */}
        <View style={[styles.scanLine, { backgroundColor: glowColor }]} />
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    borderRadius: s(4),
    overflow: 'hidden',
    marginVertical: SPACING.sm,
    position: 'relative',
  },
  innerContainer: {
    backgroundColor: COLORS.surface + 'ee',
    borderRadius: s(4),
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    padding: SPACING.lg,
    margin: 1,
  },
  noBorder: {
    margin: 0,
    borderWidth: 0,
  },
  scanLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    opacity: 0.4,
  },
  cornerTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: s(12),
    height: s(12),
    borderTopWidth: 2,
    borderLeftWidth: 2,
    zIndex: 2,
    opacity: 0.6,
  },
  cornerTR: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: s(12),
    height: s(12),
    borderTopWidth: 2,
    borderRightWidth: 2,
    zIndex: 2,
    opacity: 0.6,
  },
  cornerBL: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: s(12),
    height: s(12),
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    zIndex: 2,
    opacity: 0.6,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: s(12),
    height: s(12),
    borderBottomWidth: 2,
    borderRightWidth: 2,
    zIndex: 2,
    opacity: 0.6,
  },
});
