import Button from '../components/Button.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import Icon from '../components/Icon.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import { eligibility, enquiryFields, hardware, infrastructure, steps, team } from '../data/franchise.js';
import { links } from '../data/links.js';

const card = 'border border-border rounded-lg p-lg';
const cell = 'whitespace-nowrap px-lg py-md font-body text-body-md tabular-nums';

export default function Franchise() {
  return (
    <>
      <PageBanner
        title="How to Get Center Franchise"
        crumb="Franchise"
        text="Open an AICSM study center in your city. See the process, the space and the team you need."
        photo="slides/installation-ceremony"
        action={{ label: 'Franchise Enquiry', to: links.enquiry }}
      />

      <Section title="Affiliation Process in Three Steps">
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {steps.map((text, index) => (
            <li key={text} className={`${card} bg-neutral flex flex-col gap-md`}>
              <span className="flex items-center gap-sm">
                <span className={`w-10 h-10 rounded-md text-on-primary font-headline text-headline-sm flex items-center justify-center ${index === 2 ? 'bg-tertiary' : 'bg-secondary'}`}>{index + 1}</span>
                <span className={`font-label text-label-md uppercase ${index === 2 ? 'text-tertiary' : 'text-secondary'}`}>Step {index + 1}</span>
              </span>
              <span className="font-body text-body-md">{text}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Who Can Apply" tinted>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          {eligibility.map((text) => (
            <li key={text} className={`${card} bg-surface flex items-start gap-md font-body text-body-md`}>
              <Icon name="check_circle" className="text-tertiary" />
              {text}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Minimum Infrastructure Requirements">
        <div tabIndex={0} role="region" aria-label="Infrastructure table" className="overflow-x-auto border border-border rounded-lg focus-ring">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead className="bg-primary text-on-primary">
              <tr>
                {infrastructure.columns.map((column) => <th key={column} scope="col" className="whitespace-nowrap px-lg py-md font-label text-label-md">{column}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {infrastructure.rows.map(([location, ...values]) => (
                <tr key={location} className="hover:bg-neutral ease-colors">
                  <th scope="row" className="whitespace-nowrap px-lg py-md font-label text-label-lg text-primary">{location}</th>
                  {values.map((value, index) => <td key={infrastructure.columns[index + 1]} className={cell}>{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Hardware Needed" tinted>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-md">
          {hardware.map(({ icon, title, text }) => (
            <li key={title} className={`${card} bg-surface flex flex-col gap-sm`}>
              <span className="w-11 h-11 rounded-md bg-surface-tint text-secondary flex items-center justify-center"><Icon name={icon} /></span>
              <h3 className="font-headline text-headline-sm">{title}</h3>
              <p className="font-body text-body-sm text-on-surface-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Team Needed">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-md">
          {team.map(({ icon, title }) => (
            <li key={title} className={`${card} flex items-center gap-md`}>
              <span className="w-11 h-11 shrink-0 rounded-md bg-surface-tint text-secondary flex items-center justify-center"><Icon name={icon} /></span>
              <span className="font-headline text-headline-sm min-w-0">{title}</span>
            </li>
          ))}
        </ul>
      </Section>

      <section id="insurance" className="pb-2xl">
        <div className="container-page bg-surface-tint border border-border rounded-lg p-lg sm:p-xl lg:p-2xl flex flex-col gap-lg">
          <h2 className="heading text-primary flex items-center gap-sm"><Icon name="health_and_safety" size={32} />Personal Accident Insurance</h2>
          <p className="font-body text-body-md max-w-4xl">
            Free personal accident insurance worth Rs. 2 lakh for Authorized Center Branch Managers and Rs. 3 lakh for AICSM officers, under the Janta Personal Accident policy of The Oriental Insurance Company Limited.
          </p>
          <p className="font-body text-body-md">
            <strong>Report an accident within 15 days.</strong> The policy terms, conditions, exceptions and limitations apply.
          </p>
          <Button to={links.insurance} className="self-start">See Compensation and Claim Conditions</Button>
        </div>
      </section>

      <Section id="enquiry-form" title="Franchise Enquiry Form" tinted>
        <p className="font-body text-body-md text-on-surface-muted -mt-md">Submit your organization and premises details to apply for an AICSM Study Center.</p>
        <div role="note" className="bg-notice text-on-notice border border-border rounded-lg p-lg flex items-start gap-md font-body text-body-md">
          <Icon name="info" />
          <p><strong>Affiliation fee is non-refundable.</strong> Center renewal is due every year before 1 January.</p>
        </div>
        <EnquiryForm
          fields={enquiryFields}
          endpoint="/api/franchise-enquiries"
          thanks="Thank you. Your franchise enquiry has been received."
        />
      </Section>
    </>
  );
}
