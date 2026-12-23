import Button from '../components/Button.jsx';
import CourseGroups from '../components/CourseGroups.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import SmartLink from '../components/SmartLink.jsx';
import Syllabus from '../components/Syllabus.jsx';
import { courseTypes, coursesOf, durationOf, typeOf } from '../data/courseList.js';
import { links } from '../data/links.js';

// One page for each course type: Certificate, Diploma, PG Diploma and Advance Diploma.
export default function CourseType({ id }) {
  const { title, intro, eligibility, path, photo } = typeOf(id);
  const courses = coursesOf(id);
  const withSyllabus = courses.filter((course) => course.syllabus);
  const facts = [
    { label: 'Courses', value: courses.length },
    { label: 'Eligibility', value: eligibility },
    { label: 'Duration', value: durationOf(courses) },
  ];

  return (
    <>
      <PageBanner
        title={`AICSM ${title}`}
        crumb={title}
        text={`${courses.length} courses with code, eligibility, duration and syllabus.`}
        photo={photo}
        action={{ label: 'See the Syllabus', to: `${path}#syllabus` }}
      />

      <nav aria-label="Course types" className="border-b border-border">
        <ul className="container-page flex gap-xs overflow-x-auto no-scrollbar py-sm">
          {[...courseTypes, { path: links.courseDetails, label: 'Courses Detail' }, { path: links.courses, label: 'All Courses' }].map((item) => (
            <li key={item.path}>
              <SmartLink
                to={item.path}
                aria-current={item.path === path ? 'page' : undefined}
                className={`inline-flex items-center min-h-[44px] px-md rounded-md font-label text-label-md whitespace-nowrap ease-colors focus-ring ${item.path === path ? 'bg-primary text-on-primary' : 'text-secondary hover:bg-surface-tint'}`}
              >
                {item.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>

      <section className="py-2xl">
        <div className="container-page grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-xl items-center">
          <div className="flex flex-col items-start gap-lg">
            <p className="font-body text-body-md max-w-[70ch]">{intro}</p>
            <div className="flex flex-wrap gap-md">
              <Button to={links.studentEnquiry}>Student Enquiry</Button>
              <Button to={links.findCenter}>Find Study Center</Button>
            </div>
          </div>
          <dl className="border border-border rounded-lg divide-y divide-border">
            {facts.map(({ label, value }) => (
              <div key={label} className="px-lg py-md flex justify-between gap-md">
                <dt className="font-body text-body-md text-on-surface-muted">{label}</dt>
                <dd className="text-right font-label text-label-lg text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section id="courses" title={`List of ${title}`} tinted>
        <CourseGroups courses={courses} />
        <p className="font-body text-body-md text-on-surface-muted">For fees and admission details, please contact us or your nearest AICSM study center.</p>
      </Section>

      <Section id="syllabus" title={`Syllabus of ${title}`}>
        <Syllabus courses={withSyllabus} />
        <p className="font-body text-body-md text-on-surface-muted">
          {withSyllabus.length < courses.length && 'For the syllabus of the other courses, please send a student enquiry. '}
          The syllabus can change, so ask your study center for the latest one before you join.
        </p>
      </Section>
    </>
  );
}
