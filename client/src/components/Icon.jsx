import { iconPaths } from '../data/iconPaths.js';

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={iconPaths[name]} />
    </svg>
  );
}
