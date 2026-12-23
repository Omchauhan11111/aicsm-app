import Faqs from '../components/Faqs.jsx';
import Icon from '../components/Icon.jsx';
import IntroPanel from '../components/IntroPanel.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import Steps from '../components/Steps.jsx';
import { freeEducation } from '../data/about.js';
import { freeFaqs, freeFor, freeSteps } from '../data/interact.js';
import { links } from '../data/links.js';

export default function FreeProgram() {
  return (
    <>
      <PageBanner
        title="AICSM Free Program"
        crumb="Free Program"
        text="Free computer education, without any course fee."
        photo="about/students"
        action={{ label: 'Student Enquiry', to: links.studentEnquiry }}
      />

      <IntroPanel title="Free Computer Education" photo="about/classroom" alt="Students in an AICSM classroom">
        <p>{freeEducation}</p>
        <h3 className="mt-sm font-headline text-headline-sm text-primary">Who can join</h3>
        <ul className="w-full grid grid-cols-1 sm:grid-cols-2 gap-sm">
          {freeFor.map((item) => <li key={item} className="flex items-start gap-sm"><Icon name="check_circle" className="text-tertiary" />{item}</li>)}
        </ul>
      </IntroPanel>

      <Section title="How to Join" tinted>
        <Steps items={freeSteps} columns="lg:grid-cols-3" />
      </Section>

      <Section id="faq" title="Questions about the Free Program">
        <Faqs items={freeFaqs} />
      </Section>
    </>
  );
}
