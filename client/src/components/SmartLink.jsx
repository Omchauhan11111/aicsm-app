import { Link } from 'react-router';

// Internal routes open inside the app. Full addresses open in a new tab.
export default function SmartLink({ to, children, ...props }) {
  if (to.startsWith('/')) return <Link to={to} {...props}>{children}</Link>;
  return <a href={to} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}
