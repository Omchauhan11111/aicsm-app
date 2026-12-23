import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { menu } from '../data/navigation.js';
import { links } from '../data/links.js';
import Icon from './Icon.jsx';
import Logos from './Logos.jsx';
import MobileMenu from './MobileMenu.jsx';
import SmartLink from './SmartLink.jsx';

const tab = 'h-full min-h-[64px] px-3 inline-flex items-center gap-xs font-label text-label-md whitespace-nowrap ease-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-on-primary';

function Dropdown({ label, items }) {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const onMouse = (value) => (event) => event.pointerType === 'mouse' && setOpen(value);

  return (
    <div
      className="relative"
      onPointerEnter={onMouse(true)}
      onPointerLeave={onMouse(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        setOpen(false);
        button.current.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        // A mouse has already opened the menu by hovering, so its click must not close it.
        onClick={(event) => setOpen(event.nativeEvent.pointerType === 'mouse' ? true : !open)}
        className={`${tab} ${open ? 'bg-on-primary/15 text-on-primary' : 'text-on-primary-muted hover:bg-on-primary/15 hover:text-on-primary'}`}
      >
        {label}
        <Icon name="expand_more" size={18} className={open ? 'rotate-180' : ''} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 w-max min-w-full bg-surface shadow-card py-sm flex flex-col">
          {items.map((link) => (
            <SmartLink
              key={link.label}
              to={link.to}
              onClick={() => setOpen(false)}
              className="px-3 py-3 font-label text-label-md text-on-surface hover:bg-surface-tint hover:text-secondary ease-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-secondary"
            >
              {link.label}
            </SmartLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface lg:bg-primary lg:text-on-primary shadow-card min-h-[64px] flex items-center">
        <div className="container-page flex items-center justify-between gap-md py-sm lg:py-0">
          <nav aria-label="Main menu" className="hidden lg:flex self-stretch items-stretch -ml-3">
            {menu.map((entry) => {
              if (entry.items) return <Dropdown key={entry.label} {...entry} />;
              const active = entry.to === pathname;
              return (
                <SmartLink
                  key={entry.label}
                  to={entry.to}
                  aria-current={active ? 'page' : undefined}
                  className={`${tab} ${active ? 'text-on-primary underline underline-offset-8 decoration-2' : 'text-on-primary-muted hover:bg-on-primary/15 hover:text-on-primary'}`}
                >
                  {entry.label}
                </SmartLink>
              );
            })}
          </nav>

          <SmartLink
            to={links.enquiry}
            className="hidden xl:inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-md bg-secondary font-label text-label-md hover:bg-surface hover:text-primary ease-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-on-primary"
          >
            Franchise Enquiry
          </SmartLink>

          <div className="lg:hidden flex flex-1 min-w-0 items-center justify-between gap-sm sm:gap-md">
            <Logos />
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-md bg-primary text-on-primary hover:bg-secondary ease-colors focus-ring"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
