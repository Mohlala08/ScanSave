import { SubjectEntry, Career } from '../types';

export function matchScore(subjects: SubjectEntry[], career: Career): number {
  if (subjects.length === 0) return 50;

  let score = 55;
  career.boostSubjects.forEach((boost) => {
    const match = subjects.find(
      (s) => s.name.trim().toLowerCase() === boost.subject.trim().toLowerCase()
    );
    if (match) {
      const strength = Math.max(0, Math.min(1, (match.mark - 40) / 60));
      score += boost.weight * strength;
    }
  });

  return Math.max(1, Math.min(99, Math.round(score)));
}

export function rankCareers(subjects: SubjectEntry[], careers: Career[]) {
  return [...careers]
    .map((c) => ({ career: c, score: matchScore(subjects, c) }))
    .sort((a, b) => b.score - a.score);
}
