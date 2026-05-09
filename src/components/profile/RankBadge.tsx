import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { COLORS, FONTS, RANK_COLORS, RANK_GLOW_COLORS } from '../../constants/theme';
import { sf, s } from '../../utils/responsive';
import { getRankForLevel } from '../../constants/ranks';

interface RankBadgeProps {
  rank: string;
  level: number;
  size?: 'sm' | 'md' | 'lg';
}

export function RankBadge({ rank, level, size = 'md' }: RankBadgeProps) {
  const rankInfo = getRankForLevel(level);
  const glowPulse = useSharedValue(0.3);
  const ringRotation = useSharedValue(0);

  const dims = {
    sm: { box: s(50), text: sf(20), sub: sf(7) },
    md: { box: s(80), text: sf(32), sub: sf(9) },
    lg: { box: s(110), text: sf(44), sub: sf(11) },
  }[size];

  useEffect(() => {
    glowPulse.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 }),
      ),
      -1
    );
    ringRotation.value = withRepeat(
      withTiming(360, { duration: 8000 }),
      -1,
      false
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    shadowOpacity: glowPulse.value,
  }));

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${ringRotation.value}deg` }],
  }));

  const color = RANK_COLORS[rank] || COLORS.textMuted;
  const glowColor = RANK_GLOW_COLORS[rank] || 'transparent';

  return (
    <View style={styles.wrapper}>
      {/* Outer rotating ring */}
      <Animated.View
        style={[
          styles.outerRing,
          {
            width: dims.box + s(16),
            height: dims.box + s(16),
            borderRadius: (dims.box + s(16)) / 2,
            borderColor: color + '30',
          },
          ringStyle,
        ]}
      >
        <View style={[styles.ringDot, { backgroundColor: color, top: 0, left: '50%' }]} />
      </Animated.View>

      <Animated.View
        style={[
          styles.container,
          {
            width: dims.box,
            height: dims.box,
            borderRadius: dims.box / 2,
            borderColor: color,
            shadowColor: color,
          },
          pulseStyle,
        ]}
      >
        {/* Inner gradient bg */}
        <View style={[styles.innerBg, { borderRadius: dims.box / 2 }]} />
        <Text style={[styles.rankText, { fontSize: dims.text, color, fontFamily: FONTS.headingExtra }]}>
          {rank}
        </Text>
      </Animated.View>
      <Text style={[styles.titleText, { fontSize: dims.sub, color: COLORS.textMuted }]}>
        {rankInfo.title.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    position: 'relative',
  },
  outerRing: {
    position: 'absolute',
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  ringDot: {
    position: 'absolute',
    width: s(4),
    height: s(4),
    borderRadius: s(2),
    marginLeft: -s(2),
  },
  container: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
    elevation: 10,
  },
  innerBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.background,
    opacity: 0.5,
  },
  rankText: {
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    letterSpacing: 2,
  },
  titleText: {
    fontFamily: FONTS.heading,
    letterSpacing: 2,
    marginTop: s(6),
  },
});
