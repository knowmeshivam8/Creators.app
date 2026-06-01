import React from 'react';
import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Brand, Radii, Spacing, Shadows } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface GradientButtonProps extends Omit<PressableProps, 'style'> {
  title: string;
  colors?: readonly string[];
  textColor?: string;
  icon?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  style?: PressableProps['style'];
}

export function GradientButton({
  title,
  colors,
  textColor = '#FFFFFF',
  icon,
  size = 'md',
  fullWidth = false,
  style,
  ...props
}: GradientButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 200 });
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12, stiffness: 180 });
  };

  const sizeStyles = {
    sm: { paddingVertical: Spacing.one + 2, paddingHorizontal: Spacing.three, fontSize: 13 },
    md: { paddingVertical: Spacing.two + 4, paddingHorizontal: Spacing.four, fontSize: 15 },
    lg: { paddingVertical: Spacing.three, paddingHorizontal: Spacing.five, fontSize: 17 },
  };

  const s = sizeStyles[size];

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[animatedStyle, fullWidth && { alignSelf: 'stretch' }, style]}
      {...props}>
      <LinearGradient
        colors={colors ? [...colors] : [...Brand.gradientCyanPurple]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.gradient,
          { paddingVertical: s.paddingVertical, paddingHorizontal: s.paddingHorizontal },
        ]}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={[styles.text, { fontSize: s.fontSize, color: textColor }]}>{title}</Text>
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.xl,
    gap: Spacing.two,
    ...Shadows.glow,
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  icon: {
    fontSize: 18,
  },
});
