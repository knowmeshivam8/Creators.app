import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  FadeInRight,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Brand, Radii, Spacing } from '@/constants/theme';
import { GlassCard } from '@/components/ui/GlassCard';

// Sample calendar data
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = ['9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM'];

const SCHEDULED_POSTS = [
  { day: 1, hour: 2, title: 'Morning Routine Reel', platform: '📸', color: Brand.cyan },
  { day: 1, hour: 5, title: 'Fitness Tips Thread', platform: '𝕏', color: Brand.purple },
  { day: 2, hour: 3, title: 'Product Review Short', platform: '▶️', color: Brand.magenta },
  { day: 3, hour: 1, title: 'Productivity Hack Post', platform: '📸', color: Brand.green },
  { day: 4, hour: 4, title: 'Q&A Stories', platform: '📸', color: Brand.amber },
  { day: 5, hour: 2, title: 'Weekend Plans Post', platform: '💼', color: Brand.cyan },
];

const DRAFT_PREVIEWS = [
  {
    title: 'Morning Routine Reel',
    platform: 'Instagram',
    content: "Rise and grind 🌅 My non-negotiable morning routine:\n\n1. 5:30 AM alarm — no snooze\n2. 500ml water + lemon\n3. 20 min workout\n\nWhat's YOUR morning look like? 👇",
    engagement: 88,
    status: 'ready',
  },
  {
    title: 'Fitness Tips Thread',
    platform: 'Twitter/X',
    content: "🧵 Thread: 5 fitness hacks nobody talks about\n\n1/ Sleep is more important than your workout. Period.\n\nI used to run on 5 hours. My gains were trash. Now I get 8hrs and the results speak for themselves.",
    engagement: 92,
    status: 'draft',
  },
  {
    title: 'Product Review Short',
    platform: 'YouTube Shorts',
    content: "This hydration flask changed my morning routine forever. 💧\n\n30 seconds that'll convince you to upgrade your water game.\n\nFull review linked in description 👇",
    engagement: 85,
    status: 'review',
  },
];

