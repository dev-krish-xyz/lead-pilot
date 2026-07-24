import { Link } from 'react-router-dom';
import { Zap, Github, Twitter, Linkedin } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Lead Intelligence', href: '#platform' },
      { label: 'AI Sales Copilot', href: '#platform' },
      { label: 'Customer Success', href: '#platform' },
      { label: 'AI Revenue OS', href: '#platform' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Dashboard', href: '/app' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
      { label: 'Status', href: '#' },
      { label: 'Changelog', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Security', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/[0.06] bg-white">
      <div className="max-w-content mx-auto px-6 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-ink-900 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-ink-900 tracking-tight">LeadPilot</span>
            </div>
            <p className="mt-4 text-sm text-slate-500 max-w-xs leading-relaxed">
              The AI Revenue OS — capture, qualify, convert, and manage customers, from first
              form fill to closed deal and beyond.
            </p>

            {/* Status pill */}
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 ring-1 ring-emerald-600/10">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-700">All systems operational</span>
            </div>

            {/* Socials */}
            <div className="mt-5 flex items-center gap-2">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg ring-1 ring-slate-900/[0.08] flex items-center justify-center text-slate-400 hover:text-ink-900 hover:ring-slate-900/[0.2] hover:-translate-y-0.5 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) =>
                  l.href.startsWith('/') ? (
                    <li key={l.label}>
                      <Link to={l.href} className="text-sm text-slate-500 hover:text-brand-600 transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-slate-500 hover:text-brand-600 transition-colors">
                        {l.label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-slate-900/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} LeadPilot. All rights reserved.
          </p>
          <p className="text-sm text-slate-400">
            Built with React, Express, Prisma & n8n.
          </p>
        </div>
      </div>
    </footer>
  );
}
