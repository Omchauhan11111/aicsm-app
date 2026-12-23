// Every link of the site lives here.
// When a new page is ready, change its OLD address to the new route.
const OLD = 'https://www.aicsm.com';

export const links = {
  home: '/',
  franchise: '/franchise',
  insurance: '/insurance',
  enquiry: '/franchise#enquiry-form',

  about: '/about',
  introduction: '/about',
  director: '/about#director',
  aim: '/about#aim',
  rules: '/about#rules',
  awards: '/about#awards',
  sanstha: '/about#supported-sanstha',
  aboutFaq: '/about#faq',

  findCenter: '/study-centre#find',
  why: '/study-centre',

  courses: '/courses',
  certificate: '/certificate-courses',
  diploma: '/diploma-courses',
  pgDiploma: '/pg-diploma-courses',
  advanceDiploma: '/advance-diploma-courses',
  courseDetails: '/course-details',
  vocational: '/courses?category=Vocational+Training',
  yoga: '/courses?q=yoga',
  fireSafety: '/courses?category=Fire+%26+Safety',
  hotelManagement: '/courses?category=Hotel+%26+Hospitality',

  placement: '/training-placement',
  publications: '/publications',
  registration: '/registration',
  examination: '/examination',
  career: '/career',
  freeProgram: '/free-program',
  whyAffiliation: '/why-affiliation',
  governmentJobs: '/certificate-government-jobs',

  media: '/media',
  news: '/news-events',
  downloads: '/downloads',

  contact: '/contact',
  studentEnquiry: '/contact#student-enquiry',

  // Still on the old website
  oldCenterSearch: `${OLD}/studycenter.php`,
  verification: `${OLD}/SrchByFrmNoOutSide.php`,
  terms: `${OLD}/TermsCondition.htm`,
  disclaimer: `${OLD}/Disclaimer.htm`,
  privacy: `${OLD}/PrivacyPolicy.htm`,
  refund: `${OLD}/refundpollicy.htm`,

  // Old PHP login panels
  centerLogin: `${OLD}/adm/`,
  officerLogin: `${OLD}/adm/`,
  studentLogin: `${OLD}/candidate/`,

  // Other websites
  skills: 'https://www.skillindiadigital.gov.in/',
  elearn: 'https://aicsm.online/public/',
  whatsapp: 'https://wa.me/919667555300',
};

// Opens the student enquiry form with the course name filled in.
export const courseEnquiry = (course) => `/contact?course=${encodeURIComponent(course)}#student-enquiry`;

export const socials = [
  { name: 'Facebook', url: 'https://web.facebook.com/allindiacomputer/' },
  { name: 'X', url: 'https://twitter.com/AICSM2' },
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UCiuOUJpSb5bczYeeZKERwtg' },
  // LinkedIn: add it here, and its icon in socialPaths.js, when the client sends the correct link.
  { name: 'Instagram', url: 'https://www.instagram.com/aicsm_99/' },
  { name: 'WhatsApp', url: links.whatsapp },
];
