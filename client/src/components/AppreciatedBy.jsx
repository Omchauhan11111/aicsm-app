import CarouselButton from './CarouselButton.jsx';
import { useCarousel } from './useCarousel.js';

function Person({ name, role, photo, copy }) {
  return (
    <li inert={copy} className="shrink-0 w-[calc((100%-16px)/2)] sm:w-[260px] lg:w-[calc((100%-96px)/5)] snap-start bg-surface border border-border rounded-lg overflow-hidden">
      <img src={photo} alt={copy ? '' : name} width="440" height="440" loading="lazy" className="w-full aspect-square object-cover" />
      <div className="border-t-4 border-secondary p-sm sm:p-md">
        <h3 className="font-headline text-headline-sm text-primary">{name}</h3>
        <p className="font-body text-body-sm text-on-surface-muted">{role}</p>
      </div>
    </li>
  );
}

export default function AppreciatedBy({ people }) {
  const { next, previous, trackProps } = useCarousel(people.length, 3);

  return (
    <section aria-labelledby="appreciated-heading" className="py-2xl lg:py-3xl">
      <div className="container-page flex flex-col gap-lg lg:gap-xl">
        <div className="flex items-center justify-between gap-md">
          <h2 id="appreciated-heading" className="heading text-primary">Appreciated By</h2>
          <div className="flex gap-xs">
            <CarouselButton icon="chevron_left" label="Previous person" onClick={previous} />
            <CarouselButton icon="chevron_right" label="Next person" onClick={next} />
          </div>
        </div>

        <ul {...trackProps} className="no-scrollbar relative flex overflow-x-auto snap-x snap-mandatory gap-md sm:gap-lg">
          {people.map((person) => <Person key={person.name} {...person} />)}
          {people.map((person) => <Person key={`copy-${person.name}`} {...person} copy />)}
        </ul>
      </div>
    </section>
  );
}
