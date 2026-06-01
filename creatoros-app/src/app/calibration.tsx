import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Brand, Radii, Spacing } from '@/constants/theme';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';
import { useApp } from '@/context/AppContext';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const SAMPLE_CAPTIONS = [
  {
    content: "Rise and grind 🌅 My non-negotiable morning routine:\n\n1. 5:30 AM alarm — no snooze\n2. 500ml water + lemon\n3. 20 min workout\n\nWhat's YOUR morning look like? 👇",
    engagement: 88,
  },
  {
    content: "Win the morning, win the day. 🚀\n\n- No phone for 30 mins\n- Cold shower\n- Focus block\n\nWhat is one non-negotiable in your morning? 🔥",
    engagement: 92,
  },
  {
    content: "Your morning routine doesn't need to be 3 hours long. 💡\n\nConsistency > Complexity. Keep it simple.\n\nDrop a ⚡ if you are ready to crush this week!",
    engagement: 85,
  },
];

function RatingCard({
  caption,
  index,
  rating,
  onRate,
}: {
  caption: typeof SAMPLE_CAPTIONS[0];
  index: number;
  rating: number;
  onRate: (stars: number) => void;
}) {
  const scale = useSharedValue(1);

  return (
    <GlassCard delay={200 + index * 150} style={styles.ratingCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.variantLabel}>Variation {index + 1}</Text>
        <View style={styles.engagementBadge}>
          <Text style={styles.engagementText}>{caption.engagement}%</Text>
          <Text style={styles.engagementLabel}>match</Text>
        </View>
      </View>
      <Text style={styles.captionText}>{caption.content}</Text>

      <View style={styles.ratingSection}>
        <Text style={styles.rateLabel}>How well does this sound like you?</Text>
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((star) => (
            <AnimatedPressable
              key={star}
              onPress={() => onRate(star)}
              style={styles.starBtn}>
              <Text style={[styles.starText, star <= rating && styles.starActive]}>
                {star <= rating ? '★' : '☆'}
              </Text>
            </AnimatedPressable>
          ))}
        </View>
      </View>
    </GlassCard>
  );
}

export default function CalibrationScreen() {
  const router = useRouter();
  const { completeOnboarding } = useApp();
  const [ratings, setRatings] = useState<number[]>([0, 0, 0]);

  const setRating = (index: number, stars: number) => {
    setRatings((prev) => {
      const next = [...prev];
      next[index] = stars;
      return next;
    });
  };

  const allRated = ratings.every((r) => r > 0);
  const avgRating = ratings.reduce((a, b) => a + b, 0) / ratings.length;

  const handleFinish = () => {
    completeOnboarding();
    router.replace('/' as any);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A0F', '#0D0D1A', '#0A0A0F']} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
            <Text style={styles.headerIcon}>⭐</Text>
            <Text style={styles.title}>Calibration</Text>
            <Text style={styles.subtitle}>
              Rate how well these AI-generated captions match your voice. This helps your Digital Twin learn faster.
            </Text>
          </Animated.View>

          {/* Rating Cards */}
          {SAMPLE_CAPTIONS.map((caption, i) => (
            <RatingCard
              key={i}
              caption={caption}
              index={i}
              rating={ratings[i]}
              onRate={(stars) => setRating(i, stars)}
            />
          ))}

          {/* Summary */}
          {allRated && (
            <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.summarySection}>
              <GlassCard glowColor={Brand.green} style={styles.summaryCard}>
                <Text style={styles.summaryIcon}>✨</Text>
                <Text style={styles.summaryTitle}>Calibration Complete!</Text>
                <Text style={styles.summaryText}>
                  Average voice match: {avgRating.toFixed(1)}/5.0{'\n'}
                  Your Digital Twin is now calibrated and ready.
                </Text>
              </GlassCard>

              <GradientButton
                title="Launch Dashboard →"
                icon="🚀"
                size="lg"
                fullWidth
                onPress={handleFinish}
              />
            </Animated.View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  safeArea: { flex: 1 },
  scrollContent: { padding: Spacing.four, paddingBottom: 100, gap: Spacing.three },
  header: { alignItems: 'center', marginBottom: Spacing.two },
  headerIcon: { fontSize: 40, marginBottom: Spacing.two },
  title: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 },
  subtitle: { fontSize: 14, color: '#8B8FA3', textAlign: 'center', marginTop: Spacing.one, lineHeight: 20, maxWidth: 320 },
  ratingCard: { gap: Spacing.three },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  variantLabel: { fontSize: 13, fontWeight: '700', color: Brand.purple, textTransform: 'uppercase', letterSpacing: 1 },
  engagementBadge: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  engagementText: { color: Brand.cyan, fontSize: 16, fontWeight: '800' },
  engagementLabel: { color: '#6B6F82', fontSize: 11, fontWeight: '500' },
  captionText: { color: '#D0D4DE', fontSize: 14, lineHeight: 21 },
  ratingSection: { gap: Spacing.two, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)', paddingTop: Spacing.three },
  rateLabel: { color: '#8B8FA3', fontSize: 12, fontWeight: '500' },
  starsRow: { flexDirection: 'row', gap: Spacing.two },
  starBtn: { padding: 4 },
  starText: { fontSize: 28, color: '#3A3A4E' },
  starActive: { color: Brand.amber },
  summarySection: { gap: Spacing.three, marginTop: Spacing.two },
  summaryCard: { alignItems: 'center', gap: Spacing.two },
  summaryIcon: { fontSize: 36 },
  summaryTitle: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
  summaryText: { fontSize: 14, color: '#B0B4BA', textAlign: 'center', lineHeight: 21 },
});
