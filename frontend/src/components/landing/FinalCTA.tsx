import { Link } from 'react-router-dom';
import { Arrow, Index } from './primitives';

export default function FinalCTA() {
  return (
    <section className="lp-dark relative bg-coal text-paper">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 pt-28 sm:pt-40 pb-24 sm:pb-32">
        <h2 className="lp-d1">
          <Index n="07" />
          Stop guessing.
          <br />
          Start <span className="text-signal">closing.</span>
        </h2>
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
          <Link
            to="/submit"
            className="group inline-flex items-center justify-between gap-6 h-16 pl-8 pr-3 rounded-full bg-signal text-coal text-[16px] font-medium hover:bg-paper transition-colors duration-300 self-start"
          >
            Qualify your first lead, free
            <span className="w-10 h-10 rounded-full bg-coal text-paper grid place-items-center">
              <Arrow className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          <p className="text-[15px] text-paper/70 leading-relaxed">
            Set up in minutes.
            <br />
            No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
