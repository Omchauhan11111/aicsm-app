import Icon from './Icon.jsx';

export default function CarouselButton({ icon, label, onClick, className = 'flex' }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`${className} shrink-0 w-11 h-11 rounded-full bg-surface text-primary border border-border hover:bg-primary hover:text-on-primary ease-colors items-center justify-center focus-ring`}>
      <Icon name={icon} size={22} />
    </button>
  );
}
