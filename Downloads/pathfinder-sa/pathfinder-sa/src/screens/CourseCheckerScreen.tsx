import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import { COURSES } from '../data/courses';
import { useAppContext } from '../context/AppContext';
import { evaluateCourse } from '../utils/courseMatcher';
import Card from '../components/Card';
import Badge from '../components/Badge';

export default function CourseCheckerScreen() {
  const { subjects, apsResult } = useAppContext();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={styles.title}>Qualification Checker</Text>
      <Text style={styles.subtitle}>
        Checking your results against South Africa's university entry requirements.
      </Text>

      {COURSES.map((course) => {
        const evalResult = evaluateCourse(subjects, apsResult.aps, course);
        const tone = evalResult.status === 'eligible' ? 'growth' : evalResult.status === 'near-miss' ? 'gold' : 'clay';
        const label = evalResult.status === 'eligible' ? 'Eligible' : evalResult.status === 'near-miss' ? 'Near Miss' : 'Not Eligible';

        return (
          <Card key={course.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View style={{ flex: 1, paddingRight: 8 }}>
                <Text style={styles.institution}>{course.institution.toUpperCase()}</Text>
                <Text style={styles.course}>{course.course}</Text>
                <Text style={styles.campus}>@ {course.campus}</Text>
              </View>
              <Badge label={label} tone={tone as any} />
            </View>

            <View style={styles.apsRow}>
              <Text style={styles.apsLabel}>APS REQUIREMENT</Text>
              <Text style={styles.apsValue}>
                {apsResult.aps} / {course.apsRequirement}
              </Text>
            </View>

            <Text style={styles.reqLabel}>SUBJECT REQUIREMENTS</Text>
            {evalResult.subjectResults.map((r) => (
              <View key={r.subject} style={styles.reqRow}>
                <Text style={styles.reqSubject}>
                  {r.met ? '✓' : '✗'} {r.subject}
                </Text>
                <Text style={[styles.reqMark, { color: r.met ? colors.growth : colors.clay }]}>
                  Req {r.required}% · {r.achieved !== null ? `${r.achieved}%` : '—'}
                </Text>
              </View>
            ))}
          </Card>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  title: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ink },
  subtitle: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.inkSoft, marginTop: 6, marginBottom: 16, lineHeight: 19 },
  institution: { fontFamily: fonts.monoMedium, fontSize: 10, color: colors.inkSoft, letterSpacing: 0.4 },
  course: { fontFamily: fonts.displaySemiBold, fontSize: 16, color: colors.ink, marginTop: 3 },
  campus: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.inkSoft, marginTop: 2 },
  apsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
  apsLabel: { fontFamily: fonts.monoMedium, fontSize: 10.5, color: colors.inkSoft },
  apsValue: { fontFamily: fonts.monoSemiBold, fontSize: 13, color: colors.ink },
  reqLabel: { fontFamily: fonts.monoMedium, fontSize: 10, color: colors.inkSoft, marginTop: 12, marginBottom: 6 },
  reqRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  reqSubject: { fontFamily: fonts.bodyMedium, fontSize: 12.5, color: colors.ink },
  reqMark: { fontFamily: fonts.monoMedium, fontSize: 11.5 },
});
