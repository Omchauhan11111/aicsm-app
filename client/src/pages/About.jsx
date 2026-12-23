import { useState } from 'react';
import DocumentDialog from '../components/DocumentDialog.jsx';
import Faqs from '../components/Faqs.jsx';
import Icon from '../components/Icon.jsx';
import IconCards from '../components/IconCards.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import SmartLink from '../components/SmartLink.jsx';
import {
  aims, awards, directorMessage, facts, faqs, freeEducation, introduction, registrations, rules, sanstha, summary,
} from '../data/about.js';
import { links } from '../data/links.js';

const shortcuts = [
  { label: 'Introduction', to: links.introduction },
  { label: "Director's Message", to: links.director },
  { label: 'Rules', to: links.rules },
  { label: 'Aim & Goal', to: links.aim },
  { label: 'Awards & Certificates', to: links.awards },
  { label: 'Supported Sanstha', to: links.sanstha },
  { label: 'Questions', to: links.aboutFaq },
];

function Awards() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
        {awards.map((item) => (
          <li key={item.image}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected({ title: item.title, documents: [item] })}
              className="group w-full h-full text-left bg-surface border border-border rounded-lg overflow-hidden flex flex-col hover:shadow-card transition-shadow duration-hover focus-ring"
            >
              <span className="w-full h-[220px] p-md bg-surface-tint flex items-center justify-center">
                <img src={item.image} alt={item.alt} loading="lazy" className="max-w-full max-h-full object-contain" />
              </span>
              <span className="p-md flex flex-col gap-xs">
                <span className="font-headline text-headline-sm group-hover:text-secondary">{item.title}</span>
                {item.caption && <span className="font-body text-body-sm text-on-surface-muted break-words">{item.caption}</span>}
                <span className="font-label text-label-md text-secondary group-hover:underline">View</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <DocumentDialog selected={selected} onClose={() => setSelected(null)} />
    </>
  );
}

export default function About() {
  return (
    <>
      <PageBanner
        title="About All India Computer Saksharta Mission (AICSM)"
        crumb="About Us"
        text="Computer, vocational and technical education at a nominal fee, across India since 1999."
        photo="about/students"
        action={{ label: 'View Courses', to: links.courses }}
      />

      <nav aria-label="On this page" className="border-b border-border">
        <ul className="container-page flex gap-xs overflow-x-auto no-scrollbar py-sm">
          {shortcuts.map(({ label, to }) => (
            <li key={label}>
              <SmartLink to={to} className="inline-flex items-center min-h-[44px] px-md rounded-md font-label text-label-md text-secondary whitespace-nowrap hover:bg-surface-tint ease-colors focus-ring">{label}</SmartLink>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="introduction" title="AICSM Introduction">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-xl items-start">
          <div className="flex flex-col gap-md font-body text-body-md">
            <p className="font-label text-body-lg font-semibold text-primary">{summary}</p>
            {introduction.map((text) => <p key={text}>{text}</p>)}
          </div>
          <div className="flex flex-col gap-lg">
            <img src="/images/about/classroom.webp" alt="Teacher and students in an AICSM classroom" width="1013" height="453" className="w-full h-auto rounded-lg border border-border" />
            <dl className="border border-border rounded-lg divide-y divide-border">
              {registrations.map(({ label, value }) => (
                <div key={label} className="px-lg py-md grid sm:grid-cols-[2fr_3fr] gap-x-md">
                  <dt className="font-label text-label-md text-on-surface-muted">{label}</dt>
                  <dd className="min-w-0 font-body text-body-md break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-md">
          {facts.map(({ value, label }) => (
            <div key={label} className="bg-primary text-on-primary rounded-lg p-md sm:p-lg flex flex-col-reverse items-center text-center gap-xs">
              <dt className="font-body text-body-sm text-on-primary-muted">{label}</dt>
              <dd className="font-headline text-headline-md whitespace-nowrap">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="director" title="Director's Message" tinted>
        <div className="flex flex-col md:flex-row gap-xl items-start">
          <figure className="shrink-0 w-full max-w-[300px] bg-surface border border-border rounded-lg p-md flex flex-col gap-sm text-center">
            <img src="/images/about/director.webp" alt="Dr. M. Lal" width="502" height="627" loading="lazy" className="w-full h-auto rounded-md" />
            <figcaption>
              <span className="block font-headline text-headline-sm text-secondary">Dr. M. Lal</span>
              <span className="font-body text-body-sm text-on-surface-muted">Director, AICSM</span>
            </figcaption>
          </figure>
          <div className="flex flex-col gap-md font-body text-body-md">
            {directorMessage.map((text) => <p key={text}>{text}</p>)}
            <p>With best regards,<br /><strong>Dr. M. Lal</strong></p>
          </div>
        </div>
      </Section>

      <Section id="rules" title="AICSM Rules & Regulations">
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {rules.map((rule, index) => (
            <li key={rule} className="bg-neutral border border-border rounded-lg p-lg flex items-start gap-md font-body text-body-md">
              <span className="shrink-0 w-10 h-10 rounded-md bg-secondary text-on-secondary font-headline text-headline-sm flex items-center justify-center">{index + 1}</span>
              {rule}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="aim" title="AICSM Aim & Goal" tinted>
        <IconCards items={aims} columns="lg:grid-cols-4" />
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] border border-border rounded-lg overflow-hidden bg-surface-tint">
          <img src="/images/about/students.webp" alt="Students in an AICSM class" width="837" height="450" loading="lazy" className="w-full h-full max-h-[320px] object-cover" />
          <div className="p-lg sm:p-xl flex flex-col justify-center gap-sm">
            <h3 className="font-headline text-headline-sm text-primary">Free computer education</h3>
            <p className="font-body text-body-md">{freeEducation}</p>
          </div>
        </div>
      </Section>

      <Section id="awards" title="AICSM Awards & Certificates">
        <Awards />
      </Section>

      <Section id="supported-sanstha" title="AICSM Supported Sanstha" tinted>
        <p className="font-body text-body-md max-w-4xl -mt-md">AICSM works with these organizations (sanstha) and schemes.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          {sanstha.map(({ title, items }) => (
            <div key={title} className="bg-surface border border-border rounded-lg p-lg flex flex-col gap-md">
              <h3 className="font-headline text-headline-sm text-primary">{title}</h3>
              <ul className="flex flex-col gap-md">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-sm font-body text-body-md"><Icon name="check_circle" className="text-tertiary" />{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="faq" title="Frequently Asked Questions about AICSM">
        <Faqs items={faqs} />
      </Section>
    </>
  );
}
