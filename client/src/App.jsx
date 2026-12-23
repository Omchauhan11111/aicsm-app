import { Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import { courseTypes } from './data/courseList.js';
import About from './pages/About.jsx';
import Career from './pages/Career.jsx';
import Contact from './pages/Contact.jsx';
import CourseDetails from './pages/CourseDetails.jsx';
import Courses from './pages/Courses.jsx';
import CourseType from './pages/CourseType.jsx';
import Downloads from './pages/Downloads.jsx';
import Examination from './pages/Examination.jsx';
import Franchise from './pages/Franchise.jsx';
import FreeProgram from './pages/FreeProgram.jsx';
import GovernmentJobs from './pages/GovernmentJobs.jsx';
import Home from './pages/Home.jsx';
import Insurance from './pages/Insurance.jsx';
import Media from './pages/Media.jsx';
import News from './pages/News.jsx';
import NotFound from './pages/NotFound.jsx';
import Placement from './pages/Placement.jsx';
import Publications from './pages/Publications.jsx';
import Registration from './pages/Registration.jsx';
import StudyCentre from './pages/StudyCentre.jsx';
import WhyAffiliation from './pages/WhyAffiliation.jsx';

// To add a page: create it in src/pages, add a Route here, and add its title in src/data/pages.js.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="study-centre" element={<StudyCentre />} />
        <Route path="courses" element={<Courses />} />
        {courseTypes.map(({ id, path }) => <Route key={id} path={path} element={<CourseType key={id} id={id} />} />)}
        <Route path="course-details" element={<CourseDetails />} />
        <Route path="insurance" element={<Insurance />} />
        <Route path="training-placement" element={<Placement />} />
        <Route path="publications" element={<Publications />} />
        <Route path="registration" element={<Registration />} />
        <Route path="examination" element={<Examination />} />
        <Route path="career" element={<Career />} />
        <Route path="free-program" element={<FreeProgram />} />
        <Route path="why-affiliation" element={<WhyAffiliation />} />
        <Route path="certificate-government-jobs" element={<GovernmentJobs />} />
        <Route path="media" element={<Media />} />
        <Route path="news-events" element={<News />} />
        <Route path="downloads" element={<Downloads />} />
        <Route path="contact" element={<Contact />} />
        <Route path="franchise" element={<Franchise />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
