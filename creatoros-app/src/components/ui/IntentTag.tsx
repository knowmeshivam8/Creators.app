import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Brand, Radii, Spacing } from '@/constants/theme';

interface IntentTagProps {
  label: string;
  variant?: 'default' | 'purchase' | 'collab' | 'engagement' | 'faq';
}

const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  default: { bg: 'rgba(255,255,255,0.06)', text: '#8B8FA3' },
  purchase: { bg: 'rgba(0,230,118,0.12)', text: Brand.green },
  collab: { bg: 'rgba(123,97,255,0.12)', text: Brand.purple },
  engagement: { bg: 'rgba(0,229,255,0.12)', text: Brand.cyan },
  faq: { bg: 'rgba(255,179,0,0.12)', text: Brand.amber },
};

function getVariant(label: string): string {
  const l = label.toLowerCase();
  if (l.includes('purchase') || l.includes('buy') || l.includes('link')) return 'purchase';
  if (l.includes('collab') || l.includes('sponsor') || l.includes('brand')) return 'collab';
  if (l.includes('engagement') || l.includes('praise')) return 'engagement';
  if (l.includes('faq') || l.includes('question')) return 'faq';
  return 'default';
}

export function IntentTag({ label, variant }: IntentTagProps) {
  const v = variant ?? getVariant(label);
  const colors = TAG_COLORS[v] ?? TAG_COLORS.default;

  return (
    <View style={[styles.tag, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: Spacing.two + 2,
    paddingVertical: Spacing.half + 1,
    borderRadius: Radii.sm,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
});
