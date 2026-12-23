import { footerColumns, policies } from '../data/navigation.js';
import { socials } from '../data/links.js';
import { socialPaths } from '../data/socialPaths.js';
import SmartLink from './SmartLink.jsx';

function LinkList({ items }) {
  return (
    <ul className="flex flex-col gap-sm font-body text-body-sm text-on-primary-muted">
      {items.map(({ label, to }) => (
        <li key={label}>
          <SmartLink to={to} className="hover:text-on-primary hover:underline focus-ring rounded-sm">{label}</SmartLink>
        </li>
      ))}
    </ul>
  );
}

function Column({ title, wide, children }) {
  return (
    <div className={`${wide ? 'col-span-2 sm:col-span-1' : ''} flex flex-col gap-md`}>
      <h2 className="font-headline text-headline-sm">{title}</h2>
      {children}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary pt-xl lg:pt-2xl pb-lg">
      <div className="container-page flex flex-col gap-xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-lg gap-y-xl">
          <Column title="Contact" wide>
            <address className="not-italic flex flex-col items-start gap-sm font-body text-body-sm">
              <span className="text-on-primary-muted">96, II Floor, Kalawati Paliwal Market, Gumanpura, Kota, Rajasthan</span>
              <a href="mailto:rjits@aicsm.com" className="hover:underline focus-ring rounded-sm">rjits@aicsm.com</a>
              <a href="tel:07442392007" className="hover:underline focus-ring rounded-sm">0744-2392007</a>
              <a href="tel:+919667555300" className="hover:underline focus-ring rounded-sm">96675-55300</a>
            </address>
          </Column>

          {footerColumns.map(({ title, items }) => (
            <Column key={title} title={title}><LinkList items={items} /></Column>
          ))}

          <Column title="Social & Policies" wide>
            <div className="flex flex-wrap items-center gap-sm">
              {socials.map(({ name, url }) => (
                <SmartLink key={name} to={url} aria-label={name} className="w-10 h-10 rounded-md border border-on-primary-muted flex items-center justify-center hover:bg-secondary ease-colors focus-ring">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={socialPaths[name]} /></svg>
                </SmartLink>
              ))}
            </div>
            <LinkList items={policies} />
          </Column>
        </div>

        <p className="border-t border-on-primary-muted/30 pt-md text-center font-body text-body-sm text-on-primary-muted">
          1999 © ALL INDIA COMPUTER SAKSHARTA MISSION All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
