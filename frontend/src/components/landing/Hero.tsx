import { Link } from 'react-router-dom';
import {
  ArrowRight, Sparkles, Star, Bell, Zap, Trophy, Bot, TrendingUp,
} from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-28 sm:pt-44 sm:pb-36">
      {/* ── Mesh bloom background (muted mesh + film grain, OpenAI-style) ──── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Soft organic mesh, drifting almost imperceptibly */}
        <div className="hero-bloom animate-aurora-slow absolute inset-x-0 -top-[10%] h-[125%] blur-[40px]" />
        {/* Film grain overlay — kills banding, adds premium texture */}
        <div className="bg-noise absolute inset-0 opacity-[0.22] mix-blend-soft-light" />
        {/* Faint top highlight + bottom fade to white */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-white" />
      </div>

      <div className="relative z-10 max-w-content mx-auto px-6">
        {/* Eyebrow */}
        <div className="flex justify-center">
          <div className="gradient-border animate-fade-up inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md shadow-soft">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-gradient text-white text-xs font-semibold">
              <Sparkles className="w-3 h-3" />
              New
            </span>
            <span className="text-sm text-slate-600 font-medium">From AI qualification to a full Revenue OS</span>
          </div>
        </div>

        {/* Headline — sans + editorial serif accent */}
        <h1 className="animate-fade-up delay-1 mt-9 text-center font-bold text-ink-900 text-display-sm sm:text-display lg:text-display-lg">
          Your entire revenue
          <br />
          <span>engine, on </span>
          <span className="font-editorial font-normal text-gradient pr-1">autopilot.</span>
        </h1>

        {/* Subhead */}
        <p className="animate-fade-up delay-2 mt-7 text-center text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          LeadPilot captures, qualifies, and converts customers end to end — AI lead
          intelligence, a sales copilot, and customer success, unified in one Revenue OS.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up delay-3 mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/submit"
            className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white rounded-2xl bg-ink-900 shadow-card hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-float transition-all"
          >
            Start free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            to="/app"
            className="inline-flex items-center px-6 py-3.5 text-sm font-semibold text-slate-700 bg-white ring-1 ring-slate-900/[0.08] rounded-2xl shadow-soft hover:ring-slate-900/[0.16] hover:-translate-y-0.5 transition-all"
          >
            View live dashboard
          </Link>
        </div>

        {/* Social proof */}
        <div className="animate-fade-in delay-4 mt-9 flex flex-col sm:flex-row items-center justify-center gap-x-5 gap-y-3">
          <div className="flex -space-x-2.5">
            {AVATARS.map((a) => (
              <img
                key={a.src}
                src={a.src}
                alt=""
                className="w-9 h-9 rounded-full ring-2 ring-white object-cover"
                loading="lazy"
              />
            ))}
          </div>
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Trusted by <span className="font-semibold text-ink-900">2,000+</span> revenue teams
            </p>
          </div>
        </div>

        {/* Product mock + floating cards */}
        <div className="animate-fade-up delay-5 mt-20 relative max-w-4xl mx-auto">
          {/* Floating: Slack hot-lead alert (top-left) */}
          <div className="hidden lg:block absolute -left-14 top-10 z-20 animate-float">
            <FloatCard>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                  <Bell className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-ink-900">🔥 Hot lead — 94/100</div>
                  <div className="text-[11px] text-slate-400">Slack · just now</div>
                </div>
              </div>
            </FloatCard>
          </div>

          {/* Floating: deal won (top-right) */}
          <div className="hidden lg:block absolute -right-12 top-24 z-20 animate-float delay-2">
            <FloatCard>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-ink-900">Deal won · +$48k</div>
                  <div className="text-[11px] text-slate-400">Northwind · closed by AI</div>
                </div>
              </div>
            </FloatCard>
          </div>

          {/* Floating: pipeline chip (bottom-left) */}
          <div className="hidden lg:block absolute -left-10 bottom-8 z-20 animate-float delay-4">
            <FloatCard>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-semibold text-ink-900">$2.4M in pipeline</span>
              </div>
            </FloatCard>
          </div>

          <ProductMock />
        </div>
      </div>
    </section>
  );
}

