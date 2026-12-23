import Button from '../components/Button.jsx';
import Faqs from '../components/Faqs.jsx';
import IconCards from '../components/IconCards.jsx';
import IntroPanel from '../components/IntroPanel.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import { facts } from '../data/about.js';
import { placementCell, placementFaqs } from '../data/interact.js';
import { links } from '../data/links.js';

const placed = facts.find(({ label }) => label === 'Students Placed');

export default function Placement() {
  return (
    <>
      <PageBanner
        title="Training & Placement"
        crumb="Training & Placement"
        text="AICSM placement coordinators help students to find employment after their course."
        photo="hero-computer-lab"
        action={{ label: 'See Career Options', to: links.career }}
      />

      <IntroPanel title="AICSM Placement Cell" photo="about/students" alt="Students in an AICSM class">
        <p>The AICSM placement cell coordinates the placement activities of the students. The faculty and the students work together in it.</p>
        <p><span className="block font-headline text-headline-md text-primary">{placed.value}</span>{placed.label}</p>
        <Button to={links.contact} className="mt-sm">Contact Us</Button>
      </IntroPanel>

      <Section title="How the Placement Cell Works" tinted>
        <IconCards items={placementCell} columns="lg:grid-cols-3" />
      </Section>

      <Section id="faq" title="Questions about Placement">
        <Faqs items={placementFaqs} />
      </Section>
    </>
  );
}
