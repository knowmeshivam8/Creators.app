import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Brand, Radii } from '@/constants/theme';

interface LeadScoreBadgeProps {
  score: number;
  size?: number;
}

export function LeadScoreBadge({ score, size = 40 }: LeadScoreBadgeProps) {
  const getColor = () => {
    if (score >= 8) return Brand.green;
    if (score >= 5) return Brand.amber;
    return Brand.red;
  };

  const color = getColor();

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: color,
        },
      ]}>
      <Text style={[styles.score, { color, fontSize: size * 0.4 }]}>{score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  score: {
    fontWeight: '800',
  },
});
