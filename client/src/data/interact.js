import { links } from './links.js';

// Text of the Interact menu pages. It comes from the old website, except where a comment says something else.

export const placementCell = [
  { icon: 'manage_accounts', title: 'Placement coordinator', text: 'A placement coordinator from the faculty heads the placement cell.' },
  { icon: 'how_to_reg', title: 'Student committee', text: 'Committee members represent the students in the placement cell.' },
  { icon: 'support_agent', title: 'Faculty guidance', text: 'Students organize and coordinate almost all placement activities under the guidance of the faculty.' },
];

export const placementFaqs = [
  {
    question: 'Does AICSM help students to find a job?',
    answer: 'Yes. AICSM has placement coordinators who help students who have passed AICSM courses to find employment. The placement cell coordinates the placement activities of the students.',
  },
  {
    question: 'Who runs the AICSM placement cell?',
    answer: 'A placement coordinator from the faculty heads the cell. Committee members represent the students, and the students organize almost all activities under the guidance of the faculty.',
  },
  {
    question: 'How do I contact the placement cell?',
    answer: 'Ask the placement coordinator at your study center, or call the head office on 0744-2392007.',
    link: { label: 'Contact the head office', to: links.contact },
  },
];

const book = (file, title, edition) => ({ image: `/images/books/${file}.webp`, title, edition });

// The titles are the ones printed on the covers. The cover of the C++ book is missing on the old website.
export const books = [
  book('basic-computer', 'Basic Computer'),
  book('basic-computer-english', 'Basic Computer', 'English Edition'),
  book('computer-knowledge', 'Computer Knowledge'),
  book('ccc', 'CCC - Certificate Course of Computer'),
  book('tally', 'Tally'),
  book('tally-9-hindi', 'Tally 9.0', 'Hindi Edition'),
  book('pagemaker-coreldraw', 'PageMaker & CorelDraw'),
  book('photoshop', 'Photoshop', 'English Edition'),
  book('html', 'HTML'),
  book('c-programming', 'C Programming'),
  book('java', 'Java'),
  book('visual-basic', 'Programming in Visual Basic 6.0'),
  book('pc-maintenance', 'PC Maintenance'),
];

export const registrationSteps = [
  { title: 'Choose a course', text: 'Check the eligibility and duration of the course.', link: { label: 'See all courses', to: links.courses } },
  { title: 'Take admission at a study center', text: 'Join the course at an authorized AICSM study center near you.', link: { label: 'Find a study center', to: links.findCenter } },
  { title: 'Get registered online', text: 'All AICSM students are registered online, so you can easily trace your registration details.' },
];

export const registrationFaqs = [
  {
    question: 'How can I check my AICSM registration online?',
    answer: 'Open the Student Verification page, select Paid Course or Unpaid Course, and enter one number: your form number, enrollment number or registration number.',
    link: { label: 'Open Student Verification', to: links.verification },
  },
  {
    question: 'Where do I find my registration number?',
    answer: 'The registration number is printed on your AICSM certificate or marksheet. If you do not have it yet, ask your study center.',
  },
  {
    question: 'My registration details are not showing. What should I do?',
    answer: 'Check the number and the student type first. If the details still do not show, contact your study center or call the head office on 0744-2392007.',
    link: { label: 'Contact the head office', to: links.contact },
  },
];

export const examRules = [
  { icon: 'quiz', title: 'Four times a year', text: 'The authorized study center holds the examination four times in a year.' },
  { icon: 'trending_up', title: 'Semester II', text: 'You can appear for the Semester II examination only after six months of the successful completion of Semester I.' },
  { icon: 'school', title: 'Final examination', text: 'After the successful completion of the course, you have to appear in the final examination.' },
];

export const examSteps = [
  { title: 'Fill in the form', text: 'Get the examination form at your study center and fill it in one month before the examination.' },
  { title: 'Add your photo', text: 'Affix your passport size photograph. You sign it, and the Branch Director attests it.' },
  { title: 'Head office check', text: 'The form goes to the head office for verification, and then back to the study center.' },
  { title: 'Branch Director check', text: 'The Branch Director verifies your photograph and signature.' },
  { title: 'Roll number', text: 'The head office allots your roll number and sends the form back to the Branch Director of your center.' },
];

export const examFaqs = [
  {
    question: 'How many times a year are AICSM exams held?',
    answer: 'AICSM exams are held four times in a year by the authorized study center. Ask your study center for the dates of the next examination.',
  },
  {
    question: 'When should I fill in the AICSM exam form?',
    answer: 'Fill in the form one month before the examination. The form is available at your study center.',
  },
  {
    question: 'When can I give the Semester II exam?',
    answer: 'You can appear for Semester II only after six months of the successful completion of Semester I.',
  },
  {
    question: 'Are AICSM exams online or offline?',
    answer: 'Centers organize examinations in both modes, as per the requirement and ease of students. Ask your study center which mode it uses for your exam.',
  },
];

// The old website gives only the names of these careers. The short texts are new.
export const careers = [
  { icon: 'location_city', title: 'Start your own computer center', text: 'Open an authorized AICSM study center in your city.', link: { label: 'See the franchise process', to: links.franchise } },
  { icon: 'co_present', title: 'Computer faculty', text: 'Teach computer courses to students.', link: { label: 'Teacher training courses', to: '/courses?q=teacher' } },
  { icon: 'computer', title: 'Computer operator', text: 'Work with office software and data every day.', link: { label: 'Office courses', to: '/courses?q=office' } },
  { icon: 'dns', title: 'Hardware professional', text: 'Assemble, repair and maintain computers.', link: { label: 'Hardware courses', to: '/courses?q=hardware' } },
  { icon: 'lightbulb', title: 'Programming assistant', text: 'Help to write and test computer programs.', link: { label: 'Programming courses', to: '/courses?q=program' } },
  { icon: 'print', title: 'Desktop publishing business', text: 'Start your own work of design and print.', link: { label: 'DTP courses', to: '/courses?q=dtp' } },
  { icon: 'work', title: 'Office, school or institution job', text: 'Apply for a computer job in an office, school or institution.', link: { label: 'Training & Placement', to: links.placement } },
];

