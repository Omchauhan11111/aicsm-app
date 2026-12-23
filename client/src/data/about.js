import { documents } from './documents.js';
import { links } from './links.js';

// Text copied from the old website. Grammar and spelling are corrected, and the meaning is kept.
// The first lines answer "What is AICSM?" directly, for readers, Google and AI assistants.
export const summary = 'AICSM (All India Computer Saksharta Mission) is an autonomous institution for computer, vocational and technical education in India. It has worked since 1999, is run by Rostriya Jankalyan Information Technology (RJITS), and has its head office in Gumanpura, Kota, Rajasthan.';

export const introduction = [
  'AICSM provides various training programs of the Central and State Governments to people of different categories in society.',
  'The main motto behind this program is to bring a computer revolution to every village and city of India by delivering technical education at a nominal fee to people of every category.',
  'Being trained in computers has become necessary for every person of the family. Because of the high fees of computer institutions, people from lower and middle class families may not be able to afford it. AICSM was started to provide high quality technical computer education to them at a nominal fee. We also work for poor, SC, ST and minority people.',
  'The organization has four head offices and fifty regional offices, and runs computer training programs on a large scale across India.',
  'Many schools have made computer education compulsory from the ninth standard, and thousands of students join diploma and degree programs every year. AICSM also runs a Diploma in Computer Teacher Training, so that more people can teach computers.',
];

// Copied from the old website and the certificates. The client must confirm the registration number.
export const registrations = [
  { label: 'Run by', value: 'Rostriya Jankalyan Information Technology (RJITS)' },
  { label: 'Registration No.', value: '61/RJ,1882-17-4219/IV and 21,1880-5/55556' },
  { label: 'Trade Mark Reg. No.', value: '1791752, for the name All India Computer Saksharta Mission and the AICSM logo' },
  { label: 'NSDC Training Partner ID', value: 'TP070068' },
  { label: 'Quality Council of India Member No.', value: 'CORP/EDU/5119/2018-19' },
  { label: 'Labour and Employment Ref. No.', value: 'D.G.E.T.-U-11011/2/2016-EE-1' },
];

export const facts = [
  { value: '1999', label: 'Working since' },
  { value: '3251+', label: 'Study Centers' },
  { value: '2.54 Lakh+', label: 'Students Trained' },
  { value: '44,252+', label: 'Students Placed' },
];

export const directorMessage = [
  "Information Technology has become one of the fastest growing industries in today's scenario and is providing thousands of jobs to well trained professionals. India has achieved terrific growth in this field. Information Technology will change every face of human existence. To produce Information Technology professionals, IT education requires good infrastructure and high quality competence.",
  'Computer education has the most value when a student learns it from a recognized institution or university. The slogan "Information Technology for all" guides our work.',
  'Computers have entered every part of our life. With the help of the internet, the whole world is on our computer screen, and we can get any information within a few seconds. AICSM is a learning institute that is always willing to invent, innovate and renovate itself with the changing times. Our prime goal is to provide quality IT education to our students and to meet the need for skilled IT professionals in the country.',
  'Our institution has decided to provide computer education at a nominal charge to every person of the lower and middle class of our society, with the help of the plans and programmes that the State and Indian Governments announce from time to time. I wish to fulfil the dream of computer education in all of India.',
  'Through this computer literacy program, we ensure that students learn more and become self motivated. Our infrastructure and dedicated officers urge students to move forward and achieve greater professional competence. They are also exposed to training and real world projects. I am sure that our students can gain enough knowledge to face any demand and challenge that an employer may have for them. I wish them great success and a bright future.',
];

export const aims = [
  { icon: 'computer', title: 'Adequate knowledge of computers', text: 'The main focus of this program is to give students deep and adequate knowledge of computers.' },
  { icon: 'trending_up', title: 'Personality development', text: 'The program does not focus only on the syllabus. It also brings out the hidden abilities and inner power of the student.' },
  { icon: 'lightbulb', title: 'New technologies', text: 'Students are made aware of upcoming technologies and the changing environment.' },
  { icon: 'payments', title: 'Nominal fee', text: 'Computer courses are provided at a very nominal and affordable fee.' },
];

