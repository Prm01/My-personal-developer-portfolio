import { useState, useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import HeroBento from './components/v2/HeroBento';
import Work from './components/v2/Work';
import { Experience, OpenSource, Achievements } from './components/v2/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SEO from './components/SEO';
import AIChat from './components/AIChat';
import NotFound from './components/NotFound';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved) return saved === 'dark';
      return false; // default light theme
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

  // Lenis smooth scrolling initialization
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5
    });

    let animationFrameId;
    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('portfolio_theme', darkMode ? 'dark' : 'light');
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
        <NotFound onHome={() => {
          window.history.pushState({}, '', '/');
          setIsNotFound(false);
        }} />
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
        {/* Site-wide black and white graph paper */}
        <div className="paper-grid fixed inset-0 -z-10 pointer-events-none" aria-hidden="true" />

        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <main id="main-content" className="flex-1">
          <HeroBento />
          <Work />
          <Experience />
          <OpenSource />
          <Achievements />
          <Contact />
        </main>

        {/* Footer with 3D Easter Egg, quick links, back to top */}
        <Footer />

        {/* AI Portfolio Assistant */}
        <AIChat />
      </div>
    </HelmetProvider>
  );
}

export default App;
