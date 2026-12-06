import { Link } from 'react-router-dom';
import Console from './Console';
import { Arrow } from './primitives';

// Headline as lines of words. Each word rises out of its own mask, so the
// headline wraps naturally on small screens and breaks deliberately on large.
type W = { w: string; serif?: boolean; dash?: boolean };
const LINES: W[][] = [
  [{ w: 'Know' }, { w: 'which' }, { w: 'leads' }],
  [{ w: 'will' }, { w: 'close' }, { w: '—', dash: true }, { w: 'before', serif: true }],
  [{ w: 'you' }, { w: 'pick' }, { w: 'up' }, { w: 'the' }, { w: 'phone.' }],
];

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-20 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 lp-columns pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Meta row */}
        <div
          className="lp-fade flex flex-wrap items-center justify-between gap-3 border-t border-coal/15 pt-4"
          style={{ ['--d' as string]: '0ms' }}
        >
          <span className="lp-label text-stone-500">AI Revenue OS — for inbound-led teams</span>
          <span className="lp-label text-stone-500 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-signal" />
            Qualifying leads in under 3 seconds
          </span>
        </div>

        <h1 className="lp-d1 mt-10 sm:mt-14 text-coal">
          {(() => {
            let n = 0;
            return LINES.map((line, li) => (
              <span key={li} className="sm:block">
                {line.map(({ w, serif, dash }, wi) => {
                  const d = 120 + n++ * 45;
                  const glue = line[wi + 1]?.dash || dash;
                  return (
                    <span key={wi} className={`lp-word ${glue ? '' : 'mr-[0.22em]'}`}>
                      <span
                        style={{ ['--d' as string]: `${d}ms` }}
                        className={serif ? 'lp-serif pr-[0.06em]' : dash ? 'text-signal' : ''}
                      >
                        {w}
                      </span>
                    </span>
                  );
                })}
              </span>
            ));
          })()}
        </h1>

        <div className="mt-10 sm:mt-14 grid grid-cols-12 gap-y-8 gap-x-6 items-end">
          <p
            className="lp-fade col-span-12 md:col-span-6 lg:col-span-5 text-[17px] sm:text-[19px] leading-[1.5] text-coal/70"
            style={{ ['--d' as string]: '520ms' }}
          >
            LeadPilot reads every inbound lead, scores it 0–100, and routes it to the right
            person — then carries the deal through proposal, delivery and invoice.
            <span className="text-coal"> One revenue OS, run by agents.</span>
          </p>

          <div
            className="lp-fade col-span-12 md:col-span-6 lg:col-start-8 lg:col-span-5 flex flex-wrap items-center md:justify-end gap-x-6 gap-y-4"
            style={{ ['--d' as string]: '640ms' }}
          >
            <Link
              to="/submit"
              className="group inline-flex items-center gap-3 h-14 pl-7 pr-6 rounded-full bg-coal text-paper text-[15px] hover:bg-signal transition-colors duration-300"
            >
              Qualify your first lead
              <span className="w-7 h-7 -mr-2 rounded-full bg-paper/10 grid place-items-center group-hover:bg-white/20 transition-colors">
                <Arrow className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
            <Link to="/app" className="lp-link text-[15px] text-coal pb-0.5">
              Explore the live dashboard
            </Link>
          </div>
        </div>

        {/* Stage: the console, framed with print crop marks */}
        <div className="lp-fade mt-16 sm:mt-24 lp-crop" style={{ ['--d' as string]: '780ms' }}>
          <span className="lp-crop-mark tl" />
          <span className="lp-crop-mark tr" />
          <span className="lp-crop-mark bl" />
          <span className="lp-crop-mark br" />
          <Console />
        </div>
        <div className="mt-5 flex justify-between lp-label text-stone-400">
          <span>Fig. 01 — Live qualification, sample data</span>
          <span className="hidden sm:inline">Click a lead in the queue to replay</span>
        </div>
      </div>
    </section>
  );
}