export const freeEducation = 'All India Computer Saksharta Mission provides free computer education to people who belong to SC, ST, OBC and other lower income categories, widows and persons with disabilities. They do not pay any course fee.';

export const rules = [
  'Proper discipline has to be maintained within the Centre premises. Any student found misbehaving will be restricted from attending the class.',
  'The management expects the cooperation of students while taking any step to ensure a good career path for them.',
  'Students must attend all theory and lab sessions regularly.',
  'Students should carry the identity card endorsed by the Head Office at all times within the Centre premises.',
];

export const awards = [
  documents.educationAward, documents.installation, documents.badge, documents.humanRights, documents.qci, documents.nsdc, documents.labour,
];

export const sanstha = [
  {
    title: 'Organizations',
    items: ['AICSM IT College', 'Softaim Information Technology, Gujarat', 'Rastriya Jankalyan Information Technology, New Delhi', 'Rastriya Jankalyan Seva Samiti, Rajasthan'],
  },
  {
    title: 'Schemes',
    items: ['NGO schemes', 'Central and State Government schemes (Anudanit)', 'School and College Computer Education Yojana'],
  },
];

// Questions people ask on Google. Answers use only facts from the old website and the certificates.
// The same text goes into the page data for search engines (schema.js), so keep it plain text.
export const faqs = [
  {
    question: 'What is the full form of AICSM?',
    answer: 'The full form of AICSM is All India Computer Saksharta Mission. Saksharta means literacy, so the name means a mission for computer literacy across India.',
  },
  {
    question: 'Where is the head office of All India Computer Saksharta Mission?',
    answer: 'The head office is at 96, II Floor, Kalawati Paliwal Market, Gumanpura, Kota, Rajasthan 324007. The help line number is 0744-2392007.',
    link: { label: 'Contact and map', to: links.contact },
  },
  {
    question: 'Who is the director of AICSM?',
    answer: 'Dr. Mohan Lal Mahawar, also written as Dr. M. Lal, is the founder and director of AICSM.',
    link: { label: "Read the director's message", to: links.director },
  },
  {
    question: 'Which courses does AICSM offer?',
    answer: 'AICSM lists 150 courses: 35 certificate, 82 diploma, 12 PG diploma and 21 advance diploma courses. They cover computer, software, hotel management, vocational, teacher training, and fire and safety subjects. Courses take 1 to 30 months.',
    link: { label: 'See all courses', to: links.courses },
  },
  {
    question: 'What are the fees of AICSM courses?',
    answer: 'AICSM offers its courses at a nominal fee. The fee depends on the course, so ask the head office on 0744-2392007 or send a student enquiry to get the current fee.',
    link: { label: 'Send a student enquiry', to: links.studentEnquiry },
  },
  {
    question: 'How can I verify an AICSM certificate?',
    answer: 'Open the Student Verification page and enter the registration number printed on the certificate or marksheet. For help with a result or a copy of a certificate, contact your study center or the head office.',
    link: { label: 'Open Student Verification', to: links.verification },
  },
  {
    question: 'Is the AICSM certificate valid for government jobs?',
    answer: 'Each department decides which computer certificates it accepts. Read the job notification, and ask the department before you apply. AICSM certificates can be verified online with the registration number.',
    link: { label: 'See what to check before you apply', to: links.governmentJobs },
  },
  {
    question: 'Is AICSM a training partner of NSDC?',
    answer: 'AICSM is listed as NSDC training partner TP070068. The NSDC certificate shown on this page was issued on 18 June 2020 and was valid up to 17 June 2021. Contact the head office for the current certificate.',
    link: { label: 'See the certificate', to: links.awards },
  },
  {
    question: 'How can I open an AICSM study center?',
    answer: 'Apply with your premises and hardware details, attend an interview with the director, and wait for approval after a study of the local market. The affiliation fee is non-refundable.',
    link: { label: 'Read the franchise process', to: links.franchise },
  },
  {
    question: 'What is the official website of AICSM?',
    answer: 'The official websites are www.aicsm.com and www.aicsm.in. Other organizations have similar names, so check the website address and the Kota head office number before you pay any fee.',
  },
];
