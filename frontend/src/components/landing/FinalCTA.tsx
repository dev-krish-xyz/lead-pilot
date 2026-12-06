import { Link } from 'react-router-dom';
import { Arrow } from './primitives';

export default function FinalCTA() {
  return (
    <section className="relative bg-coal text-paper overflow-hidden">
      <div className="absolute inset-0 lp-dots-dark opacity-70 pointer-events-none" />
      {/* signal horizon */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[-55%] w-[120%] aspect-square rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.35),transparent)] pointer-events-none" />
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 pt-28 sm:pt-40 pb-24 sm:pb-32">
        <span className="lp-label text-paper/50"><span className="text-signal">(07)</span>&nbsp;&nbsp;Ready for take-off</span>
        <h2 className="lp-d1 mt-10">
          Stop guessing.
          <br />
          Start <span className="lp-serif text-signal">closing.</span>
        </h2>
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
          <Link
            to="/submit"
            className="group inline-flex items-center justify-between gap-6 h-16 pl-8 pr-3 rounded-full bg-signal text-white text-[16px] hover:bg-paper hover:text-coal transition-colors duration-300 self-start"
          >
            Qualify your first lead — free
            <span className="w-10 h-10 rounded-full bg-white/15 group-hover:bg-coal group-hover:text-paper grid place-items-center transition-colors">
              <Arrow className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          <p className="lp-mono text-[12px] text-paper/50 leading-relaxed">
            Set up in minutes
            <br />
            No credit card required
          </p>
        </div>
      </div>
    </section>
  );
}
