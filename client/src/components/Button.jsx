import SmartLink from './SmartLink.jsx';

const base =
  'inline-flex items-center justify-center min-h-[48px] px-lg py-md rounded-md font-label text-label-lg text-center ease-colors focus-ring focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';

const styles = {
  solid: 'bg-tertiary text-on-tertiary hover:bg-tertiary-hover',
  // For dark backgrounds, next to a solid button.
  outline: 'border border-on-primary-muted text-on-primary hover:bg-surface hover:text-primary',
};

export default function Button({ to, look = 'solid', className = '', ...props }) {
  const classes = `${base} ${styles[look]} ${className}`;
  return to ? <SmartLink to={to} className={classes} {...props} /> : <button className={classes} {...props} />;
}
