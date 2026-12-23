import Button from '../components/Button.jsx';
import Faqs from '../components/Faqs.jsx';
import IntroPanel from '../components/IntroPanel.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import Steps from '../components/Steps.jsx';
import { jobFaqs, jobSteps } from '../data/interact.js';
import { links } from '../data/links.js';

export default function GovernmentJobs() {
  return (
    <>
      <PageBanner
        title="AICSM Certificate for Government Jobs"
        crumb="Certificate for Government Jobs"
        text="Check these points before you use your certificate for a government job."
        photo="portal-verification"
        action={{ label: 'Verify a Certificate', to: links.verification }}
      />

      <IntroPanel title="Is the AICSM Certificate Valid for Government Jobs?" photo="hero-classroom" alt="Students in a computer class">
        <p className="font-semibold text-primary">Each department decides which computer certificates it accepts. Read the job notification, and ask the department before you apply.</p>
        <p>AICSM certificates and marksheets can be verified online with the registration number.</p>
        <Button to={links.awards} className="mt-sm">See Awards & Certificates</Button>
      </IntroPanel>

      <Section title="Check before You Apply" tinted>
        <Steps items={jobSteps} columns="xl:grid-cols-4" />
      </Section>

      <Section id="faq" title="Questions about Government Jobs">
        <Faqs items={jobFaqs} />
      </Section>
    </>
  );
}
