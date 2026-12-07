import { Link } from 'react-router-dom';

const COLS = [
  {
    title: 'Product',
    links: [
      { label: 'Lead Intelligence', href: '#platform' },
      { label: 'AI Sales Copilot', href: '#platform' },
      { label: 'Customer Success', href: '#platform' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Dashboard', to: '/app' },
    ],
  },
  {
    title: 'Company',
    links: [{ label: 'About' }, { label: 'Blog' }, { label: 'Careers' }, { label: 'Contact' }],
  },
  {
    title: 'Resources',
    links: [{ label: 'Documentation' }, { label: 'API reference' }, { label: 'Status' }, { label: 'Changelog' }],
  },
  {
    title: 'Legal',
    links: [{ label: 'Privacy' }, { label: 'Terms' }, { label: 'Security' }],
  },
];

type L = { label: string; href?: string; to?: string };

export default function Footer() {
  return (
    <footer className="bg-coal text-paper border-t border-paper/10 overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 pt-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-y-10 gap-x-6">
          <div className="col-span-2 md:col-span-4">
            <p className="text-[15px] text-paper/60 max-w-[30ch] leading-relaxed">
              The AI Revenue OS. Capture, qualify, close and grow on autopilot.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 lp-label text-paper/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              All systems operational
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="lp-label text-paper/60">{c.title}</div>
              <ul className="mt-5 space-y-3">
                {(c.links as L[]).map((l) => (
                  <li key={l.label}>
                    {l.to ? (
                      <Link to={l.to} className="text-[14px] text-paper/75 hover:text-signal transition-colors">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href ?? '#'} className="text-[14px] text-paper/75 hover:text-signal transition-colors">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row justify-between gap-3 border-t border-paper/10 pt-5 lp-label text-paper/60">
          <span>© {new Date().getFullYear()} LeadPilot</span>
          <span>Designed for teams who answer fast</span>
        </div>
      </div>

      {/* Studio-style oversized wordmark in signal, bleeding off the bottom edge */}
      <div
        aria-hidden
        className="select-none mt-10 -mb-[0.2em] text-center leading-[0.8] tracking-[-0.04em] font-semibold [font-stretch:75%] text-[30vw] text-signal"
      >
        LeadPilot
      </div>
    </footer>
  );
}
