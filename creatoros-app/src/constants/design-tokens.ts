/**
 * CreatorOS — Design Tokens
 * Centralized animation durations, easing curves, and component style presets.
 */

import { Platform } from 'react-native';
import { Easing } from 'react-native-reanimated';

export const Animation = {
  /** Short micro-interactions (button press, toggle) */
  fast: 200,
  /** Standard transitions (card entrance, tab switch) */
  normal: 350,
  /** Dramatic effects (page transitions, analysis progress) */
  slow: 600,
  /** Very slow for emphasis (onboarding hero) */
  dramatic: 1000,
  /** Looping pulse cycle */
  pulse: 1500,
  /** Skeleton shimmer cycle */
  shimmer: 1200,
} as const;

export const Easings = {
  spring: { damping: 15, stiffness: 150, mass: 1 },
  springBouncy: { damping: 10, stiffness: 180, mass: 0.8 },
  smooth: Easing.bezier(0.4, 0, 0.2, 1),
  decelerate: Easing.out(Easing.cubic),
  accelerate: Easing.in(Easing.cubic),
} as const;

export const GlassStyle = {
  blurIntensity: Platform.select({ ios: 40, default: 0 }),
  backgroundColor: 'rgba(20, 20, 31, 0.55)',
  borderColor: 'rgba(255, 255, 255, 0.08)',
  borderWidth: 1,
} as const;

/** Stagger delay for animated list items */
export const staggerDelay = (index: number, base = 80) => index * base;

/** API base URL — change to your deployed backend */
export const API_BASE_URL = Platform.select({
  web: 'http://localhost:8000',
  default: 'http://10.0.2.2:8000', // Android emulator → localhost
}) ?? 'http://localhost:8000';
