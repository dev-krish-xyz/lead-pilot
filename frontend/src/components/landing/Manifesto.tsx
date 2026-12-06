import { SectionMark, useScrollProgress } from './primitives';

// Each token lights up as the paragraph travels through the viewport.
// `em` tokens are set in the italic serif + signal ink.
const TEXT: { t: string; em?: boolean }[] = [
  { t: 'Most teams answer leads in the order they arrive. The best teams answer them' },
  { t: 'in the order they’ll close.', em: true },
  { t: 'LeadPilot reads every message the way your best rep would — budget, urgency, fit, pain — and puts the right lead in front of the right person while it’s still' },
  { t: 'warm.', em: true },
];

export default function Manifesto() {
  const [ref, p] = useScrollProgress<HTMLDivElement>(0.9, 0.55);
  const words = TEXT.flatMap((seg) => seg.t.split(' ').map((w) => ({ w, em: seg.em })));
  const lit = p * words.length * 1.05;

  return (
    <section className="py-28 sm:py-40">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionMark index="01" label="Why LeadPilot" />
        <div className="grid grid-cols-12 mt-12 sm:mt-16">
          <div ref={ref} className="col-span-12 lg:col-start-3 lg:col-span-10">
            <p className="lp-d3 text-coal">
              {words.map(({ w, em }, i) => {
                const o = Math.min(1, Math.max(0.14, lit - i));
                return (
                  <span
                    key={i}
                    className={em ? 'lp-serif text-signal' : ''}
                    style={{ opacity: o, transition: 'opacity 160ms linear' }}
                  >
                    {w}{' '}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
