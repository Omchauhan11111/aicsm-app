import { syllabusFor } from './syllabus.js';

// Course list of AICSM, copied from the old website. Spelling mistakes are corrected.
// Each row: name, short name, course code, minimum eligibility, duration in months, type.
// null means the old website does not give this detail.
const list = {
  'Computer Courses': [
    ['Basic Computer Course', 'BCC', '0090', null, 3, 'certificate'],
    ['Certificate of Basic Knowledge in Computer Application', 'CBKCA', '0001', null, 3, 'certificate'],
    ['Course on Computer Concept', 'CCC', '0080', null, 3, 'certificate'],
    ['Certificate in Microsoft Office', 'CMO', '0091', '8th', 3, 'certificate'],
    ['Certificate in Visual Basic', 'CVB', '0092', null, 3, 'certificate'],
    ['Certificate in DTP', 'CD', '0093', '8th', 3, 'certificate'],
    ['Certificate in Tally 9.0', 'CT', '0094', '8th', 3, 'certificate'],
    ['Certificate in C & C++', 'C/C++', '0012', null, 3, 'certificate'],
    ['Certificate in Java', 'CJ', '0013', null, 3, 'certificate'],
    ['Certificate in AutoCAD', 'C. AUT.', '0095', null, 3, 'certificate'],
    ['AI English Spoken Course', 'AESC', '0114', null, 3, 'certificate'],
    ['Diploma in Designing Operator', 'DDO', '0115', null, 6, 'diploma'],
    ['Diploma in Computer Office Expert', 'DCOE', '0010', '12th', 6, 'diploma'],
    ['Diploma in Computer Professional Accountant', 'DCPA', '0096', null, 6, 'diploma'],
    ['Diploma in Multimedia & Animation', 'DMA', '0097', null, 6, 'diploma'],
    ['Diploma in DTP and Graphics Designing', 'DDGD', '0098', '12th', 6, 'diploma'],
    ['Diploma in DTP & Tally', 'D&T', '0099', null, 6, 'diploma'],
    ['Diploma in Hardware Engineering', 'DHE', '0100', null, 6, 'diploma'],
    ['Diploma in Office Automation and Management', 'DOAM', '0101', '12th', 6, 'diploma'],
    ['Diploma in Mobile Hardware & Software', 'DMHS', '0102', null, 6, 'diploma'],
    ['Certificate in Information Technology', 'CIT', '0104', null, 6, 'certificate'],
    ['Diploma in Programming & Web page Designing', 'DIPWD', '0103', null, 6, 'diploma'],
    ['Diploma in Information Technology', 'DIT', '0085', null, 12, 'diploma'],
    ['Diploma in Computer Office Management', 'DCOM', '0105', '12th', 12, 'diploma'],
    ['Diploma in Computer Application', 'DCA', '0107', '10th', 12, 'diploma'],
    ['Advance Diploma in Computer Application', 'ADCA', '0108', '12th', 12, 'advance-diploma'],
    ['Diploma in Computer Teacher Training', 'DCTT', '0109', '12th', 12, 'diploma'],
    ['Post Graduate Diploma in Computer Application', 'PGDCA', '0110', 'Graduate', 12, 'pg-diploma'],
    ['Advance Diploma in Hardware Engineering and Networking', 'ADHEN', '0111', '10th', 12, 'advance-diploma'],
    ['Advance Diploma in Finance & Accounts', 'ADIFA', '081', '12th', 12, 'advance-diploma'],
    ['Advance Diploma in Software Engineering', 'ADSE', '0113', '12th', 18, 'advance-diploma'],
    ['Advance Diploma in Computer Teacher Training', 'ADCTT', '0114', null, 18, 'advance-diploma'],
    ['Advance Diploma in Hardware Engineering', 'ADHE', '0115', null, 24, 'advance-diploma'],
    ['Diploma in Computer Application', 'DCA', null, '10th', 6, 'diploma'],
    ['Diploma in Office Automation and Management', 'DOAM', null, '12th', 12, 'diploma'],
  ],
  'Hotel & Hospitality': [
    ['Diploma in Hotel and Catering Management', 'DHCM', '0372', '12th', 24, 'diploma'],
    ['Master Diploma in Hotel Management', 'MDHM', '0320', '12th', 24, 'diploma'],
    ['P.G. Diploma in Hotel Management', 'PGDHM', '0330', 'Graduate', 12, 'pg-diploma'],
    ['Diploma in Hotel Management', 'DHM', '0340', '12th', 12, 'diploma'],
    ['Diploma in Hotel Management', 'DHM', '0350', '12th', 6, 'diploma'],
    ['Diploma in Front Office Management', 'DFOM', '0360', '12th', 6, 'diploma'],
    ['P.G. Diploma in Tourism Management', 'PGDTM', '0370', 'Graduate', 12, 'pg-diploma'],
    ['P.G. Diploma in Event Management', 'PFDEM', '0380', 'Graduate', 12, 'pg-diploma'],
    ['Diploma in Housekeeping', 'DHK', '0390', '10th', 6, 'diploma'],
    ['Post Graduate Diploma in Testing Tools', 'PGDTT', '0371', 'Graduate', 12, 'pg-diploma'],
    ['Diploma in Housekeeping', 'DIHK', '0139', '12th', 6, 'diploma'],
    ['Diploma in Laundry', 'DIL', '0140', '12th', 12, 'diploma'],
  ],
  'Fire & Safety': [
    ['Diploma in Fire & Safety', 'DFS', '0400', '10th', 6, 'diploma'],
  ],
  'Construction Supervision': [
    ['Certificate in Construction Supervision', 'CCS', '0410', '8th', 3, 'certificate'],
    ['Diploma in Construction Supervision', 'DCS', '0420', '10th', 6, 'diploma'],
  ],
  'Environmental Safety & Health': [
    ['Diploma in Safety, Environmental & Occupational Health', 'DSEOH', '0430', '10th', 6, 'diploma'],
    ['Advance Diploma in Safety, Environmental & Occupational Health', 'ADSEOH', '0440', '12th', 12, 'advance-diploma'],
  ],
  'Electrical Safety': [
    ['Certificate in Electrical Safety', 'CES', '0450', '10th', 3, 'certificate'],
    ['Diploma in Electrical Safety', 'DEC', '0460', '10th', 6, 'diploma'],
  ],
  'Teacher Training': [
    ['Diploma in Computer Teacher Training', 'DCTT', '0470', '12th', 12, 'diploma'],
    ['Diploma in Pre-Primary Teacher Training Course', 'DPTTC', '0480', '12th', 12, 'diploma'],
    ['Diploma in Anganwadi & Balwadi TTC (Rural Only)', 'DABTTC', '0490', '10th', 6, 'diploma'],
    ['Diploma in Computer Teacher Training', 'DCTT', '0500', '10th', 6, 'diploma'],
    ['Diploma in Pre-Primary Teacher Training Course', 'DPTTC', '0510', '10th', 6, 'diploma'],
  ],
  'Management': [
    ['Diploma in Office Management Course', 'DOMC', '0520', '12th', 6, 'diploma'],
    ['Diploma in Business Management', 'DBM', '0136', '12th', 24, 'diploma'],
    ['Diploma in Business', 'DIB', '0138', '12th', 12, 'diploma'],
    ['Diploma in Retail Management', 'DIRM', '0139', '12th', 24, 'diploma'],
  ],
  'Languages': [
    ['Spoken English', 'SE', '0530', '12th', 6, 'certificate'],
  ],
  'Call Center Training': [
    ['Call Center Training', 'CCT', '0540', '12th', 6, 'certificate'],
    ['Customer Training', 'CT', '0550', '12th', 6, 'certificate'],
  ],
  'Computer Hardware': [
    ['Master Diploma in Computer Hardware and Networking', 'MDCHN', '0560', 'Graduate', 18, 'diploma'],
    ['P.G. Diploma in Hardware & Networking', 'PGDHN', '0570', 'Graduate', 12, 'pg-diploma'],
    ['Diploma in Computer Hardware Maintenance', 'DCHM', '0580', '12th', 6, 'diploma'],
    ['Advance Diploma in Hardware Engineering and Networking', 'ADHEN', '0996', '12th', 24, 'advance-diploma'],
  ],
  'Computer Software': [
    ['Master Diploma in Computer Application', 'MDCA', '0590', 'Graduate', 18, 'diploma'],
    ['Diploma in Software Technology (Java Platform)', 'DST', '0600', 'Graduate', 12, 'diploma'],
    ['Diploma in Software Technology (.Net Platform)', 'DST', '0610', 'Graduate', 12, 'diploma'],
    ['P.G. Diploma in Testing Tools (Software & Hardware)', 'PGDTT', '0620', 'Graduate', 12, 'pg-diploma'],
    ['Diploma in Multimedia', 'DM', '0630', '12th', 12, 'diploma'],
    ['P.G. Diploma in Information Technology', 'PGDIT', '0640', 'Graduate', 12, 'pg-diploma'],
    ['Diploma in Computer Programming', 'DCP', '0650', '12th', 12, 'diploma'],
    ['Diploma in Testing Tools (Software)', 'DTT', '0660', '12th', 6, 'diploma'],
    ['Diploma in Testing Tools (Hardware)', 'DTT', '0670', '12th', 6, 'diploma'],
    ['Diploma in Office Applications', 'DOA', '0680', '12th', 6, 'diploma'],
    ['Diploma in Data Entry Operating', 'DDEO', '0690', '10th', 6, 'diploma'],
    ['P.G. Diploma in Data Base Administration', 'PGDDBA', '0700', '12th', 6, 'pg-diploma'],
    ['Diploma in Office Automation', 'DOA', '0710', '12th', 6, 'diploma'],
    ['Diploma in Web Designing', 'DWD', '0720', '12th', 6, 'diploma'],
    ['Diploma in Accounting Package', 'DAP', '0730', '12th', 6, 'diploma'],
    ['Advance Diploma in Mobile App Development', 'ADMAD', '0991', '12th', 24, 'advance-diploma'],
    ['Diploma in Multimedia and Animation', 'DMA', '0992', '12th', 24, 'diploma'],
    ['Advance Diploma in Multimedia and Animation', 'ADMA', '0993', '12th', 24, 'advance-diploma'],
    ['Diploma in Software Engineering', 'DSE', '0994', '12th', 24, 'diploma'],
    ['Advance Diploma in Software Engineering', 'ADSE', '0995', '12th', 24, 'advance-diploma'],
    ['Diploma in Desktop Support Engineer', 'DDSE', '0996', '10th', 6, 'diploma'],
    ['Diploma in Server Engineering - Windows Track', 'DSE', '0997', '10th', 6, 'diploma'],
    ['Diploma in Network Associates', 'DNA', '0998', '10th', 6, 'diploma'],
    ['Diploma in Security Analyst', 'DSA', '0999', '10th', 6, 'diploma'],
    ['Diploma in IMS Expert', 'DIMSE', '1000', '10th', 12, 'diploma'],
    ['Diploma in Cloud Computing Associates', 'DCCA', '1001', '10th', 12, 'diploma'],
    ['Diploma in Web Designing', 'DWD', '1002', '10th', 6, 'diploma'],
    ['Diploma in Web Developing: .NET Track', 'DWD.NET', '1003', '10th', 6, 'diploma'],
    ['Diploma in Web & Mobile Application Developing', 'DWMAD', '1004', '10th', 6, 'diploma'],
    ['Diploma in Web Developing: PHP Track', 'DWDPHP', '1005', '10th', 6, 'diploma'],
    ['Diploma in Mobile Application Developing: Android', 'DMAD', '1006', '10th', 6, 'diploma'],
    ['Advance Diploma Engineering in Web Development', 'ADEWD', '1007', '12th', 12, 'advance-diploma'],
    ['Advance Diploma Engineering in Cyber Security Standard', 'ADECSS', '1008', '12th', 18, 'advance-diploma'],
    ['Advance Diploma Engineering in Cloud Computing Standard', 'ADECCS', '1009', '12th', 18, 'advance-diploma'],
    ['Advance Diploma Engineering in Web & Mobile Application Development', 'ADEWMAP', '1010', '12th', 18, 'advance-diploma'],
    ['Advance Diploma Engineering in Cyber Security and Cloud Computing Standard', 'ADECSCCS', '1011', '12th', 30, 'advance-diploma'],
    ['Advance Diploma in Software Development', 'ADSD', '083', '12th', 12, 'advance-diploma'],
  ],
  'Vocational Training': [
    ['Master Diploma in Electronics', 'MDE', '0740', 'Graduate', 18, 'diploma'],
    ['P.G. Diploma in Electronics', 'PGDE', '0750', 'Graduate', 12, 'pg-diploma'],
    ['Diploma in Yoga', 'DIY', '0335', '12th', 12, 'diploma'],
    ['Certificate in Electronics', 'CE', '0760', '12th', 6, 'certificate'],
    ['Diploma in Electronics', 'DE', '0770', '12th', 6, 'diploma'],
    ['Diploma in Photo & Videography', 'DPV', '0780', '12th', 6, 'diploma'],
    ['Diploma in Mobile Technology', 'DMT', '0790', '12th', 6, 'diploma'],
    ['Diploma in Mechanism', 'DM', '0800', '12th', 6, 'diploma'],
    ['Advance Diploma in Mechanism', 'ADM', '0810', '12th', 6, 'advance-diploma'],
    ['Diploma in Cutting Tailoring', 'DCT', '0820', '10th', 6, 'diploma'],
    ['Diploma in Embroidery', 'DEM', '0830', '10th', 6, 'diploma'],
    ['Diploma in Electrician', 'DELE', '0840', '10th', 6, 'diploma'],
    ['Diploma in Beautician & Hair Stylist', 'DBHS', '0841', '10th', 24, 'diploma'],
    ['Early Childhood Care and Education', 'ECCE', '0842', '10th', 12, 'certificate'],
    ['Diploma in Library Science', 'DLS', null, '12th', 12, 'diploma'],
    ['Diploma in Fine Arts / Drawing Design', 'DIFA', '0137', '12th', 6, 'diploma'],
  ],
  'Courses for Women': [
    ['P.G. Diploma in Interior Designing', 'PGDID', '0850', 'Graduate', 12, 'pg-diploma'],
    ['Advance Diploma in Interior Designing', 'ADID', '0855', 'Graduate', 12, 'advance-diploma'],
    ['P.G. Diploma in Fashion Designing', 'PGDFD', '0860', 'Graduate', 12, 'pg-diploma'],
    ['Advance Diploma in Fashion Designing', 'ADFD', '0865', 'Graduate', 12, 'advance-diploma'],
    ['Diploma in Interior Designing', 'DID', '0870', '10th', 12, 'diploma'],
    ['Certificate in Interior Designing', 'CID', '0880', '8th', 6, 'certificate'],
    ['Diploma in Fashion Designing', 'DFD', '0890', '12th', 12, 'diploma'],
    ['Certificate in Fashion Designing', 'CFD', '0900', '8th', 6, 'certificate'],
    ['Diploma in Beautician Course', 'DBC', '0910', '12th', 12, 'diploma'],
    ['Certificate in Beautician Course', 'CBC', '0920', '8th', 6, 'certificate'],
    ['Diploma in Cutting Tailoring', 'DCT', '0930', '10th', 12, 'diploma'],
    ['Certificate in Cutting Tailoring', 'CCT', '0940', '8th', 6, 'certificate'],
    ['Diploma in Embroidery', 'DE', '0950', '10th', 12, 'diploma'],
    ['Certificate in Embroidery', 'DE', '0960', '8th', 6, 'certificate'],
    ['Diploma in Toy Making', 'DTM', '0970', '10th', 12, 'diploma'],
    ['Certificate in Toy Making', 'DTM', '0980', '8th', 6, 'certificate'],
    ['Certificate in Handicraft', 'CH', '0990', '8th', 3, 'certificate'],
    ['Certificate in Imitation Jewellery', 'CIJ', '0116', '8th', 3, 'certificate'],
    ['Certificate in Interior Designing', 'CID', '0117', '10th', 6, 'certificate'],
    ['Certificate in Fashion Designing', 'CFD', '0118', '10th', 3, 'certificate'],
    ['Advance Diploma in Toy Making', 'ADTM', '0119', '12th', 12, 'advance-diploma'],
  ],
  'CAD, CAM & CNC': [
    ['Advance CAD/CAM', null, null, '8th', 3, 'certificate'],
    ['3D Designing (CAD)', null, null, '8th', 2, 'certificate'],
    ['VMC Programming (CAM)', null, null, '8th', 1, 'certificate'],
    ['CNC Turning Programming', null, null, '8th', 1, 'certificate'],
    ['VMC Operating', null, null, '8th', 1, 'certificate'],
    ['CNC Operating', null, null, '8th', 1, 'certificate'],
  ],
};

