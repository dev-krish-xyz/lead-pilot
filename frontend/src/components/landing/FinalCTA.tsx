import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative rounded-[2rem] bg-slate-900 px-8 py-16 sm:px-16 sm:py-20 text-center overflow-hidden">
          {/* glow */}
          <div className="absolute inset-0 -z-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-blue-600/30 to-transparent blur-3xl rounded-full" />
          </div>

          <div className="relative">
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
              Stop guessing which
              <br />
              leads deserve your time.
            </h2>
            <p className="mt-5 text-lg text-slate-400 max-w-xl mx-auto">
              Set up in minutes. Qualify your first lead today — free, no card required.
            </p>
            <div className="mt-9 flex items-center justify-center gap-3">
              <Link
                to="/submit"
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-slate-900 bg-white rounded-full hover:bg-slate-100 transition-all"
              >
                Get started free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/app"
                className="inline-flex items-center px-6 py-3 text-sm font-medium text-white ring-1 ring-white/20 rounded-full hover:bg-white/5 transition-all"
              >
                Explore the dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
