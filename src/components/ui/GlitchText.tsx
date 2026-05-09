import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { COLORS, FONTS } from '../../constants/theme';
import { sf } from '../../utils/responsive';

interface GlitchTextProps {
  text: string;
  size?: number;
  color?: string;
}

export function GlitchText({ text, size = 32, color = COLORS.primary }: GlitchTextProps) {
  const offsetX1 = useSharedValue(0);
  const offsetX2 = useSharedValue(0);
  const opacity1 = useSharedValue(0);
  const opacity2 = useSharedValue(0);
  const mainOpacity = useSharedValue(1);
  const clipY = useSharedValue(0);

  const scaledSize = sf(size);

  useEffect(() => {
    offsetX1.value = withRepeat(
      withSequence(
        withTiming(-4, { duration: 40 }),
        withTiming(4, { duration: 40 }),
        withTiming(-2, { duration: 30 }),
        withTiming(0, { duration: 30 }),
        withDelay(1800, withTiming(0, { duration: 0 }))
      ),
      -1
    );
    opacity1.value = withRepeat(
      withSequence(
        withTiming(0.7, { duration: 40 }),
        withTiming(0.3, { duration: 40 }),
        withTiming(0, { duration: 60 }),
        withDelay(1800, withTiming(0, { duration: 0 }))
      ),
      -1
    );

    offsetX2.value = withRepeat(
      withSequence(
        withDelay(80, withTiming(3, { duration: 40 })),
        withTiming(-3, { duration: 40 }),
        withTiming(1, { duration: 30 }),
        withTiming(0, { duration: 30 }),
        withDelay(2200, withTiming(0, { duration: 0 }))
      ),
      -1
    );
    opacity2.value = withRepeat(
      withSequence(
        withDelay(80, withTiming(0.5, { duration: 40 })),
        withTiming(0.2, { duration: 40 }),
        withTiming(0, { duration: 60 }),
        withDelay(2200, withTiming(0, { duration: 0 }))
      ),
      -1
    );

    mainOpacity.value = withRepeat(
      withSequence(
        withTiming(0.85, { duration: 60 }),
        withTiming(1, { duration: 60 }),
        withDelay(2500, withTiming(1, { duration: 0 }))
      ),
      -1
    );

    clipY.value = withRepeat(
      withSequence(
        withTiming(2, { duration: 30 }),
        withTiming(-1, { duration: 30 }),
        withTiming(0, { duration: 30 }),
        withDelay(3000, withTiming(0, { duration: 0 }))
      ),
      -1
    );
  }, []);

  const mainStyle = useAnimatedStyle(() => ({
    opacity: mainOpacity.value,
    transform: [{ translateY: clipY.value }],
  }));

  const glitch1Style = useAnimatedStyle(() => ({
    transform: [{ translateX: offsetX1.value }, { translateY: -1 }],
    opacity: opacity1.value,
  }));

  const glitch2Style = useAnimatedStyle(() => ({
    transform: [{ translateX: offsetX2.value }, { translateY: 1 }],
    opacity: opacity2.value,
  }));

  const textStyle = {
    fontSize: scaledSize,
    fontFamily: FONTS.headingExtra,
    letterSpacing: scaledSize * 0.15,
    textTransform: 'uppercase' as const,
  };

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[textStyle, styles.glitchLayer, { color: '#00d4ff' }, glitch2Style]}
      >
        {text}
      </Animated.Text>
      <Animated.Text
        style={[textStyle, styles.glitchLayer, { color: '#ff2d55' }, glitch1Style]}
      >
        {text}
      </Animated.Text>
      <Animated.Text
        style={[
          textStyle,
          {
            color,
            textShadowColor: color,
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 20,
          },
          mainStyle,
        ]}
      >
        {text}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glitchLayer: {
    position: 'absolute',
  },
});
