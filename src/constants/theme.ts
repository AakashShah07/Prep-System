import { sf, s } from '../utils/responsive';

// Solo Leveling System exact color palette
export const COLORS = {
  // Backgrounds - deep navy/black like the SL system windows
  background: '#05060f',
  surface: '#0c0e1a',
  surfaceLight: '#141628',
  surfaceBorder: '#1c1f3a',

  // Primary - the iconic Solo Leveling system blue
  primary: '#3d6bff',
  primaryGlow: 'rgba(61, 107, 255, 0.5)',
  primaryDim: 'rgba(61, 107, 255, 0.15)',

  // Secondary - purple accent (shadows/magic)
  secondary: '#7c3aed',
  secondaryGlow: 'rgba(124, 58, 237, 0.5)',

  // Accent - cyan/ice blue for highlights
  accent: '#00d4ff',
  accentGlow: 'rgba(0, 212, 255, 0.4)',

  // Status colors
  danger: '#ff2d55',
  dangerGlow: 'rgba(255, 45, 85, 0.5)',
  dangerDim: 'rgba(255, 45, 85, 0.12)',
  success: '#00ff7f',
  successGlow: 'rgba(0, 255, 127, 0.4)',
  successDim: 'rgba(0, 255, 127, 0.1)',
  warning: '#ff9500',
  warningGlow: 'rgba(255, 149, 0, 0.4)',

  // Gold - for XP / achievements
  gold: '#ffd700',
  goldGlow: 'rgba(255, 215, 0, 0.5)',

  // Text hierarchy
  textPrimary: '#e8eaff',
  textSecondary: '#8b8fb0',
  textMuted: '#4a4d6e',
  textSystem: '#3d6bff', // system blue for labels

  black: '#000000',
  white: '#ffffff',
} as const;

export const RANK_COLORS: Record<string, string> = {
  E: '#6b7280',
  D: '#22c55e',
  C: '#3b82f6',
  B: '#a855f7',
  A: '#f97316',
  S: '#ffd700',
};

export const RANK_GLOW_COLORS: Record<string, string> = {
  E: 'rgba(107,114,128,0.4)',
  D: 'rgba(34,197,94,0.4)',
  C: 'rgba(59,130,246,0.4)',
  B: 'rgba(168,85,247,0.4)',
  A: 'rgba(249,115,22,0.4)',
  S: 'rgba(255,215,0,0.5)',
};

export const CATEGORY_COLORS: Record<string, string> = {
  quant: '#3d6bff',
  reasoning: '#7c3aed',
  coding: '#00d4ff',
  'core-cs': '#00ff7f',
  'mock-test': '#ff2d55',
  revision: '#ff9500',
};

// Font families - Solo Leveling style
export const FONTS = {
  heading: 'Orbitron-Bold',
  headingRegular: 'Orbitron-Regular',
  headingExtra: 'Orbitron-ExtraBold',
  body: 'Rajdhani-SemiBold',
  bodyRegular: 'Rajdhani-Regular',
  bodyMedium: 'Rajdhani-Medium',
  bodyBold: 'Rajdhani-Bold',
} as const;

// Responsive spacing
export const SPACING = {
  xs: s(4),
  sm: s(8),
  md: s(12),
  lg: s(16),
  xl: s(20),
  '2xl': s(24),
  '3xl': s(32),
  '4xl': s(48),
} as const;

// Responsive font sizes
export const FONT_SIZES = {
  xs: sf(10),
  sm: sf(12),
  md: sf(14),
  lg: sf(16),
  xl: sf(20),
  '2xl': sf(24),
  '3xl': sf(32),
  '4xl': sf(40),
  '5xl': sf(48),
} as const;
