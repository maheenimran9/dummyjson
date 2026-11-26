import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { Footer } from './components/Footer.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { DocsPage } from './pages/DocsPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';

function normalizePath(pathname) {
  if (pathname === '/docs') return '/docs';
  if (pathname === '/about') return '/about';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );
  const [stats, setStats] = useState(null);
  const baseUrl = window.location.origin;

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setStats(data);
      })
      .catch(() => {});
  }, [currentPath]);

  const handleNavigate = (path, hash) => {
    const targetUrl = hash ? `${path}${hash}` : path;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(path);

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <div className="flex-1">
        {currentPath === '/' && (
          <HomePage stats={stats} baseUrl={baseUrl} onNavigate={handleNavigate} />
        )}
        {currentPath === '/docs' && <DocsPage baseUrl={baseUrl} />}
        {currentPath === '/about' && <AboutPage stats={stats} onNavigate={handleNavigate} />}
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
