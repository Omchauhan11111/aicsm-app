import Button from '../components/Button.jsx';
import { links } from '../data/links.js';

export default function NotFound() {
  return (
    <section className="container-page py-section flex flex-col items-center text-center gap-lg">
      <h1 className="font-headline text-headline-xl text-primary">Page not found</h1>
      <p className="font-body text-body-md text-on-surface-muted">The page you are looking for is not available.</p>
      <Button to={links.home}>Go to Home</Button>
    </section>
  );
}
