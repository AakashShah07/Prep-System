import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  SlideInRight,
  SlideOutRight,
} from 'react-native-reanimated';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { sf, s } from '../../utils/responsive';

interface SystemNotificationProps {
  message: string;
  subtitle?: string;
  color?: string;
  visible: boolean;
  onDismiss: () => void;
  duration?: number;
}

export function SystemNotification({
  message,
  subtitle,
  color = COLORS.primary,
  visible,
  onDismiss,
  duration = 2500,
}: SystemNotificationProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View
      entering={SlideInRight.duration(400)}
      exiting={SlideOutRight.duration(300)}
      style={[styles.container, { borderLeftColor: color }]}
    >
      {/* Corner accents */}
      <View style={[styles.cornerTL, { borderColor: color }]} />
      <View style={[styles.cornerBR, { borderColor: color }]} />

      <Text style={[styles.message, { color }]}>
        {message}
      </Text>
      {subtitle && (
        <Text style={styles.subtitle}>{subtitle}</Text>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: s(60),
    right: s(16),
    left: s(16),
    backgroundColor: COLORS.surface + 'f5',
    borderRadius: s(4),
    borderLeftWidth: s(3),
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    padding: SPACING.lg,
    zIndex: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    overflow: 'hidden',
  },
  cornerTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: s(8),
    height: s(8),
    borderTopWidth: 1,
    borderLeftWidth: 1,
    opacity: 0.5,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: s(8),
    height: s(8),
    borderBottomWidth: 1,
    borderRightWidth: 1,
    opacity: 0.5,
  },
  message: {
    fontSize: sf(13),
    fontFamily: FONTS.heading,
    letterSpacing: 2,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: sf(11),
    fontFamily: FONTS.body,
    marginTop: s(4),
    letterSpacing: 0.5,
  },
});
