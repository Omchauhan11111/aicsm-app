import { links } from './links.js';

// All text on this page comes from the old Why AICSM, Study Centre and Find Study Center pages.
export const whyAicsm = [
  { icon: 'public', title: 'Wide network', text: 'Since 1999, AICSM has worked across the nation, with authorized study centers in 24 states.' },
  { icon: 'translate', title: 'Printed study material', text: 'Study material is provided for enrolled students in Hindi, English and regional languages such as Gujarati and Bangla.' },
  { icon: 'work', title: 'Placement coordinators', text: 'Placement coordinators help students who have passed AICSM courses to find employment.' },
  { icon: 'school', title: 'Quality education', text: 'Trained faculty teach at the centers, along with educational tours, cultural events and personality development programmes.' },
  { icon: 'how_to_reg', title: 'Online registration', text: 'All students are registered online, so they can easily trace their registration details.' },
  { icon: 'quiz', title: 'Online or offline exams', text: 'Centers organize examinations in both modes, as per the requirement and ease of students.' },
  { icon: 'verified', title: 'Online verification', text: 'Certificates and marksheets can be verified online with the registration number.' },
  { icon: 'swap_horiz', title: 'Transfer facility', text: 'Students can get a transfer to another AICSM center within the state.' },
  { icon: 'payments', title: 'Lowest fees', text: 'Training is provided at the lowest cost while maintaining quality. Scholarships are given to SC, ST and other weaker sections of society from time to time.' },
];

// The old website lists these. The client must confirm that each one is still current.
// ISO 29990:2010 is left out until the client gives a current certificate.
export const recognitions = [
  { title: 'Computer literacy programme', text: 'A national programme in information technology education that works to increase computer literacy.' },
  { title: 'Letters of appreciation', text: 'AICSM has received letters of appreciation from national and state officials.' },
  { title: 'Employment exchange registration', text: 'Trained students can register in district employment exchanges under the National Classification of Occupations (NCO) code.' },
  { title: 'Course registration', text: 'AICSM courses are registered under the C.R. Act with the Ministry of Human Resource Development (MHRD).' },
  { title: 'NSDC', text: 'Training partner of the National Skill Development Corporation, partner ID TP070068.' },
  { title: 'NDLM', text: 'Training partner of the National Digital Literacy Mission.' },
  { title: 'Computer Society of India', text: 'AICSM is a member of the Computer Society of India.' },
  { title: 'Planning Commission', text: 'AICSM was registered with the Planning Commission under the NGO partnership system.' },
  { title: 'Rajasthan Lok Seva Samiti', text: 'Cooperative partner of AICSM in Rajasthan.' },
  { title: 'Free skill training', text: 'AICSM is approved to run free skill training under government schemes.' },
  { title: 'University courses', text: 'AICSM works as an academic counselor for university courses.' },
];

export const facilities = [
  { icon: 'local_library', title: 'Reading room and library', text: 'Books, journals and other study material on computer science and related subjects, with a peaceful place to read.' },
  { icon: 'computer', title: 'Computer labs', text: 'Labs with the hardware and software students need for practice and projects.' },
  { icon: 'co_present', title: 'Conference spaces', text: 'Seminars, workshops and group discussions led by educators and industry professionals.' },
  { icon: 'chair', title: 'Study areas', text: 'Study spaces with an internet connection for self study and group projects.' },
  { icon: 'support_agent', title: 'Instructor assistance', text: 'Faculty members help with courses, projects and career guidance.' },
];

export const studyCentreFaqs = [
  {
    question: 'How can I find an AICSM computer training centre near me?',
    answer: 'Select your state on this page and type your city or the center name. The list shows the center name, center code and city. If you do not find your city, call the head office on 0744-2392007.',
    link: { label: 'Find a study center', to: links.findCenter },
  },
  {
    question: 'How many study centers does AICSM have?',
    answer: 'AICSM has 3251+ study centers and has worked in 24 states since 1999.',
  },
  {
    question: 'How can I check that a study center is authorized by AICSM?',
    answer: 'Every authorized center has a center code, for example 136-RAJ. Ask the center for its code, search it on this page, and call the head office on 0744-2392007 to confirm before you pay any fee.',
  },
  {
    question: 'Can I change my study center?',
    answer: 'Yes. A student can get a transfer to another AICSM study center within the same state. Ask your present center or the head office.',
  },
];
