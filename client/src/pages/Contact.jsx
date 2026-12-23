import EnquiryForm from '../components/EnquiryForm.jsx';
import Icon from '../components/Icon.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import SmartLink from '../components/SmartLink.jsx';
import { address, emails, mapEmbed, mapLink, phones, studentFields } from '../data/contact.js';
import { links } from '../data/links.js';

const link = 'inline-flex items-center min-h-[36px] text-secondary hover:underline focus-ring rounded-sm';

function Info({ icon, title, children }) {
  return (
    <div className="border border-border rounded-lg p-lg flex items-start gap-md">
      <span className="shrink-0 w-12 h-12 rounded-md bg-secondary text-on-secondary flex items-center justify-center"><Icon name={icon} /></span>
      <div className="min-w-0 flex flex-col gap-xs font-body text-body-md">
        <h3 className="font-headline text-headline-sm">{title}</h3>
        {children}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        crumb="Contact"
        text="Visit our head office in Gumanpura, Kota, call us, or send your enquiry."
        photo="portal-enquiry"
        action={{ label: 'Student Enquiry', to: links.studentEnquiry }}
      />

      <Section title="All India Computer Saksharta Mission">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
          <address className="not-italic flex flex-col gap-md">
            <Info icon="location_on" title="Head Office">
              <p>{address}</p>
              <SmartLink to={mapLink} className={link}>Open in Google Maps</SmartLink>
            </Info>
            <Info icon="call" title="Phone">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-xl">
                {phones.map(({ label, number }) => <li key={number}><a href={`tel:${number}`} className={link}>{label}</a></li>)}
              </ul>
            </Info>
            <Info icon="mail" title="Email">
              <ul>
                {emails.map((email) => <li key={email}><a href={`mailto:${email}`} className={link}>{email}</a></li>)}
              </ul>
            </Info>
          </address>
          <iframe src={mapEmbed} title="AICSM head office on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full h-full min-h-[360px] rounded-lg border border-border bg-neutral" />
        </div>
      </Section>

      <Section id="student-enquiry" title="Student Enquiry" tinted>
        <p className="font-body text-body-md text-on-surface-muted -mt-md">Fill in your details and we will contact you.</p>
        <EnquiryForm
          fields={studentFields}
          endpoint="/api/student-enquiries"
          thanks="Thank you. Your enquiry has been received."
        />
      </Section>
    </>
  );
}
