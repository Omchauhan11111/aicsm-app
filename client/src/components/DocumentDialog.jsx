import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';

// Shows certificates and award photos in a window. "selected" is { title, documents }, or null when closed.
export default function DocumentDialog({ selected, onClose }) {
  const dialog = useRef(null);

  useEffect(() => { if (selected) dialog.current.showModal(); }, [selected]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="document-title"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      className="w-[92%] max-w-3xl max-h-[90vh] m-auto p-0 rounded-lg bg-surface text-on-surface overflow-y-auto backdrop:bg-primary/80"
    >
      {selected && (
        <div className="p-lg flex flex-col gap-lg">
          <div className="flex items-start justify-between gap-md">
            <h2 id="document-title" className="font-headline text-headline-sm text-primary">{selected.title}</h2>
            <button type="button" aria-label="Close" onClick={() => dialog.current.close()} className="shrink-0 w-11 h-11 rounded-md border border-border flex items-center justify-center focus-ring">
              <Icon name="close" />
            </button>
          </div>
          {selected.documents.map(({ image, alt, caption }) => (
            <figure key={image} className="flex flex-col items-center gap-sm">
              <img src={image} alt={alt} className="max-w-full h-auto rounded-sm border border-border" />
              {caption && <figcaption className="font-body text-body-sm text-on-surface-muted text-center">{caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </dialog>
  );
}
