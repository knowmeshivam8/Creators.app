import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Brand, Radii, Spacing } from '@/constants/theme';

interface VelocityBadgeProps {
  velocity: number;
  delay?: number;
}

export function VelocityBadge({ velocity, delay = 0 }: VelocityBadgeProps) {
  const isHot = velocity >= 250;
  const colors = isHot
    ? [Brand.magenta, Brand.purple]
    : [Brand.cyan, Brand.cyanDark];

  return (
    <Animated.View entering={FadeInRight.delay(delay).duration(400).springify()}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.badge}>
        <Text style={styles.text}>+{velocity}%</Text>
        {isHot && <Text style={styles.fire}>🔥</Text>}
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.two + 4,
    paddingVertical: Spacing.one + 2,
    borderRadius: Radii.full,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  fire: {
    fontSize: 12,
  },
});
