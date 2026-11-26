import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar({ currentPath, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path, hash) => {
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="shrink-0 whitespace-nowrap font-['Plus_Jakarta_Sans'] text-xl font-bold tracking-tight text-slate-900"
        >
          DummyData
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1.5 text-[15px] font-medium transition-colors ${
              currentPath === '/'
                ? 'border-indigo-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Home
          </a>
          <a
            href="/docs"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/docs');
            }}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1.5 text-[15px] font-medium transition-colors ${
              currentPath === '/docs'
                ? 'border-indigo-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Docs
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/about');
            }}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1.5 text-[15px] font-medium transition-colors ${
              currentPath === '/about'
                ? 'border-indigo-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            About
          </a>
          <a
            href="/#playground"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/', '#playground');
            }}
            className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1.5 text-[15px] font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            Playground
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="/docs"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/docs');
            }}
            className="hidden shrink-0 whitespace-nowrap rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 md:inline-flex"
          >
            Explore Docs
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-900 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="flex flex-col gap-3 border-t border-slate-200 bg-white px-6 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className={`py-1 text-sm font-medium ${currentPath === '/' ? 'text-indigo-600' : 'text-slate-700'}`}
          >
            Home
          </a>
          <a
            href="/docs"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/docs');
            }}
            className={`py-1 text-sm font-medium ${currentPath === '/docs' ? 'text-indigo-600' : 'text-slate-700'}`}
          >
            Docs
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/about');
            }}
            className={`py-1 text-sm font-medium ${currentPath === '/about' ? 'text-indigo-600' : 'text-slate-700'}`}
          >
            About
          </a>
          <a
            href="/#playground"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/', '#playground');
            }}
            className="py-1 text-sm font-medium text-slate-700"
          >
            Playground
          </a>
          <a
            href="/docs"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/docs');
            }}
            className="mt-1 inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Explore Docs
          </a>
        </nav>
      )}
    </header>
  );
}
