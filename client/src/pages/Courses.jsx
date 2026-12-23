import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import Button from '../components/Button.jsx';
import CourseGroups from '../components/CourseGroups.jsx';
import Icon from '../components/Icon.jsx';
import PageBanner from '../components/PageBanner.jsx';
import { categories, courseList, courseTypes } from '../data/courseList.js';
import { links } from '../data/links.js';

const noFilters = { q: '', type: '', category: '' };

export default function Courses() {
  const { search: address, key } = useLocation();
  const [filters, setFilters] = useState(noFilters);
  const { q, type, category } = filters;
  const change = (name, value) => setFilters((current) => ({ ...current, [name]: value }));

  // Menu links such as /courses?type=diploma set the filters. This runs after the page has loaded,
  // because the ready HTML of this page always holds the full list.
  useEffect(() => {
    setFilters({ ...noFilters, ...Object.fromEntries(new URLSearchParams(address)) });
  }, [address, key]);

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = courseList.filter((course) => {
    const text = `${course.name} ${course.shortName ?? ''} ${course.code ?? ''} ${course.category}`.toLowerCase();
    return (!type || course.type === type) && (!category || course.category === category) && words.every((word) => text.includes(word));
  });
  const filtered = Boolean(q || type || category);

  return (
    <>
      <PageBanner
        title="AICSM Courses"
        crumb="Courses"
        text={`${courseList.length} certificate, diploma, PG diploma and advance diploma courses. Search by name, code or category.`}
        photo="portal-verification"
      />

      <section aria-label="Find a course" className="bg-neutral border-b border-border py-lg">
        <div className="container-page flex flex-col gap-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs font-label text-label-md">
              Search by course name or code
              <span className="relative">
                <Icon name="search" className="absolute left-md top-1/2 -translate-y-1/2 text-on-surface-muted pointer-events-none" />
                <input type="search" value={q} onChange={(event) => change('q', event.target.value)} placeholder="For example Tally, DCA or 0107" className="field !pl-2xl" />
              </span>
            </label>
            <label className="flex flex-col gap-xs font-label text-label-md">
              Category
              <select value={category} onChange={(event) => change('category', event.target.value)} className="field">
                <option value="">All categories</option>
                {categories.map((name) => <option key={name}>{name}</option>)}
              </select>
            </label>
          </div>
          <div role="group" aria-label="Course type" className="flex flex-wrap gap-xs">
            {[{ id: '', label: 'All' }, ...courseTypes].map(({ id, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={type === id}
                onClick={() => change('type', id)}
                className={`min-h-[44px] px-md rounded-md border font-label text-label-md ease-colors focus-ring ${type === id ? 'bg-primary border-primary text-on-primary' : 'bg-surface border-border hover:bg-surface-tint'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page py-xl flex flex-col gap-xl">
        <div className="flex flex-wrap items-center justify-between gap-sm">
          <p role="status" className="font-label text-label-lg">{found.length} {found.length === 1 ? 'course' : 'courses'}</p>
          {filtered && <button type="button" onClick={() => setFilters(noFilters)} className="min-h-[44px] font-label text-label-md text-secondary hover:underline focus-ring rounded-sm">Clear filters</button>}
        </div>

        <h2 className="sr-only">Course list</h2>
        <CourseGroups courses={found} />

        {found.length === 0 && (
          <div className="border border-border rounded-lg p-xl flex flex-col items-center text-center gap-md">
            <p className="font-body text-body-md">No course matches your search. Send us your question and we will help you.</p>
            <Button to={links.studentEnquiry}>Student Enquiry</Button>
          </div>
        )}

        <p className="font-body text-body-md text-on-surface-muted">For fees and admission details, please contact us or your nearest AICSM study center.</p>
      </div>
    </>
  );
}
