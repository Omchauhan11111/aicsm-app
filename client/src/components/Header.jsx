import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { menu } from '../data/navigation.js';
import { links } from '../data/links.js';
import Icon from './Icon.jsx';
import Logos from './Logos.jsx';
import MobileMenu from './MobileMenu.jsx';
import SmartLink from './SmartLink.jsx';

const item = 'font-label text-label-md py-xs whitespace-nowrap rounded-sm ease-colors focus-ring';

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
        className={`${item} inline-flex items-center gap-xs text-on-primary-muted hover:text-on-primary`}
      >
        {label}
        <Icon name="expand_more" size={18} />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-xs z-50 min-w-[220px]">
          <div className="bg-surface border border-border rounded-md shadow-card py-xs flex flex-col">
            {items.map((link) => (
              <SmartLink
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className="px-md py-sm font-label text-label-md text-on-surface hover:bg-neutral hover:text-secondary ease-colors focus-ring"
              >
                {link.label}
              </SmartLink>
            ))}
          </div>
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
        <div className="container-page flex items-center justify-between gap-md py-sm">
          <nav aria-label="Main menu" className="hidden lg:flex flex-wrap items-center gap-x-md xl:gap-x-lg">
            {menu.map((entry) => {
              if (entry.items) return <Dropdown key={entry.label} {...entry} />;
              const active = entry.to === pathname;
              return (
                <SmartLink
                  key={entry.label}
                  to={entry.to}
                  aria-current={active ? 'page' : undefined}
                  className={`${item} ${active ? 'text-on-primary underline underline-offset-8 decoration-2' : 'text-on-primary-muted hover:text-on-primary'}`}
                >
                  {entry.label}
                </SmartLink>
              );
            })}
          </nav>

          <SmartLink
            to={links.enquiry}
            className="hidden lg:inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-md bg-secondary font-label text-label-md hover:bg-surface hover:text-primary ease-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-on-primary"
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
