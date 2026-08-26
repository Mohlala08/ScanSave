import { Opportunity } from '../types';

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: 'nsfas',
    title: 'NSFAS Funding Scheme',
    org: 'National Student Financial Aid Scheme',
    description:
      'Comprehensive funding for South African students from poor and working-class households.',
    status: 'OPEN',
    deadline: 'Closes 30 Nov',
    ctaLabel: 'Apply on Portal',
    url: 'https://www.nsfas,org,za/',
  },
  {
    id: 'uj-app',
    title: 'University of Johannesburg Applications',
    org: 'UJ Online Application Portal',
    description: 'Undergraduate and postgraduate applications for the next academic year.',
    status: 'CLOSING SOON',
    deadline: 'Closes 30 Sep',
    ctaLabel: 'Start Application',
    url: 'https://www.uj.ac.za/',
  },
  {
    id: 'funza',
    title: 'Funza Lushaka Bursary',
    org: 'Department of Basic Education',
    description:
      'A multi-year bursary that promotes teaching as a profession for qualifying students.',
    status: 'OPEN',
    deadline: 'Closes 15 Jan',
    ctaLabel: 'View Criteria',
    url: 'https://www.funzalushaka.doe.gov.za/',
  },
  {
    id: 'wits-app',
    title: 'Wits University Application',
    org: 'University of the Witwatersrand',
    description: 'Apply to one of the leading research universities on the continent.',
    status: 'CLOSING SOON',
    deadline: 'Closes 30 Sep',
    ctaLabel: 'Go to Portal',
    url: 'https://www.wits.ac.za/applications/',
  },
];
