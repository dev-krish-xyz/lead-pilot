import { Check } from 'lucide-react';
import ScoreRing from '../ui/ScoreRing';
import Badge from '../ui/Badge';

export default function Showcase() {
  return (
    <section id="workflow" className="py-24 sm:py-32 bg-slate-50/70 border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-6 space-y-28">

        {/* ── Block 1: AI Qualification ─────────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-sm font-medium text-blue-600">AI Qualification</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
              Know exactly who to call first.
            </h2>
            <p className="mt-5 text-lg text-slate-500 leading-relaxed">
              LeadPilot reads each submission and returns a structured assessment in seconds —
              so your best-fit leads never sit in a queue.
            </p>
            <ul className="mt-7 space-y-3">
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
                  <span className="text-sm text-slate-600">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-br from-blue-100/50 to-transparent blur-3xl rounded-full -z-10" />
            <div className="rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-xl shadow-slate-900/5 p-6">
              <div className="flex items-center gap-4">
                <ScoreRing score={94} size={72} />
                <div>
                  <div className="text-sm font-semibold text-slate-800">Sarah Chen</div>
                  <div className="text-xs text-slate-400">Northwind Analytics · United States</div>
                  <div className="flex gap-1.5 mt-2">
                    <Badge type="urgency" value="Critical" />
                    <Badge type="budget" value="Enterprise" />
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
                <Field label="Industry" value="Data & Analytics" />
                <Field label="Company Size" value="Large (51–200)" />
                <Field label="Recommended" value="AI Automation" />
                <Field label="Budget Tier" value="Enterprise" />
              </div>

              <div className="mt-5">
                <div className="text-xs font-medium text-slate-400 mb-2">Pain Points</div>
                <div className="flex flex-wrap gap-1.5">
                  {['Manual lead triage', 'Slow response time', 'No scoring'].map((p) => (
                    <span key={p} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Block 2: Pipeline (reversed) ──────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Visual first on desktop */}
          <div className="relative lg:order-1 order-2">
            <div className="absolute -inset-6 bg-gradient-to-br from-violet-100/50 to-transparent blur-3xl rounded-full -z-10" />
            <div className="rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-xl shadow-slate-900/5 p-5">
              <div className="grid grid-cols-3 gap-3">
                <MiniColumn title="Qualified" count={12} tone="blue"   heights={[70, 50, 40]} />
                <MiniColumn title="Contacted" count={8}  tone="violet" heights={[60, 44]} />
                <MiniColumn title="Won"       count={5}  tone="emerald" heights={[54, 38, 30]} />
              </div>
            </div>
          </div>

          <div className="lg:order-2 order-1">
            <p className="text-sm font-medium text-violet-600">Pipeline & Automation</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
              Every stage, automated and visible.
            </h2>
            <p className="mt-5 text-lg text-slate-500 leading-relaxed">
              New leads land as Qualified automatically. Move them through the pipeline
              with a click — while n8n and Slack keep the rest of your stack in sync.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'Six-stage kanban from New to Won',
                'n8n webhook fires on every new lead',
                'Slack alerts the instant a hot lead arrives',
                'Full activity timeline on every record',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-violet-600" />
                  </span>
                  <span className="text-sm text-slate-600">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-medium text-slate-400">{label}</div>
      <div className="text-sm text-slate-800 mt-0.5">{value}</div>
    </div>
  );
}

const TONE: Record<string, string> = {
  blue: 'bg-blue-200',
  violet: 'bg-violet-200',
  emerald: 'bg-emerald-200',
};

function MiniColumn({
  title, count, tone, heights,
}: {
  title: string; count: number; tone: string; heights: number[];
}) {
  return (
    <div className="rounded-xl bg-slate-50 ring-1 ring-slate-200/60 p-3">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-slate-600">{title}</span>
        <span className="text-xs text-slate-400">{count}</span>
      </div>
      <div className="space-y-2">
        {heights.map((h, i) => (
          <div key={i} className="rounded-lg bg-white ring-1 ring-slate-200/70 p-2">
            <div className={`h-1.5 rounded-full ${TONE[tone]}`} style={{ width: `${h}%` }} />
            <div className="mt-1.5 h-1 w-1/2 bg-slate-100 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
