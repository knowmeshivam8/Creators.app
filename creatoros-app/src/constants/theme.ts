/**
 * CreatorOS Design System — Premium Dark Theme
 * Neon cyan (#00E5FF) + purple (#7B61FF) accent palette
 * Dark slate backgrounds with glassmorphism support
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0A0A0F',
    backgroundElement: '#14141F',
    backgroundSelected: '#1E1E2E',
    textSecondary: '#8B8FA3',
  },
} as const;

/** CreatorOS brand colors */
export const Brand = {
  cyan: '#00E5FF',
  cyanDark: '#00B8D4',
  purple: '#7B61FF',
  purpleDark: '#6246EA',
  magenta: '#FF2D87',
  green: '#00E676',
  amber: '#FFB300',
  red: '#FF5252',

  gradientCyanPurple: ['#00E5FF', '#7B61FF'] as const,
  gradientPurpleMagenta: ['#7B61FF', '#FF2D87'] as const,
  gradientDarkCard: ['rgba(20,20,31,0.85)', 'rgba(30,30,46,0.65)'] as const,
  gradientActiveTab: ['#00E5FF', '#7B61FF'] as const,

  glass: {
    background: 'rgba(20, 20, 31, 0.55)',
    backgroundLight: 'rgba(255, 255, 255, 0.06)',
    border: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'rgba(0, 229, 255, 0.25)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 9999,
} as const;

export const Shadows = {
  glow: {
    shadowColor: '#00E5FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  subtle: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
