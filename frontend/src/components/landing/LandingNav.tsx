import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const LINKS = [
  { label: 'Features',  href: '#features'  },
  { label: 'Platform',  href: '#platform'  },
  { label: 'Workflow',  href: '#workflow'  },
  { label: 'Pricing',   href: '#pricing'   },
];

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-content px-6">
        <nav
          className={clsx(
            'mt-3 flex items-center justify-between rounded-2xl px-3 pl-4 transition-all duration-300',
            scrolled
              ? 'h-14 bg-white/80 backdrop-blur-xl backdrop-saturate-150 ring-1 ring-slate-900/[0.06] shadow-soft'
              : 'h-16 bg-transparent ring-1 ring-transparent'
          )}
        >
          {/* Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-ink-900 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-ink-900 tracking-tight">LeadPilot</span>
          </Link>

          {/* Center links */}
          <div className="hidden md:flex items-center gap-0.5 absolute left-1/2 -translate-x-1/2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm text-slate-600 hover:text-ink-900 rounded-lg hover:bg-slate-900/[0.04] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <Link
              to="/app"
              className="hidden sm:inline-flex px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-ink-900 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/submit"
              className="group inline-flex items-center gap-1.5 pl-4 pr-3 py-2 text-sm font-medium text-white bg-ink-900 rounded-xl hover:bg-ink-800 shadow-sm transition-all"
            >
              Get Started
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
