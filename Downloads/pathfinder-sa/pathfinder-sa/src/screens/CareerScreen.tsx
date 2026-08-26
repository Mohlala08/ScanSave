import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import { CAREERS } from '../data/careers';
import { useAppContext } from '../context/AppContext';
import { rankCareers } from '../utils/careerMatcher';
import Card from '../components/Card';
import Badge from '../components/Badge';

export default function CareerScreen() {
  const { subjects } = useAppContext();
  const ranked = rankCareers(subjects, CAREERS);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={styles.title}>Your Career Paths</Text>
      <Text style={styles.subtitle}>
        {subjects.length > 0
          ? 'Ranked by how closely your subjects and marks line up with each field.'
          : 'Add your subjects in the Calculator for a personalised ranking — showing general matches for now.'}
      </Text>

      {ranked.map(({ career, score }) => (
        <Card key={career.id}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Text style={styles.icon}>{career.icon}</Text>
            <Badge label={`${score}% MATCH`} tone={score >= 80 ? 'growth' : score >= 60 ? 'gold' : 'neutral'} />
          </View>
          <Text style={styles.careerTitle}>{career.title}</Text>
          <Text style={styles.careerDesc}>{career.description}</Text>
          <View style={styles.tagRow}>
            {career.tags.map((tag) => (
              <View key={tag} style={styles.tagChip}>
                <Text style={styles.tagText}>{tag.toUpperCase()}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.salary}>{career.salaryRange}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  title: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ink },
  subtitle: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.inkSoft, marginTop: 6, marginBottom: 16, lineHeight: 19 },
  icon: { fontSize: 26 },
  careerTitle: { fontFamily: fonts.displaySemiBold, fontSize: 16, color: colors.ink, marginTop: 10 },
  careerDesc: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: colors.inkSoft, marginTop: 4, lineHeight: 18 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  tagChip: { backgroundColor: colors.paperDim, borderRadius: 999, paddingVertical: 4, paddingHorizontal: 9, marginRight: 6, marginBottom: 6 },
  tagText: { fontFamily: fonts.monoMedium, fontSize: 9.5, color: colors.inkSoft },
  salary: { fontFamily: fonts.monoSemiBold, fontSize: 13, color: colors.growth, marginTop: 10 },
});
