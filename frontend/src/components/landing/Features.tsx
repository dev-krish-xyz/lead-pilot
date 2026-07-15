import {
  Brain, Workflow, Bell, Mail, KanbanSquare, Gauge,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Brain,
    title: 'AI Qualification',
    body: 'Every lead scored 0–100 with industry, company size, budget tier, urgency and pain points — structured, consistent, instant.',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    body: 'Fire an n8n webhook on every submission to sync your CRM, trigger sequences, or book meetings — no glue code.',
  },
  {
    icon: Bell,
    title: 'Hot-Lead Alerts',
    body: 'When a lead scores 80+, your team gets a rich Slack alert in seconds — so you reach out while intent is highest.',
  },
  {
    icon: Mail,
    title: 'AI Email Drafts',
    body: 'A personalized, human-sounding follow-up is drafted for every lead. Review, tweak, send — never from scratch.',
  },
  {
    icon: KanbanSquare,
    title: 'Visual Pipeline',
    body: 'Drag leads from New to Won across a clean kanban. Status changes are logged to a full activity timeline.',
  },
  {
    icon: Gauge,
    title: 'Live Dashboard',
    body: 'Total leads, hot leads, average score and pipeline breakdown — the health of your funnel at a glance.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-content mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-brand-600 tracking-wide">Everything in one place</p>
          <h2 className="mt-4 text-display-sm sm:text-display font-bold text-ink-900">
            The full lead lifecycle,
            <br />
            automated <span className="font-editorial font-normal text-gradient">end&nbsp;to&nbsp;end.</span>
          </h2>
          <p className="mt-6 text-lg text-slate-500 leading-relaxed tracking-[-0.01em]">
            From the moment a form is submitted to the follow-up email in your outbox —
            LeadPilot handles the busywork so your team only touches leads worth closing.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group relative rounded-2xl bg-white ring-1 ring-slate-900/[0.06] shadow-soft p-7 overflow-hidden transition-all hover:-translate-y-1 hover:shadow-card"
            >
              {/* soft gradient glow, revealed on hover */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.28),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* top hairline accent */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-600/25 transition-transform group-hover:scale-105 group-hover:-rotate-3">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink-900 tracking-tight">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
