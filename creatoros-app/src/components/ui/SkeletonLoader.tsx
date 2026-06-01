import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Brand, Radii, Spacing } from '@/constants/theme';
import { Animation } from '@/constants/design-tokens';

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  lines?: number;
}

function ShimmerBar({ width, height = 16, borderRadius }: { width: number | string; height?: number; borderRadius?: number }) {
  const translateX = useSharedValue(-200);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(400, { duration: Animation.shimmer, easing: Easing.linear }),
      -1,
      false,
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      style={[
        styles.bar,
        {
          width: width as any,
          height,
          borderRadius: borderRadius ?? Radii.sm,
        },
      ]}>
      <Animated.View style={[styles.shimmer, shimmerStyle]}>
        <LinearGradient
          colors={['transparent', 'rgba(255,255,255,0.06)', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.shimmerGradient}
        />
      </Animated.View>
    </View>
  );
}

export function SkeletonLoader({ width = '100%', height = 16, borderRadius, lines = 3 }: SkeletonLoaderProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: lines }).map((_, i) => (
        <ShimmerBar
          key={i}
          width={i === lines - 1 ? '60%' : width}
          height={height}
          borderRadius={borderRadius}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  bar: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 200,
  },
  shimmerGradient: {
    flex: 1,
  },
});
