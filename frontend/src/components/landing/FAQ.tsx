import { useState } from 'react';
import { Plus } from 'lucide-react';
import clsx from 'clsx';
import Reveal from './Reveal';

const FAQS = [
  {
    q: 'How does the AI qualification actually work?',
    a: 'Every submission is analyzed by an LLM against your ideal-customer profile. It returns a 0–100 score with reasoning, plus structured fields — industry, company size, budget tier, urgency and pain points — in under 3 seconds.',
  },
  {
    q: 'Do I need to replace my existing CRM?',
    a: 'No. LeadPilot works standalone or alongside your stack. Native workflows and n8n integrations sync leads, deals and activities to the tools you already use — Slack, email, spreadsheets, or your CRM.',
  },
  {
    q: 'What do the AI agents do while I sleep?',
    a: 'Agents run around the clock: qualifying new leads, drafting follow-ups, chasing overdue invoices and flagging at-risk customers. Every action lands in the activity timeline, so nothing happens without a trail.',
  },
  {
    q: 'Is my data used to train models?',
    a: 'Never. Your leads, customers and documents stay inside your workspace. Model calls are stateless — nothing is retained or used for training.',
  },
  {
    q: 'How long does setup take?',
    a: 'Minutes. Point your lead form at LeadPilot (or use ours), connect Slack, and your first lead gets scored on arrival. The full Revenue OS — projects, invoicing, agents — activates as you grow into it.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-content mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr,1.4fr] gap-12 lg:gap-20">
          {/* Left: header */}
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">FAQ</p>
            <h2 className="mt-4 text-display-sm sm:text-display font-bold text-ink-900">
              Questions,
              <br />
              <span className="font-editorial font-normal text-gradient">answered.</span>
            </h2>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed tracking-[-0.01em]">
              Everything teams ask before switching their revenue engine to LeadPilot.
            </p>
          </Reveal>

          {/* Right: accordion */}
          <Reveal delay={120}>
            <div className="divide-y divide-slate-900/[0.06] border-y border-slate-900/[0.06]">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="w-full flex items-center justify-between gap-6 py-5 text-left group"
                    >
                      <span className={clsx(
                        'text-[15px] sm:text-base font-semibold tracking-tight transition-colors',
                        isOpen ? 'text-ink-900' : 'text-slate-700 group-hover:text-ink-900',
                      )}>
                        {f.q}
                      </span>
                      <span className={clsx(
                        'flex-shrink-0 w-7 h-7 rounded-full ring-1 flex items-center justify-center transition-all duration-300',
                        isOpen
                          ? 'bg-ink-900 ring-ink-900 rotate-45'
                          : 'bg-white ring-slate-900/[0.1] group-hover:ring-slate-900/[0.2]',
                      )}>
                        <Plus className={clsx('w-3.5 h-3.5 transition-colors', isOpen ? 'text-white' : 'text-slate-500')} />
                      </span>
                    </button>

                    {/* smooth height animation via grid rows */}
                    <div className={clsx(
                      'grid transition-[grid-template-rows] duration-300 ease-out',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}>
                      <div className="overflow-hidden">
                        <p className="pb-6 pr-10 text-[15px] text-slate-500 leading-relaxed">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
