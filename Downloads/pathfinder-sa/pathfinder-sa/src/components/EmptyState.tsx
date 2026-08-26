import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import PrimaryButton from './PrimaryButton';

export default function EmptyState({
  title,
  message,
  ctaLabel,
  onPress,
}: {
  title: string;
  message: string;
  ctaLabel: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      <PrimaryButton label={ctaLabel} onPress={onPress} style={{ marginTop: 16, width: '100%' }} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontFamily: fonts.displaySemiBold,
    fontSize: 16,
    color: colors.ink,
    marginBottom: 6,
    textAlign: 'center',
  },
  message: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.inkSoft,
    textAlign: 'center',
    lineHeight: 19,
  },
});
