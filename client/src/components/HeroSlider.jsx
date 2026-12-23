import CarouselButton from './CarouselButton.jsx';
import SmartLink from './SmartLink.jsx';
import { useCarousel } from './useCarousel.js';

const folder = '/images/slides';

// The full photo is always visible. A small copy, already blurred, fills the empty sides.
// The blur is inside the image file because a CSS blur makes the movement slow.
function Slide({ name, width, height, alt, to, first, copy }) {
  const loading = first ? 'eager' : 'lazy';
  const photo = (
    <img
      src={`${folder}/${name}.webp`}
      srcSet={`${folder}/medium/${name}.webp 800w, ${folder}/${name}.webp ${Math.max(width, 801)}w`}
      sizes="100vw"
      width={width}
      height={height}
      alt={copy ? '' : alt}
      loading={loading}
      fetchPriority={first ? 'high' : 'auto'}
      className="h-full w-auto max-w-full object-contain"
    />
  );
  return (
    <li inert={copy} className="relative shrink-0 w-full h-full snap-start overflow-hidden">
      <img src={`${folder}/tiny/${name}.webp`} alt="" loading={loading} className="absolute inset-0 w-full h-full object-cover" />
      <div className="relative w-full h-full flex items-center justify-center">
        {to ? <SmartLink to={to} className="h-full max-w-full focus-ring">{photo}</SmartLink> : photo}
      </div>
    </li>
  );
}

// Phones move the photos by swiping, so the arrows start from tablets.
export default function HeroSlider({ slides }) {
  const { current, next, previous, show, trackProps } = useCarousel(slides.length, 4);

  return (
    <section aria-label="AICSM event photos" className="bg-primary">
      {/* On computers the photo and the buttons fit in the window together. 296px is the header and the buttons. */}
      <ul {...trackProps} className="no-scrollbar relative flex w-full aspect-[2.2/1] lg:aspect-[2.62/1] lg:max-h-[max(420px,min(720px,calc(100vh-296px)))] overflow-x-auto snap-x snap-mandatory">
        {slides.map((slide, index) => <Slide key={slide.name} {...slide} first={index === 0} />)}
        {slides.map((slide) => <Slide key={`copy-${slide.name}`} {...slide} copy />)}
      </ul>
      <div className="flex items-center justify-center gap-sm sm:gap-md sm:py-sm">
        <CarouselButton icon="chevron_left" label="Previous photo" onClick={previous} className="hidden sm:flex" />
        <div className="flex">
          {slides.map(({ name }, index) => (
            <button key={name} type="button" aria-label={`Photo ${index + 1}`} aria-current={index === current} onClick={() => show(index)} className="px-[3px] sm:px-xs py-md rounded-full focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-on-primary">
              <span className={`block h-2 rounded-full transition-all duration-500 ${index === current ? 'w-8 bg-surface' : 'w-2 bg-on-primary/40'}`} />
            </button>
          ))}
        </div>
        <CarouselButton icon="chevron_right" label="Next photo" onClick={next} className="hidden sm:flex" />
      </div>
    </section>
  );
}
