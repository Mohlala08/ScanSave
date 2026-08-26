import { SubjectEntry } from '../types';

// Standard NSC 7-point rating scale used by most SA universities.
export function markToPoints(mark: number): number {
  if (mark >= 80) return 7;
  if (mark >= 70) return 6;
  if (mark >= 60) return 5;
  if (mark >= 50) return 4;
  if (mark >= 40) return 3;
  if (mark >= 30) return 2;
  return 1;
}

export function levelLabel(points: number): string {
  return `Level ${points}`;
}

export type ScoredSubject = SubjectEntry & { points: number };

export type ApsResult = {
  aps: number;
  countedSubjects: ScoredSubject[];
  excluded: ScoredSubject[];
};

// APS = sum of best 6 subjects, excluding Life Orientation, per most SA
// public university admissions policies. Max score is 42.
export function computeAPS(subjects: SubjectEntry[]): ApsResult {
  const scored: ScoredSubject[] = subjects.map((s) => ({ ...s, points: markToPoints(s.mark) }));

  const lifeOrientation = scored.filter((s) => s.name.trim().toLowerCase() === 'life orientation');
  const eligible = scored.filter((s) => s.name.trim().toLowerCase() !== 'life orientation');

  const sorted = [...eligible].sort((a, b) => b.points - a.points);
  const countedSubjects = sorted.slice(0, 6);
  const excluded = [...sorted.slice(6), ...lifeOrientation];

  const aps = countedSubjects.reduce((sum, s) => sum + s.points, 0);

  return { aps, countedSubjects, excluded };
}
