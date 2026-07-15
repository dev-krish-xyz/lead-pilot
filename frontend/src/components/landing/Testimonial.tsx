export default function Testimonial() {
  return (
    <section className="py-24 sm:py-32 bg-slate-50/60 border-y border-slate-900/[0.05]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="text-gradient text-6xl font-serif leading-none select-none">&ldquo;</div>
        <blockquote className="mt-2 text-2xl sm:text-[2rem] sm:leading-[1.3] font-medium text-ink-900 tracking-tight">
          We went from chasing every form fill to only calling leads the AI flagged as hot.
          Our reps close faster, and nothing slips through the cracks anymore.
        </blockquote>
        <div className="mt-10 flex items-center justify-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-brand-gradient flex items-center justify-center text-white font-semibold shadow-soft ring-2 ring-white">
            SC
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-ink-900">Sarah Chen</div>
            <div className="text-sm text-slate-500">VP Revenue, Northwind Analytics</div>
          </div>
        </div>
      </div>
    </section>
  );
}
