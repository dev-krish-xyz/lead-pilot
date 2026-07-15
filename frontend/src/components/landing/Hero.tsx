import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Building2, Mail } from 'lucide-react';
import ScoreRing from '../ui/ScoreRing';
import Badge from '../ui/Badge';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* Ambient gradient mesh */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.16),transparent_60%)]" />
        <div className="absolute top-24 -left-40 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(59,130,246,0.12),transparent_65%)]" />
        <div className="absolute top-10 -right-32 w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(139,92,246,0.12),transparent_65%)]" />
      </div>

      <div className="max-w-content mx-auto px-6">
        {/* Eyebrow */}
        <div className="flex justify-center">
          <div className="animate-fade-up inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white/80 backdrop-blur ring-1 ring-slate-900/[0.06] shadow-soft">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold">
              <Sparkles className="w-3 h-3" />
              New
            </span>
            <span className="text-sm text-slate-600">AI qualification in under 3 seconds</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up delay-1 mt-9 text-center font-semibold text-ink-900 text-display-sm sm:text-display lg:text-display-lg">
          Turn every lead into
          <br />
          <span className="text-gradient">a qualified opportunity.</span>
        </h1>

        {/* Subhead */}
        <p className="animate-fade-up delay-2 mt-7 text-center text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed tracking-[-0.01em]">
          LeadPilot captures, scores, and routes inbound leads automatically — with
          AI qualification, pipeline automation, and instant alerts on the ones that matter.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up delay-3 mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/submit"
            className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-ink-900 rounded-2xl shadow-card hover:shadow-float hover:-translate-y-0.5 transition-all"
          >
            Start qualifying free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            to="/app"
            className="inline-flex items-center px-6 py-3.5 text-sm font-semibold text-slate-700 bg-white ring-1 ring-slate-900/[0.08] rounded-2xl shadow-soft hover:ring-slate-900/[0.14] hover:-translate-y-0.5 transition-all"
          >
            View live dashboard
          </Link>
        </div>

        <p className="animate-fade-in delay-4 mt-5 text-center text-xs text-slate-400 tracking-wide">
          No credit card required · Powered by Llama 3.3 70B
        </p>

        {/* Product mock */}
        <div className="animate-fade-up delay-5 mt-20 relative max-w-4xl mx-auto">
          <ProductMock />
        </div>
      </div>
    </section>
  );
}

// ── Floating dashboard preview ────────────────────────────────────────────────

function ProductMock() {
  return (
    <div className="relative">
      {/* Soft colored halo behind card */}
      <div className="absolute -inset-x-16 -top-10 h-40 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.18),transparent_70%)] blur-2xl" />

      <div className="relative rounded-3xl bg-white/90 backdrop-blur ring-1 ring-slate-900/[0.07] shadow-float overflow-hidden">
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-5 py-3.5 border-b border-slate-900/[0.06] bg-slate-50/70">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          <div className="ml-4 flex-1 max-w-xs mx-auto px-3 py-1 rounded-md bg-white ring-1 ring-slate-900/[0.05] text-center text-[11px] text-slate-400">
            app.leadpilot.ai/dashboard
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 bg-gradient-to-b from-white to-slate-50/60">
          {/* Stat tiles */}
          <div className="grid grid-cols-3 gap-3">
            <MockStat label="Total Leads" value="1,284" trend="+12%" />
            <MockStat label="Hot Leads"   value="196"   trend="+8%" accent />
            <MockStat label="Avg. Score"  value="72"    trend="+3.4" />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {/* Featured lead card */}
            <div className="col-span-2 rounded-2xl bg-white ring-1 ring-slate-900/[0.06] shadow-soft p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-semibold text-ink-900">Sarah Chen</div>
                  <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                    <Building2 className="w-3 h-3" /> Northwind Analytics
                  </div>
                </div>
                <ScoreRing score={94} size={46} />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                <Badge type="status" value="QUALIFIED" />
                <Badge type="urgency" value="Critical" />
                <Badge type="budget" value="Enterprise" />
              </div>
              <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                High-intent enterprise lead. Clear budget, urgent timeline, strong fit
                for the AI automation package.
              </p>
            </div>

            {/* Email draft peek */}
            <div className="rounded-2xl bg-ink-900 p-4 text-white relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-brand-500/25 blur-2xl rounded-full" />
              <div className="relative">
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <Mail className="w-3.5 h-3.5" /> AI Draft
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-slate-300">
                  Hi Sarah — noticed Northwind is scaling its analytics team fast…
                </p>
                <div className="mt-3 h-1.5 w-3/4 bg-white/15 rounded-full" />
                <div className="mt-1.5 h-1.5 w-1/2 bg-white/10 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MockStat({
  label, value, trend, accent,
}: {
  label: string; value: string; trend: string; accent?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white ring-1 ring-slate-900/[0.06] shadow-soft p-4">
      <div className="text-xs text-slate-400">{label}</div>
      <div className="flex items-baseline gap-1.5 mt-1">
        <span className={accent ? 'text-2xl font-semibold text-brand-600' : 'text-2xl font-semibold text-ink-900'}>
          {value}
        </span>
        <span className="text-[10px] font-medium text-emerald-500">{trend}</span>
      </div>
    </div>
  );
}
