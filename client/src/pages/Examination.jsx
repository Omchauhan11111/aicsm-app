import Faqs from '../components/Faqs.jsx';
import Icon from '../components/Icon.jsx';
import IconCards from '../components/IconCards.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import Steps from '../components/Steps.jsx';
import { examFaqs, examRules, examSteps } from '../data/interact.js';
import { links } from '../data/links.js';

export default function Examination() {
  return (
    <>
      <PageBanner
        title="AICSM Examination"
        crumb="Examination"
        text="See when exams are held, who can appear, and how to fill in the exam form."
        photo="about/classroom"
        action={{ label: 'Student Login', to: links.studentLogin }}
      />

      <Section title="Examination Rules">
        <IconCards items={examRules} columns="lg:grid-cols-3" />
      </Section>

      <Section id="form" title="How the Examination Form Works" tinted>
        <div role="note" className="bg-notice text-on-notice border border-border rounded-lg p-lg flex items-start gap-md font-body text-body-md">
          <Icon name="info" />
          <p><strong>Fill in the form one month before the examination.</strong> The form is available at your study center.</p>
        </div>
        <Steps items={examSteps} columns="lg:grid-cols-3 xl:grid-cols-5" />
      </Section>

      <Section id="faq" title="Questions about Examinations">
        <Faqs items={examFaqs} />
      </Section>
    </>
  );
}
