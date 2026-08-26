import React from 'react';
import { Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import { OPPORTUNITIES } from '../data/opportunities';
import Card from '../components/Card';
import Badge from '../components/Badge';
import PrimaryButton from '../components/PrimaryButton';

export default function OpportunitiesScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={styles.title}>Opportunities & Portals</Text>
      <Text style={styles.subtitle}>Find the right funding and start your university applications in one place.</Text>

      {OPPORTUNITIES.map((op) => (
        <Card key={op.id}>
          <Badge label={op.status} tone={op.status === 'OPEN' ? 'growth' : 'clay'} />
          <Text style={styles.opTitle}>{op.title}</Text>
          <Text style={styles.opOrg}>{op.org}</Text>
          <Text style={styles.opDesc}>{op.description}</Text>
          <Text style={styles.opDeadline}>{op.deadline}</Text>
          <PrimaryButton label={op.ctaLabel} onPress={() => {}} style={{ marginTop: 12 }} />
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  title: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ink },
  subtitle: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.inkSoft, marginTop: 6, marginBottom: 16, lineHeight: 19 },
  opTitle: { fontFamily: fonts.displaySemiBold, fontSize: 16, color: colors.ink, marginTop: 10 },
  opOrg: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.inkSoft, marginTop: 2 },
  opDesc: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: colors.inkSoft, marginTop: 8, lineHeight: 18 },
  opDeadline: { fontFamily: fonts.monoMedium, fontSize: 11, color: colors.inkSoft, marginTop: 8 },
});
