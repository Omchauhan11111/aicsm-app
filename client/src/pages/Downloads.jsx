import Icon from '../components/Icon.jsx';
import IconCards from '../components/IconCards.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import { links } from '../data/links.js';
import { downloads, onlineForms } from '../data/media.js';

export default function Downloads() {
  return (
    <>
      <PageBanner
        title="Downloads"
        crumb="Downloads"
        text="Course list, franchise requirements and online forms of AICSM."
        photo="portal-verification"
        action={{ label: 'View All Courses', to: links.courses }}
      />

      <Section title="PDF Files">
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          {downloads.map(({ icon, title, text, file }) => (
            <li key={file} className="border border-border rounded-lg p-lg flex flex-wrap sm:flex-nowrap items-center gap-md">
              <span className="shrink-0 w-12 h-12 rounded-md bg-surface-tint text-secondary flex items-center justify-center"><Icon name={icon} /></span>
              <span className="flex-1 min-w-[200px] flex flex-col gap-xs">
                <h3 className="font-headline text-headline-sm">{title}</h3>
                <span className="font-body text-body-md text-on-surface-muted">{text}</span>
              </span>
              <a href={file} download aria-label={`Download ${title} PDF`} className="shrink-0 inline-flex items-center justify-center min-h-[48px] px-lg rounded-md bg-tertiary text-on-tertiary font-label text-label-lg hover:bg-tertiary-hover ease-colors focus-ring focus-visible:ring-offset-2">Download PDF</a>
            </li>
          ))}
        </ul>
        <p className="font-body text-body-md text-on-surface-muted">Courses and rules can change. Confirm the details with the head office on 0744-2392007 before you pay any fee.</p>
      </Section>

      <Section title="Forms and Certificates" tinted>
        <IconCards items={onlineForms} columns="lg:grid-cols-4" />
      </Section>
    </>
  );
}
