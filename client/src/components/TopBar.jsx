import { links } from '../data/links.js';
import { topLinks } from '../data/navigation.js';
import Icon from './Icon.jsx';
import Logos from './Logos.jsx';
import SmartLink from './SmartLink.jsx';

const button = 'px-sm py-xs rounded-sm text-on-primary font-label text-label-md ease-colors focus-ring';

// On phones the logos are in the header and the login links are in the menu.
export default function TopBar() {
  return (
    <>
      <div className="bg-surface-tint border-b border-border lg:py-xs">
        <div className="container-page flex items-center justify-between gap-sm py-xs">
          <a href="tel:07442392007" className="inline-flex items-center gap-xs min-h-[36px] lg:min-h-0 font-label text-label-md hover:text-secondary focus-ring rounded-sm">
            <Icon name="call" size={18} className="text-primary" />
            <span className="hidden sm:inline">Help Line : </span>0744-2392007
          </a>
          <SmartLink to={links.enquiry} className={`${button} lg:hidden min-h-[36px] inline-flex items-center bg-secondary hover:bg-primary`}>Franchise Enquiry</SmartLink>
          <div className="hidden lg:flex items-center gap-xs">
            {topLinks.map(({ label, to, style }) => (
              <SmartLink key={label} to={to} className={`${button} ${style}`}>{label}</SmartLink>
            ))}
          </div>
        </div>
      </div>

      <div className="hidden lg:block bg-surface border-b border-border py-md">
        <div className="container-page flex items-center justify-between gap-lg"><Logos /></div>
      </div>
    </>
  );
}
