const logos = [
  { src: '/images/logo-nsdc.webp', alt: 'National Skill Development Corporation logo', width: 400, height: 182, size: 'h-9 sm:h-12 lg:h-20' },
  { src: '/images/logo-aicsm.webp', alt: 'AICSM logo, All India Computer Saksharta Mission', width: 462, height: 156, size: 'h-11 sm:h-12 lg:h-24' },
  { src: '/images/logo-seal.webp', alt: 'AICSM seal, since 1999', width: 168, height: 114, size: 'h-10 sm:h-12 lg:h-20' },
];

export default function Logos() {
  return logos.map(({ size, ...logo }) => (
    <img key={logo.src} {...logo} className={`${size} w-auto min-w-0 object-contain`} />
  ));
}