export const categories = Object.keys(list);

// Each type has its own page. "path" is its address.
export const courseTypes = [
  {
    id: 'certificate', label: 'Certificate', path: '/certificate-courses', title: 'Certificate Courses', photo: 'portal-verification',
    intro: 'Certificate courses are short courses for beginners. They give basic knowledge of computers or a work skill at a nominal fee.',
    eligibility: '8th pass and above',
  },
  {
    id: 'diploma', label: 'Diploma', path: '/diploma-courses', title: 'Diploma Courses', photo: 'hero-classroom',
    intro: 'Diploma courses cover the basics of computers and go further into office work, accounting, programming, hardware, hotel management and other work skills.',
    eligibility: '10th pass and above',
  },
  {
    id: 'pg-diploma', label: 'PG Diploma', path: '/pg-diploma-courses', title: 'PGDCA and PG Diploma Courses', photo: 'portal-enquiry',
    intro: 'PG diploma courses are for graduates. PGDCA (Post Graduate Diploma in Computer Application) is a one year course in two semesters, with office software, C, C++ and a project.',
    eligibility: 'Graduate for most courses',
  },
  {
    id: 'advance-diploma', label: 'Advance Diploma', path: '/advance-diploma-courses', title: 'Advance Diploma Courses', photo: 'hero-computer-lab',
    intro: 'Advance diploma courses are longer courses for deeper knowledge of computer application, software, hardware and networking, accounts, design and other fields.',
    eligibility: '12th pass for most courses',
  },
];

