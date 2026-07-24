import Reveal from './Reveal';

const STATS = [
  { value: '< 3s',  label: 'Average time to qualify a lead' },
  { value: '100%',  label: 'Of leads scored automatically' },
  { value: '6,000', label: 'Free AI qualifications per day' },
  { value: '80+',   label: 'Score that triggers a Slack alert' },
];

export default function StatsBand() {
  return (
    <section className="py-24 sm:py-32 bg-ink-900 text-white overflow-hidden relative">
      {/* hairline grid + glows */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[28rem] h-[28rem] bg-brand-600/25 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-1/5 w-[26rem] h-[26rem] bg-violet-600/20 blur-[100px] rounded-full" />
      </div>

      <div className="relative max-w-content mx-auto px-6">
        <Reveal className="max-w-2xl">
          <h2 className="text-display-sm sm:text-[2.75rem] leading-[1.06] tracking-tighter font-bold">
            Built for speed,
            <br />
            priced for <span className="font-editorial font-normal bg-gradient-to-r from-brand-300 to-violet-300 bg-clip-text text-transparent">everyone.</span>
          </h2>
          <p className="mt-5 text-slate-400 text-lg leading-relaxed tracking-[-0.01em]">
            Running on a free, OpenAI-compatible LLM — you get enterprise-grade
            qualification without an enterprise invoice.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="relative" delay={i * 110}>
              <div className="absolute -left-3 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent hidden lg:block first:hidden" />
              <div className="text-5xl sm:text-6xl font-semibold tracking-tighter bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
                {s.value}
              </div>
              <div className="mt-3 text-sm text-slate-400 leading-snug max-w-[11rem]">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
