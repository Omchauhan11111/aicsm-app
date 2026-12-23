import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import compression from 'compression';
import express from 'express';
import helmet from 'helmet';
import { centerRoutes } from './centers.js';
import { enquiryKinds, enquiryRoutes } from './enquiries.js';

const dist = fileURLToPath(new URL('../../client/dist', import.meta.url));

// Old addresses that now have a new page. Keeps Google results and old bookmarks working.
const redirects = {
  '/index.html': '/',
  '/index.php': '/',
  '/franchise.html': '/franchise',
  '/how-to-get-center-frenchise.htm': '/franchise',
  '/Insurance.htm': '/insurance',
  '/CustomerEnquiry.php': '/franchise#enquiry-form',
  '/aboutus.htm': '/about',
  '/aicsmIntro.htm': '/about',
  '/aicsmDirmsg.htm': '/about#director',
  '/aicsmAimGoal.htm': '/about#aim',
  '/aicsmRules.htm': '/about#rules',
  '/award-certificate.htm': '/about#awards',
  '/aicsmSantha.htm': '/about#supported-sanstha',
  '/WhyAicsm.htm': '/study-centre',
  '/studycenter.htm': '/study-centre#find',
  '/studycenter.php': '/study-centre#find',
  '/courses.htm': '/courses',
  '/AllCourse.htm': '/courses',
  '/CerifiedCourse.htm': '/certificate-courses',
  '/DiplomaCourse.htm': '/diploma-courses',
  '/PgdcaCourse.htm': '/pg-diploma-courses',
  '/AdvanceDiploma.htm': '/advance-diploma-courses',
  '/CourseDetail.htm': '/course-details',
  '/TrainingPlacement.htm': '/training-placement',
  '/Books.htm': '/publications',
  '/Examination.htm': '/examination',
  '/Career.htm': '/career',
  '/Advertisement.htm': '/free-program',
  '/content1.htm': '/why-affiliation',
  '/content2.htm': '/certificate-government-jobs',
  '/content3.htm': '/why-affiliation',
  '/content4.htm': '/career',
  '/index1.php': '/',
  '/index2.php': '/',
  '/index3.php': '/',
  '/index_nov18.php': '/',
  '/Media.htm': '/media',
  '/news_event.php': '/news-events',
  '/Download.php': '/downloads',
  '/overview.htm': '/why-affiliation',
  '/contact.htm': '/contact',
  '/stud_enquiry.php': '/contact#student-enquiry',
};

export function createApp(db) {
  const app = express();
  // Set TRUST_PROXY=1 when the app runs behind Nginx or a cloud load balancer.
  if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY));
  app.use(helmet({
    contentSecurityPolicy: { directives: { upgradeInsecureRequests: null, frameSrc: ['https://www.google.com'] } },
    strictTransportSecurity: process.env.NODE_ENV === 'production',
  }));
  app.use(compression());
  app.use(express.json({ limit: '20kb' }));

  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/franchise-enquiries', enquiryRoutes(db, enquiryKinds.franchise));
  app.use('/api/student-enquiries', enquiryRoutes(db, enquiryKinds.student));
  app.use('/api/study-centers', centerRoutes());
  app.use('/api', (_req, res) => res.status(404).json({ message: 'Not found' }));

  for (const [from, to] of Object.entries(redirects)) app.get(from, (_req, res) => res.redirect(301, to));

  if (existsSync(dist)) {
    app.use('/assets', express.static(join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
    // A replaced photo with the same file name can take up to 7 days to show for people who saw the old one.
    app.use('/images', express.static(join(dist, 'images'), { maxAge: '7d' }));
    app.use(express.static(dist, { extensions: ['html'] }));
    app.use((_req, res) => res.status(404).sendFile(join(dist, '404.html')));
  }

  app.use((error, _req, res, _next) => {
    if (error.status && error.status < 500) return res.status(error.status).json({ message: 'The request is not valid.' });
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong. Please try again, or call 0744-2392007.' });
  });
  return app;
}
