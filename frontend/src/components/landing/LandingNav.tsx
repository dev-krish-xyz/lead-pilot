import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow } from './primitives';

const LINKS = [
  { label: 'System', href: '#system' },
  { label: 'Platform', href: '#platform' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {/* Mark: a needle on a dial */}
      <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden>
        <circle cx="12" cy="12" r="11" fill="currentColor" />
        <path d="M12 12 L18 6" stroke="#FF5A1F" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2" fill="#FF5A1F" />
      </svg>
      <span className="font-medium tracking-[-0.03em] text-[17px]">LeadPilot</span>
    </span>
  );
}

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 border-b ${
        scrolled || open ? 'bg-paper/85 backdrop-blur-md border-coal/10' : 'bg-transparent border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-[1360px] px-5 sm:px-8 h-16 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center">
        <Link to="/" className="text-coal justify-self-start" aria-label="LeadPilot home">
          <Wordmark />
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[14px] text-coal/70 hover:text-coal transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="justify-self-end flex items-center gap-2">
          <Link
            to="/app"
            className="hidden sm:inline-flex px-3 py-2 text-[14px] text-coal/70 hover:text-coal transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/submit"
            className="group inline-flex items-center gap-2 h-10 pl-4 pr-3.5 rounded-full bg-coal text-paper text-[14px] hover:bg-signal hover:text-coal transition-colors duration-300"
          >
            Start free
            <Arrow className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            className="md:hidden ml-1 w-10 h-10 grid place-items-center rounded-full border border-coal/15"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative w-4 h-2.5">
              <span className={`absolute left-0 right-0 h-px bg-coal transition-transform ${open ? 'top-1 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 right-0 h-px bg-coal transition-transform ${open ? 'top-1 -rotate-45' : 'bottom-0'}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-coal/10 px-5 pb-6">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between py-4 border-b border-coal/10 text-2xl tracking-tight"
            >
              {l.label}
              <span className="lp-label text-stone-500">0{i + 1}</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