// Ask the client for the details of the Rastriya Jankalyan Saksharta Yojna. The old website gives only its name.
export const programmes = [
  { icon: 'school', title: 'Free Computer Education Programme', text: 'Free computer education for people from SC, ST, OBC and lower income categories, widows and persons with disabilities.', link: { label: 'Read about the free program', to: links.freeProgram } },
  { icon: 'public', title: 'Rastriya Jankalyan Saksharta Yojna', text: 'Ask the head office for the details of this programme.', link: { label: 'Contact the head office', to: links.contact } },
];

export const freeFor = [
  'Scheduled Caste (SC)', 'Scheduled Tribe (ST)', 'Other Backward Classes (OBC)',
  'Other lower income categories', 'Widows', 'Persons with disabilities',
];

export const freeSteps = [
  { title: 'Ask about the program', text: 'Call the head office or send a student enquiry. Ask which free courses are open now.', link: { label: 'Send a student enquiry', to: links.studentEnquiry } },
  { title: 'Check what you need', text: 'Ask which documents you have to bring for your category.' },
  { title: 'Join at a study center', text: 'Take admission at the study center that the head office tells you.' },
];

export const freeFaqs = [
  {
    question: 'Who can get free computer education from AICSM?',
    answer: 'People who belong to SC, ST, OBC and other lower income categories, widows and persons with disabilities.',
  },
  {
    question: 'Do I have to pay any course fee?',
    answer: 'No. Under this program, students learn computers without any fee payment related to the course. Before you join, ask the head office which courses are part of the program.',
  },
  {
    question: 'How do I apply for the free program?',
    answer: 'Send a student enquiry or call the head office on 0744-2392007. Ask which free courses are open and which documents you need.',
    link: { label: 'Send a student enquiry', to: links.studentEnquiry },
  },
];

// The old page of this link does not open (404). These points come from other pages of the old website.
export const affiliationBenefits = [
  { icon: 'flag', title: 'Working since 1999', text: 'AICSM has worked in computer, vocational and technical education since 1999, with 3251+ study centers.' },
  { icon: 'verified', title: 'NSDC training partner', text: 'AICSM is listed as training partner TP070068 of the National Skill Development Corporation.' },
  { icon: 'menu_book', title: '150 courses', text: 'Certificate, diploma, PG diploma and advance diploma courses in many subjects.' },
  { icon: 'translate', title: 'Study material', text: 'Printed study material for enrolled students in Hindi, English and regional languages.' },
  { icon: 'how_to_reg', title: 'Online system', text: 'Online student registration, and online verification of certificates and marksheets.' },
  { icon: 'health_and_safety', title: 'Accident insurance', text: 'Free Janta Personal Accident insurance of Rs. 2 lakh for Authorized Center Branch Managers. Policy terms apply.' },
];

export const affiliationFaqs = [
  {
    question: 'Who can open an AICSM training center?',
    answer: 'Business owners or professionals who are willing to invest in infrastructure and staff, are committed to quality training, and agree to AICSM terms and procedures.',
    link: { label: 'See who can apply', to: links.franchise },
  },
  {
    question: 'How much space do I need for a center?',
    answer: 'You need 1200 sq ft in a metro city, 800-1200 sq ft in a non-metro city, 600-800 sq ft in a tehsil and 400-600 sq ft in a village.',
    link: { label: 'See the full table', to: links.franchise },
  },
  {
    question: 'Is the affiliation fee refundable?',
    answer: 'No. The affiliation fee is non-refundable, and the center renewal is due every year before 1 January. Ask the head office for the current fee before you apply.',
    link: { label: 'Send a franchise enquiry', to: links.enquiry },
  },
];

// The old page of this link does not open (404). This text is new. Do not promise that every department accepts the certificate.
export const jobSteps = [
  { title: 'Read the notification', text: 'Find the computer qualification part of the job notification. Some notifications name the exact certificate or the institutes they accept.' },
  { title: 'Match your certificate', text: 'Compare the course name, duration and institute on your certificate with the notification.' },
  { title: 'Ask the department', text: 'If the notification is not clear, ask the recruiting department before the last date, and keep its written reply.' },
  { title: 'Verify your certificate', text: 'Check your certificate online with the registration number, so that your details are correct.', link: { label: 'Open Student Verification', to: links.verification } },
];

export const jobFaqs = [
  {
    question: 'Is the AICSM certificate accepted for every government job?',
    answer: 'No institute can promise this. Each department decides which computer certificates it accepts, and the rule can be different for each post. Always follow the job notification.',
  },
  {
    question: 'Can a department verify my AICSM certificate?',
    answer: 'Yes. Certificates and marksheets can be verified online with the registration number.',
    link: { label: 'Open Student Verification', to: links.verification },
  },
  {
    question: 'I lost my certificate or it has a mistake. What should I do?',
    answer: 'Contact your study center or call the head office on 0744-2392007 before you apply for the job.',
    link: { label: 'Contact the head office', to: links.contact },
  },
];
