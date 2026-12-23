import Button from '../components/Button.jsx';
import Faqs from '../components/Faqs.jsx';
import IconCards from '../components/IconCards.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import SmartLink from '../components/SmartLink.jsx';
import { courseFaqs, courseTypes, coursesOf, durationOf } from '../data/courseList.js';
import { links } from '../data/links.js';

const cell = 'px-lg py-md font-body text-body-md';

const kinds = [
  { icon: 'computer', title: 'Certificate course', text: 'For beginners, at a nominal fee. The aim is to give basic knowledge of computers.' },
  { icon: 'school', title: 'Diploma course', text: 'Diploma and advance diploma courses. They cover the basics of computers and programming languages.' },
  { icon: 'work', title: 'Professional course', text: 'Training that focuses on programming, with the basics of computers and computer languages.' },
];

const steps = [
  { text: 'Choose a course and check its eligibility and duration.', label: 'See all courses', to: links.courses },
  { text: 'Find an AICSM study center near you.', label: 'Find a study center', to: links.findCenter },
  { text: 'Send your enquiry to get the fee and admission details.', label: 'Send a student enquiry', to: links.studentEnquiry },
];

export default function CourseDetails() {
  return (
    <>
      <PageBanner
        title="AICSM Course Details"
        crumb="Courses Detail"
        text="Compare our programs, check who can join, and see how to take admission."
        photo="hero-classroom"
        action={{ label: 'View All Courses', to: links.courses }}
      />

      <Section title="Compare Our Programs">
        <div tabIndex={0} role="region" aria-label="Programs table" className="overflow-x-auto border border-border rounded-lg focus-ring">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead className="bg-primary text-on-primary font-label text-label-md">
              <tr>{['Program', 'Courses', 'Eligibility', 'Duration'].map((title) => <th key={title} scope="col" className="px-lg py-md">{title}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-border">
              {courseTypes.map(({ id, title, path, eligibility }) => {
                const courses = coursesOf(id);
                return (
                  <tr key={id} className="hover:bg-neutral ease-colors">
                    <th scope="row" className="px-lg py-md"><SmartLink to={path} className="font-label text-label-lg text-secondary hover:underline focus-ring rounded-sm">{title}</SmartLink></th>
                    <td className={`${cell} tabular-nums`}>{courses.length}</td>
                    <td className={cell}>{eligibility}</td>
                    <td className={cell}>{durationOf(courses)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Types of Courses" tinted>
        <IconCards items={kinds} columns="lg:grid-cols-3" />
      </Section>

      <Section title="How to Join a Course">
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {steps.map(({ text, label, to }, index) => (
            <li key={to} className="border border-border rounded-lg p-lg flex items-start gap-md">
              <span className="shrink-0 w-10 h-10 rounded-md bg-secondary text-on-secondary font-headline text-headline-sm flex items-center justify-center">{index + 1}</span>
              <span className="flex flex-col items-start gap-sm font-body text-body-md">
                {text}
                <SmartLink to={to} className="font-label text-label-md text-secondary underline underline-offset-4 hover:text-primary focus-ring rounded-sm">{label}</SmartLink>
              </span>
            </li>
          ))}
        </ol>
        <Button to={links.courses} className="self-start">View All Courses</Button>
      </Section>

      <Section id="faq" title="Questions about AICSM Courses" tinted>
        <div className="bg-surface rounded-lg max-w-5xl"><Faqs items={courseFaqs} /></div>
      </Section>
    </>
  );
}
