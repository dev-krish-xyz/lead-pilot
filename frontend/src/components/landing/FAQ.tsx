import { useState } from 'react';
import { Index } from './primitives';

const FAQS = [
  {
    q: 'How does the AI qualification actually work?',
    a: 'Every submission is analysed by an LLM against your ideal-customer profile. It returns a 0–100 score with reasoning, plus structured fields (industry, company size, budget tier, urgency and pain points) in under three seconds.',
  },
  {
    q: 'Do I need to replace my existing CRM?',
    a: 'No. LeadPilot works standalone or alongside your stack. Native workflows and n8n integrations sync leads, deals and activities to the tools you already use: Slack, email, spreadsheets or your CRM.',
  },
  {
    q: 'What do the AI agents do while I sleep?',
    a: 'Agents run around the clock: qualifying new leads, drafting follow-ups, chasing overdue invoices and flagging at-risk customers. Every action lands in the activity timeline, so nothing happens without a trail.',
  },
  {
    q: 'Is my data used to train models?',
    a: 'Never. Your leads, customers and documents stay inside your workspace. Model calls are stateless. Nothing is retained or used for training.',
  },
  {
    q: 'How long does setup take?',
    a: 'Minutes. Point your lead form at LeadPilot (or use ours), connect Slack, and your first lead gets scored on arrival. The rest of the Revenue OS (projects, invoicing, agents) switches on as you grow into it.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-6 border-t border-coal/15 pt-10 sm:pt-14">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="lp-d2">
                <Index n="06" />
                Asked often.
              </h2>
              <p className="mt-5 text-[15px] text-coal/70 max-w-[32ch]">
                Something else on your mind?{' '}
                <a href="mailto:hello@leadpilot.ai" className="lp-link text-coal">
                  Write to the team
                </a>
                .
              </p>
            </div>
          </div>
          <dl className="col-span-12 lg:col-span-8 border-b border-coal/15">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-t border-coal/15">
                  <dt>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="text-[19px] sm:text-[22px] tracking-[-0.02em] leading-snug">{f.q}</span>
                      <span
                        className={`mt-1 w-7 h-7 shrink-0 rounded-full grid place-items-center border transition-all duration-500 ${
                          isOpen ? 'rotate-45 bg-coal border-coal text-paper' : 'border-coal/20'
                        }`}
                      >
                        <svg viewBox="0 0 12 12" className="w-2.5 h-2.5"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" /></svg>
                      </span>
                    </button>
                  </dt>
                  <dd
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-7 pr-12 text-[16px] leading-[1.65] text-coal/70 max-w-[62ch]">{f.a}</p>
                    </div>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
