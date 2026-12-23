import { links } from './links.js';

export const topLinks = [
  { label: 'Skills Website', to: links.skills, style: 'bg-secondary hover:bg-primary' },
  { label: 'E-Learn', to: links.elearn, style: 'bg-primary hover:bg-secondary' },
  { label: 'Center Login', to: links.centerLogin, style: 'bg-secondary hover:bg-primary' },
  { label: 'Officer Login', to: links.officerLogin, style: 'bg-officer hover:opacity-90' },
  { label: 'Student Login', to: links.studentLogin, style: 'bg-tertiary hover:bg-tertiary-hover' },
  { label: 'Student Verification', to: links.verification, style: 'bg-secondary hover:bg-primary' },
];

export const menu = [
  { label: 'Home', to: links.home },
  {
    label: 'About Us',
    items: [
      { label: 'AICSM Introduction', to: links.introduction },
      { label: "Director's Message", to: links.director },
      { label: 'AICSM Rules', to: links.rules },
      { label: 'AICSM Aim & Goal', to: links.aim },
      { label: 'Awards & Certificates', to: links.awards },
      { label: 'AICSM Supported Sanstha', to: links.sanstha },
    ],
  },
  {
    label: 'Study Centre',
    items: [
      { label: 'Why AICSM', to: links.why },
      { label: 'Find Study Center', to: links.findCenter },
    ],
  },
  {
    label: 'Courses',
    items: [
      { label: 'Certificate Courses', to: links.certificate },
      { label: 'Diploma Courses', to: links.diploma },
      { label: 'PGDCA Courses', to: links.pgDiploma },
      { label: 'Advance Diploma', to: links.advanceDiploma },
      { label: 'Courses Detail', to: links.courseDetails },
      { label: 'All Courses', to: links.courses },
    ],
  },
  { label: 'Insurance', to: links.insurance },
  {
    label: 'Interact',
    items: [
      { label: 'Training & Placement', to: links.placement },
      { label: 'Publication', to: links.publications },
      { label: 'Registration', to: links.registration },
      { label: 'Examination', to: links.examination },
      { label: 'Career', to: links.career },
      { label: 'Free Program', to: links.freeProgram },
      { label: 'Why AICSM Affiliation', to: links.whyAffiliation },
      { label: 'Certificate for Government Jobs', to: links.governmentJobs },
    ],
  },
  {
    label: 'Other',
    items: [
      { label: 'Media', to: links.media },
      { label: 'News & Events', to: links.news },
      { label: 'Downloads', to: links.downloads },
      { label: 'Computer Education Franchise', to: links.franchise },
      { label: 'Certificates & Recognition', to: links.awards },
      { label: 'Certificate for Government Jobs', to: links.governmentJobs },
      { label: 'Skill Development', to: links.skills },
    ],
  },
  { label: 'How to Get Affiliation', to: links.franchise },
  { label: 'Contact', to: links.contact },
];

export const footerColumns = [
  {
    title: 'Quick Links',
    items: [
      { label: 'AICSM Introduction', to: links.introduction },
      { label: 'How to Get Affiliation', to: links.franchise },
      { label: 'Student Verification', to: links.verification },
      { label: 'Insurance', to: links.insurance },
      { label: 'Career', to: links.career },
      { label: 'Find Study Center', to: links.findCenter },
    ],
  },
  {
    title: 'Courses',
    items: [
      { label: 'Certificate Courses', to: links.certificate },
      { label: 'Diploma Courses', to: links.diploma },
      { label: 'Advance Diploma', to: links.advanceDiploma },
      { label: 'Vocational Courses', to: links.vocational },
      { label: 'Hotel Management', to: links.hotelManagement },
      { label: 'All Courses', to: links.courses },
    ],
  },
];

export const policies = [
  { label: 'Terms & Conditions', to: links.terms },
  { label: 'Disclaimer', to: links.disclaimer },
  { label: 'Privacy Policy', to: links.privacy },
  { label: 'Refund Policy', to: links.refund },
];
