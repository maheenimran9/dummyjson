export function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-9">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-sm text-slate-500">
        <div>
          &copy; {new Date().getFullYear()} DummyData REST API &middot; Built with React, JavaScript (JSX), Express &amp; MongoDB
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-slate-900"
          >
            Home
          </a>
          <a
            href="/docs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/docs');
            }}
            className="hover:text-slate-900"
          >
            Documentation
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/about');
            }}
            className="hover:text-slate-900"
          >
            About
          </a>
          <a href="/api/posts" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
            Posts JSON
          </a>
          <a href="/api/products" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
            Products JSON
          </a>
        </div>
      </div>
    </footer>
  );
}
