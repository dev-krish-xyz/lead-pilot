import { Star } from 'lucide-react';
import Reveal from './Reveal';

export default function Testimonial() {
  return (
    <section className="py-24 sm:py-32 bg-slate-50/60 border-y border-slate-900/[0.05] relative overflow-hidden">
      {/* faint centered bloom so the quote sits in light, not on flat grey */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[26rem] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_65%)] pointer-events-none" />

      <Reveal className="relative max-w-3xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
          ))}
        </div>

        <blockquote className="mt-8 text-2xl sm:text-[2.125rem] sm:leading-[1.32] font-medium text-ink-900 tracking-tight">
          &ldquo;We went from chasing every form fill to only calling leads the AI flagged
          as&nbsp;hot. Our reps close{' '}
          <span className="font-editorial font-normal text-gradient">faster</span>, and nothing
          slips through the cracks{' '}
          <span className="font-editorial font-normal text-gradient">anymore</span>.&rdquo;
        </blockquote>

        <div className="mt-10 flex items-center justify-center gap-3.5">
          {/* gradient-ringed avatar */}
          <div className="p-[2px] rounded-full bg-gradient-to-br from-brand-400 via-violet-500 to-brand-600">
            <div className="w-12 h-12 rounded-full bg-ink-900 ring-2 ring-white flex items-center justify-center text-white font-semibold">
              SC
            </div>
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-ink-900">Sarah Chen</div>
            <div className="text-sm text-slate-500">VP Revenue, Northwind Analytics</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
