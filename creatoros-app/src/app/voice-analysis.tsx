import React, { useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Brand, Radii, Spacing } from '@/constants/theme';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedProgressBar } from '@/components/ui/AnimatedProgressBar';
import { GradientButton } from '@/components/ui/GradientButton';
import { useApp, SAMPLE_POSTS } from '@/context/AppContext';

function ScanningWave() {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(
      withSequence(
        withTiming(180, { duration: 1200, easing: Easing.inOut(Easing.cubic) }),
        withTiming(0, { duration: 1200, easing: Easing.inOut(Easing.cubic) }),
      ),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.scanLine, style]}>
      <LinearGradient
        colors={['transparent', Brand.cyan + '40', 'transparent']}
        style={styles.scanGradient}
      />
    </Animated.View>
  );
}

function PostCard({ post, index, isScanning }: { post: string; index: number; isScanning: boolean }) {
  return (
    <GlassCard delay={200 + index * 150} style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.postAvatar}>
          <Text style={styles.avatarEmoji}>👤</Text>
        </View>
        <View>
          <Text style={styles.postAuthor}>@your_handle</Text>
          <Text style={styles.postMeta}>Post {index + 1} of {SAMPLE_POSTS.length}</Text>
        </View>
        {isScanning && (
          <View style={styles.scanBadge}>
            <Text style={styles.scanBadgeText}>Analyzing…</Text>
          </View>
        )}
      </View>
      <View style={styles.postContent}>
        <Text style={styles.postText} numberOfLines={4}>{post}</Text>
        {isScanning && <ScanningWave />}
      </View>
    </GlassCard>
  );
}

function VoiceTraitCard({ emoji, label, value, delay }: { emoji: string; label: string; value: string; delay: number }) {
  return (
    <GlassCard delay={delay} style={styles.traitCard}>
      <Text style={styles.traitEmoji}>{emoji}</Text>
      <Text style={styles.traitLabel}>{label}</Text>
      <Text style={styles.traitValue}>{value}</Text>
    </GlassCard>
  );
}

