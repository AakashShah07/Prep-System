import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withRepeat,
  Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '../src/constants/theme';
import { sf, s, wp } from '../src/utils/responsive';
import { GlitchText } from '../src/components/ui/GlitchText';

export default function SplashScreen() {
  const router = useRouter();
  const barWidth = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);
  const dotOpacity = useSharedValue(0);
  const scanlineY = useSharedValue(-100);
  const versionOpacity = useSharedValue(0);
  const borderOpacity = useSharedValue(0);

  useEffect(() => {
    barWidth.value = withTiming(1, { duration: 2800, easing: Easing.linear });
    subtitleOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));
    dotOpacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 500 }),
        withTiming(0.15, { duration: 500 })
      ),
      -1
    );
    // Scanline effect
    scanlineY.value = withRepeat(
      withTiming(100, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );
    // Border fade in
    borderOpacity.value = withDelay(200, withTiming(0.4, { duration: 800 }));
    // Version text
    versionOpacity.value = withDelay(1000, withTiming(1, { duration: 600 }));

    const timer = setTimeout(() => {
      router.replace('/(tabs)/profile');
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  const barStyle = useAnimatedStyle(() => ({
    width: `${barWidth.value * 100}%` as any,
  }));
  const subtitleStyle = useAnimatedStyle(() => ({ opacity: subtitleOpacity.value }));
  const dotStyle = useAnimatedStyle(() => ({ opacity: dotOpacity.value }));
  const scanStyle = useAnimatedStyle(() => ({
    top: `${scanlineY.value}%` as any,
    opacity: 0.03,
  }));
  const borderStyle = useAnimatedStyle(() => ({ opacity: borderOpacity.value }));
  const versionStyle = useAnimatedStyle(() => ({ opacity: versionOpacity.value }));

  return (
    <View style={styles.container}>
      {/* Full screen scanline */}
      <Animated.View style={[styles.scanline, scanStyle]} />

      {/* Border frame */}
      <Animated.View style={[styles.frameCornerTL, borderStyle]} />
      <Animated.View style={[styles.frameCornerTR, borderStyle]} />
      <Animated.View style={[styles.frameCornerBL, borderStyle]} />
      <Animated.View style={[styles.frameCornerBR, borderStyle]} />

      <View style={styles.content}>
        <GlitchText text="SYSTEM" size={44} color={COLORS.primary} />

        <Animated.View style={subtitleStyle}>
          <View style={styles.subtitleRow}>
            <Text style={styles.subtitleText}>INITIALIZING</Text>
            <Animated.View style={dotStyle}>
              <Text style={styles.subtitleText}>...</Text>
            </Animated.View>
          </View>
        </Animated.View>

        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressFill, barStyle]} />
          </View>
          <Animated.View style={subtitleStyle}>
            <Text style={styles.progressLabel}>LOADING HUNTER DATA</Text>
          </Animated.View>
        </View>

        <Animated.View style={versionStyle}>
          <View style={styles.versionBox}>
            <Text style={styles.versionText}>PREP SYSTEM v1.0</Text>
            <View style={styles.versionDivider} />
            <Text style={styles.versionSubtext}>HUNTER PROTOCOL ACTIVE</Text>
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanline: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: COLORS.primary,
  },
  frameCornerTL: {
    position: 'absolute',
    top: s(40),
    left: s(20),
    width: s(30),
    height: s(30),
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: COLORS.primary,
  },
  frameCornerTR: {
    position: 'absolute',
    top: s(40),
    right: s(20),
    width: s(30),
    height: s(30),
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderColor: COLORS.primary,
  },
  frameCornerBL: {
    position: 'absolute',
    bottom: s(40),
    left: s(20),
    width: s(30),
    height: s(30),
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderColor: COLORS.primary,
  },
  frameCornerBR: {
    position: 'absolute',
    bottom: s(40),
    right: s(20),
    width: s(30),
    height: s(30),
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: COLORS.primary,
  },
  content: {
    alignItems: 'center',
    gap: s(28),
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtitleText: {
    color: COLORS.textSecondary,
    fontSize: sf(13),
    fontFamily: FONTS.heading,
    letterSpacing: 6,
  },
  progressContainer: {
    width: wp(65),
    gap: s(8),
  },
  progressTrack: {
    height: s(2),
    backgroundColor: COLORS.surfaceBorder,
    borderRadius: 1,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  progressLabel: {
    color: COLORS.textMuted,
    fontSize: sf(8),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
    textAlign: 'center',
  },
  versionBox: {
    alignItems: 'center',
    gap: s(6),
  },
  versionText: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
  versionDivider: {
    width: s(20),
    height: 1,
    backgroundColor: COLORS.surfaceBorder,
  },
  versionSubtext: {
    color: COLORS.textMuted,
    fontSize: sf(8),
    fontFamily: FONTS.headingRegular,
    letterSpacing: 3,
    opacity: 0.6,
  },
});
