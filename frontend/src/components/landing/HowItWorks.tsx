const STEPS = [
  {
    n: '01',
    title: 'Capture',
    body: 'A prospect submits your lead form. LeadPilot validates and stores it instantly, then fires your n8n workflow.',
  },
  {
    n: '02',
    title: 'Qualify',
    body: 'The AI scores the lead 0–100, extracts industry, budget, urgency and pain points, and drafts a follow-up email.',
  },
  {
    n: '03',
    title: 'Act',
    body: 'Hot leads trigger a Slack alert. Everything lands on your dashboard and pipeline, ready for your team to close.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium text-blue-600">How it works</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
            Three steps. Zero busywork.
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 relative">
          {/* connector line */}
          <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

          {STEPS.map((s) => (
            <div key={s.n} className="relative text-center">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm flex items-center justify-center text-lg font-semibold text-slate-900">
                {s.n}
              </div>
              <h3 className="mt-6 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
