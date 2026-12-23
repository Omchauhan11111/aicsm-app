import Icon from './Icon.jsx';
import SmartLink from './SmartLink.jsx';

export default function IconCards({ items, columns }) {
  return (
    <ul className={`grid grid-cols-1 sm:grid-cols-2 gap-lg ${columns}`}>
      {items.map(({ icon, title, text, link }) => (
        <li key={title} className="bg-surface border border-border rounded-lg p-lg flex flex-col gap-sm">
          <span className="w-11 h-11 rounded-md bg-surface-tint text-secondary flex items-center justify-center"><Icon name={icon} /></span>
          <h3 className="font-headline text-headline-sm">{title}</h3>
          <p className="font-body text-body-md text-on-surface-muted">{text}</p>
          {link && <SmartLink to={link.to} className="self-start mt-auto font-label text-label-md text-secondary underline underline-offset-4 hover:text-primary focus-ring rounded-sm">{link.label}</SmartLink>}
        </li>
      ))}
    </ul>
  );
}
