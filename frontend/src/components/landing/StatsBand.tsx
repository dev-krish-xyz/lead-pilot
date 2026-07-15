const STATS = [
  { value: '< 3s',  label: 'Average time to qualify a lead' },
  { value: '100%',  label: 'Of leads scored automatically' },
  { value: '6,000', label: 'Free AI qualifications per day' },
  { value: '80+',   label: 'Score that triggers a Slack alert' },
];

export default function StatsBand() {
  return (
    <section className="py-24 sm:py-28 bg-slate-900 text-white overflow-hidden relative">
      {/* subtle grid glow */}
      <div className="absolute inset-0 -z-0 opacity-40">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600/20 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
            Built for speed, priced for everyone.
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Running on a free, OpenAI-compatible LLM — you get enterprise-grade
            qualification without an enterprise invoice.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-4xl sm:text-5xl font-semibold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-slate-400 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
