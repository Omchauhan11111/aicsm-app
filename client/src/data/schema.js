// Page data for search engines and AI assistants (schema.org, JSON-LD). prerender.js adds it to each page.
import { faqs, summary } from './about.js';
import { emails } from './contact.js';
import { courseFaqs, courseTypes, coursesOf, eligibilityText, monthsText } from './courseList.js';
import { insuranceFaqs } from './insurance.js';
import { affiliationFaqs, examFaqs, freeFaqs, jobFaqs, placementFaqs, registrationFaqs } from './interact.js';
import { socials } from './links.js';
import { studyCentreFaqs } from './studyCentre.js';

export const siteUrl = 'https://www.aicsm.com';

const organizationId = `${siteUrl}/#organization`;

const organization = {
  '@type': 'EducationalOrganization',
  '@id': organizationId,
  name: 'All India Computer Saksharta Mission',
  alternateName: 'AICSM',
  description: summary,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/images/logo-aicsm.webp`,
  foundingDate: '1999',
  founder: { '@type': 'Person', name: 'Dr. Mohan Lal Mahawar' },
  parentOrganization: { '@type': 'Organization', name: 'Rostriya Jankalyan Information Technology (RJITS)' },
  telephone: '+91-744-2392007',
  email: emails[0],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '96, II Floor, Kalawati Paliwal Market, Gumanpura',
    addressLocality: 'Kota',
    addressRegion: 'Rajasthan',
    postalCode: '324007',
    addressCountry: 'IN',
  },
  areaServed: 'India',
  sameAs: socials.filter(({ name }) => name !== 'WhatsApp').map(({ url }) => url),
};

const breadcrumb = (path, name) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name, item: siteUrl + path },
  ],
});

const faqsByPage = {
  '/about': faqs,
  '/study-centre': studyCentreFaqs,
  '/course-details': courseFaqs,
  '/insurance': insuranceFaqs,
  '/training-placement': placementFaqs,
  '/registration': registrationFaqs,
  '/examination': examFaqs,
  '/free-program': freeFaqs,
  '/why-affiliation': affiliationFaqs,
  '/certificate-government-jobs': jobFaqs,
};

const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

const courseItems = (type, path) => ({
  '@type': 'ItemList',
  itemListElement: coursesOf(type).map((course, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Course',
      name: course.name,
      url: `${siteUrl}${path}${course.syllabus ? `#${course.slug}` : ''}`,
      description: `${course.name}: ${monthsText(course.months)}${course.eligibility ? `, for ${eligibilityText(course.eligibility)} students` : ''}.`,
      provider: { '@id': organizationId },
    },
  })),
});

export function schemaFor({ path, crumb }) {
  const graph = [organization];
  if (path === '/') graph.push({ '@type': 'WebSite', name: 'AICSM', url: `${siteUrl}/`, publisher: { '@id': organizationId } });
  else graph.push(breadcrumb(path, crumb));
  if (faqsByPage[path]) graph.push(faqPage(faqsByPage[path]));
  const type = courseTypes.find((item) => item.path === path);
  if (type) graph.push(courseItems(type.id, path));
  return { '@context': 'https://schema.org', '@graph': graph };
}
