import { useState, useEffect, lazy, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import CommandMenu from './components/CommandMenu';
import WhenNear from './components/WhenNear';
import HeroBento from './components/v2/HeroBento';
import Work from './components/v2/Work';
import StackDiagram from './components/v2/StackDiagram';
import RecuraStory from './components/v2/RecuraStory';
import Numbers from './components/v2/Numbers';
import { Experience, OpenSource, Achievements } from './components/v2/Journey';
import Hackathons from './components/v2/Hackathons';
const Contact = lazy(() => import('./components/Contact'));
import Footer from './components/Footer';
import SEO from './components/SEO';
const AIChat = lazy(() => import('./components/AIChat'));
const NotFound = lazy(() => import('./components/NotFound'));

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pf_theme_v2');
      // Light by default; dark only if the visitor picked it with the toggle
      return saved === 'dark';
    }
    return false;
  });

  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path !== '/' && path !== '' && !path.startsWith('/#') && path !== '/index.html';
    }
    return false;
  });

  // The chat button (and its animation library) loads once the page is idle
  const [chatReady, setChatReady] = useState(false);
  useEffect(() => {
    const ready = () => setChatReady(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(ready, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(ready, 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('pf_theme_v2', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Route popstate listener for 404
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setIsNotFound(path !== '/' && path !== '' && !path.startsWith('/#') && path !== '/index.html');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (isNotFound) {
    return (
      <HelmetProvider>
        <SEO title="404 - Page Not Found | Pramod Yadav" />
        <Suspense fallback={null}>
          <NotFound onHome={() => {
            window.history.pushState({}, '', '/');
            setIsNotFound(false);
          }} />
        </Suspense>
      </HelmetProvider>
    );
  }

  return (
    <HelmetProvider>
      <SEO />

      {/* Skip to main content link for keyboard WCAG accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-emerald-700 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      <div className="min-h-screen flex flex-col bg-[#fafafa] dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative z-10 isolate">
        {/* Faint graph-paper background */}
        <div className="paper-grid fixed inset-0 -z-10 pointer-events-none" aria-hidden="true" />

        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <CommandMenu darkMode={darkMode} setDarkMode={setDarkMode} />

        <main id="main-content" className="flex-1">
          <HeroBento />
          <RecuraStory />
          <Numbers />
          <StackDiagram />
          <Work />
          <Hackathons />
          <Experience />
          <OpenSource />
          <Achievements />
          <WhenNear id="contact">
            <Suspense fallback={<div id="contact" className="min-h-[600px]" />}>
              <Contact />
            </Suspense>
          </WhenNear>
        </main>

        <Footer />

        {/* AI Portfolio Assistant */}
        {chatReady && (
          <Suspense fallback={null}>
            <AIChat />
          </Suspense>
        )}
      </div>
    </HelmetProvider>
  );
}

export default App;
