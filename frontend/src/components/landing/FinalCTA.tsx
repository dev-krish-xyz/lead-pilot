import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function FinalCTA() {
  return (
    <section className="py-24 sm:py-32">
      <Reveal className="max-w-5xl mx-auto px-6" scale>
        <div className="relative rounded-[2.25rem] bg-ink-900 px-8 py-16 sm:px-16 sm:py-24 text-center overflow-hidden">
          {/* grid + glows */}
          <div className="absolute inset-0 bg-grid opacity-50" />
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-[20rem] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.35),transparent_65%)]" />
            <div className="absolute -bottom-10 right-10 w-72 h-72 bg-violet-600/20 blur-3xl rounded-full" />
          </div>

          <div className="relative">
            <h2 className="text-display-sm sm:text-display font-bold text-white">
              Stop guessing which
              <br />
              leads deserve your <span className="font-editorial font-normal bg-gradient-to-r from-brand-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">time.</span>
            </h2>
            <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto tracking-[-0.01em]">
              Set up in minutes. Qualify your first lead today — free, no card required.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/submit"
                className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-ink-900 rounded-2xl bg-white shadow-float hover:bg-slate-100 hover:-translate-y-0.5 transition-all"
              >
                Get started free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/app"
                className="inline-flex items-center px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/15 rounded-2xl hover:bg-white/5 hover:ring-white/25 transition-all"
              >
                Explore the dashboard
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
