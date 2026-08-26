# PathFinder SA

A post-matric guidance app for Grade 12 learners in South Africa: calculate your APS, check
which degrees/diplomas you qualify for, get career recommendations, and browse funding
opportunities.

Built with **Expo (React Native) + TypeScript**.

## Getting started in VS Code

```bash
npm install
npx expo install --fix   # aligns dependency versions with your installed Expo SDK
npx expo start
```

Then scan the QR code with **Expo Go** (iOS/Android), or press `w` for web, `i` for iOS
simulator, `a` for Android emulator.

## Project structure

```
App.tsx                      Loads fonts, wraps app in AppProvider + NavigationContainer
src/
  theme/
    colors.ts                Design tokens (ink, paper, gold, growth, clay)
    typography.ts            Font family names (Space Grotesk / Work Sans / JetBrains Mono)
  context/
    AppContext.tsx           Holds the learner's subjects + derived APS result
  types.ts                   Shared TypeScript types
  utils/
    apsCalculator.ts         NSC mark → points scale, APS calculation (best 6, excl. Life Orientation)
    courseMatcher.ts         Compares a learner's results against a course's requirements
    careerMatcher.ts         Scores careers against a learner's subjects/marks
  data/
    subjects.ts              NSC subject list for the picker
    courses.ts                Sample course/APS requirements (edit or replace with real data)
    careers.ts                Sample career profiles
    opportunities.ts          Sample funding/application opportunities
  components/
    PrimaryButton.tsx, Card.tsx, Badge.tsx, EmptyState.tsx
  screens/
    OnboardingScreen.tsx      Landing screen (matches the prototype sent earlier)
    CalculatorScreen.tsx      Add subjects/marks, see live APS
    DashboardScreen.tsx       APS summary + subject breakdown
    CourseCheckerScreen.tsx   Eligibility check against data/courses.ts
    CareerScreen.tsx          Ranked career matches
    OpportunitiesScreen.tsx   Funding/application list
  navigation/
    RootNavigator.tsx         Onboarding → bottom tabs (Dashboard / Calculator / Career / Opportunities)
```

## Notes on the logic

- **APS**: uses the standard NSC 7-point scale (80–100% → 7 points, down to 0–29% → 1 point),
  summing the best 6 subjects and excluding Life Orientation — the most common formula
  across SA public universities. Some institutions weight subjects differently (e.g.
  Engineering faculties weighting Maths/Physical Science higher) — `courseMatcher.ts` is
  where you'd add per-institution overrides if you need that precision.
- **Course/career data is illustrative**, not sourced from live university data. Swap the
  contents of `src/data/courses.ts` and `src/data/careers.ts` for real APS/subject
  requirements before this goes anywhere near real learners.
- State is in-memory only (React Context) — nothing persists between app restarts yet.
  Add `AsyncStorage` (or a backend) in `AppContext.tsx` if you want results to survive a reload.

## Not yet built

From the original project doc, these are still open:
- Academic Improvement Advisor / Upgrade Guidance System
- Personal Student Roadmap screen
- AI-powered chatbot assistant
- Application Tracker
- Persisted accounts / login

The current codebase is structured so each of these can be added as a new screen + data/util
pair without touching the rest of the app.
