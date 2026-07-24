import Reveal from './Reveal';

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
      <div className="max-w-content mx-auto px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">How it works</p>
          <h2 className="mt-4 text-display-sm sm:text-display font-bold text-ink-900">
            Three steps. Zero <span className="font-editorial font-normal text-gradient">busywork.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-3 gap-x-8 gap-y-14 relative">
          {/* connector line */}
          <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent" />

          {STEPS.map((s, i) => (
            <Reveal key={s.n} className="relative text-center" delay={i * 130}>
              <div className="mx-auto w-16 h-16 rounded-2xl bg-white ring-1 ring-slate-900/[0.08] shadow-soft flex items-center justify-center text-lg font-semibold text-ink-900 relative transition-transform duration-300 hover:-translate-y-1">
                <span className="text-gradient">{s.n}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-ink-900 tracking-tight">{s.title}</h3>
              <p className="mt-2.5 text-[15px] text-slate-500 leading-relaxed max-w-xs mx-auto">
                {s.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
