import { Rise, SectionMark } from './primitives';

const STATS = [
  { value: '<3', unit: 's', label: 'Average time to qualify a lead' },
  { value: '100', unit: '%', label: 'Of inbound leads scored automatically' },
  { value: '6k', unit: '/day', label: 'Free AI qualifications included' },
  { value: '24', unit: '/7', label: 'Agents qualifying, chasing and flagging' },
];

export default function StatsBand() {
  return (
    <section className="relative bg-coal text-paper py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 lp-dots-dark opacity-70 pointer-events-none" />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionMark index="04" label="By the numbers" dark />
        <div className="mt-12 sm:mt-16 grid grid-cols-12 gap-6 items-end">
          <h2 className="lp-d2 col-span-12 lg:col-span-8">
            Built for speed. Priced for <span className="lp-serif text-signal">everyone.</span>
          </h2>
          <p className="col-span-12 lg:col-span-4 text-[17px] leading-[1.6] text-paper/60">
            Runs on any OpenAI-compatible model — enterprise-grade qualification without an
            enterprise invoice.
          </p>
        </div>

        <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 border-t border-paper/15">
          {STATS.map((s, i) => (
            <Rise
              key={s.label}
              delay={i * 90}
              className={`pt-8 pb-2 pr-6 ${i % 2 === 1 ? 'pl-6 border-l border-paper/15' : ''} ${
                i === 2 ? 'lg:pl-6 lg:border-l border-paper/15' : ''
              } ${i >= 2 ? 'mt-10 lg:mt-0' : ''}`}
            >
              <div className="flex items-start">
                <span className="text-[64px] sm:text-[96px] leading-[0.85] tracking-[-0.06em] font-medium tabular-nums">
                  {s.value}
                </span>
                <span className="lp-mono text-[14px] sm:text-[18px] text-signal mt-1 ml-1">{s.unit}</span>
              </div>
              <p className="mt-5 text-[14px] text-paper/55 max-w-[22ch] leading-snug">{s.label}</p>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
