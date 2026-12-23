import Button from '../components/Button.jsx';
import PageBanner from '../components/PageBanner.jsx';
import PhotoCards from '../components/PhotoCards.jsx';
import Section from '../components/Section.jsx';
import { links } from '../data/links.js';
import { channels, mediaPhotos, utsavPhotos } from '../data/media.js';

export default function Media() {
  return (
    <>
      <PageBanner
        title="AICSM Media"
        crumb="Media"
        text="Photos of AICSM events, awards and meetings."
        photo="slides/award"
        action={{ label: 'News & Events', to: links.news }}
      />

      <Section title="Events and Awards">
        <PhotoCards items={mediaPhotos} />
      </Section>

      <Section id="utsav" title="Gujarat Achiever's Utsav, Annual Function 2008" tinted>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-sm lg:gap-md">
          {utsavPhotos.map(({ image, alt }) => (
            <li key={image}><img src={image} alt={alt} width="578" height="378" loading="lazy" className="w-full h-auto rounded-md" /></li>
          ))}
        </ul>
      </Section>

      <Section title="See More Photos and Videos">
        <div className="flex flex-wrap gap-md">
          {channels.map(({ name, url }) => <Button key={name} to={url}>AICSM on {name}</Button>)}
        </div>
      </Section>
    </>
  );
}
