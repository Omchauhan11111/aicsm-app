import Button from '../components/Button.jsx';
import Faqs from '../components/Faqs.jsx';
import Icon from '../components/Icon.jsx';
import IntroPanel from '../components/IntroPanel.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import Steps from '../components/Steps.jsx';
import { registrationFaqs, registrationSteps } from '../data/interact.js';
import { links } from '../data/links.js';

export default function Registration() {
  return (
    <>
      <PageBanner
        title="Student Registration"
        crumb="Registration"
        text="See how AICSM students are registered, and check your registration online."
        photo="portal-verification"
        action={{ label: 'Check Registration', to: links.verification }}
      />

      <Section title="How Registration Works">
        <Steps items={registrationSteps} columns="lg:grid-cols-3" />
      </Section>

      <div className="bg-neutral border-y border-border">
        <IntroPanel title="Check Your Registration" photo="portal-enquiry" alt="Students working on a computer">
          <p>Select your student type, Paid Course or Unpaid Course. Then enter any one of these numbers:</p>
          <ul className="flex flex-col gap-sm">
            {['Form number', 'Enrollment number', 'Registration number'].map((item) => (
              <li key={item} className="flex items-center gap-sm"><Icon name="check_circle" className="text-tertiary" />{item}</li>
            ))}
          </ul>
          <div className="mt-sm flex flex-wrap gap-md">
            <Button to={links.verification}>Check Registration</Button>
            <Button to={links.studentEnquiry}>Student Enquiry</Button>
          </div>
        </IntroPanel>
      </div>

      <Section id="faq" title="Questions about Registration">
        <Faqs items={registrationFaqs} />
      </Section>
    </>
  );
}
