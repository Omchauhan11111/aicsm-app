import Button from '../components/Button.jsx';
import CenterFinder from '../components/CenterFinder.jsx';
import Faqs from '../components/Faqs.jsx';
import Icon from '../components/Icon.jsx';
import IconCards from '../components/IconCards.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import { links } from '../data/links.js';
import { facilities, recognitions, studyCentreFaqs, whyAicsm } from '../data/studyCentre.js';

export default function StudyCentre() {
  return (
    <>
      <PageBanner
        title="AICSM Study Centre"
        crumb="Study Centre"
        text="See why students choose AICSM, and find an authorized center in your city."
        photo="about/classroom"
        action={{ label: 'Find Study Center', to: links.findCenter }}
      />

      <Section id="why" title="Why AICSM">
        <IconCards items={whyAicsm} columns="lg:grid-cols-3" />
        <h3 className="font-headline text-headline-sm text-primary">Recognition and partners</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-2xl border-t border-border">
          {recognitions.map(({ title, text }) => (
            <li key={title} className="py-md border-b border-border flex items-start gap-md">
              <Icon name="check_circle" className="text-tertiary" />
              <span className="flex flex-col gap-xs">
                <span className="font-label text-label-lg">{title}</span>
                <span className="font-body text-body-md text-on-surface-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="find" title="Find an Authorized Study Center" tinted>
        <CenterFinder />
      </Section>

      <Section id="facilities" title="Study Centre Facilities">
        <p className="font-body text-body-md max-w-4xl -mt-md">
          Our study centers give students a welcoming place for hands-on learning, discussion and sharing of information.
        </p>
        <IconCards items={facilities} columns="lg:grid-cols-5" />
        <div className="flex flex-wrap gap-md">
          <Button to={links.studentEnquiry}>Student Enquiry</Button>
          <Button to={links.franchise}>Open a Study Center</Button>
        </div>
      </Section>

      <Section id="faq" title="Questions about Study Centers" tinted>
        <Faqs items={studyCentreFaqs} />
      </Section>
    </>
  );
}
