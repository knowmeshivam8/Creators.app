import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Brand, Radii, Shadows, Spacing } from '@/constants/theme';

interface GlassCardProps extends ViewProps {
  delay?: number;
  glowColor?: string;
  noBorder?: boolean;
}

export function GlassCard({ children, style, delay = 0, glowColor, noBorder, ...props }: GlassCardProps) {
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(500).springify()}
      style={[
        styles.card,
        noBorder && { borderWidth: 0 },
        glowColor && { borderColor: glowColor, ...Shadows.glow, shadowColor: glowColor },
        style,
      ]}
      {...props}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Brand.glass.background,
    borderWidth: 1,
    borderColor: Brand.glass.border,
    borderRadius: Radii.lg,
    padding: Spacing.three,
    ...Shadows.card,
  },
});
