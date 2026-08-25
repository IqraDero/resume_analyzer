import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ScanLine, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', hash: '#top' },
  { label: 'Features', hash: '#features' },
  { label: 'How It Works', hash: '#how-it-works' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg text-ink focus-ring rounded">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-blue text-white">
            <ScanLine size={18} strokeWidth={2.25} />
          </span>
          ResumeAI
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-soft">
          {onHome ? (
            NAV_LINKS.map((link) => (
              <a key={link.label} href={link.hash} className="hover:text-ink transition-colors focus-ring rounded">
                {link.label}
              </a>
            ))
          ) : (
            <Link to="/" className="hover:text-ink transition-colors focus-ring rounded">Home</Link>
          )}
          <Link to="/analyzer" className="hover:text-ink transition-colors focus-ring rounded">Analyze Resume</Link>
        </nav>

        <Link
          to="/analyzer"
          className="hidden md:inline-flex items-center rounded-md bg-blue px-4 py-2 text-sm font-semibold text-white hover:bg-navy transition-colors focus-ring"
        >
          Analyze Resume
        </Link>

        <button
          className="md:hidden p-2 text-ink focus-ring rounded"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-surface px-6 py-4 flex flex-col gap-4 text-sm font-medium text-ink-soft">
          {onHome ? (
            NAV_LINKS.map((link) => (
              <a key={link.label} href={link.hash} onClick={() => setOpen(false)} className="focus-ring rounded">
                {link.label}
              </a>
            ))
          ) : (
            <Link to="/" onClick={() => setOpen(false)} className="focus-ring rounded">Home</Link>
          )}
          <Link
            to="/analyzer"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center rounded-md bg-blue px-4 py-2 font-semibold text-white focus-ring"
          >
            Analyze Resume
          </Link>
        </div>
      )}
    </header>
  );
}
