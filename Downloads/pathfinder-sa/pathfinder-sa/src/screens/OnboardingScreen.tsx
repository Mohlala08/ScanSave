import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import PrimaryButton from '../components/PrimaryButton';
import Card from '../components/Card';

export default function OnboardingScreen({ navigation }: any) {
  return (
    <ScrollView style={{ backgroundColor: colors.paper }} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.hero}>
        <View style={styles.eyebrow}>
          <View style={styles.eyebrowDot} />
          <Text style={styles.eyebrowText}>GRADE 12 · 2026 INTAKE</Text>
        </View>

        <Text style={styles.h1}>
          Your matric marks,{'\n'}
          <Text style={{ color: colors.gold }}>turned into a plan.</Text>
        </Text>

        <Text style={styles.heroCopy}>
          PathFinder SA reads your results the way an admissions office does — then charts the
          exact route from where you stand to where you're going.
        </Text>

        <Svg viewBox="0 0 390 100" style={{ width: '100%', height: 90, marginTop: 20 }}>
          <Path
            d="M -10 20 C 90 20, 60 75, 170 70 C 270 66, 260 20, 390 24"
            stroke={colors.gold}
            strokeWidth={3}
            strokeDasharray="1 12"
            strokeLinecap="round"
            fill="none"
          />
          <Circle cx={18} cy={21} r={5} fill={colors.gold} />
          <Circle cx={382} cy={24} r={5} fill={colors.growth} />
        </Svg>
      </View>

      <View style={{ paddingHorizontal: 22, marginTop: -30 }}>
        <Waypoint
          tag="STOP 01"
          icon="➗"
          tone="gold"
          title="APS Calculator"
          desc="Enter your subjects and marks — get your Admission Point Score instantly."
        />
        <Waypoint
          tag="STOP 02"
          icon="🎓"
          tone="growth"
          title="Course Eligibility"
          desc="See exactly which degrees and diplomas your results already qualify you for."
        />
        <Waypoint
          tag="STOP 03"
          icon="💰"
          tone="clay"
          title="Funding & Bursaries"
          desc="NSFAS, bursaries and learnerships matched to your field of study."
        />

        <PrimaryButton label="Start my APS check" onPress={() => navigation.replace('Main')} style={{ marginTop: 8 }} />
      </View>
    </ScrollView>
  );
}

function Waypoint({ tag, icon, tone, title, desc }: any) {
  const bg = tone === 'gold' ? '#FBEBD3' : tone === 'growth' ? '#DCF0EA' : '#F6E1D6';
  const fg = tone === 'gold' ? colors.goldDeep : tone === 'growth' ? colors.growth : colors.clay;
  return (
    <Card style={{ flexDirection: 'row' }}>
      <View style={[styles.node, { backgroundColor: bg }]}>
        <Text style={{ fontSize: 17, color: fg }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.waypointTag}>{tag}</Text>
        <Text style={styles.waypointTitle}>{title}</Text>
        <Text style={styles.waypointDesc}>{desc}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.ink, paddingTop: 24, paddingHorizontal: 26, paddingBottom: 10 },
  eyebrow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(232,163,61,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(232,163,61,0.3)',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 999,
    marginBottom: 16,
  },
  eyebrowDot: { width: 5, height: 5, borderRadius: 999, backgroundColor: colors.gold, marginRight: 7 },
  eyebrowText: { fontFamily: fonts.monoMedium, fontSize: 10.5, color: colors.gold, letterSpacing: 0.5 },
  h1: { fontFamily: fonts.displayBold, fontSize: 28, lineHeight: 34, color: colors.white, marginBottom: 12 },
  heroCopy: { fontFamily: fonts.bodyRegular, fontSize: 14, lineHeight: 21, color: '#B7BBD1', maxWidth: 300 },
  node: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  waypointTag: { fontFamily: fonts.monoMedium, fontSize: 9.5, color: colors.inkSoft, marginBottom: 3, letterSpacing: 0.4 },
  waypointTitle: { fontFamily: fonts.displaySemiBold, fontSize: 15, color: colors.ink, marginBottom: 3 },
  waypointDesc: { fontFamily: fonts.bodyRegular, fontSize: 12.5, color: colors.inkSoft, lineHeight: 18 },
});
