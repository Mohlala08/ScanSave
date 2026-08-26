import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import { useAppContext } from '../context/AppContext';
import Card from '../components/Card';
import Badge from '../components/Badge';
import PrimaryButton from '../components/PrimaryButton';
import EmptyState from '../components/EmptyState';
import { levelLabel } from '../utils/apsCalculator';

export default function DashboardScreen({ navigation }: any) {
  const { subjects, apsResult } = useAppContext();

  if (subjects.length === 0) {
    return (
      <View style={[styles.screen, { justifyContent: 'center', padding: 20 }]}>
        <EmptyState
          title="No results yet"
          message="Add your Grade 12 subjects and marks in the Calculator to see your APS and course matches here."
          ctaLabel="Go to Calculator"
          onPress={() => navigation.navigate('CalculatorTab')}
        />
      </View>
    );
  }

  const tier =
    apsResult.aps >= 38 ? 'EXCEPTIONAL' : apsResult.aps >= 30 ? 'STRONG' : apsResult.aps >= 22 ? 'DEVELOPING' : 'FOUNDATIONAL';

  const allSubjects = [...apsResult.countedSubjects, ...apsResult.excluded];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={styles.title}>Your Results Dashboard</Text>
      <Text style={styles.subtitle}>Based on your latest matric results entry.</Text>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>TOTAL APS</Text>
        <Text style={styles.scoreValue}>{apsResult.aps}</Text>
        <Badge label={tier} tone="gold" />
      </View>

      <Text style={styles.sectionLabel}>Subject Breakdown</Text>
      {allSubjects.map((s) => (
        <Card key={s.id} style={styles.subjectRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.subjectName}>{s.name}</Text>
          </View>
          <Text style={styles.subjectMark}>{s.mark}%</Text>
          <Badge label={levelLabel(s.points)} tone="neutral" />
        </Card>
      ))}

      <PrimaryButton label="Explore Course Matches" onPress={() => navigation.navigate('CourseChecker')} style={{ marginTop: 8 }} />
      <PrimaryButton
        label="Explore Career Paths"
        onPress={() => navigation.navigate('CareerTab')}
        variant="ghost"
        style={{ marginTop: 10 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  title: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ink },
  subtitle: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.inkSoft, marginTop: 6 },
  scoreCard: { backgroundColor: colors.ink, borderRadius: 18, padding: 24, alignItems: 'center', marginTop: 18 },
  scoreLabel: { fontFamily: fonts.monoMedium, fontSize: 11, color: '#9298B0', letterSpacing: 1, marginBottom: 6 },
  scoreValue: { fontFamily: fonts.displayBold, fontSize: 48, color: colors.white, marginBottom: 10 },
  sectionLabel: { fontFamily: fonts.displaySemiBold, fontSize: 14, color: colors.ink, marginTop: 22, marginBottom: 8 },
  subjectRow: { flexDirection: 'row', alignItems: 'center' },
  subjectName: { fontFamily: fonts.bodySemiBold, fontSize: 13, color: colors.ink },
  subjectMark: { fontFamily: fonts.monoMedium, fontSize: 13, color: colors.inkSoft, marginRight: 8 },
});
