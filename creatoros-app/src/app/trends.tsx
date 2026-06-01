import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Brand, Radii, Spacing } from '@/constants/theme';
import { GlassCard } from '@/components/ui/GlassCard';
import { VelocityBadge } from '@/components/ui/VelocityBadge';
import { GradientButton } from '@/components/ui/GradientButton';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'expo-router';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const CATEGORIES = ['all', 'lifestyle', 'tech', 'business'];

const PLATFORM_ICONS: Record<string, string> = {
  instagram: '📸',
  youtube: '▶️',
  twitter: '🐦',
  linkedin: '💼',
};

function CategoryChip({
  label,
  isActive,
  onPress,
  index,
}: {
  label: string;
  isActive: boolean;
  onPress: () => void;
  index: number;
}) {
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
      <View style={[styles.chip, isActive && styles.chipActive]}>
        <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
          {label.charAt(0).toUpperCase() + label.slice(1)}
        </Text>
      </View>
    </AnimatedPressable>
  );
}

function TrendCard({
  trend,
  index,
  onDraft,
}: {
  trend: any;
  index: number;
  onDraft: () => void;
}) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <GlassCard delay={200 + index * 100}>
      <View style={styles.trendHeader}>
        <View style={styles.trendPlatform}>
          <Text style={styles.platformIcon}>{PLATFORM_ICONS[trend.platform] ?? '🌐'}</Text>
          <Text style={styles.platformName}>{trend.platform}</Text>
        </View>
        <VelocityBadge velocity={trend.velocity} delay={300 + index * 100} />
      </View>

      <Text style={styles.trendTitle}>{trend.title}</Text>
      <Text style={styles.trendDesc}>{trend.description}</Text>

      {trend.audio_track !== 'None' && (
        <View style={styles.audioRow}>
          <Text style={styles.audioIcon}>🎵</Text>
          <Text style={styles.audioText}>{trend.audio_track}</Text>
        </View>
      )}

      <View style={styles.trendCategory}>
        <View style={styles.categoryTag}>
          <Text style={styles.categoryText}>{trend.category}</Text>
        </View>
      </View>

      <GradientButton
        title="Draft Content for This Trend"
        icon="✍️"
        size="sm"
        fullWidth
        onPress={onDraft}
      />
    </GlassCard>
  );
}

export default function TrendsScreen() {
  const router = useRouter();
  const { trends, isTrendsLoading, fetchTrends, setSelectedPlatform } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchTrends();
  }, []);

  const filteredTrends = selectedCategory === 'all'
    ? trends
    : trends.filter((t) => t.category === selectedCategory);

  const handleDraft = (trend: any) => {
    setSelectedPlatform(trend.platform);
    router.push('/explore' as any);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A0F', '#0D0D1A', '#0A0A0F']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
            <Text style={styles.headerIcon}>📈</Text>
            <View>
              <Text style={styles.title}>Trend Radar</Text>
              <Text style={styles.subtitle}>
                {trends.length} trending topics detected
              </Text>
            </View>
          </Animated.View>

          {/* Category Filter */}
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
              {CATEGORIES.map((cat, i) => (
                <CategoryChip
                  key={cat}
                  label={cat}
                  isActive={selectedCategory === cat}
                  onPress={() => setSelectedCategory(cat)}
                  index={i}
                />
              ))}
            </ScrollView>
          </Animated.View>

          {/* Loading */}
          {isTrendsLoading && (
            <View style={{ gap: Spacing.three }}>
              {[1, 2, 3].map((i) => (
                <GlassCard key={i}>
                  <SkeletonLoader lines={5} height={14} />
                </GlassCard>
              ))}
            </View>
          )}

          {/* Trends */}
          {!isTrendsLoading && (
            <View style={styles.trendsSection}>
              {filteredTrends.map((trend, i) => (
                <TrendCard
                  key={trend.id}
                  trend={trend}
                  index={i}
                  onDraft={() => handleDraft(trend)}
                />
              ))}

              {filteredTrends.length === 0 && (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyIcon}>🔍</Text>
                  <Text style={styles.emptyText}>No trends in this category</Text>
                </View>
              )}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  safeArea: { flex: 1 },
  scrollContent: { padding: Spacing.four, paddingBottom: 120, gap: Spacing.three },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, marginBottom: Spacing.one },
  headerIcon: { fontSize: 36 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 },
  subtitle: { fontSize: 13, color: '#8B8FA3', marginTop: 2 },
  chipsRow: { flexDirection: 'row', gap: Spacing.two },
  chip: { paddingHorizontal: Spacing.three, paddingVertical: Spacing.one + 4, borderRadius: Radii.full, backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
  chipActive: { backgroundColor: 'rgba(0,229,255,0.12)', borderColor: Brand.cyan },
  chipText: { color: '#8B8FA3', fontSize: 13, fontWeight: '600' },
  chipTextActive: { color: Brand.cyan },
  trendsSection: { gap: Spacing.three },
  trendHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.two },
  trendPlatform: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  platformIcon: { fontSize: 16 },
  platformName: { color: '#8B8FA3', fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  trendTitle: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', marginBottom: Spacing.one },
  trendDesc: { fontSize: 13, color: '#B0B4BA', lineHeight: 19, marginBottom: Spacing.two },
  audioRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one, paddingVertical: Spacing.one + 2, paddingHorizontal: Spacing.two, borderRadius: Radii.sm, backgroundColor: 'rgba(255,255,255,0.03)', marginBottom: Spacing.two },
  audioIcon: { fontSize: 14 },
  audioText: { color: '#8B8FA3', fontSize: 12, fontWeight: '500' },
  trendCategory: { marginBottom: Spacing.three },
  categoryTag: { alignSelf: 'flex-start', paddingHorizontal: Spacing.two, paddingVertical: 3, borderRadius: Radii.sm, backgroundColor: 'rgba(123,97,255,0.1)' },
  categoryText: { color: Brand.purple, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.six, gap: Spacing.two },
  emptyIcon: { fontSize: 40 },
  emptyText: { color: '#8B8FA3', fontSize: 14 },
});
