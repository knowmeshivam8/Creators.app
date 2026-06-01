import React, { useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInRight,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Brand, Radii, Shadows, Spacing } from '@/constants/theme';
import { GlassCard } from '@/components/ui/GlassCard';
import { PulsingDot } from '@/components/ui/PulsingDot';
import { GradientButton } from '@/components/ui/GradientButton';
import { useApp } from '@/context/AppContext';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function StatCard({
  icon,
  value,
  label,
  color,
  index,
}: {
  icon: string;
  value: string;
  label: string;
  color: string;
  index: number;
}) {
  return (
    <GlassCard delay={300 + index * 100} style={styles.statCard}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </GlassCard>
  );
}

function QuickAction({
  icon,
  title,
  subtitle,
  gradient,
  index,
  onPress,
}: {
  icon: string;
  title: string;
  subtitle: string;
  gradient: readonly string[];
  index: number;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInRight.delay(500 + index * 120).duration(400).springify()}>
      <AnimatedPressable
        onPressIn={() => { scale.value = withSpring(0.96); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        onPress={onPress}
        style={animatedStyle}>
        <LinearGradient
          colors={[...gradient]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.quickAction}>
          <Text style={styles.quickIcon}>{icon}</Text>
          <View style={styles.quickInfo}>
            <Text style={styles.quickTitle}>{title}</Text>
            <Text style={styles.quickSubtitle}>{subtitle}</Text>
          </View>
          <Text style={styles.quickArrow}>→</Text>
        </LinearGradient>
      </AnimatedPressable>
    </Animated.View>
  );
}

function ActivityItem({ icon, text, time, index }: { icon: string; text: string; time: string; index: number }) {
  return (
    <Animated.View entering={FadeInDown.delay(700 + index * 80).duration(350)}>
      <View style={styles.activityItem}>
        <View style={styles.activityIcon}>
          <Text>{icon}</Text>
        </View>
        <Text style={styles.activityText} numberOfLines={1}>{text}</Text>
        <Text style={styles.activityTime}>{time}</Text>
      </View>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const { voiceProfile, trends, leads, fetchTrends, fetchLeads } = useApp();

  useEffect(() => {
    fetchTrends();
    fetchLeads();
  }, []);

  const activities = [
    { icon: '🤖', text: 'Digital Twin trained on 92 posts', time: '2m ago' },
    { icon: '✍️', text: 'Generated 3 Instagram captions', time: '15m ago' },
    { icon: '🔥', text: 'New trending topic: Sunset Aesthetic (+340%)', time: '1h ago' },
    { icon: '💰', text: 'High-intent lead detected from @bold_agency_in', time: '2h ago' },
    { icon: '📊', text: 'Voice profile accuracy improved to 94%', time: '3h ago' },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A0F', '#0D0D1A', '#0A0A0F']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good Evening 👋</Text>
              <Text style={styles.name}>Creator</Text>
            </View>
            <View style={styles.headerRight}>
              <View style={styles.notifBadge}>
                <Text style={styles.notifCount}>3</Text>
              </View>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>C</Text>
              </View>
            </View>
          </Animated.View>

          {/* Twin Status */}
          <GlassCard delay={150} glowColor={Brand.cyan} style={styles.twinStatus}>
            <View style={styles.twinRow}>
              <PulsingDot color={Brand.green} size={12} />
              <View style={styles.twinInfo}>
                <Text style={styles.twinTitle}>Digital Twin is Active</Text>
                <Text style={styles.twinSubtitle}>Trained on 92 posts · 94% voice accuracy</Text>
              </View>
            </View>
            <View style={styles.twinChips}>
              <View style={styles.twinChip}>
                <Text style={styles.twinChipText}>📸 Instagram</Text>
              </View>
              <View style={styles.twinChip}>
                <Text style={styles.twinChipText}>▶️ YouTube</Text>
              </View>
              <View style={styles.twinChip}>
                <Text style={styles.twinChipText}>𝕏 Twitter</Text>
              </View>
            </View>
          </GlassCard>

          {/* Stats */}
          <Animated.View entering={FadeInDown.delay(250).duration(400)}>
            <Text style={styles.sectionTitle}>Performance</Text>
          </Animated.View>
          <View style={styles.statsGrid}>
            <StatCard icon="📝" value="92" label="Posts Trained" color={Brand.cyan} index={0} />
            <StatCard icon="🎯" value="94%" label="Voice Match" color={Brand.green} index={1} />
            <StatCard icon="✨" value="27" label="Drafts Created" color={Brand.purple} index={2} />
            <StatCard icon="🔥" value={`${trends.length}`} label="Active Trends" color={Brand.magenta} index={3} />
          </View>

          {/* Quick Actions */}
          <Animated.View entering={FadeInDown.delay(450).duration(400)}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </Animated.View>
          <View style={styles.quickActions}>
            <QuickAction
              icon="✍️"
              title="Generate Content"
              subtitle="Create AI-powered drafts"
              gradient={['rgba(0,229,255,0.15)', 'rgba(123,97,255,0.15)']}
              index={0}
              onPress={() => router.push('/explore' as any)}
            />
            <QuickAction
              icon="📈"
              title="View Trends"
              subtitle={`${trends.length} trending topics`}
              gradient={['rgba(255,45,135,0.12)', 'rgba(123,97,255,0.12)']}
              index={1}
              onPress={() => router.push('/trends' as any)}
            />
            <QuickAction
              icon="📬"
              title="Check Inbox"
              subtitle={`${leads.filter((l) => l.status === 'new').length} new leads`}
              gradient={['rgba(0,230,118,0.12)', 'rgba(0,229,255,0.12)']}
              index={2}
              onPress={() => router.push('/inbox' as any)}
            />
          </View>

          {/* Activity Feed */}
          <Animated.View entering={FadeInDown.delay(650).duration(400)}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
          </Animated.View>
          <GlassCard delay={700} style={styles.activityCard}>
            {activities.map((a, i) => (
              <ActivityItem key={i} {...a} index={i} />
            ))}
          </GlassCard>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  safeArea: { flex: 1 },
  scrollContent: { padding: Spacing.four, paddingBottom: 120 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.four },
  greeting: { fontSize: 14, color: '#8B8FA3', fontWeight: '500' },
  name: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', marginTop: 2 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  notifBadge: { width: 22, height: 22, borderRadius: 11, backgroundColor: Brand.magenta, alignItems: 'center', justifyContent: 'center' },
  notifCount: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(0,229,255,0.15)', borderWidth: 2, borderColor: Brand.cyan, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Brand.cyan, fontSize: 18, fontWeight: '800' },
  twinStatus: { marginBottom: Spacing.four, gap: Spacing.three },
  twinRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  twinInfo: { flex: 1 },
  twinTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  twinSubtitle: { fontSize: 12, color: '#8B8FA3', marginTop: 2 },
  twinChips: { flexDirection: 'row', gap: Spacing.two },
  twinChip: { paddingHorizontal: Spacing.two, paddingVertical: Spacing.half + 2, borderRadius: Radii.sm, backgroundColor: 'rgba(255,255,255,0.04)' },
  twinChipText: { color: '#B0B4BA', fontSize: 11, fontWeight: '500' },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', marginBottom: Spacing.three, letterSpacing: -0.3 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two, marginBottom: Spacing.four },
  statCard: { flex: 1, minWidth: '45%', alignItems: 'center', gap: Spacing.one, paddingVertical: Spacing.three },
  statIcon: { fontSize: 24 },
  statValue: { fontSize: 26, fontWeight: '800' },
  statLabel: { fontSize: 11, color: '#8B8FA3', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  quickActions: { gap: Spacing.two, marginBottom: Spacing.four },
  quickAction: { flexDirection: 'row', alignItems: 'center', padding: Spacing.three, borderRadius: Radii.lg, gap: Spacing.three, borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
  quickIcon: { fontSize: 28 },
  quickInfo: { flex: 1 },
  quickTitle: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  quickSubtitle: { fontSize: 12, color: '#8B8FA3', marginTop: 2 },
  quickArrow: { fontSize: 20, color: '#8B8FA3' },
  activityCard: { gap: 0 },
  activityItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.two + 2, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.04)' },
  activityIcon: { width: 32, height: 32, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.04)', alignItems: 'center', justifyContent: 'center' },
  activityText: { flex: 1, color: '#D0D4DE', fontSize: 13, fontWeight: '500' },
  activityTime: { color: '#6B6F82', fontSize: 11 },
});
