import { categories, eligibilityText, monthsText, typeOf } from '../data/courseList.js';
import { courseEnquiry } from '../data/links.js';
import SmartLink from './SmartLink.jsx';

const cell = 'md:table-cell md:px-lg md:py-md font-body text-body-md';
const link = 'inline-flex items-center min-h-[44px] md:min-h-0 font-label text-label-md text-secondary hover:underline focus-ring rounded-sm';

function CourseTable({ courses }) {
  return (
    <table className="block md:table w-full md:table-fixed text-left bg-surface border border-border rounded-lg overflow-hidden">
      <thead className="hidden md:table-header-group bg-primary text-on-primary font-label text-label-md">
        <tr>
          <th scope="col" className="px-lg py-md w-[42%]">Course</th>
          <th scope="col" className="px-lg py-md">Code</th>
          <th scope="col" className="px-lg py-md">Eligibility</th>
          <th scope="col" className="px-lg py-md">Duration</th>
          <th scope="col" className="px-lg py-md w-[20%]"><span className="sr-only">Syllabus and enquiry</span></th>
        </tr>
      </thead>
      <tbody className="block md:table-row-group divide-y divide-border">
        {courses.map(({ id, name, shortName, code, months, eligibility, type, syllabus, slug }) => (
          <tr key={id} className="flex flex-wrap gap-x-lg gap-y-xs p-md md:p-0 md:table-row hover:bg-neutral ease-colors">
            <th scope="row" className={`${cell} w-full md:w-auto`}>
              <span className="font-semibold">{name}</span>
              {shortName && <span className="font-normal text-on-surface-muted"> ({shortName})</span>}
            </th>
            <td className={`${cell} tabular-nums`}><span className="md:hidden text-on-surface-muted">Code: </span>{code ?? '-'}</td>
            <td className={cell}><span className="md:hidden text-on-surface-muted">Eligibility: </span>{eligibilityText(eligibility)}</td>
            <td className={cell}><span className="md:hidden text-on-surface-muted">Duration: </span>{monthsText(months)}</td>
            <td className={`${cell} w-full md:w-auto md:text-right`}>
              {syllabus && <SmartLink to={`${typeOf(type).path}#${slug}`} aria-label={`Syllabus of ${name}`} className={`${link} mr-lg`}>Syllabus</SmartLink>}
              <SmartLink to={courseEnquiry(name)} aria-label={`Enquire about ${name}`} className={link}>Enquire</SmartLink>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Shows the courses in one table for each category.
export default function CourseGroups({ courses }) {
  return categories.map((name) => {
    const group = courses.filter((course) => course.category === name);
    return group.length > 0 && (
      <section key={name} className="flex flex-col gap-md">
        <h3 className="font-headline text-headline-sm text-primary">{name}</h3>
        <CourseTable courses={group} />
      </section>
    );
  });
}
