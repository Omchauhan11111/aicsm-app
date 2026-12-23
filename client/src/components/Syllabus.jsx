import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { eligibilityText, monthsText } from '../data/courseList.js';
import { courseEnquiry } from '../data/links.js';
import Icon from './Icon.jsx';
import SmartLink from './SmartLink.jsx';

export default function Syllabus({ courses }) {
  const { hash, key } = useLocation();
  const [open, setOpen] = useState(courses[0]?.slug);

  // A link such as /diploma-courses#diploma-in-yoga-0335 opens that course.
  useEffect(() => { if (hash) setOpen(hash.slice(1)); }, [hash, key]);

  return (
    <div className="border border-border rounded-lg divide-y divide-border bg-surface">
      {courses.map(({ slug, name, shortName, code, months, eligibility, syllabus }) => (
        <details key={slug} id={slug} open={open === slug} className="group scroll-mt-[72px]">
          <summary
            onClick={(event) => {
              event.preventDefault();
              setOpen(open === slug ? null : slug);
            }}
            className="px-lg py-md flex items-center justify-between gap-md cursor-pointer list-none rounded-lg hover:bg-neutral ease-colors focus-ring"
          >
            <span className="flex flex-col gap-xs">
              <h3 className="font-headline text-headline-sm">{name}{shortName && ` (${shortName})`}</h3>
              <span className="font-body text-body-sm text-on-surface-muted">
                {[code && `Code ${code}`, monthsText(months), eligibility && eligibilityText(eligibility)].filter(Boolean).join(', ')}
              </span>
            </span>
            <Icon name="expand_more" className="text-secondary group-open:rotate-180 transition-transform duration-hover" />
          </summary>
          <div className="px-lg pb-lg flex flex-col items-start gap-md">
            <div className={`w-full grid gap-x-xl gap-y-md ${syllabus.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {syllabus.map(({ title, topics }) => (
                <div key={title ?? 'topics'} className="flex flex-col gap-sm">
                  {title && <h4 className="font-label text-label-lg text-primary">{title}</h4>}
                  <ul className={`grid gap-x-xl gap-y-sm font-body text-body-md ${syllabus.length > 1 ? '' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                    {topics.map((topic) => <li key={topic} className="flex items-start gap-sm"><Icon name="check_circle" size={20} className="mt-[2px] text-tertiary" />{topic}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <SmartLink to={courseEnquiry(name)} aria-label={`Enquire about ${name}`} className="font-label text-label-md text-secondary underline underline-offset-4 hover:text-primary focus-ring rounded-sm">Enquire about this course</SmartLink>
          </div>
        </details>
      ))}
    </div>
  );
}
