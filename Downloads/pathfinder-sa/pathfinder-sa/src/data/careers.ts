import { Career } from '../types';

export const CAREERS: Career[] = [
  {
    id: 'software-dev',
    title: 'Software Developer',
    description:
      'Design and build the applications that power modern life, from mobile apps to complex systems.',
    tags: ['Coding', 'Problem Solving', 'Tech'],
    salaryRange: 'R250k – R750k+',
    icon: '💻',
    boostSubjects: [
      { subject: 'Mathematics', weight: 25 },
      { subject: 'Information Technology', weight: 20 },
      { subject: 'Computer Applications Technology', weight: 15 },
    ],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description:
      'Use statistics and machine learning to analyse large data sets and solve business problems.',
    tags: ['Analytics', 'Maths', 'AI'],
    salaryRange: 'R350k – R900k+',
    icon: '📊',
    boostSubjects: [
      { subject: 'Mathematics', weight: 28 },
      { subject: 'Physical Sciences', weight: 12 },
      { subject: 'Information Technology', weight: 10 },
    ],
  },
  {
    id: 'network-engineer',
    title: 'Network Engineer',
    description:
      'Plan, implement and support the networking systems that keep the world connected.',
    tags: ['Infrastructure', 'Support', 'Hardware'],
    salaryRange: 'R200k – R600k+',
    icon: '🌐',
    boostSubjects: [
      { subject: 'Information Technology', weight: 22 },
      { subject: 'Mathematics', weight: 15 },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Specialist',
    description:
      'Protect organisations from digital threats and maintain the integrity of critical data systems.',
    tags: ['Security', 'Critical Thinking'],
    salaryRange: 'R300k – R850k+',
    icon: '🛡️',
    boostSubjects: [
      { subject: 'Information Technology', weight: 20 },
      { subject: 'Mathematics', weight: 18 },
    ],
  },
  {
    id: 'chartered-accountant',
    title: 'Chartered Accountant',
    description: 'Audit, advise and manage the financial health of businesses across every industry.',
    tags: ['Finance', 'Detail-Oriented'],
    salaryRange: 'R280k – R950k+',
    icon: '🧾',
    boostSubjects: [
      { subject: 'Accounting', weight: 26 },
      { subject: 'Mathematics', weight: 18 },
    ],
  },
  {
    id: 'civil-engineer',
    title: 'Civil Engineer',
    description:
      'Design and oversee the roads, bridges and buildings that shape South African infrastructure.',
    tags: ['Design', 'Construction', 'Maths'],
    salaryRange: 'R270k – R780k+',
    icon: '🏗️',
    boostSubjects: [
      { subject: 'Mathematics', weight: 24 },
      { subject: 'Physical Sciences', weight: 20 },
    ],
  },
];
