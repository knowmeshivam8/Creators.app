import React from 'react';
import { Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Brand, Radii, Spacing } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PlatformTabProps {
  platforms: string[];
  selected: string;
  onSelect: (platform: string) => void;
}

const PLATFORM_ICONS: Record<string, string> = {
  instagram: '📸',
  youtube: '▶️',
  twitter: '🐦',
  linkedin: '💼',
  shorts: '🎬',
  x: '𝕏',
};

export function PlatformTab({ platforms, selected, onSelect }: PlatformTabProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      {platforms.map((platform) => (
        <TabItem
          key={platform}
          platform={platform}
          isActive={selected === platform}
          onPress={() => onSelect(platform)}
        />
      ))}
    </ScrollView>
  );
}

function TabItem({ platform, isActive, onPress }: { platform: string; isActive: boolean; onPress: () => void }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPressIn={() => { scale.value = withSpring(0.93); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      onPress={onPress}
      style={animatedStyle}>
      <View style={[styles.tab, isActive && styles.activeTab]}>
        <Text style={styles.icon}>{PLATFORM_ICONS[platform.toLowerCase()] ?? '🌐'}</Text>
        <Text style={[styles.label, isActive && styles.activeLabel]}>
          {platform.charAt(0).toUpperCase() + platform.slice(1)}
        </Text>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.two,
    paddingVertical: Spacing.one,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
    paddingVertical: Spacing.one + 4,
    paddingHorizontal: Spacing.three,
    borderRadius: Radii.full,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  activeTab: {
    backgroundColor: 'rgba(0,229,255,0.12)',
    borderColor: Brand.cyan,
  },
  icon: {
    fontSize: 16,
  },
  label: {
    color: '#8B8FA3',
    fontSize: 13,
    fontWeight: '600',
  },
  activeLabel: {
    color: Brand.cyan,
  },
});
