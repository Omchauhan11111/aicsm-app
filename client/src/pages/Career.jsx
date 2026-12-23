import Button from '../components/Button.jsx';
import IconCards from '../components/IconCards.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import { careers, programmes } from '../data/interact.js';
import { links } from '../data/links.js';

export default function Career() {
  return (
    <>
      <PageBanner
        title="Career Opportunities"
        crumb="Career"
        text="See the work you can do after an AICSM course, and the course that fits it."
        photo="hero-computer-lab"
        action={{ label: 'View All Courses', to: links.courses }}
      />

      <Section title="What You Can Do after a Course">
        <IconCards items={careers} columns="lg:grid-cols-3 xl:grid-cols-4" />
      </Section>

      <Section title="AICSM Programmes" tinted>
        <IconCards items={programmes} columns="" />
      </Section>

      <Section title="Not Sure Which Course to Choose?">
        <p className="-mt-md max-w-[75ch] font-body text-body-md">Send us your question. Tell us your qualification and the work you want to do, and we will help you.</p>
        <Button to={links.studentEnquiry} className="self-start">Student Enquiry</Button>
      </Section>
    </>
  );
}
