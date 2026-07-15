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
    <section id="features" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-600">Everything in one place</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
            The full lead lifecycle,
            <br />
            automated end to end.
          </h2>
          <p className="mt-5 text-lg text-slate-500 leading-relaxed">
            From the moment a form is submitted to the follow-up email in your outbox —
            LeadPilot handles the busywork so your team only touches leads worth closing.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200/60 rounded-3xl overflow-hidden ring-1 ring-slate-200/60">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group bg-white p-8 hover:bg-slate-50/80 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
