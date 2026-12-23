import { useState } from 'react';
import DocumentDialog from './DocumentDialog.jsx';

// Photos with a title. A click opens the photo in a window.
export default function PhotoCards({ items }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
        {items.map((item) => (
          <li key={item.image}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected({ title: item.title, documents: [item] })}
              className="group w-full h-full text-left bg-surface border border-border rounded-lg overflow-hidden flex flex-col hover:shadow-card transition-shadow duration-hover focus-ring"
            >
              <span className="w-full h-[220px] p-md bg-surface-tint flex items-center justify-center">
                <img src={item.image} alt={item.alt} loading="lazy" className="max-w-full max-h-full object-contain" />
              </span>
              <span className="p-md flex flex-col gap-xs">
                <span className="font-headline text-headline-sm group-hover:text-secondary">{item.title}</span>
                {item.caption && <span className="font-body text-body-sm text-on-surface-muted break-words">{item.caption}</span>}
                <span className="font-label text-label-md text-secondary group-hover:underline">View</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <DocumentDialog selected={selected} onClose={() => setSelected(null)} />
    </>
  );
}
