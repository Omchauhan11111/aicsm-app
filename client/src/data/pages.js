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
    path: '/training-placement',
    crumb: 'Training & Placement',
    title: 'AICSM Training and Placement Cell - Job Help',
    description: 'How the AICSM placement cell works, who runs it, and how placement coordinators help students to find employment after a computer course.',
  },
  {
    path: '/publications',
    crumb: 'Publication',
    title: 'AICSM Books and Study Material - Publications',
    description: 'Books of All India Computer Saksharta Mission: Basic Computer, CCC, Tally, Photoshop, PageMaker, CorelDraw, HTML, C, Java and PC Maintenance.',
  },
  {
    path: '/registration',
    crumb: 'Registration',
    title: 'AICSM Student Registration - Check Online',
    description: 'How AICSM students are registered, and how to check your registration online with the form number, enrollment number or registration number.',
  },
  {
    path: '/examination',
    crumb: 'Examination',
    title: 'AICSM Examination - Rules, Exam Form, Roll Number',
    description: 'AICSM exams are held four times a year. See the semester and final exam rules, how to fill in the exam form, and how the roll number is allotted.',
  },
  {
    path: '/career',
    crumb: 'Career',
    title: 'Career after a Computer Course - AICSM',
    description: 'Work you can do after an AICSM course: computer center, faculty, operator, hardware, programming, desktop publishing and office jobs, with courses.',
  },
  {
    path: '/free-program',
    crumb: 'Free Program',
    title: 'Free Computer Education Program - AICSM',
    description: 'AICSM gives free computer education to SC, ST, OBC and lower income categories, widows and persons with disabilities. See who can join and how.',
  },
  {
    path: '/why-affiliation',
    crumb: 'Why AICSM Affiliation',
    title: 'Why Choose AICSM Affiliation for a Training Center',
    description: 'What a training center gets with AICSM affiliation: courses, study material, online registration and verification, insurance, and the steps to apply.',
  },
  {
    path: '/certificate-government-jobs',
    crumb: 'Certificate for Government Jobs',
    title: 'Is AICSM Certificate Valid for Government Jobs?',
    description: 'Each department decides which computer certificates it accepts. See what to check in the job notification and how to verify an AICSM certificate.',
  },
  {
    path: '/media',
    crumb: 'Media',
    title: 'AICSM Media - Photos of Events and Awards',
    description: 'Photos of AICSM events: NABARD letter, NSDC meeting, World Education Summit & Awards, Installation Ceremony and the Gujarat Achievers Utsav 2008.',
  },
  {
    path: '/news-events',
    crumb: 'News & Events',
    title: 'AICSM News and Events - Awards and Certificates',
    description: 'News and events of All India Computer Saksharta Mission: NABARD commendation letter, NSDC partnership, Human Rights Pledge and annual functions.',
  },
  {
    path: '/downloads',
    crumb: 'Downloads',
    title: 'AICSM Downloads - Course List and Franchise PDF',
    description: 'Download the AICSM course list and franchise requirements as PDF, and open the student enquiry and franchise enquiry forms online.',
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
