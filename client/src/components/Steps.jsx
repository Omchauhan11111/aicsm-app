import SmartLink from './SmartLink.jsx';

export default function Steps({ items, columns }) {
  return (
    <ol className={`grid grid-cols-1 md:grid-cols-2 gap-lg ${columns}`}>
      {items.map(({ title, text, link }, index) => (
        <li key={title} className="bg-surface border border-border rounded-lg p-lg flex flex-col items-start gap-sm">
          <span className="w-10 h-10 rounded-md bg-secondary text-on-secondary font-headline text-headline-sm flex items-center justify-center">{index + 1}</span>
          <h3 className="font-headline text-headline-sm">{title}</h3>
          <p className="font-body text-body-md text-on-surface-muted">{text}</p>
          {link && <SmartLink to={link.to} className="font-label text-label-md text-secondary underline underline-offset-4 hover:text-primary focus-ring rounded-sm">{link.label}</SmartLink>}
        </li>
      ))}
    </ol>
  );
}
