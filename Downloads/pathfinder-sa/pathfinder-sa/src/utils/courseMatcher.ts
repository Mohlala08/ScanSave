import { SubjectEntry, CourseRequirement } from '../types';

export type CourseStatus = 'eligible' | 'near-miss' | 'not-eligible';

export type SubjectCheck = {
  subject: string;
  required: number;
  achieved: number | null;
  met: boolean;
};

export type CourseEvaluation = {
  status: CourseStatus;
  apsMet: boolean;
  subjectResults: SubjectCheck[];
};

export function evaluateCourse(
  subjects: SubjectEntry[],
  aps: number,
  course: CourseRequirement
): CourseEvaluation {
  const apsMet = aps >= course.apsRequirement;

  const subjectResults: SubjectCheck[] = course.subjectRequirements.map((req) => {
    const match = subjects.find(
      (s) => s.name.trim().toLowerCase() === req.subject.trim().toLowerCase()
    );
    const achieved = match ? match.mark : null;
    const met = achieved !== null && achieved >= req.minMark;
    return { subject: req.subject, required: req.minMark, achieved, met };
  });

  const allSubjectsMet = subjectResults.every((r) => r.met);

  let status: CourseStatus;
  if (apsMet && allSubjectsMet) {
    status = 'eligible';
  } else if (aps >= course.apsRequirement - 4) {
    status = 'near-miss';
  } else {
    status = 'not-eligible';
  }

  return { status, apsMet, subjectResults };
}
