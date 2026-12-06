import { Rise } from './primitives';

export default function Testimonial() {
  return (
    <section className="py-28 sm:py-40">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-2">
          <span className="lp-serif text-signal text-[120px] leading-[0.6] block select-none" aria-hidden>
            “
          </span>
        </div>
        <Rise className="col-span-12 lg:col-span-9">
          <blockquote className="text-[30px] sm:text-[44px] lg:text-[52px] leading-[1.08] tracking-[-0.035em]">
            We stopped chasing every form fill. Now we only call the leads LeadPilot flags as hot —
            our reps close <span className="lp-serif">faster</span>, and nothing slips through the
            cracks <span className="lp-serif">anymore.</span>
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-4 border-t border-coal/15 pt-5">
            <span className="w-11 h-11 rounded-full bg-coal text-paper grid place-items-center text-[14px]">SC</span>
            <div>
              <div className="text-[15px]">Sarah Chen</div>
              <div className="lp-label text-stone-500 mt-1.5">VP Revenue · Northwind Analytics</div>
            </div>
          </figcaption>
        </Rise>
      </div>
    </section>
  );
}
