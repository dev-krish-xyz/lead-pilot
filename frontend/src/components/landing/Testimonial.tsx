export default function Testimonial() {
  return (
    <section className="py-24 sm:py-28 bg-slate-50/70 border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="text-blue-600 text-5xl font-serif leading-none">&ldquo;</div>
        <blockquote className="mt-4 text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight leading-snug">
          We went from chasing every form fill to only calling leads the AI flagged as hot.
          Our reps close faster, and nothing slips through the cracks anymore.
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-semibold">
            SC
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-slate-900">Sarah Chen</div>
            <div className="text-sm text-slate-500">VP Revenue, Northwind Analytics</div>
          </div>
        </div>
      </div>
    </section>
  );
}
