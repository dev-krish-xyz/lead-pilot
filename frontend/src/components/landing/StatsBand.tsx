import { Index, Rise } from './primitives';

const STATS = [
  { value: '<3', unit: 's', label: 'Average time to qualify a lead' },
  { value: '100', unit: '%', label: 'Of inbound leads scored automatically' },
  { value: '6k', unit: '/day', label: 'Free AI qualifications included' },
  { value: '24', unit: '/7', label: 'Agents qualifying, chasing and flagging' },
];

export default function StatsBand() {
  return (
    <section className="lp-dark relative bg-coal text-paper py-24 sm:py-32 overflow-hidden">
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-6 items-end border-t border-paper/15 pt-10 sm:pt-14">
          <h2 className="lp-d2 col-span-12 lg:col-span-8">
            <Index n="04" />
            Built for speed. Priced for <span className="text-signal">everyone.</span>
          </h2>
          <p className="col-span-12 lg:col-span-4 text-[17px] leading-[1.6] text-paper/60">
            Runs on any OpenAI-compatible model: enterprise-grade qualification without an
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
              <p className="mt-5 text-[14px] text-paper/60 max-w-[22ch] leading-snug">{s.label}</p>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