export default function VoiceAnalysisScreen() {
  const router = useRouter();
  const { isAnalyzing, analysisProgress, voiceProfile, analyzeVoice } = useApp();

  useEffect(() => {
    analyzeVoice(SAMPLE_POSTS);
  }, []);

  const isDone = voiceProfile && !isAnalyzing;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A0F', '#0D0D1A', '#0A0A0F']} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
            <Text style={styles.headerIcon}>🔍</Text>
            <Text style={styles.title}>Voice Mirror</Text>
            <Text style={styles.subtitle}>
              {isDone
                ? 'Analysis complete! Your voice profile is ready.'
                : 'Analyzing your writing style, tone, and personality…'}
            </Text>
          </Animated.View>

          {/* Progress */}
          <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.progressSection}>
            <AnimatedProgressBar
              progress={analysisProgress}
              label={isDone ? 'Voice Profile Built' : 'Scanning Posts…'}
              colors={isDone ? [Brand.green, Brand.cyan] : undefined}
            />
          </Animated.View>

          {/* Posts being analyzed */}
          <View style={styles.postsSection}>
            {SAMPLE_POSTS.map((post, i) => (
              <PostCard key={i} post={post} index={i} isScanning={isAnalyzing} />
            ))}
          </View>

          {/* Voice Profile Results */}
          {isDone && voiceProfile && (
            <Animated.View entering={FadeInDown.delay(300).duration(600)} style={styles.resultsSection}>
              <Text style={styles.resultsTitle}>Your Voice DNA</Text>
              <View style={styles.traitsGrid}>
                <VoiceTraitCard emoji="🎯" label="Tone" value={voiceProfile.tone} delay={100} />
                <VoiceTraitCard emoji="✍️" label="Structure" value={voiceProfile.sentence_structure} delay={200} />
                <VoiceTraitCard emoji="😀" label="Emoji Density" value={voiceProfile.emoji_density} delay={300} />
                <VoiceTraitCard emoji="📢" label="CTA Style" value={voiceProfile.cta_style} delay={400} />
              </View>

              <GlassCard delay={500} style={styles.vocabCard}>
                <Text style={styles.vocabTitle}>Signature Words</Text>
                <View style={styles.vocabRow}>
                  {voiceProfile.vocabulary.map((word, i) => (
                    <View key={i} style={styles.vocabChip}>
                      <Text style={styles.vocabText}>{word}</Text>
                    </View>
                  ))}
                </View>
              </GlassCard>

              <GlassCard delay={600} style={styles.vocabCard}>
                <Text style={styles.vocabTitle}>Common Emojis</Text>
                <View style={styles.emojiRow}>
                  {voiceProfile.common_emojis.map((emoji, i) => (
                    <Text key={i} style={styles.emoji}>{emoji}</Text>
                  ))}
                </View>
              </GlassCard>
            </Animated.View>
          )}

          {/* Continue Button */}
          {isDone && (
            <Animated.View entering={FadeInDown.delay(800).duration(500)} style={styles.ctaSection}>
              <GradientButton
                title="Calibrate My Twin →"
                size="lg"
                fullWidth
                onPress={() => router.push('/calibration' as any)}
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
  scrollContent: { padding: Spacing.four, paddingBottom: 100 },
  header: { alignItems: 'center', marginBottom: Spacing.four },
  headerIcon: { fontSize: 40, marginBottom: Spacing.two },
  title: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 },
  subtitle: { fontSize: 14, color: '#8B8FA3', textAlign: 'center', marginTop: Spacing.one, lineHeight: 20, maxWidth: 300 },
  progressSection: { marginBottom: Spacing.four },
  postsSection: { gap: Spacing.three, marginBottom: Spacing.four },
  postCard: { overflow: 'hidden' },
  postHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, marginBottom: Spacing.two },
  postAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  avatarEmoji: { fontSize: 18 },
  postAuthor: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  postMeta: { color: '#6B6F82', fontSize: 11 },
  scanBadge: { marginLeft: 'auto', paddingHorizontal: Spacing.two, paddingVertical: 3, borderRadius: Radii.sm, backgroundColor: 'rgba(0,229,255,0.1)' },
  scanBadgeText: { color: Brand.cyan, fontSize: 11, fontWeight: '600' },
  postContent: { position: 'relative' },
  postText: { color: '#B0B4BA', fontSize: 13, lineHeight: 19 },
  scanLine: { position: 'absolute', left: 0, right: 0, height: 2 },
  scanGradient: { flex: 1 },
  resultsSection: { gap: Spacing.three, marginBottom: Spacing.four },
  resultsTitle: { fontSize: 22, fontWeight: '800', color: Brand.cyan, textAlign: 'center', marginBottom: Spacing.one },
  traitsGrid: { gap: Spacing.two },
  traitCard: { gap: Spacing.one },
  traitEmoji: { fontSize: 24 },
  traitLabel: { fontSize: 12, fontWeight: '700', color: '#8B8FA3', textTransform: 'uppercase', letterSpacing: 1 },
  traitValue: { fontSize: 14, color: '#FFFFFF', lineHeight: 20 },
  vocabCard: { gap: Spacing.two },
  vocabTitle: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  vocabRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.one },
  vocabChip: { paddingHorizontal: Spacing.two + 2, paddingVertical: Spacing.one, borderRadius: Radii.full, backgroundColor: 'rgba(0,229,255,0.1)', borderWidth: 1, borderColor: 'rgba(0,229,255,0.2)' },
  vocabText: { color: Brand.cyan, fontSize: 12, fontWeight: '600' },
  emojiRow: { flexDirection: 'row', gap: Spacing.three },
  emoji: { fontSize: 28 },
  ctaSection: { alignItems: 'center', marginTop: Spacing.two },
});
