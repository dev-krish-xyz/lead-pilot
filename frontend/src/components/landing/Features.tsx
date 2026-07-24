import {
  Brain, Sparkles, HeartHandshake, Workflow, Bot, BarChart3, ArrowUpRight,
} from 'lucide-react';
import ScoreRing from '../ui/ScoreRing';
import Badge from '../ui/Badge';
import Reveal from './Reveal';

// Disciplined palette — color earns its place. The signature brand gradient
// carries the AI surfaces; ink is the neutral workhorse; emerald appears only
// where it *means* something (growth / retention). No decorative rainbow.
const ACCENT: Record<string, string> = {
  brand:   'bg-gradient-to-br from-brand-500 via-brand-600 to-violet-600 shadow-brand-600/25',
  ink:     'bg-ink-900 shadow-slate-900/20',
  emerald: 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-600/25',
};

// Supporting features — the flagship (AI Qualification) is rendered separately below.
const FEATURES = [
  {
    icon: Sparkles,
    color: 'brand',
    title: 'AI Sales Copilot',
    body: 'Drafts proposals, preps every meeting and writes follow-ups — so reps spend time closing, not typing.',
    meta: 'Copilot',
  },
  {
    icon: HeartHandshake,
    color: 'emerald',
    title: 'Customer Success',
    body: 'Projects, invoices and health scores turn a closed deal into delivery and lasting revenue.',
    meta: 'Post-sale',
  },
  {
    icon: Workflow,
    color: 'ink',
    title: 'Workflow Automation',
    body: 'Fire native and n8n workflows on any event to sync your stack — no glue code required.',
    meta: 'Automation',
  },
  {
    icon: Bot,
    color: 'brand',
    title: 'AI Agents',
    body: 'Autonomous agents qualify leads, chase invoices and flag churn around the clock.',
    meta: '24/7',
  },
  {
    icon: BarChart3,
    color: 'ink',
    title: 'Revenue Analytics',
    body: 'Pipeline, funnel and forecast in one view — the health of the whole business at a glance.',
    meta: 'Insights',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-content mx-auto px-6">
        {/* Section header */}
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Everything in one place</p>
          <h2 className="mt-4 text-display-sm sm:text-display font-bold text-ink-900">
            Every revenue workflow,
            <br />
            automated <span className="font-editorial font-normal text-gradient animate-gradient-text">end&nbsp;to&nbsp;end.</span>
          </h2>
          <p className="mt-6 text-lg text-slate-500 leading-relaxed tracking-[-0.01em]">
            From the first inbound lead to delivery, billing and renewal — LeadPilot runs the
            busywork so your team focuses on closing and growing revenue.
          </p>
        </Reveal>

        {/* Bento grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:auto-rows-fr">
          <Reveal className="lg:col-span-2 lg:row-span-2" scale>
            <FlagshipCard />
          </Reveal>

          {FEATURES.map(({ icon, color, title, body, meta }, i) => (
            <Reveal key={title} delay={80 + i * 80}>
              <FeatureCard icon={icon} color={color} title={title} body={body} meta={meta} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Flagship card — dark, spans 2×2, anchors the grid with a live score preview ──

function FlagshipCard() {
  return (
    <div className="group relative h-full rounded-3xl bg-ink-900 text-white p-8 sm:p-10 overflow-hidden ring-1 ring-white/10 shadow-float">
      {/* mesh bloom + grain, echoing the hero */}
      <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.45),transparent_68%)] blur-2xl" />
      <div className="absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.30),transparent_70%)] blur-2xl" />
      <div className="bg-noise absolute inset-0 opacity-[0.18] mix-blend-soft-light" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />

      <div className="relative flex flex-col h-full">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-600/30">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white/10 ring-1 ring-white/15 text-[11px] font-semibold text-brand-200 backdrop-blur-sm">
            Flagship
          </span>
        </div>

        <h3 className="mt-6 text-2xl sm:text-3xl font-bold tracking-tight">AI Lead Intelligence</h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-300">
          Every lead scored 0–100 with industry, company size, budget tier, urgency and pain
          points — structured, consistent, and instant.
        </p>

        {/* Live-score mini panel */}
        <div className="mt-auto pt-8">
          <div className="gradient-border rounded-2xl bg-white/[0.06] backdrop-blur-md ring-1 ring-white/10 p-4 sm:p-5 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white">Sarah Chen</div>
                <div className="text-xs text-slate-400 mt-0.5">Northwind Analytics</div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  <Badge type="status" value="QUALIFIED" />
                  <Badge type="urgency" value="Critical" />
                  <Badge type="budget" value="Enterprise" />
                </div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="rounded-full bg-white p-1">
                  <ScoreRing score={94} size={52} />
                </div>
                <span className="text-[10px] font-medium text-slate-400">scored in 2.3s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Supporting feature card ─────────────────────────────────────────────────────

function FeatureCard({
  icon: Icon, color, title, body, meta,
}: {
  icon: typeof Bot; color: string; title: string; body: string; meta: string;
}) {
  return (
    <div className="group relative flex flex-col h-full rounded-2xl bg-white ring-1 ring-slate-900/[0.06] shadow-soft p-7 overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-card">
      {/* soft brand glow, revealed on hover */}
      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {/* top hairline accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative flex flex-col h-full">
        <div className={`w-12 h-12 rounded-xl ${ACCENT[color]} flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h3 className="mt-5 text-base font-semibold text-ink-900 tracking-tight">{title}</h3>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">{body}</p>

        {/* meta footer */}
        <div className="mt-4 pt-4 flex items-center gap-1.5 border-t border-slate-900/[0.06] text-xs font-medium text-slate-400">
          <ArrowUpRight className="w-3.5 h-3.5 text-brand-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          {meta}
        </div>
      </div>
    </div>
  );
}