export const monthsText = (months) => `${months} ${months === 1 ? 'Month' : 'Months'}`;
export const eligibilityText = (value) => (value && value !== 'Graduate' ? `${value} pass` : value) ?? 'Ask us';

export const courseList = Object.entries(list).flatMap(([category, rows]) =>
  rows.map(([name, shortName, code, eligibility, months, type], index) => ({
    id: `${category}-${index}`, category, name, shortName, code, eligibility, months, type,
    syllabus: syllabusFor({ code, months, name }),
    // The place of its syllabus on the page, for example diploma-in-yoga-0335
    slug: `${name} ${code ?? months}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  })),
);

export const typeOf = (id) => courseTypes.find((type) => type.id === id);
export const coursesOf = (id) => courseList.filter(({ type }) => type === id);

export function durationOf(courses) {
  const months = courses.map((course) => course.months);
  return `${Math.min(...months)} to ${monthsText(Math.max(...months))}`;
}

export const courseFaqs = [
  {
    question: 'Who can join AICSM courses?',
    answer: 'It depends on the course. Certificate courses start from 8th pass, diploma courses from 10th pass, most advance diploma courses need 12th pass, and most PG diploma courses need graduation. The course list shows the minimum for each course.',
    link: { label: 'See all courses', to: '/courses' },
  },
  {
    question: 'How long are AICSM courses?',
    answer: 'Courses take 1 to 30 months. Many certificate courses take 3 months, and most diploma courses take 6 or 12 months.',
  },
  {
    question: 'Do I get a certificate after the course?',
    answer: 'Yes. A student who completes the course gets a certificate from AICSM. Certificates and marksheets can be verified online with the registration number.',
  },
  {
    question: 'What is the difference between DCA, ADCA and PGDCA?',
    answer: 'DCA (Diploma in Computer Application) takes 6 or 12 months and needs 10th pass. ADCA (Advance Diploma in Computer Application) takes 12 months and needs 12th pass. PGDCA (Post Graduate Diploma in Computer Application) takes 12 months and needs graduation.',
  },
  {
    question: 'Are AICSM courses online or offline?',
    answer: 'Courses are taught at AICSM study centers. Ask your study center or the head office on 0744-2392007 if online classes are available for your course.',
    link: { label: 'Find a study center', to: '/study-centre#find' },
  },
];
