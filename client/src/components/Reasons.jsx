import { useState } from 'react';
import DocumentDialog from './DocumentDialog.jsx';
import Icon from './Icon.jsx';
import SmartLink from './SmartLink.jsx';

const tile = 'h-full w-full bg-surface p-md lg:p-lg flex items-center lg:items-start gap-md text-left';
const active = 'group hover:bg-surface-tint ease-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-secondary';

// Tiles with documents open them in a window, as on the old website.
export default function Reasons({ reasons }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border border border-border rounded-lg overflow-hidden">
        {reasons.map((reason) => {
          const content = (
            <>
              <span className="w-11 h-11 lg:w-12 lg:h-12 shrink-0 rounded-md bg-surface-tint text-secondary group-hover:bg-secondary group-hover:text-on-secondary ease-colors flex items-center justify-center"><Icon name={reason.icon} size={26} /></span>
              <span className="flex flex-col lg:gap-xs">
                <span className="font-headline text-headline-sm">{reason.title}</span>
                {(reason.documents || reason.to) && (
                  <span className="font-label text-label-md text-secondary group-hover:underline">{reason.documents ? 'View' : 'Read More'}</span>
                )}
              </span>
            </>
          );
          return (
            <li key={reason.title}>
              {reason.documents && <button type="button" aria-haspopup="dialog" onClick={() => setSelected(reason)} className={`${tile} ${active}`}>{content}</button>}
              {reason.to && <SmartLink to={reason.to} className={`${tile} ${active}`}>{content}</SmartLink>}
              {!reason.documents && !reason.to && <div className={tile}>{content}</div>}
            </li>
          );
        })}
      </ul>

      <DocumentDialog selected={selected} onClose={() => setSelected(null)} />
    </>
  );
}
