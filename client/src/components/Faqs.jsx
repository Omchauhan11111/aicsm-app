import Icon from './Icon.jsx';
import SmartLink from './SmartLink.jsx';

export default function Faqs({ items }) {
  return (
    <div className="max-w-5xl border border-border rounded-lg divide-y divide-border">
      {items.map(({ question, answer, link }, index) => (
        <details key={question} open={index === 0} className="group">
          <summary className="px-lg py-md flex items-center justify-between gap-md cursor-pointer list-none rounded-lg hover:bg-neutral ease-colors focus-ring">
            <h3 className="font-headline text-headline-sm">{question}</h3>
            <Icon name="expand_more" className="text-secondary group-open:rotate-180 transition-transform duration-hover" />
          </summary>
          <div className="px-lg pb-lg flex flex-col items-start gap-sm font-body text-body-md">
            <p className="max-w-[75ch]">{answer}</p>
            {link && <SmartLink to={link.to} className="font-label text-label-md text-secondary underline underline-offset-4 hover:text-primary focus-ring rounded-sm">{link.label}</SmartLink>}
          </div>
        </details>
      ))}
    </div>
  );
}
