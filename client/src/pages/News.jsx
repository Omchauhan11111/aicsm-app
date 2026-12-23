import Button from '../components/Button.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Section from '../components/Section.jsx';
import SmartLink from '../components/SmartLink.jsx';
import { links } from '../data/links.js';
import { channels, news } from '../data/media.js';

export default function News() {
  return (
    <>
      <PageBanner
        title="News & Events"
        crumb="News & Events"
        text="Events, awards and certificates of All India Computer Saksharta Mission."
        photo="slides/garland"
        action={{ label: 'See Photos', to: links.media }}
      />

      <Section title="AICSM Events">
        <ol className="flex flex-col divide-y divide-border border-y border-border">
          {news.map(({ date, when, title, text, image, alt, link }) => (
            <li key={date} className="py-lg grid grid-cols-1 sm:grid-cols-[240px_1fr] lg:grid-cols-[320px_1fr] gap-md sm:gap-xl items-center">
              <span className="h-[180px] rounded-md bg-surface-tint flex items-center justify-center overflow-hidden">
                <img src={image} alt={alt} loading="lazy" className="max-w-full max-h-full object-contain" />
              </span>
              <div className="flex flex-col items-start gap-sm">
                <time dateTime={date} className="font-label text-label-md text-tertiary">{when}</time>
                <h3 className="font-headline text-headline-sm text-primary">{title}</h3>
                <p className="max-w-[75ch] font-body text-body-md">{text}</p>
                {link && <SmartLink to={link.to} className="font-label text-label-md text-secondary underline underline-offset-4 hover:text-primary focus-ring rounded-sm">{link.label}</SmartLink>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Latest Updates" tinted>
        <p className="-mt-md font-body text-body-md">See the newest posts of AICSM on our social pages.</p>
        <div className="flex flex-wrap gap-md">
          {channels.map(({ name, url }) => <Button key={name} to={url}>AICSM on {name}</Button>)}
        </div>
      </Section>
    </>
  );
}