function CalendarGrid() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  return (
    <GlassCard delay={200} style={styles.calendarCard}>
      <View style={styles.calendarHeader}>
        <Text style={styles.calendarTitle}>📅 Content Calendar</Text>
        <Text style={styles.calendarWeek}>This Week</Text>
      </View>

      {/* Day headers */}
      <View style={styles.dayHeaderRow}>
        <View style={styles.hourLabel} />
        {DAYS.map((day, i) => (
          <View key={day} style={styles.dayHeader}>
            <Text style={[styles.dayText, i < 5 && styles.dayTextActive]}>{day}</Text>
          </View>
        ))}
      </View>

      {/* Grid */}
      <ScrollView style={styles.gridScroll} nestedScrollEnabled>
        {HOURS.map((hour, hIdx) => (
          <View key={hour} style={styles.gridRow}>
            <View style={styles.hourLabel}>
              <Text style={styles.hourText}>{hour}</Text>
            </View>
            {DAYS.map((_, dIdx) => {
              const post = SCHEDULED_POSTS.find((p) => p.day === dIdx && p.hour === hIdx);
              const slotKey = `${dIdx}-${hIdx}`;
              return (
                <Pressable
                  key={slotKey}
                  onPress={() => setSelectedSlot(slotKey)}
                  style={[
                    styles.gridCell,
                    selectedSlot === slotKey && styles.gridCellSelected,
                  ]}>
                  {post && (
                    <View style={[styles.postSlot, { backgroundColor: post.color + '20', borderLeftColor: post.color }]}>
                      <Text style={styles.postSlotIcon}>{post.platform}</Text>
                      <Text style={[styles.postSlotText, { color: post.color }]} numberOfLines={1}>
                        {post.title}
                      </Text>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </GlassCard>
  );
}

function DraftPreview({ draft, index }: { draft: typeof DRAFT_PREVIEWS[0]; index: number }) {
  const statusColors: Record<string, { bg: string; text: string; label: string }> = {
    ready: { bg: 'rgba(0,230,118,0.1)', text: Brand.green, label: 'Ready to Post' },
    draft: { bg: 'rgba(255,179,0,0.1)', text: Brand.amber, label: 'Draft' },
    review: { bg: 'rgba(123,97,255,0.1)', text: Brand.purple, label: 'In Review' },
  };
  const status = statusColors[draft.status] ?? statusColors.draft;

  return (
    <GlassCard delay={400 + index * 120}>
      <View style={styles.previewHeader}>
        <View>
          <Text style={styles.previewTitle}>{draft.title}</Text>
          <Text style={styles.previewPlatform}>{draft.platform}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
          <Text style={[styles.statusText, { color: status.text }]}>{status.label}</Text>
        </View>
      </View>
      <Text style={styles.previewContent} numberOfLines={3}>{draft.content}</Text>
      <View style={styles.previewFooter}>
        <Text style={styles.engagementLabel}>
          Predicted engagement: <Text style={{ color: Brand.cyan, fontWeight: '800' }}>{draft.engagement}%</Text>
        </Text>
      </View>
    </GlassCard>
  );
}

export default function OfficeKitScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A0F', '#0D0D1A', '#0A0A0F']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
            <Text style={styles.headerIcon}>🖥️</Text>
            <View>
              <Text style={styles.title}>Office Kit</Text>
              <Text style={styles.subtitle}>Multi-screen content management</Text>
            </View>
          </Animated.View>

          {/* Info Banner */}
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <LinearGradient
              colors={['rgba(0,229,255,0.08)', 'rgba(123,97,255,0.08)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.infoBanner}>
              <Text style={styles.infoIcon}>💡</Text>
              <Text style={styles.infoText}>
                Optimized for iQOO large screen — drag & drop posts to schedule
              </Text>
            </LinearGradient>
          </Animated.View>

          {/* Calendar */}
          <CalendarGrid />

          {/* Draft Previews */}
          <Animated.View entering={FadeInDown.delay(350).duration(400)}>
            <Text style={styles.sectionTitle}>Draft Preview Panel</Text>
          </Animated.View>
          {DRAFT_PREVIEWS.map((draft, i) => (
            <DraftPreview key={i} draft={draft} index={i} />
          ))}

          {/* Stats Row */}
          <Animated.View entering={FadeInDown.delay(700).duration(400)} style={styles.statsRow}>
            <GlassCard delay={750} style={styles.miniStat}>
              <Text style={styles.miniStatValue}>6</Text>
              <Text style={styles.miniStatLabel}>Scheduled</Text>
            </GlassCard>
            <GlassCard delay={800} style={styles.miniStat}>
              <Text style={[styles.miniStatValue, { color: Brand.amber }]}>3</Text>
              <Text style={styles.miniStatLabel}>Drafts</Text>
            </GlassCard>
            <GlassCard delay={850} style={styles.miniStat}>
              <Text style={[styles.miniStatValue, { color: Brand.green }]}>12</Text>
              <Text style={styles.miniStatLabel}>Published</Text>
            </GlassCard>
          </Animated.View>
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
  infoBanner: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, padding: Spacing.three, borderRadius: Radii.md, borderWidth: 1, borderColor: 'rgba(0,229,255,0.1)' },
  infoIcon: { fontSize: 16 },
  infoText: { flex: 1, color: '#B0B4BA', fontSize: 13, lineHeight: 18 },
  calendarCard: { gap: 0 },
  calendarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.three },
  calendarTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  calendarWeek: { fontSize: 12, color: Brand.cyan, fontWeight: '600' },
  dayHeaderRow: { flexDirection: 'row', marginBottom: Spacing.one },
  dayHeader: { flex: 1, alignItems: 'center', paddingVertical: Spacing.one },
  dayText: { fontSize: 11, fontWeight: '600', color: '#4A4E5C' },
  dayTextActive: { color: '#8B8FA3' },
  gridScroll: { maxHeight: 300 },
  gridRow: { flexDirection: 'row', minHeight: 44 },
  hourLabel: { width: 40, justifyContent: 'center' },
  hourText: { fontSize: 10, color: '#4A4E5C', fontWeight: '500' },
  gridCell: { flex: 1, borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.03)', padding: 2, minHeight: 44 },
  gridCellSelected: { backgroundColor: 'rgba(0,229,255,0.05)', borderColor: Brand.cyan + '30' },
  postSlot: { flex: 1, borderRadius: 4, padding: 3, borderLeftWidth: 2, justifyContent: 'center' },
  postSlotIcon: { fontSize: 10 },
  postSlotText: { fontSize: 8, fontWeight: '600', marginTop: 1 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.3 },
  previewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.two },
  previewTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  previewPlatform: { fontSize: 12, color: '#6B6F82', marginTop: 2 },
  statusBadge: { paddingHorizontal: Spacing.two, paddingVertical: 3, borderRadius: Radii.sm },
  statusText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  previewContent: { color: '#B0B4BA', fontSize: 13, lineHeight: 19, marginBottom: Spacing.two },
  previewFooter: {},
  engagementLabel: { color: '#8B8FA3', fontSize: 12 },
  statsRow: { flexDirection: 'row', gap: Spacing.two },
  miniStat: { flex: 1, alignItems: 'center', paddingVertical: Spacing.three, gap: Spacing.one },
  miniStatValue: { fontSize: 28, fontWeight: '800', color: Brand.cyan },
  miniStatLabel: { fontSize: 11, color: '#8B8FA3', fontWeight: '600', textTransform: 'uppercase' },
});
