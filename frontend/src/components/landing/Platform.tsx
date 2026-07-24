import { Brain, Sparkles, HeartHandshake, Boxes } from 'lucide-react';
import Reveal from './Reveal';

// One OS → one visual language. Every module wears the same brand tile; the
// products read as a single system, not a box of crayons.
const MODULES = [
  {
    icon: Brain,
    title: 'Lead Intelligence',
    tagline: 'Capture, qualify and prioritize every inbound lead automatically.',
    capabilities: [
      'Lead Capture', 'AI Qualification', 'Lead Scoring',
      'Pipeline', 'Dashboard', 'Analytics', 'Notifications',
    ],
  },
  {
    icon: Sparkles,
    title: 'AI Sales Copilot',
    tagline: 'An assistant that drafts, prepares and follows up so reps close faster.',
    capabilities: [
      'AI Sales Assistant', 'Proposal Generator', 'Meeting Prep',
      'Calendar', 'AI Notes', 'AI Tasks',
    ],
  },
  {
    icon: HeartHandshake,
    title: 'Customer Success',
    tagline: 'Turn closed deals into delivery, billing and long-term revenue.',
    capabilities: [
      'Customers', 'Projects', 'Quotes', 'Invoices',
      'Documents', 'Team', 'Client Portal', 'Revenue Analytics',
    ],
  },
  {
    icon: Boxes,
    title: 'AI Revenue OS',
    tagline: 'Automate the whole business with agents, RAG and an open platform.',
    capabilities: [
      'Workflow Builder', 'AI Agents', 'Knowledge Base', 'Website Training',
      'Integrations', 'API Platform', 'Webhooks', 'Multi-Tenant', 'Audit Logs',
    ],
  },
] as const;

export default function Platform() {
  return (
    <section id="platform" className="py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-content mx-auto px-6">
        {/* Section header */}
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">The platform</p>
          <h2 className="mt-4 text-display-sm sm:text-display font-bold text-ink-900">
            One OS for the entire
            <br />
            revenue <span className="font-editorial font-normal text-gradient animate-gradient-text">lifecycle.</span>
          </h2>
          <p className="mt-6 text-lg text-slate-500 leading-relaxed tracking-[-0.01em]">
            Four connected products and 40+ features — from the first inbound lead to
            delivery, billing and autonomous automation — working as a single system.
          </p>
        </Reveal>

        {/* Module grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULES.map(({ icon: Icon, title, tagline, capabilities }, i) => (
            <Reveal
              key={title}
              delay={i * 90}
              className="group relative flex flex-col rounded-2xl bg-white ring-1 ring-slate-900/[0.06] shadow-soft p-6 overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-card"
            >
              {/* soft brand glow on hover */}
              <div className="absolute -top-16 -right-16 w-36 h-36 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.20),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* top hairline accent on hover */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative flex flex-col h-full">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-600/25 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink-900 tracking-tight">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{tagline}</p>

                <div className="mt-5 pt-4 border-t border-slate-900/[0.06] flex flex-wrap gap-1.5">
                  {capabilities.map((c) => (
                    <span
                      key={c}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 transition-colors group-hover:bg-brand-50 group-hover:text-brand-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
