import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { sf } from '../../utils/responsive';

interface GlowingTextProps {
  children: React.ReactNode;
  style?: TextStyle;
  color?: string;
  size?: number;
  font?: 'heading' | 'body' | 'system';
  numberOfLines?: number;
}

export function GlowingText({
  children,
  style,
  color = COLORS.primary,
  size = 20,
  font = 'heading',
  numberOfLines,
}: GlowingTextProps) {
  const fontFamily =
    font === 'heading' ? FONTS.heading :
    font === 'system' ? FONTS.headingRegular :
    FONTS.body;

  const scaledSize = sf(size);

  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.text,
        {
          color,
          fontSize: scaledSize,
          fontFamily,
          textShadowColor: color,
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: scaledSize > sf(20) ? 15 : 8,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

// Non-glowing system text (for body copy)
export function SystemText({
  children,
  style,
  color = COLORS.textPrimary,
  size = 14,
  bold = false,
  numberOfLines,
}: {
  children: React.ReactNode;
  style?: TextStyle;
  color?: string;
  size?: number;
  bold?: boolean;
  numberOfLines?: number;
}) {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        {
          color,
          fontSize: sf(size),
          fontFamily: bold ? FONTS.bodyBold : FONTS.body,
          letterSpacing: 0.3,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    letterSpacing: 1.5,
  },
});
