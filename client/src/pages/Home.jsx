import AppreciatedBy from '../components/AppreciatedBy.jsx';
import Button from '../components/Button.jsx';
import HeroSlider from '../components/HeroSlider.jsx';
import Icon from '../components/Icon.jsx';
import Reasons from '../components/Reasons.jsx';
import SmartLink from '../components/SmartLink.jsx';
import { facts } from '../data/about.js';
import { steps } from '../data/franchise.js';
import { appreciatedBy, courses, infoTiles, portals, reasons, slides, supports } from '../data/home.js';
import { links } from '../data/links.js';

const zoom = 'group-hover:scale-105 transition-transform duration-500 ease-hover';
const ringInside = 'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset';

export default function Home() {
  return (
    <>
      <h1 className="sr-only">All India Computer Saksharta Mission</h1>
      <HeroSlider slides={slides} />

      <p className="container-page py-md text-center font-body text-body-sm text-secondary">
        www.aicsm.com and www.aicsm.in are the official websites of All India Computer Saksharta Mission
      </p>
      <div className="border-b border-border" />

      <AppreciatedBy people={appreciatedBy} />

      <section aria-label="About AICSM links" className="bg-neutral border-y border-border">
        <div className="container-page grid grid-cols-2 gap-x-md lg:gap-x-0 lg:grid-cols-4">
          {infoTiles.map(({ icon, title, text, to }) => (
            <SmartLink key={title} to={to} className={`group flex flex-col items-start sm:flex-row sm:items-center gap-xs sm:gap-md py-md lg:py-lg lg:px-md hover:bg-surface-tint ease-colors ${ringInside} focus-visible:ring-secondary`}>
              <Icon name={icon} size={36} className="text-tertiary" />
              <span className="flex flex-col">
                <span className="font-headline text-headline-sm text-tertiary group-hover:underline">{title}</span>
                <span className="font-body text-body-sm text-on-surface-muted">{text}</span>
              </span>
            </SmartLink>
          ))}
        </div>
      </section>

      <section aria-label="Student and center services" className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-surface">
        {portals.map(({ title, text, image, to }) => (
          <SmartLink key={title} to={to} className={`group relative min-h-[140px] sm:min-h-[180px] lg:min-h-[260px] flex flex-col justify-end gap-xs p-md lg:p-lg overflow-hidden bg-primary ${ringInside} focus-visible:ring-on-primary`}>
            <img src={image} alt="" width="800" height="447" loading="lazy" className={`absolute inset-0 w-full h-full object-cover ${zoom}`} />
            <span className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/30" />
            <span className="relative font-headline text-headline-sm text-on-primary">{title}</span>
            <span className="relative flex items-center justify-between font-body text-body-sm text-on-primary">
              {text}
              <Icon name="arrow_forward" size={20} />
            </span>
          </SmartLink>
        ))}
      </section>

      <section className="py-2xl lg:py-section">
        <div className="container-page grid lg:grid-cols-[1fr_2fr] gap-xl lg:gap-3xl items-start">
          <div className="flex flex-col gap-md lg:sticky lg:top-[112px]">
            <h2 className="heading text-primary">Why All India Computer Saksharta Mission is better than others</h2>
            <p className="font-label text-label-lg text-secondary">Training Partner (TP070068) with NSDC</p>
          </div>
          <Reasons reasons={reasons} />
        </div>
      </section>

      <section id="courses" className="bg-surface-tint py-2xl lg:py-section">
        <div className="container-page flex flex-col gap-xl">
          <div className="flex flex-wrap items-center justify-between gap-md">
            <h2 className="heading text-primary">AICSM Courses</h2>
            <Button to={links.courses}>View All Courses</Button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-md lg:gap-lg">
            {courses.map(({ title, image, to }) => (
              <SmartLink key={title} to={to} className="group bg-surface rounded-lg overflow-hidden flex flex-col hover:shadow-card transition-shadow duration-hover focus-ring">
                <span className="block overflow-hidden">
                  <img src={`/images/${image}.webp`} alt="" width="640" height="418" loading="lazy" className={`w-full aspect-[1.53/1] object-cover ${zoom}`} />
                </span>
                <span className="flex items-center justify-between gap-sm flex-1 p-sm sm:p-md lg:px-lg group-hover:bg-primary group-hover:text-on-primary ease-colors">
                  <h3 className="min-w-0 font-headline text-headline-sm">{title}</h3>
                  <Icon name="arrow_forward" size={20} className="hidden sm:block" />
                </span>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      <section className="py-2xl lg:py-section">
        <div className="container-page grid lg:grid-cols-2 gap-xl lg:gap-3xl items-center">
          <img src="/images/about/classroom.webp" alt="Students in an AICSM classroom" width="1013" height="453" loading="lazy" className="w-full aspect-[1.6/1] object-cover rounded-lg" />
          <div className="flex flex-col items-start gap-lg">
            <h2 className="heading text-tertiary">About AICSM</h2>
            <p className="font-body text-body-md max-w-[65ch]">
              Since 1999, AICSM has provided quality computer and technical education at a nominal fee to students from lower and middle class families. Run by RJITS.
            </p>
            <dl className="w-full grid grid-cols-2 gap-x-lg">
              {facts.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse border-t border-border py-md">
                  <dt className="font-body text-body-sm text-on-surface-muted">{label}</dt>
                  <dd className="font-headline text-headline-md text-primary">{value}</dd>
                </div>
              ))}
            </dl>
            <Button to={links.about} aria-label="Read more about AICSM">Read More</Button>
          </div>
        </div>
      </section>

      <section className="bg-primary text-on-primary py-2xl lg:py-section">
        <div className="container-page grid lg:grid-cols-2 gap-2xl lg:gap-3xl items-center">
          <div className="flex flex-col items-start gap-lg">
            <h2 className="heading">How to Get Affiliation / Franchise</h2>
            <p className="font-body text-body-md text-on-primary-muted max-w-[65ch]">
              Since 1999, All India Computer Saksharta Mission (AICSM) provides single source for quality assurance in Computer Education, Skill Development Education, Vocational Training, and Technical Education across India.
            </p>
            <div className="flex flex-wrap gap-md">
              <Button to={links.enquiry}>Franchise Enquiry</Button>
              <Button to={links.franchise} look="outline" aria-label="Read more about the franchise">Read More</Button>
            </div>
          </div>
          <ol className="flex flex-col">
            {steps.map((text, index) => (
              <li key={text} className="relative flex items-start gap-lg pb-xl last:pb-0">
                {index < steps.length - 1 && <span className="absolute left-6 top-12 bottom-0 w-px bg-on-primary-muted/50" />}
                <span className="w-12 h-12 shrink-0 rounded-full bg-surface text-primary font-headline text-headline-sm flex items-center justify-center">{index + 1}</span>
                <span className="pt-[9px] font-body text-body-md">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-2xl lg:py-3xl">
        <div className="container-page flex flex-col gap-xl">
          <h2 className="heading text-tertiary text-center">AICSM Supports</h2>
          <ul className="grid grid-cols-3 lg:grid-cols-6 gap-px bg-border border border-border rounded-lg overflow-hidden">
            {supports.map(({ name, logo }) => (
              <li key={logo} className="h-[96px] sm:h-[136px] bg-surface flex items-center justify-center p-sm sm:p-md">
                <img src={`/images/supports/${logo}.webp`} alt={name} loading="lazy" className="max-w-full max-h-full object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
