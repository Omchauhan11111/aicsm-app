import { links } from '../data/links.js';
import { socialPaths } from '../data/socialPaths.js';
import SmartLink from './SmartLink.jsx';

const tab = 'text-on-primary px-xs py-sm rounded-l-md shadow-card font-label text-label-md [writing-mode:vertical-rl] ease-colors focus-ring';

export default function FloatingButtons() {
  return (
    <>
      <div className="hidden lg:flex fixed right-0 bottom-[92px] z-30 flex-col gap-xs items-end">
        <SmartLink to={links.studentLogin} className={`${tab} bg-primary hover:bg-secondary border border-r-0 border-border`}>Exam Section</SmartLink>
        <SmartLink to={links.enquiry} className={`${tab} bg-secondary hover:bg-primary border border-r-0 border-border`}>Coordinator Enquiry</SmartLink>
      </div>
      <SmartLink
        to={links.whatsapp}
        aria-label="Chat with AICSM on WhatsApp"
        className="fixed bottom-lg right-lg z-30 w-14 h-14 rounded-full bg-tertiary text-on-tertiary hover:bg-tertiary-hover shadow-card flex items-center justify-center ease-colors focus-ring focus-visible:ring-offset-2"
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={socialPaths.WhatsApp} /></svg>
      </SmartLink>
    </>
  );
}
