import { Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import { courseTypes } from './data/courseList.js';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import CourseDetails from './pages/CourseDetails.jsx';
import Courses from './pages/Courses.jsx';
import CourseType from './pages/CourseType.jsx';
import Franchise from './pages/Franchise.jsx';
import Home from './pages/Home.jsx';
import Insurance from './pages/Insurance.jsx';
import NotFound from './pages/NotFound.jsx';
import StudyCentre from './pages/StudyCentre.jsx';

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
        <Route path="contact" element={<Contact />} />
        <Route path="franchise" element={<Franchise />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
