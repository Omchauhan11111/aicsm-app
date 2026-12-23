import Button from '../components/Button.jsx';
import Faqs from '../components/Faqs.jsx';
import Icon from '../components/Icon.jsx';
import IconCards from '../components/IconCards.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import { steps } from '../data/franchise.js';
import { affiliationBenefits, affiliationFaqs } from '../data/interact.js';
import { links } from '../data/links.js';

export default function WhyAffiliation() {
  return (
    <>
      <PageBanner
        title="Why Choose AICSM Affiliation"
        crumb="Why AICSM Affiliation"
        text="What a training center gets when it joins All India Computer Saksharta Mission."
        photo="slides/garland"
        action={{ label: 'Franchise Enquiry', to: links.enquiry }}
      />

      <Section title="Benefits for Your Training Center">
        <IconCards items={affiliationBenefits} columns="lg:grid-cols-3" />
      </Section>

      <Section title="How to Get Affiliation" tinted>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {steps.map((text, index) => (
            <li key={text} className="bg-surface border border-border rounded-lg p-lg flex items-center gap-md font-body text-body-md">
              <span className="shrink-0 w-10 h-10 rounded-md bg-secondary text-on-secondary font-headline text-headline-sm flex items-center justify-center">{index + 1}</span>
              {text}
            </li>
          ))}
        </ol>
        <div role="note" className="bg-notice text-on-notice border border-border rounded-lg p-lg flex items-start gap-md font-body text-body-md">
          <Icon name="info" />
          <p><strong>Affiliation fee is non-refundable.</strong> Center renewal is due every year before 1 January.</p>
        </div>
        <div className="flex flex-wrap gap-md">
          <Button to={links.enquiry}>Franchise Enquiry</Button>
          <Button to={links.franchise}>See Space and Team Needed</Button>
        </div>
      </Section>

      <Section id="faq" title="Questions about Affiliation">
        <Faqs items={affiliationFaqs} />
      </Section>
    </>
  );
}
