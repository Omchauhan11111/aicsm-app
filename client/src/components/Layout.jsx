import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { metaFor } from '../data/pages.js';
import FloatingButtons from './FloatingButtons.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import TopBar from './TopBar.jsx';

export default function Layout() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => { document.title = metaFor(pathname).title; }, [pathname]);

  // Scroll to a section such as #insurance, or to the top on a new page.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <TopBar />
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
