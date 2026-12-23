// Title and description of every page, used by Google and the browser tab.
export const pages = [
  {
    path: '/',
    title: 'AICSM - All India Computer Saksharta Mission, Kota',
    description: 'AICSM has provided computer, vocational and technical education across India since 1999. Explore courses, verify certificates or open a study center.',
  },
  {
    path: '/franchise',
    crumb: 'Franchise',
    title: 'How to Get Center Franchise - AICSM',
    description: 'Open an AICSM study center: application steps, who can apply, infrastructure, hardware and team needed, insurance and the franchise enquiry form.',
  },
  {
    path: '/about',
    crumb: 'About Us',
    title: 'About AICSM - All India Computer Saksharta Mission, Kota',
    description: "What is AICSM? Introduction, director's message, rules, aim, awards and certificates, supported sanstha and answers to common questions. Since 1999, Kota.",
  },
  {
    path: '/study-centre',
    crumb: 'Study Centre',
    title: 'Find an AICSM Computer Training Centre Near You',
    description: 'Search authorized AICSM study centers by state, city, name or center code. See why students choose AICSM and what facilities the centers have.',
  },
  {
    path: '/courses',
    crumb: 'Courses',
    title: 'Courses - Certificate, Diploma, PG Diploma - AICSM',
    description: 'Search all AICSM computer, software, hotel management, vocational and safety courses with course code, eligibility and duration.',
  },
  {
    path: '/certificate-courses',
    crumb: 'Certificate Courses',
    title: 'AICSM Certificate Courses - Computer, Tally, DTP, CAD',
    description: 'All AICSM certificate courses with code, eligibility, duration and syllabus. Short courses in MS Office, Tally, DTP, CAD, CNC and more, from 8th pass.',
  },
  {
    path: '/diploma-courses',
    crumb: 'Diploma Courses',
    title: 'AICSM Diploma Courses - DCA, Accounting, Hardware',
    description: 'All AICSM diploma courses with code, eligibility, duration and syllabus: DCA, accounting, hardware, teacher training, hotel management, yoga and more.',
  },
  {
    path: '/pg-diploma-courses',
    crumb: 'PGDCA Courses',
    title: 'PGDCA Course and PG Diploma Courses - AICSM',
    description: 'PGDCA syllabus by semester, eligibility and duration, with all other AICSM PG diploma courses in IT, hotel, tourism, interior and fashion designing.',
  },
  {
    path: '/advance-diploma-courses',
    crumb: 'Advance Diploma',
    title: 'AICSM Advance Diploma Courses - ADCA, Software, Networking',
    description: 'All AICSM advance diploma courses with code, eligibility, duration and syllabus: ADCA, software engineering, hardware and networking, accounts and design.',
  },
  {
    path: '/course-details',
    crumb: 'Courses Detail',
    title: 'AICSM Course Details - Eligibility, Duration, Syllabus',
    description: 'Compare AICSM certificate, diploma, PG diploma and advance diploma courses: who can join, how long they take, how to join and answers to common questions.',
  },
  {
    path: '/insurance',
    crumb: 'Insurance',
    title: 'AICSM Insurance Policies - Accident Cover and Claims',
    description: 'Free Janta Personal Accident insurance for AICSM center managers and officers: who is covered, table of benefits, claim procedure and documents needed.',
  },
  {
    path: '/contact',
    crumb: 'Contact',
    title: 'Contact AICSM Kota - Address, Phone and Student Enquiry',
    description: 'Address, phone numbers, email and map of All India Computer Saksharta Mission, Gumanpura, Kota, with the student enquiry form.',
  },
];

export const notFoundMeta = { title: 'Page not found - AICSM', description: 'This page is not available.' };

export const metaFor = (path) => pages.find((page) => page.path === path) ?? notFoundMeta;
