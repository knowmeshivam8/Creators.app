import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Brand, Radii, Shadows, Spacing } from '@/constants/theme';
import { GradientButton } from '@/components/ui/GradientButton';
import { useApp } from '@/context/AppContext';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const SOCIAL_PLATFORMS = [
  { id: 'instagram', name: 'Instagram', icon: '📸', color: '#E4405F', desc: 'Posts, Reels, Stories' },
  { id: 'youtube', name: 'YouTube', icon: '▶️', color: '#FF0000', desc: 'Videos, Shorts, Comments' },
  { id: 'twitter', name: 'X (Twitter)', icon: '𝕏', color: '#1DA1F2', desc: 'Tweets, Threads, DMs' },
];

function SocialCard({
  platform,
  isConnected,
  onConnect,
  index,
}: {
  platform: typeof SOCIAL_PLATFORMS[0];
  isConnected: boolean;
  onConnect: () => void;
  index: number;
}) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(400 + index * 120).duration(500).springify()}>
      <AnimatedPressable
        onPressIn={() => { scale.value = withSpring(0.97); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        onPress={isConnected ? undefined : onConnect}
        style={animatedStyle}>
        <View
          style={[
            styles.socialCard,
            isConnected && { borderColor: Brand.green, borderWidth: 1.5 },
          ]}>
          <View style={[styles.socialIconContainer, { backgroundColor: platform.color + '18' }]}>
            <Text style={styles.socialIcon}>{platform.icon}</Text>
          </View>
          <View style={styles.socialInfo}>
            <Text style={styles.socialName}>{platform.name}</Text>
            <Text style={styles.socialDesc}>{platform.desc}</Text>
          </View>
          {isConnected ? (
            <View style={styles.connectedBadge}>
              <Text style={styles.checkmark}>✓</Text>
            </View>
          ) : (
            <View style={styles.connectBtn}>
              <Text style={styles.connectText}>Connect</Text>
            </View>
          )}
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

export default function WelcomeScreen() {
  const router = useRouter();
  const { connectedAccounts, connectAccount } = useApp();

  const hasConnections = connectedAccounts.length > 0;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A0A0F', '#0F0F1A', '#0A0A0F']}
        style={StyleSheet.absoluteFill}
      />

      {/* Ambient glow */}
      <View style={styles.glowOrb1} />
      <View style={styles.glowOrb2} />

      <SafeAreaView style={styles.safeArea}>
        {/* Hero */}
        <Animated.View entering={FadeInUp.duration(700)} style={styles.hero}>
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={[...Brand.gradientCyanPurple]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoBg}>
              <Text style={styles.logoText}>C</Text>
            </LinearGradient>
          </View>
          <Text style={styles.title}>CreatorOS</Text>
          <Text style={styles.subtitle}>Your AI-Powered Digital Twin</Text>
          <Text style={styles.description}>
            Connect your social accounts and let AI learn your unique voice, style, and audience.
          </Text>
        </Animated.View>

        {/* Social Accounts */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.socialSection}>
          <Text style={styles.sectionTitle}>Connect Your Accounts</Text>
          {SOCIAL_PLATFORMS.map((platform, i) => (
            <SocialCard
              key={platform.id}
              platform={platform}
              isConnected={connectedAccounts.includes(platform.id)}
              onConnect={() => connectAccount(platform.id)}
              index={i}
            />
          ))}
        </Animated.View>

        {/* CTA */}
        <Animated.View entering={FadeInDown.delay(800).duration(500)} style={styles.ctaSection}>
          <GradientButton
            title={hasConnections ? 'Analyze My Voice →' : 'Skip for Now'}
            colors={hasConnections ? [...Brand.gradientCyanPurple] : ['#2A2A3E', '#3A3A4E']}
            size="lg"
            fullWidth
            onPress={() => router.push('/voice-analysis' as any)}
          />
          {!hasConnections && (
            <Text style={styles.skipHint}>You can connect accounts later</Text>
          )}
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    justifyContent: 'center',
  },
  glowOrb1: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(0,229,255,0.06)',
  },
  glowOrb2: {
    position: 'absolute',
    bottom: -40,
    left: -80,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(123,97,255,0.05)',
  },
  hero: {
    alignItems: 'center',
    marginBottom: Spacing.five,
  },
  logoContainer: {
    marginBottom: Spacing.three,
    ...Shadows.glow,
  },
  logoBg: {
    width: 72,
    height: 72,
    borderRadius: Radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Brand.cyan,
    marginTop: Spacing.one,
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 14,
    color: '#8B8FA3',
    textAlign: 'center',
    marginTop: Spacing.two,
    lineHeight: 20,
    maxWidth: 300,
  },
  socialSection: {
    gap: Spacing.two,
    marginBottom: Spacing.four,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#8B8FA3',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: Spacing.one,
  },
  socialCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20,20,31,0.7)',
    borderRadius: Radii.lg,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    gap: Spacing.three,
  },
  socialIconContainer: {
    width: 44,
    height: 44,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIcon: {
    fontSize: 22,
  },
  socialInfo: {
    flex: 1,
  },
  socialName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  socialDesc: {
    fontSize: 12,
    color: '#8B8FA3',
    marginTop: 2,
  },
  connectBtn: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 2,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  connectText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  connectedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,230,118,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: Brand.green,
    fontSize: 16,
    fontWeight: '800',
  },
  ctaSection: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  skipHint: {
    fontSize: 12,
    color: '#6B6F82',
  },
});
