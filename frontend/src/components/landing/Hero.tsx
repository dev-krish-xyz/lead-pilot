import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Building2, Mail } from 'lucide-react';
import ScoreRing from '../ui/ScoreRing';
import Badge from '../ui/Badge';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Ambient gradient mesh */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-b from-blue-100/60 via-violet-50/40 to-transparent blur-3xl rounded-full" />
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-emerald-100/40 blur-3xl rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Eyebrow */}
        <div className="flex justify-center">
          <div className="animate-fade-up inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full bg-white ring-1 ring-slate-200/80 shadow-sm">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
              <Sparkles className="w-3 h-3" />
              New
            </span>
            <span className="text-sm text-slate-600">AI qualification in under 3 seconds</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up delay-1 mt-8 text-center text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-slate-900 leading-[1.05]">
          Turn every lead into
          <br />
          <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">
            a qualified opportunity.
          </span>
        </h1>

        {/* Subhead */}
        <p className="animate-fade-up delay-2 mt-6 text-center text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          LeadPilot captures, scores, and routes inbound leads automatically — with
          AI qualification, pipeline automation, and instant alerts on the ones that matter.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up delay-3 mt-9 flex items-center justify-center gap-3">
          <Link
            to="/submit"
            className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-slate-900 rounded-full hover:bg-slate-800 shadow-lg shadow-slate-900/10 transition-all hover:shadow-xl hover:shadow-slate-900/15"
          >
            Start qualifying free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            to="/app"
            className="inline-flex items-center px-6 py-3 text-sm font-medium text-slate-700 bg-white ring-1 ring-slate-200 rounded-full hover:ring-slate-300 hover:bg-slate-50 transition-all"
          >
            View live dashboard
          </Link>
        </div>

        <p className="animate-fade-in delay-4 mt-4 text-center text-xs text-slate-400">
          No credit card required · Powered by Llama 3.3 70B
        </p>

        {/* Product mock */}
        <div className="animate-fade-up delay-5 mt-16 relative max-w-4xl mx-auto">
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
      {/* Glow under card */}
      <div className="absolute -inset-4 bg-gradient-to-b from-slate-900/5 to-transparent blur-2xl rounded-[2rem]" />

      <div className="relative rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-2xl shadow-slate-900/10 overflow-hidden">
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50/60">
          <span className="w-3 h-3 rounded-full bg-red-400/80" />
          <span className="w-3 h-3 rounded-full bg-amber-400/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 text-xs text-slate-400">app.leadpilot.ai/dashboard</span>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 grid grid-cols-3 gap-4 bg-gradient-to-b from-white to-slate-50/50">
          {/* Stat tiles */}
          <div className="col-span-3 grid grid-cols-3 gap-3">
            <MockStat label="Total Leads" value="1,284" />
            <MockStat label="Hot Leads"   value="196" accent />
            <MockStat label="Avg. Score"  value="72" />
          </div>

          {/* Featured lead card */}
          <div className="col-span-2 rounded-xl bg-white ring-1 ring-slate-200/70 p-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-800">Sarah Chen</div>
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
          <div className="rounded-xl bg-slate-900 p-4 text-white">
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
              <Mail className="w-3.5 h-3.5" /> AI Draft
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-slate-300">
              Hi Sarah — noticed Northwind is scaling its analytics team fast…
            </p>
            <div className="mt-3 h-1.5 w-3/4 bg-slate-700 rounded-full" />
            <div className="mt-1.5 h-1.5 w-1/2 bg-slate-700/70 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MockStat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-xl bg-white ring-1 ring-slate-200/70 p-3.5">
      <div className="text-xs text-slate-400">{label}</div>
      <div className={accent ? 'text-2xl font-semibold text-blue-600 mt-1' : 'text-2xl font-semibold text-slate-900 mt-1'}>
        {value}
      </div>
    </div>
  );
}
