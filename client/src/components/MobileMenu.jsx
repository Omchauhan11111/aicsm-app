import { useEffect, useRef } from 'react';
import { menu, topLinks } from '../data/navigation.js';
import { links } from '../data/links.js';
import Button from './Button.jsx';
import Icon from './Icon.jsx';
import SmartLink from './SmartLink.jsx';

// The native dialog keeps focus inside the menu and closes with the Escape key.
export default function MobileMenu({ open, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) dialog.current.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <dialog ref={dialog} onClose={onClose} aria-label="Menu" className="w-full h-full max-w-none max-h-none m-0 px-[4%] py-sm bg-surface text-on-surface overflow-y-auto">
      <div className="flex items-center justify-between border-b border-border pb-sm">
        <img src="/images/logo-aicsm.webp" alt="AICSM" width="462" height="156" className="h-12 w-auto" />
        <button type="button" aria-label="Close menu" onClick={onClose} className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-border focus-ring">
          <Icon name="close" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-sm pt-md">
        {topLinks.map(({ label, to, style }) => (
          <SmartLink key={label} to={to} onClick={onClose} className={`min-h-[44px] flex items-center justify-center rounded-md text-on-primary font-label text-label-md ease-colors focus-ring ${style}`}>{label}</SmartLink>
        ))}
      </div>

      <nav aria-label="Mobile menu" className="flex flex-col gap-xs py-md">
        {menu.map(({ label, to, items }) =>
          items ? (
            <details key={label} className="group border-b border-border py-xs">
              <summary className="min-h-[44px] flex items-center justify-between cursor-pointer font-label text-label-lg list-none focus-ring rounded-sm">
                {label}
                <Icon name="expand_more" size={20} className="group-open:rotate-180 transition-transform duration-hover" />
              </summary>
              <div className="pl-md pb-sm flex flex-col gap-xs">
                {items.map((link) => (
                  <SmartLink key={link.label} to={link.to} onClick={onClose} className="min-h-[44px] flex items-center font-label text-label-md text-on-surface-muted hover:text-secondary focus-ring rounded-sm">
                    {link.label}
                  </SmartLink>
                ))}
              </div>
            </details>
          ) : (
            <SmartLink key={label} to={to} onClick={onClose} className="min-h-[52px] border-b border-border flex items-center font-label text-label-lg hover:text-secondary focus-ring rounded-sm">
              {label}
            </SmartLink>
          ),
        )}
      </nav>

      <Button to={links.enquiry} onClick={onClose} className="w-full">Franchise Enquiry</Button>
    </dialog>
  );
}
