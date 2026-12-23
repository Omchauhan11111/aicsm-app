import { documents } from './documents.js';
import { courseEnquiry, links } from './links.js';

// Name, real width and real height of the photo, and its text for Google and screen readers.
// The same photo is also in slides/medium (800px wide) and slides/tiny (240px wide, blurred, for the background).
const slide = (name, width, height, alt, to) => ({ name, width, height, alt, to });

export const slides = [
  slide('nabard-letter', 1751, 669, 'NABARD commendation letter given to AICSM on 8 January 2023 at Shri Ram Rang Manch, Kota, with Om Birla, Nirmala Sitharaman and Dr. Mohan Lal Mahawar'),
  slide('award', 1280, 618, 'AICSM receiving a certificate and trophy on the World Education Summit & Awards stage'),
  slide('nsdc-meeting', 1651, 601, 'Dr. Mohan Lal Mahawar, CMD of AICSM Skills & Management, with Ved Mani Tiwari, MD & COO of NSDC'),
  slide('installation-ceremony', 1018, 436, 'AICSM receiving a trophy at the 24th Installation Ceremony, 2018'),
  slide('garland', 818, 431, 'AICSM team welcoming a guest with a flower garland'),
  slide('nsdc-partner', 632, 414, 'AICSM Skills & Management, approved training partner of National Skill Development Corporation. Open the Skill India website', links.skills),
  slide('msme-meeting', 1180, 430, 'Dr. Mohan Lal Mahawar, CMD of AICSM Skills & Management, with Bhanu Pratap Singh Verma'),
  slide('assistance-cheque', 905, 474, 'Assistance cheque of Rs. 2 lakh given by AICSM to the father of late branch director Robin Gupta'),
  slide('badge', 1280, 581, 'A badge being pinned on the AICSM director'),
];

const person = (photo, name, role) => ({ photo: `/images/people/${photo}.webp`, name, role });

// Check these designations after every election or cabinet change. Last checked: December 2026.
export const appreciatedBy = [
  person('om-birla', 'Om Birla', 'Lok Sabha Speaker'),
  person('nirmala-sitharaman', 'Nirmala Sitharaman', 'Finance Minister of India'),
  person('bhanu-pratap-singh-verma', 'Bhanu Pratap Singh Verma', 'Former Minister of State, MSME'),
  person('rajnath-singh', 'Rajnath Singh', 'Defence Minister of India'),
  person('ram-nath-kovind', 'Ram Nath Kovind', 'Former President of India'),
  person('abdul-kalam', 'Dr. A. P. J. Abdul Kalam', 'Former President of India'),
  person('anandiben-patel', 'Anandiben Patel', 'Former Chief Minister of Gujarat'),
  person('mamata-banerjee', 'Mamata Banerjee', 'Former Chief Minister of West Bengal'),
  person('narendra-modi', 'Narendra Modi', 'Prime Minister of India'),
  person('pranab-mukherjee', 'Pranab Mukherjee', 'Former President of India'),
  person('pratibha-patil', 'Pratibha Patil', 'Former President of India'),
  person('tarun-gogoi', 'Tarun Gogoi', 'Former Chief Minister of Assam'),
  person('tr-zeliang', 'T R Zeliang', 'Former Chief Minister of Nagaland'),
  person('vasundhara-raje', 'Vasundhara Raje', 'Former Chief Minister of Rajasthan'),
];

export const infoTiles = [
  { icon: 'menu_book', title: 'Introduction', text: 'About AICSM', to: links.introduction },
  { icon: 'gavel', title: 'Rules & Regulations', text: 'Rules & regulation at AICSM', to: links.rules },
  { icon: 'flag', title: 'Aim & Goal', text: 'Aim & Objective of AICSM', to: links.aim },
  { icon: 'record_voice_over', title: "Director's Message", text: 'About us', to: links.director },
];

export const portals = [
  { title: 'Center Login', text: 'Franchise Panel', image: '/images/hero-computer-lab.webp', to: links.centerLogin },
  { title: 'Certificate Verification', text: 'Verify a Student', image: '/images/portal-verification.webp', to: links.verification },
  { title: 'Student Enquiry', text: 'Student Query', image: '/images/portal-enquiry.webp', to: links.studentEnquiry },
  { title: 'Exam Section', text: 'Student Login', image: '/images/hero-classroom.webp', to: links.studentLogin },
];

// ISO certificate is left out: the available copy expired on 21 November 2019.
export const reasons = [
  { icon: 'thumb_up', title: 'Why AICSM is Best for Training Centers', to: links.why },
  { icon: 'location_city', title: '3251+ Study Centers' },
  { icon: 'verified', title: 'Training Partner with NSDC', documents: [documents.nsdc] },
  { icon: 'workspace_premium', title: 'Awarded Organization', documents: [documents.educationAward, documents.installation, documents.badge] },
  { icon: 'badge', title: 'Registered under Labour and Employment', documents: [documents.labour] },
  { icon: 'menu_book', title: 'Courses Registered under MHRD', documents: [documents.mhrd] },
  { icon: 'account_balance', title: 'Part of Central and State Govt Projects', documents: [documents.govtProjects] },
  { icon: 'description', title: 'Other Govt Certificates', documents: [documents.qci, documents.humanRights] },
];

export const courses = [
  { title: 'Certificate', image: 'course-certificate', to: links.certificate },
  { title: 'Diploma', image: 'course-diploma', to: links.diploma },
  { title: 'Advance Diploma', image: 'course-advance-diploma', to: links.advanceDiploma },
  { title: 'Vocational', image: 'course-vocational', to: links.vocational },
  { title: 'Yoga', image: 'course-yoga', to: links.yoga },
  { title: 'Fire & Safety', image: 'course-fire-safety', to: links.fireSafety },
  { title: 'Para Medical', image: 'course-para-medical', to: courseEnquiry('Para Medical') },
  { title: 'Hotel & Hospitality Management', image: 'course-hotel-management', to: links.hotelManagement },
];

export const supports = [
  { name: 'RSLDC', logo: 'rsldc' },
  { name: 'Skill India', logo: 'skill-india' },
  { name: 'Directorate of Employment & Training, Govt. of West Bengal', logo: 'west-bengal-employment' },
  { name: 'NABARD', logo: 'nabard' },
  { name: 'Ministry of Skill Development and Entrepreneurship', logo: 'msde' },
  { name: 'Computer Society of India', logo: 'csi' },
  { name: 'Directorate of Employment & Training, Govt. of India', logo: 'india-employment' },
  { name: 'National Digital Literacy Mission', logo: 'ndlm' },
  { name: 'NIELIT', logo: 'nielit' },
  { name: 'ASEEM', logo: 'aseem' },
  { name: 'PMKVY', logo: 'pmkvy' },
  { name: 'RASCI', logo: 'rasci' },
];
