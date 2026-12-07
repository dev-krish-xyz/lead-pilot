import { useState } from 'react';
import { Index, Rise } from './primitives';

const MODULES = [
  {
    title: 'Lead Intelligence',
    tagline: 'Capture, qualify and prioritise every inbound lead automatically.',
    capabilities: ['Lead capture', 'AI qualification', 'Lead scoring', 'Pipeline', 'Dashboard', 'Analytics', 'Notifications'],
  },
  {
    title: 'AI Sales Copilot',
    tagline: 'An assistant that drafts, prepares and follows up so reps close faster.',
    capabilities: ['Sales assistant', 'Proposal generator', 'Meeting prep', 'Calendar', 'AI notes', 'AI tasks'],
  },
  {
    title: 'Customer Success',
    tagline: 'Turn closed deals into delivery, billing and long-term revenue.',
    capabilities: ['Customers', 'Projects', 'Quotes', 'Invoices', 'Documents', 'Team', 'Client portal', 'Revenue analytics'],
  },
  {
    title: 'Revenue OS',
    tagline: 'Automate the whole business with agents, RAG and an open platform.',
    capabilities: ['Workflow builder', 'AI agents', 'Knowledge base', 'Website training', 'Integrations', 'API platform', 'Webhooks', 'Multi-tenant', 'Audit logs'],
  },
];

export default function Platform() {
  const [open, setOpen] = useState(0);
  const total = MODULES.reduce((n, m) => n + m.capabilities.length, 0);

  return (
    <section id="platform" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-6 items-end border-t border-coal/15 pt-10 sm:pt-14">
          <h2 className="lp-d2 col-span-12 lg:col-span-7">
            <Index n="03" />
            One OS for the <span className="text-signal-ink">whole</span> revenue lifecycle.
          </h2>
          <p className="col-span-12 lg:col-start-9 lg:col-span-4 text-[17px] leading-[1.6] text-coal/75">
            Four products, {total} capabilities. Start with lead intelligence and switch on the
            rest as you grow. Every module shares one data model, one timeline and one set of
            agents.
          </p>
        </div>

        <Rise className="mt-16 sm:mt-20">
          <ul className="border-b border-coal/15">
            {MODULES.map((m, i) => {
              const isOpen = open === i;
              return (
                <li key={m.title} className="border-t border-coal/15">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setOpen(i)}
                    aria-expanded={isOpen}
                    className="group w-full grid grid-cols-12 gap-4 items-baseline py-7 sm:py-9 text-left"
                  >
                    <span className="col-span-2 sm:col-span-1 lp-mono text-[13px] text-stone-500">0{i + 1}</span>
                    <span
                      className={`col-span-10 sm:col-span-6 text-[30px] sm:text-[44px] leading-[1] tracking-[-0.04em] transition-colors ${
                        isOpen ? 'text-coal' : 'text-coal/70 group-hover:text-coal'
                      }`}
                    >
                      {m.title}
                    </span>
                    <span className="hidden sm:block col-span-4 text-[15px] text-coal/70 leading-snug">{m.tagline}</span>
                    <span className="hidden sm:flex col-span-1 justify-end">
                      <span
                        className={`w-9 h-9 rounded-full grid place-items-center border transition-all duration-500 ${
                          isOpen ? 'bg-signal border-signal text-coal rotate-45' : 'border-coal/20 text-coal'
                        }`}
                      >
                        <svg viewBox="0 0 12 12" className="w-3 h-3"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" /></svg>
                      </span>
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-12 gap-4 pb-9">
                        <p className="sm:hidden col-span-12 text-[15px] text-coal/70">{m.tagline}</p>
                        <ul className="col-span-12 sm:col-start-2 sm:col-span-11 flex flex-wrap gap-2">
                          {m.capabilities.map((c) => (
                            <li key={c} className="text-[14px] px-3.5 py-2 rounded-full bg-paper-2 border border-coal/10">
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Rise>
      </div>
    </section>
  );
}
