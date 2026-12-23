import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import { books } from '../data/interact.js';
import { links } from '../data/links.js';

export default function Publications() {
  return (
    <>
      <PageBanner
        title="AICSM Publications"
        crumb="Publication"
        text="Books and study material of All India Computer Saksharta Mission."
        photo="about/classroom"
        action={{ label: 'View Courses', to: links.courses }}
      />

      <Section title="AICSM Books">
        <p className="-mt-md max-w-[75ch] font-body text-body-md">
          Printed study material is provided for enrolled students in Hindi, English and regional languages such as Gujarati and Bangla.
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-md lg:gap-lg">
          {books.map(({ image, title, edition }) => (
            <li key={image} className="border border-border rounded-lg overflow-hidden flex flex-col">
              <span className="bg-surface-tint p-md lg:p-lg flex justify-center">
                <img src={image} alt={`Cover of the AICSM book ${title}`} width="360" height="424" loading="lazy" className="w-full max-w-[190px] h-auto shadow-card" />
              </span>
              <span className="p-sm sm:p-md flex flex-col gap-xs">
                <h3 className="font-headline text-headline-sm">{title}</h3>
                {edition && <span className="font-body text-body-sm text-on-surface-muted">{edition}</span>}
              </span>
            </li>
          ))}
        </ul>
        <p className="font-body text-body-md text-on-surface-muted">To get a book, ask your AICSM study center or call the head office on 0744-2392007.</p>
      </Section>
    </>
  );
}
