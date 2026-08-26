import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';

type Tone = 'gold' | 'growth' | 'clay' | 'neutral';

export default function Badge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  const palette: Record<Tone, { bg: string; fg: string }> = {
    gold: { bg: '#FBEBD3', fg: colors.goldDeep },
    growth: { bg: '#DCF0EA', fg: colors.growth },
    clay: { bg: '#F6E1D6', fg: colors.clay },
    neutral: { bg: colors.paperDim, fg: colors.inkSoft },
  };
  const p = palette[tone];
  return (
    <View style={[styles.badge, { backgroundColor: p.bg }]}>
      <Text style={[styles.text, { color: p.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, alignSelf: 'flex-start' },
  text: { fontFamily: fonts.monoMedium, fontSize: 10.5, letterSpacing: 0.3 },
});
