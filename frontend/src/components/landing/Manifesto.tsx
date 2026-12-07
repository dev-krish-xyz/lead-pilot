import { useScrollProgress } from './primitives';

// Each word lights up as the paragraph travels through the viewport.
// Accent segments take the signal ink once lit.
const TEXT: { t: string; accent?: boolean }[] = [
  { t: 'Most teams answer leads in the order they arrive. The best teams answer them' },
  { t: 'in the order they’ll close.', accent: true },
  { t: 'LeadPilot reads every message the way your best rep would: budget, urgency, fit and pain. Then it puts the right lead in front of the right person while it’s still' },
  { t: 'warm.', accent: true },
];

const FLOOR = 0.5; // unread words stay legible (≥3:1 at display size), just quieter

export default function Manifesto() {
  const [ref, p] = useScrollProgress<HTMLDivElement>(0.9, 0.55);
  const words = TEXT.flatMap((seg) => seg.t.split(' ').map((w) => ({ w, accent: seg.accent })));
  const lit = p * words.length * 1.05;

  return (
    <section className="py-28 sm:py-40">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-x-6 border-t border-coal/15 pt-10 sm:pt-14">
          <div className="col-span-12 lg:col-span-2 mb-6 lg:mb-0">
            <span className="lp-mono text-[13px] font-medium text-signal-ink">01</span>
          </div>
          <div ref={ref} className="col-span-12 lg:col-span-10">
            <p className="lp-d3 text-coal [font-stretch:85%] font-medium">
              {words.map(({ w, accent }, i) => {
                const o = Math.min(1, Math.max(FLOOR, lit - i));
                return (
                  <span
                    key={i}
                    className={accent && o >= 1 ? 'text-signal-ink' : ''}
                    style={{ opacity: o, transition: 'opacity 160ms linear, color 300ms ease' }}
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
