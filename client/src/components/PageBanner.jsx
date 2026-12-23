import { links } from '../data/links.js';
import Button from './Button.jsx';
import SmartLink from './SmartLink.jsx';

// The top of every inside page. "photo" is a file in public/images, and "action" is an optional button { label, to }.
// The photo sits on the right on computers and behind the text on phones.
export default function PageBanner({ title, crumb, text, photo, action }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-on-primary">
      <img src={`/images/${photo}.webp`} alt="" fetchPriority="high" className="absolute -z-10 inset-y-0 right-0 w-full lg:w-[66%] h-full object-cover object-[50%_35%]" />
      <div className="absolute -z-10 inset-0 bg-primary/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,#0B2A6B_34%,rgb(11_42_107/0.82)_52%,rgb(11_42_107/0.3)_80%,rgb(11_42_107/0.35))]" />
      <div className="container-page lg:min-h-[380px] py-2xl flex flex-col justify-center items-start gap-sm">
        <nav aria-label="Breadcrumb" className="flex items-center gap-sm mb-md font-headline text-body-sm font-medium">
          <SmartLink to={links.home} className="hover:underline focus-ring rounded-sm">Home</SmartLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="max-w-[16em] font-headline text-headline-xl">{title}</h1>
        <p className="max-w-[56ch] text-balance font-headline text-body-md font-medium">{text}</p>
        {action && <Button to={action.to} className="mt-md">{action.label}</Button>}
      </div>
    </section>
  );
}
