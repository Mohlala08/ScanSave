export type SubjectEntry = {
  id: string;
  name: string;
  mark: number;
};

export type CourseRequirement = {
  id: string;
  institution: string;
  course: string;
  campus: string;
  apsRequirement: number;
  subjectRequirements: { subject: string; minMark: number }[];
};

export type Career = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  salaryRange: string;
  icon: string;
  boostSubjects: { subject: string; weight: number }[];
};

export type Opportunity = {
  id: string;
  title: string;
  org: string;
  description: string;
  status: 'OPEN' | 'CLOSING SOON';
  deadline: string;
  ctaLabel: string;
  url: string;
};