// Stock placeholder portraits (randomuser.me) — stand-ins for real customer
// photos until testimonial headshots are collected.
const AVATARS = [
  { src: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { src: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { src: 'https://randomuser.me/api/portraits/women/68.jpg' },
  { src: 'https://randomuser.me/api/portraits/men/86.jpg' },
  { src: 'https://randomuser.me/api/portraits/women/21.jpg' },
];

// ── Floating glass card ───────────────────────────────────────────────────────

function FloatCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="gradient-border rounded-2xl bg-white/80 backdrop-blur-xl px-3.5 py-2.5 shadow-float ring-1 ring-slate-900/[0.04]">
      {children}
    </div>
  );
}

// ── Floating Revenue OS preview ───────────────────────────────────────────────

const REV_BARS = [40, 52, 48, 63, 72, 69, 88, 94, 81];
const AGENTS = ['Lead Qualifier', 'Follow-up Writer', 'Meeting Prep', 'Churn Watcher'];

function ProductMock() {
  const maxBar = Math.max(...REV_BARS);
  return (
    <div className="relative">
      {/* Soft muted halo behind card */}
      <div className="absolute -inset-x-16 -top-12 h-52 bg-[radial-gradient(ellipse_at_center,rgba(165,180,252,0.30),rgba(196,181,253,0.14)_45%,transparent_72%)] blur-2xl" />

      <div className="relative rounded-3xl bg-white/90 backdrop-blur ring-1 ring-slate-900/[0.07] shadow-float overflow-hidden">
        {/* gradient top hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />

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
          {/* Stat tiles — spanning the whole OS, not just leads */}
          <div className="grid grid-cols-4 gap-3">
            <MockStat label="Revenue"   value="$128k" delta="+14%" />
            <MockStat label="Pipeline"  value="$2.4M" delta="+9%"  />
            <MockStat label="Customers" value="218"   delta="+12"  />
            <MockStat label="Win Rate"  value="34%"   delta="+3.4" />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {/* Revenue chart */}
            <div className="col-span-2 rounded-2xl bg-white ring-1 ring-slate-900/[0.06] shadow-soft p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-ink-900">Revenue</div>
                <div className="text-[11px] text-slate-400">Last 9 months</div>
              </div>
              <div className="mt-4 flex items-end gap-1.5 sm:gap-2 h-24">
                {REV_BARS.map((b, i) => (
                  <div key={i} className="flex-1 h-full flex items-end">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-brand-500 to-violet-500"
                      style={{ height: `${(b / maxBar) * 100}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* AI agents live */}
            <div className="rounded-2xl bg-ink-900 p-4 text-white relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-brand-500/30 blur-2xl rounded-full" />
              <div className="relative">
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <Bot className="w-3.5 h-3.5" /> AI Agents
                </div>
                <div className="mt-3 space-y-2.5">
                  {AGENTS.map((a, i) => (
                    <div key={a} className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-300 truncate">{a}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${i < 3 ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Values stay a strong neutral ink; only the delta carries color — and it
// carries meaning (green = up). Restraint reads premium; a 4-color row reads AI.
function MockStat({
  label, value, delta,
}: {
  label: string; value: string; delta: string;
}) {
  return (
    <div className="rounded-2xl bg-white ring-1 ring-slate-900/[0.06] shadow-soft p-3.5">
      <div className="text-[11px] text-slate-400">{label}</div>
      <div className="flex items-baseline gap-1.5 mt-1">
        <span className="text-lg sm:text-xl font-bold tracking-tight text-ink-900">{value}</span>
        <span className="text-[10px] font-semibold text-emerald-500">{delta}</span>
      </div>
    </div>
  );
}
