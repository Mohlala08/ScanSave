import { CourseRequirement } from '../types';

export const COURSES: CourseRequirement[] = [
  {
    id: 'wits-eng',
    institution: 'University of the Witwatersrand',
    course: 'BSc Electrical Engineering',
    campus: 'Braamfontein',
    apsRequirement: 34,
    subjectRequirements: [
      { subject: 'Mathematics', minMark: 70 },
      { subject: 'Physical Sciences', minMark: 60 },
      { subject: 'English Home Language', minMark: 50 },
    ],
  },
  {
    id: 'uj-com',
    institution: 'University of Johannesburg',
    course: 'BCom Accounting',
    campus: 'APK Campus',
    apsRequirement: 28,
    subjectRequirements: [
      { subject: 'Mathematics', minMark: 60 },
      { subject: 'English Home Language', minMark: 50 },
    ],
  },
  {
    id: 'up-cs',
    institution: 'University of Pretoria',
    course: 'BSc Computer Science',
    campus: 'Hatfield',
    apsRequirement: 30,
    subjectRequirements: [
      { subject: 'Mathematics', minMark: 60 },
      { subject: 'Physical Sciences', minMark: 50 },
    ],
  },
  {
    id: 'uct-health',
    institution: 'University of Cape Town',
    course: 'BSc Health Sciences',
    campus: 'Observatory',
    apsRequirement: 36,
    subjectRequirements: [
      { subject: 'Life Sciences', minMark: 65 },
      { subject: 'Physical Sciences', minMark: 60 },
      { subject: 'Mathematics', minMark: 60 },
    ],
  },
  {
    id: 'tut-it',
    institution: 'Tshwane University of Technology',
    course: 'Diploma in Information Technology',
    campus: 'Pretoria',
    apsRequirement: 24,
    subjectRequirements: [
      { subject: 'Mathematics', minMark: 40 },
      { subject: 'English Home Language', minMark: 40 },
    ],
  },
  {
    id: 'nwu-law',
    institution: 'North-West University',
    course: 'LLB Law',
    campus: 'Potchefstroom',
    apsRequirement: 30,
    subjectRequirements: [{ subject: 'English Home Language', minMark: 60 }],
  },
];
