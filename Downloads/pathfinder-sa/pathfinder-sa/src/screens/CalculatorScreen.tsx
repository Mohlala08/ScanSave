import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import { SUBJECT_OPTIONS } from '../data/subjects';
import { useAppContext } from '../context/AppContext';
import PrimaryButton from '../components/PrimaryButton';
import Card from '../components/Card';
import Badge from '../components/Badge';

export default function CalculatorScreen({ navigation }: any) {
  const { subjects, setSubjects, apsResult } = useAppContext();
  const [name, setName] = useState(SUBJECT_OPTIONS[0]);
  const [mark, setMark] = useState('');

  function addSubject() {
    const numeric = Number(mark);
    if (!mark || Number.isNaN(numeric) || numeric < 0 || numeric > 100) return;
    if (subjects.length >= 10) return;
    setSubjects((prev) => [...prev, { id: `${Date.now()}`, name, mark: numeric }]);
    setMark('');
  }

  function removeSubject(id: string) {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={styles.title}>Your Results</Text>
      <Text style={styles.subtitle}>
        Enter your final Grade 12 marks to calculate your APS and check university eligibility.
      </Text>

      <Card style={{ marginTop: 18 }}>
        <Text style={styles.label}>Subject</Text>
        <View style={styles.pickerWrap}>
          <Picker selectedValue={name} onValueChange={(v) => setName(v)}>
            {SUBJECT_OPTIONS.map((opt) => (
              <Picker.Item key={opt} label={opt} value={opt} />
            ))}
          </Picker>
        </View>

        <Text style={[styles.label, { marginTop: 12 }]}>Mark (%)</Text>
        <TextInput
          value={mark}
          onChangeText={setMark}
          placeholder="0–100"
          placeholderTextColor={colors.inkSoft}
          keyboardType="number-pad"
          style={styles.input}
        />

        <PrimaryButton label="+ Add Subject" onPress={addSubject} variant="ghost" style={{ marginTop: 14 }} />
      </Card>

      <Text style={styles.sectionLabel}>Grade 12 Subjects ({subjects.length} added, max 10)</Text>
      {subjects.length === 0 && <Text style={styles.emptyNote}>No subjects added yet.</Text>}

      {subjects.map((s) => (
        <Card key={s.id} style={styles.subjectRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.subjectName}>{s.name}</Text>
            <Text style={styles.subjectMark}>{s.mark}%</Text>
          </View>
          <Pressable onPress={() => removeSubject(s.id)}>
            <Text style={styles.remove}>Remove</Text>
          </Pressable>
        </Card>
      ))}

      <Card style={{ marginTop: 16, alignItems: 'center' }}>
        <Text style={styles.apsLabel}>ESTIMATED APS</Text>
        <Text style={styles.apsValue}>{apsResult.aps}</Text>
        <Badge
          label={subjects.length >= 6 ? 'BASED ON TOP 6 SUBJECTS' : 'ADD AT LEAST 6 SUBJECTS'}
          tone={subjects.length >= 6 ? 'growth' : 'clay'}
        />
      </Card>

      <PrimaryButton label="View My Dashboard" onPress={() => navigation.navigate('DashboardTab')} style={{ marginTop: 16 }} />

      <Text style={styles.disclaimer}>
        This is a preliminary calculation using the standard NSC scale. Your official certificate
        from the Department of Basic Education is required for final applications.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  title: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ink },
  subtitle: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.inkSoft, marginTop: 6, lineHeight: 19 },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 12, color: colors.inkSoft, marginBottom: 6 },
  pickerWrap: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, overflow: 'hidden', backgroundColor: colors.paper },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, fontFamily: fonts.bodyRegular, fontSize: 14, color: colors.ink },
  sectionLabel: { fontFamily: fonts.displaySemiBold, fontSize: 14, color: colors.ink, marginTop: 20, marginBottom: 8 },
  emptyNote: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.inkSoft },
  subjectRow: { flexDirection: 'row', alignItems: 'center' },
  subjectName: { fontFamily: fonts.bodySemiBold, fontSize: 14, color: colors.ink },
  subjectMark: { fontFamily: fonts.monoMedium, fontSize: 13, color: colors.inkSoft, marginTop: 2 },
  remove: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.clay },
  apsLabel: { fontFamily: fonts.monoMedium, fontSize: 11, color: colors.inkSoft, letterSpacing: 0.6, marginBottom: 4 },
  apsValue: { fontFamily: fonts.displayBold, fontSize: 40, color: colors.ink, marginBottom: 8 },
  disclaimer: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.inkSoft, marginTop: 14, textAlign: 'center', lineHeight: 16 },
});
