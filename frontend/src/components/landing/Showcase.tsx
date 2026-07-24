import { Check } from 'lucide-react';
import ScoreRing from '../ui/ScoreRing';
import Badge from '../ui/Badge';
import Reveal from './Reveal';

export default function Showcase() {
  return (
    <section id="workflow" className="py-24 sm:py-32 scroll-mt-20 bg-slate-50/60 border-y border-slate-900/[0.05]">
      <div className="max-w-content mx-auto px-6 space-y-28 sm:space-y-36">

        {/* ── Block 1: AI Qualification ─────────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">AI Qualification</p>
            <h2 className="mt-4 text-display-sm sm:text-[2.75rem] leading-[1.08] tracking-tighter font-bold text-ink-900">
              Know exactly who to call <span className="font-editorial font-normal text-gradient">first.</span>
            </h2>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed tracking-[-0.01em]">
              LeadPilot reads each submission and returns a structured assessment in seconds —
              so your best-fit leads never sit in a queue.
            </p>
            <ul className="mt-8 space-y-3.5">
              {[
                'A precise 0–100 score with reasoning you can trust',
                'Industry, company size, budget tier and urgency',
                'Pain points extracted straight from their message',
                'A recommended service and a 2-line summary',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-emerald-600" />
                  </span>
                  <span className="text-[15px] text-slate-600">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Visual */}
          <Reveal className="relative" delay={140} scale>
            <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.14),transparent_70%)] blur-2xl -z-10" />
            <div className="rounded-3xl bg-white ring-1 ring-slate-900/[0.07] shadow-card p-6 sm:p-7 transition-transform duration-500 hover:-translate-y-1">
              <div className="flex items-center gap-5">
                <ScoreRing score={94} size={76} />
                <div>
                  <div className="text-base font-semibold text-ink-900 tracking-tight">Sarah Chen</div>
                  <div className="text-xs text-slate-400 mt-0.5">Northwind Analytics · United States</div>
                  <div className="flex gap-1.5 mt-2.5">
                    <Badge type="urgency" value="Critical" />
                    <Badge type="budget" value="Enterprise" />
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
                <Field label="Industry" value="Data & Analytics" />
                <Field label="Company Size" value="Large (51–200)" />
                <Field label="Recommended" value="AI Automation" />
                <Field label="Budget Tier" value="Enterprise" />
              </div>

              <div className="mt-6 pt-6 border-t border-slate-900/[0.06]">
                <div className="text-xs font-medium text-slate-400 mb-2.5">Pain Points</div>
                <div className="flex flex-wrap gap-1.5">
                  {['Manual lead triage', 'Slow response time', 'No scoring'].map((p) => (
                    <span key={p} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded-lg">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ── Block 2: Pipeline (reversed) ──────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Visual first on desktop */}
          <Reveal className="relative lg:order-1 order-2" delay={140} scale>
            <div className="absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.14),transparent_70%)] blur-2xl -z-10" />
            <div className="rounded-3xl bg-white ring-1 ring-slate-900/[0.07] shadow-card p-5 sm:p-6 transition-transform duration-500 hover:-translate-y-1">
              <div className="grid grid-cols-3 gap-3">
                <MiniColumn title="Qualified" count={12} tone="brand"   heights={[70, 50, 40]} />
                <MiniColumn title="Contacted" count={8}  tone="violet"  heights={[60, 44]} />
                <MiniColumn title="Won"       count={5}  tone="emerald" heights={[54, 38, 30]} />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:order-2 order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Pipeline &amp; Automation</p>
            <h2 className="mt-4 text-display-sm sm:text-[2.75rem] leading-[1.08] tracking-tighter font-bold text-ink-900">
              Every stage, automated and <span className="font-editorial font-normal text-gradient">visible.</span>
            </h2>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed tracking-[-0.01em]">
              New leads land as Qualified automatically. Move them through the pipeline
              with a click — while n8n and Slack keep the rest of your stack in sync.
            </p>
            <ul className="mt-8 space-y-3.5">
              {[
                'Six-stage kanban from New to Won',
                'n8n webhook fires on every new lead',
                'Slack alerts the instant a hot lead arrives',
                'Full activity timeline on every record',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-brand-600" />
                  </span>
                  <span className="text-[15px] text-slate-600">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-medium text-slate-400">{label}</div>
      <div className="text-sm text-ink-900 mt-1 font-medium">{value}</div>
    </div>
  );
}

const TONE: Record<string, string> = {
  brand: 'bg-brand-300',
  violet: 'bg-violet-300',
  emerald: 'bg-emerald-300',
};

function MiniColumn({
  title, count, tone, heights,
}: {
  title: string; count: number; tone: string; heights: number[];
}) {
  return (
    <div className="rounded-2xl bg-slate-50 ring-1 ring-slate-900/[0.05] p-3">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-600">{title}</span>
        <span className="text-xs text-slate-400 tabular-nums">{count}</span>
      </div>
      <div className="space-y-2">
        {heights.map((h, i) => (
          <div key={i} className="rounded-xl bg-white ring-1 ring-slate-900/[0.05] p-2.5">
            <div className={`h-1.5 rounded-full ${TONE[tone]}`} style={{ width: `${h}%` }} />
            <div className="mt-1.5 h-1 w-1/2 bg-slate-100 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
