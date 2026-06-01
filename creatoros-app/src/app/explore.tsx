import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TextInput, Pressable } from 'react-native';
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
import { GradientButton } from '@/components/ui/GradientButton';
import { PlatformTab } from '@/components/ui/PlatformTab';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { useApp } from '@/context/AppContext';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function EngagementGauge({ score }: { score: number }) {
  const color = score >= 90 ? Brand.green : score >= 80 ? Brand.cyan : Brand.amber;
  return (
    <View style={[styles.gauge, { borderColor: color }]}>
      <Text style={[styles.gaugeScore, { color }]}>{score}</Text>
      <Text style={styles.gaugeLabel}>%</Text>
    </View>
  );
}

function DraftCard({
  variant,
  content,
  engagement,
  index,
}: {
  variant: number;
  content: string;
  engagement: number;
  index: number;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <GlassCard delay={200 + index * 150} style={styles.draftCard}>
      <View style={styles.draftHeader}>
        <View style={styles.draftLabel}>
          <Text style={styles.variantNum}>V{variant}</Text>
          <Text style={styles.variantText}>Variation {variant}</Text>
        </View>
        <EngagementGauge score={engagement} />
      </View>

      <Text style={styles.draftContent}>{content}</Text>

      <View style={styles.draftActions}>
        <AnimatedPressable onPress={handleCopy} style={styles.actionBtn}>
          <Text style={styles.actionIcon}>{copied ? '✓' : '📋'}</Text>
          <Text style={[styles.actionText, copied && { color: Brand.green }]}>
            {copied ? 'Copied!' : 'Copy'}
          </Text>
        </AnimatedPressable>
        <AnimatedPressable style={styles.actionBtn}>
          <Text style={styles.actionIcon}>✏️</Text>
          <Text style={styles.actionText}>Edit</Text>
        </AnimatedPressable>
        <AnimatedPressable style={styles.actionBtn}>
          <Text style={styles.actionIcon}>📤</Text>
          <Text style={styles.actionText}>Schedule</Text>
        </AnimatedPressable>
      </View>
    </GlassCard>
  );
}

export default function DraftEngineScreen() {
  const [prompt, setPrompt] = useState('');
  const [inputFocused, setInputFocused] = useState(false);
  const { drafts, isGenerating, selectedPlatform, setSelectedPlatform, generateDrafts } = useApp();

  const handleGenerate = () => {
    if (prompt.trim()) {
      generateDrafts(prompt.trim(), selectedPlatform);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A0F', '#0D0D1A', '#0A0A0F']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
            <Text style={styles.title}>Draft Engine</Text>
            <Text style={styles.subtitle}>Generate AI-powered content in your voice</Text>
          </Animated.View>

          {/* Platform Tabs */}
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <PlatformTab
              platforms={['instagram', 'youtube', 'twitter', 'linkedin']}
              selected={selectedPlatform}
              onSelect={setSelectedPlatform}
            />
          </Animated.View>

          {/* Input */}
          <Animated.View entering={FadeInDown.delay(200).duration(400)}>
            <GlassCard
              style={[
                styles.inputCard,
                inputFocused && { borderColor: Brand.cyan, borderWidth: 1.5 },
              ]}>
              <Text style={styles.inputLabel}>What do you want to post about?</Text>
              <TextInput
                style={styles.textInput}
                placeholder='e.g., "morning routine for my fitness audience"'
                placeholderTextColor="#4A4E5C"
                value={prompt}
                onChangeText={setPrompt}
                onFocus={() => setInputFocused(true)}
                onBlur={() => setInputFocused(false)}
                multiline
                numberOfLines={3}
              />
              <View style={styles.inputFooter}>
                <Text style={styles.inputHint}>
                  Platform: {selectedPlatform.charAt(0).toUpperCase() + selectedPlatform.slice(1)}
                </Text>
                <GradientButton
                  title={isGenerating ? 'Generating…' : 'Generate ✨'}
                  size="sm"
                  onPress={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                />
              </View>
            </GlassCard>
          </Animated.View>

          {/* Loading */}
          {isGenerating && (
            <Animated.View entering={FadeInDown.duration(400)} style={styles.loadingSection}>
              <View style={styles.loadingHeader}>
                <Text style={styles.loadingIcon}>🤖</Text>
                <Text style={styles.loadingText}>Your Digital Twin is writing…</Text>
              </View>
              {[1, 2, 3].map((i) => (
                <GlassCard key={i} style={{ marginTop: Spacing.two }}>
                  <SkeletonLoader lines={4} height={14} />
                </GlassCard>
              ))}
            </Animated.View>
          )}

          {/* Drafts */}
          {!isGenerating && drafts.length > 0 && (
            <View style={styles.draftsSection}>
              <Text style={styles.sectionTitle}>Generated Drafts</Text>
              {drafts.map((draft, i) => (
                <DraftCard
                  key={i}
                  variant={draft.variant}
                  content={draft.content}
                  engagement={draft.predicted_engagement}
                  index={i}
                />
              ))}

              <GradientButton
                title="Regenerate All 🔄"
                colors={['#2A2A3E', '#3A3A4E']}
                size="md"
                fullWidth
                onPress={handleGenerate}
              />
            </View>
          )}

          {/* Empty State */}
          {!isGenerating && drafts.length === 0 && (
            <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.emptyState}>
              <Text style={styles.emptyIcon}>✍️</Text>
              <Text style={styles.emptyTitle}>Ready to Create</Text>
              <Text style={styles.emptyText}>
                Enter a topic or prompt above and let your Digital Twin craft personalized content.
              </Text>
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
  scrollContent: { padding: Spacing.four, paddingBottom: 120, gap: Spacing.three },
  header: { marginBottom: Spacing.one },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 },
  subtitle: { fontSize: 14, color: '#8B8FA3', marginTop: Spacing.one },
  inputCard: { gap: Spacing.three },
  inputLabel: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  textInput: { color: '#FFFFFF', fontSize: 15, lineHeight: 22, minHeight: 60, textAlignVertical: 'top', padding: 0 },
  inputFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  inputHint: { color: '#6B6F82', fontSize: 12 },
  loadingSection: { gap: Spacing.one },
  loadingHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, marginBottom: Spacing.two },
  loadingIcon: { fontSize: 20 },
  loadingText: { color: Brand.cyan, fontSize: 14, fontWeight: '600' },
  draftsSection: { gap: Spacing.three },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.3 },
  draftCard: { gap: Spacing.three },
  draftHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  draftLabel: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  variantNum: { paddingHorizontal: Spacing.two, paddingVertical: 3, borderRadius: Radii.sm, backgroundColor: 'rgba(123,97,255,0.15)', color: Brand.purple, fontSize: 12, fontWeight: '800' },
  variantText: { color: '#8B8FA3', fontSize: 13, fontWeight: '500' },
  gauge: { width: 48, height: 48, borderRadius: 24, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.3)' },
  gaugeScore: { fontSize: 16, fontWeight: '800', marginTop: -1 },
  gaugeLabel: { fontSize: 8, color: '#6B6F82', fontWeight: '600', marginTop: -2 },
  draftContent: { color: '#D0D4DE', fontSize: 14, lineHeight: 22 },
  draftActions: { flexDirection: 'row', gap: Spacing.three, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', paddingTop: Spacing.three },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  actionIcon: { fontSize: 14 },
  actionText: { color: '#8B8FA3', fontSize: 12, fontWeight: '600' },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.six, gap: Spacing.two },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: '#FFFFFF' },
  emptyText: { fontSize: 14, color: '#8B8FA3', textAlign: 'center', lineHeight: 20, maxWidth: 280 },
});
