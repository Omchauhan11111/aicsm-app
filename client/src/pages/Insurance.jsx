import Button from '../components/Button.jsx';
import Faqs from '../components/Faqs.jsx';
import Icon from '../components/Icon.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import { emails } from '../data/contact.js';
import { claimDocuments, claimSteps, compensation, covers, insuranceFaqs } from '../data/insurance.js';
import { links } from '../data/links.js';

const contact = 'inline-flex items-center gap-sm font-label text-label-lg text-secondary hover:underline focus-ring rounded-sm';

export default function Insurance() {
  return (
    <>
      <PageBanner
        title="AICSM Insurance Policies"
        crumb="Insurance"
        text="Free personal accident insurance for our center managers and officers."
        photo="slides/badge"
        action={{ label: 'Claim Procedure', to: `${links.insurance}#claim` }}
      />

      <section className="py-2xl lg:py-3xl">
        <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-xl lg:gap-3xl items-center">
          <div className="flex flex-col gap-md">
            <h2 className="heading text-primary">Free accident insurance for our center managers and officers</h2>
            <p className="font-body text-body-md max-w-[65ch]">
              All India Computer Saksharta Mission provides a free Janta Personal Accident insurance policy with The Oriental Insurance Company Limited, as a benefit to every center director.
            </p>
            <p className="font-body text-body-md text-on-surface-muted max-w-[65ch]">
              Benefits, compensation, terms, conditions, exceptions and limitations are as per the standard Janta Personal Accident Insurance Policy.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
            {covers.map(({ icon, amount, who }) => (
              <li key={amount} className="bg-primary text-on-primary rounded-lg p-xl flex flex-col gap-md">
                <Icon name={icon} size={40} className="text-on-primary-muted" />
                <span className="font-headline text-headline-md">{amount}</span>
                <span className="font-body text-body-md">{who}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="benefits" title="Table of Benefits under the Policy" tinted>
        <table className="w-full text-left border border-border rounded-lg overflow-hidden bg-surface">
          <thead className="bg-primary text-on-primary font-label text-label-md">
            <tr>
              <th scope="col" className="hidden sm:table-cell px-lg py-md w-[80px]">Sr.</th>
              <th scope="col" className="px-md sm:px-lg py-md">Event</th>
              <th scope="col" className="px-md sm:px-lg py-md sm:w-[28%]">Compensation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border font-body text-body-md">
            {compensation.map(([event, amount], index) => (
              <tr key={event}>
                <td className="hidden sm:table-cell px-lg py-md tabular-nums">{index + 1}</td>
                <th scope="row" className="px-md sm:px-lg py-md font-normal">{event}</th>
                <td className="px-md sm:px-lg py-md font-semibold text-primary">{amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="claim" title="Claim Procedure">
        <div role="note" className="bg-notice text-on-notice border border-border rounded-lg p-lg flex items-start gap-md font-body text-body-md">
          <Icon name="info" />
          <p><strong>Report the accident within 15 days.</strong> Inform the policy issuing office immediately after the accident.</p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {claimSteps.map(({ title, text }, index) => (
            <li key={title} className="border border-border rounded-lg p-lg flex flex-col gap-md">
              <span className="w-10 h-10 rounded-md bg-secondary text-on-secondary font-headline text-headline-sm flex items-center justify-center">{index + 1}</span>
              <h3 className="font-headline text-headline-sm">{title}</h3>
              <p className="font-body text-body-md">{text}</p>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-lg">
          <div className="border border-border rounded-lg p-lg sm:p-xl flex flex-col gap-md">
            <h3 className="font-headline text-headline-sm text-primary">Documents needed for a claim</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-xl gap-y-md font-body text-body-md">
              {claimDocuments.map((item) => <li key={item} className="flex items-start gap-sm"><Icon name="check_circle" className="text-tertiary" />{item}</li>)}
            </ul>
          </div>
          <div className="bg-surface-tint border border-border rounded-lg p-lg sm:p-xl flex flex-col items-start gap-md">
            <h3 className="font-headline text-headline-sm text-primary">Need help with a claim?</h3>
            <p className="font-body text-body-md">Contact the AICSM head office. Ask for your policy number and its last date.</p>
            <a href="tel:07442392007" className={contact}><Icon name="call" size={20} />0744-2392007</a>
            <a href={`mailto:${emails[0]}`} className={contact}><Icon name="mail" size={20} />{emails[0]}</a>
            <Button to={links.contact}>Contact Us</Button>
          </div>
        </div>
      </Section>

      <Section id="faq" title="Questions about Insurance" tinted>
        <div className="bg-surface rounded-lg max-w-5xl"><Faqs items={insuranceFaqs} /></div>
      </Section>
    </>
  );
}
