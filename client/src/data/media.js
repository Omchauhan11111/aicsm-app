import { documents } from './documents.js';
import { links, socials } from './links.js';

const photo = (name, title, alt, caption) => ({ image: `/images/slides/${name}.webp`, title, alt, caption });

const nabard = photo('nabard-letter', 'NABARD Commendation Letter', 'Om Birla and Nirmala Sitharaman with the AICSM team at Shri Ram Rang Manch, Kota', 'Shri Ram Rang Manch, Kota, 8 January 2023');

export const mediaPhotos = [
  nabard,
  documents.educationAward,
  photo('nsdc-meeting', 'Meeting with NSDC', 'Dr. Mohan Lal Mahawar with Ved Mani Tiwari of NSDC', 'Dr. Mohan Lal Mahawar with Ved Mani Tiwari, MD & COO of NSDC'),
  photo('msme-meeting', 'Meeting with Bhanu Pratap Singh Verma', 'Dr. Mohan Lal Mahawar with Bhanu Pratap Singh Verma', 'Dr. Mohan Lal Mahawar with the then Minister of State, MSME'),
  documents.installation,
  photo('garland', 'Welcome with a Garland', 'AICSM team welcoming a guest with a flower garland'),
  photo('assistance-cheque', 'Assistance Cheque of Rs. 2 Lakh', 'AICSM giving an assistance cheque to the father of late branch director Robin Gupta', 'Given to the father of late branch director Robin Gupta'),
  documents.badge,
];

const utsav = (name, alt) => ({ image: `/images/media/${name}.webp`, alt });

// From the old Media page. The banner in the photos gives the name and the year of the event.
export const utsavPhotos = [
  utsav('lamp', 'Lighting the lamp at the event'),
  utsav('speech', 'Speech from the stage'),
  utsav('stage', 'Guests on the stage'),
  utsav('books', 'AICSM books shown on the stage'),
  utsav('newspaper', 'Guests holding a newspaper on the stage'),
  utsav('garland', 'Welcome with a garland'),
  utsav('award-1', 'A participant receiving an award'),
  utsav('award-2', 'A participant receiving an award from the team'),
  utsav('award-3', 'A participant receiving a trophy'),
  utsav('award-4', 'A participant receiving a medal'),
  utsav('certificate-1', 'A participant receiving a certificate'),
  utsav('certificate-2', 'A participant receiving a certificate and a trophy'),
  utsav('certificate-3', 'A guest receiving a certificate'),
  utsav('memento', 'A guest receiving a memento'),
  utsav('audience-1', 'Audience at the event'),
  utsav('audience-2', 'Families in the audience'),
  utsav('audience-3', 'Audience reading a newspaper'),
  utsav('arrival', 'Guests arriving at the event'),
];

// Add a new item at the top. "date" is for computers (year, month, day) and "when" is the text on the page.
// The old News page was empty. These items come from the dates on the photos and certificates.
export const news = [
  { date: '2023-01-08', when: '8 January 2023', title: 'NABARD commendation letter', text: "NABARD's commendation letter for skill and computer education was given to AICSM at the loan disbursement fair at Shri Ram Rang Manch, Kota.", image: nabard.image, alt: nabard.alt },
  { date: '2020-06-18', when: '18 June 2020', title: 'NSDC Certificate of Partnership', text: 'AICSM received the NSDC Certificate of Partnership. This certificate was valid up to 17 June 2021.', image: documents.nsdc.image, alt: documents.nsdc.alt },
  { date: '2018-07-03', when: '3 July 2018', title: 'Human Rights Pledge', text: 'AICSM received the pledge certificate of the National Human Rights Commission, India.', image: documents.humanRights.image, alt: documents.humanRights.alt },
  { date: '2018', when: '2018', title: 'Trophy at the 24th Installation Ceremony', text: 'AICSM received a trophy at the 24th Installation Ceremony.', image: documents.installation.image, alt: documents.installation.alt },
  { date: '2008', when: '2008', title: "Gujarat Achiever's Utsav", text: 'AICSM gave awards and certificates at this annual function.', image: '/images/media/lamp.webp', alt: 'Lighting the lamp at the event', link: { label: 'See the photos', to: `${links.media}#utsav` } },
];

export const channels = socials.filter(({ name }) => ['Facebook', 'YouTube', 'Instagram'].includes(name));

// PDF files are in client/public/files. Make them again when the course list or the franchise rules change.
export const downloads = [
  { icon: 'menu_book', title: 'AICSM Course List', text: 'All 150 courses with code, eligibility and duration.', file: '/files/aicsm-course-list.pdf' },
  { icon: 'location_city', title: 'Franchise Requirements', text: 'Application steps, space, hardware and team needed for a study center.', file: '/files/aicsm-franchise-requirements.pdf' },
];

export const onlineForms = [
  { icon: 'school', title: 'Student Enquiry', text: 'Ask about a course, its fee or admission.', link: { label: 'Fill in the form', to: links.studentEnquiry } },
  { icon: 'location_city', title: 'Franchise Enquiry', text: 'Apply to open an AICSM study center.', link: { label: 'Fill in the form', to: links.enquiry } },
  { icon: 'quiz', title: 'Examination Form', text: 'This form is available at your study center.', link: { label: 'See how it works', to: `${links.examination}#form` } },
  { icon: 'verified', title: 'Certificates of AICSM', text: 'See the awards and certificates of AICSM.', link: { label: 'View certificates', to: links.awards } },
];
