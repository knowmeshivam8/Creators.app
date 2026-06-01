import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Brand, Radii, Spacing } from '@/constants/theme';
import { GlassCard } from '@/components/ui/GlassCard';
import { LeadScoreBadge } from '@/components/ui/LeadScoreBadge';
import { IntentTag } from '@/components/ui/IntentTag';
import { GradientButton } from '@/components/ui/GradientButton';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { useApp, type Lead } from '@/context/AppContext';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const TABS = ['All', 'New', 'Replied'];

function LeadCard({
  lead,
  index,
  onSendReply,
}: {
  lead: Lead;
  index: number;
  onSendReply: (id: string, reply: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [reply, setReply] = useState(lead.suggested_reply);

  const getCategoryIcon = () => {
    switch (lead.category) {
      case 'customer_query': return '🛒';
      case 'collab_enquiry': return '🤝';
      case 'fan_message': return '💬';
      default: return '📩';
    }
  };

  const getCategoryLabel = () => {
    switch (lead.category) {
      case 'customer_query': return 'Customer Query';
      case 'collab_enquiry': return 'Collab Enquiry';
      case 'fan_message': return 'Fan Message';
      default: return lead.category;
    }
  };

  return (
    <GlassCard
      delay={200 + index * 120}
      glowColor={lead.lead_score >= 8 ? Brand.green + '30' : undefined}>
      {/* Header */}
      <View style={styles.leadHeader}>
        <View style={styles.leadUser}>
          <View style={styles.userAvatar}>
            <Text style={styles.avatarEmoji}>{getCategoryIcon()}</Text>
          </View>
          <View>
            <Text style={styles.username}>@{lead.username}</Text>
            <View style={styles.platformRow}>
              <Text style={styles.platformText}>{lead.platform}</Text>
              <Text style={styles.dot}>·</Text>
              <Text style={styles.categoryLabel}>{getCategoryLabel()}</Text>
            </View>
          </View>
        </View>
        <LeadScoreBadge score={lead.lead_score} />
      </View>

      {/* Message */}
      <View style={styles.messageBox}>
        <Text style={styles.messageText}>"{lead.message}"</Text>
      </View>

      {/* Intent Tags */}
      <View style={styles.tagsRow}>
        {lead.intent_tags.map((tag, i) => (
          <IntentTag key={i} label={tag} />
        ))}
      </View>

      {/* AI Suggested Reply */}
      <View style={styles.replySection}>
        <View style={styles.replyHeader}>
          <Text style={styles.replyLabel}>🤖 AI Suggested Reply</Text>
          {lead.status === 'replied' && (
            <View style={styles.repliedBadge}>
              <Text style={styles.repliedText}>✓ Sent</Text>
            </View>
          )}
        </View>

        {editing ? (
          <TextInput
            style={styles.replyInput}
            value={reply}
            onChangeText={setReply}
            multiline
            autoFocus
          />
        ) : (
          <Text style={styles.replyText}>{reply}</Text>
        )}

        {lead.status !== 'replied' && (
          <View style={styles.replyActions}>
            <Pressable
              onPress={() => setEditing(!editing)}
              style={styles.editBtn}>
              <Text style={styles.editBtnText}>{editing ? '💾 Save' : '✏️ Edit'}</Text>
            </Pressable>
            <GradientButton
              title="Send AI Reply"
              icon="⚡"
              size="sm"
              onPress={() => onSendReply(lead.id, reply)}
            />
          </View>
        )}
      </View>
    </GlassCard>
  );
}

export default function InboxScreen() {
  const { leads, isLeadsLoading, fetchLeads, sendReply } = useApp();
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    fetchLeads();
  }, []);

  const filteredLeads = leads.filter((l) => {
    if (activeTab === 'New') return l.status === 'new';
    if (activeTab === 'Replied') return l.status === 'replied';
    return true;
  });

  const newCount = leads.filter((l) => l.status === 'new').length;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0A0A0F', '#0D0D1A', '#0A0A0F']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
            <View>
              <Text style={styles.title}>Engagement Hub</Text>
              <Text style={styles.subtitle}>
                {newCount} new leads · {leads.length} total messages
              </Text>
            </View>
          </Animated.View>

          {/* Tabs */}
          <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.tabsRow}>
            {TABS.map((tab) => (
              <Pressable key={tab} onPress={() => setActiveTab(tab)}>
                <View style={[styles.tab, activeTab === tab && styles.tabActive]}>
                  <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                    {tab}
                  </Text>
                  {tab === 'New' && newCount > 0 && (
                    <View style={styles.tabBadge}>
                      <Text style={styles.tabBadgeText}>{newCount}</Text>
                    </View>
                  )}
                </View>
              </Pressable>
            ))}
          </Animated.View>

          {/* Loading */}
          {isLeadsLoading && (
            <View style={{ gap: Spacing.three }}>
              {[1, 2, 3].map((i) => (
                <GlassCard key={i}>
                  <SkeletonLoader lines={6} height={14} />
                </GlassCard>
              ))}
            </View>
          )}

          {/* Leads */}
          {!isLeadsLoading && (
            <View style={styles.leadsSection}>
              {filteredLeads.map((lead, i) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  index={i}
                  onSendReply={sendReply}
                />
              ))}

              {filteredLeads.length === 0 && (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyIcon}>📭</Text>
                  <Text style={styles.emptyTitle}>No messages here</Text>
                  <Text style={styles.emptyText}>
                    {activeTab === 'Replied' ? 'No replies sent yet' : 'All caught up!'}
                  </Text>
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
  header: { marginBottom: Spacing.one },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.5 },
  subtitle: { fontSize: 13, color: '#8B8FA3', marginTop: Spacing.one },
  tabsRow: { flexDirection: 'row', gap: Spacing.two },
  tab: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one, paddingHorizontal: Spacing.three, paddingVertical: Spacing.one + 4, borderRadius: Radii.full, backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
  tabActive: { backgroundColor: 'rgba(0,229,255,0.12)', borderColor: Brand.cyan },
  tabText: { color: '#8B8FA3', fontSize: 13, fontWeight: '600' },
  tabTextActive: { color: Brand.cyan },
  tabBadge: { width: 20, height: 20, borderRadius: 10, backgroundColor: Brand.magenta, alignItems: 'center', justifyContent: 'center' },
  tabBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  leadsSection: { gap: Spacing.three },
  leadHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.three },
  leadUser: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  userAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.06)', alignItems: 'center', justifyContent: 'center' },
  avatarEmoji: { fontSize: 20 },
  username: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  platformRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  platformText: { color: '#6B6F82', fontSize: 11, textTransform: 'uppercase', fontWeight: '600', letterSpacing: 0.5 },
  dot: { color: '#4A4E5C' },
  categoryLabel: { color: Brand.purple, fontSize: 11, fontWeight: '600' },
  messageBox: { backgroundColor: 'rgba(255,255,255,0.03)', padding: Spacing.three, borderRadius: Radii.md, borderLeftWidth: 3, borderLeftColor: 'rgba(0,229,255,0.3)', marginBottom: Spacing.three },
  messageText: { color: '#D0D4DE', fontSize: 14, lineHeight: 21, fontStyle: 'italic' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.one, marginBottom: Spacing.three },
  replySection: { gap: Spacing.two, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', paddingTop: Spacing.three },
  replyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  replyLabel: { color: '#8B8FA3', fontSize: 12, fontWeight: '600' },
  repliedBadge: { paddingHorizontal: Spacing.two, paddingVertical: 3, borderRadius: Radii.sm, backgroundColor: 'rgba(0,230,118,0.1)' },
  repliedText: { color: Brand.green, fontSize: 11, fontWeight: '700' },
  replyText: { color: '#B0B4BA', fontSize: 13, lineHeight: 20 },
  replyInput: { color: '#FFFFFF', fontSize: 13, lineHeight: 20, backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: Radii.md, padding: Spacing.three, borderWidth: 1, borderColor: Brand.cyan + '30', minHeight: 80, textAlignVertical: 'top' },
  replyActions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.two },
  editBtn: { paddingHorizontal: Spacing.three, paddingVertical: Spacing.one + 4, borderRadius: Radii.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  editBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.six, gap: Spacing.two },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: '#FFFFFF' },
  emptyText: { fontSize: 14, color: '#8B8FA3' },
});
