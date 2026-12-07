import { Rise } from './primitives';

export default function Testimonial() {
  return (
    <section className="py-28 sm:py-40">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <figure className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-coal/15 pt-10 sm:pt-14">
          {/* Attribution sits in the gutter, like a pull-quote credit */}
          <figcaption className="col-span-12 lg:col-span-3 order-2 lg:order-1 flex lg:flex-col gap-4">
            <span className="w-12 h-12 shrink-0 rounded-full bg-coal text-paper grid place-items-center text-[15px] font-medium">
              SC
            </span>
            <div>
              <div className="text-[16px] font-medium">Sarah Chen</div>
              <div className="mt-1 text-[14px] text-coal/75">VP Revenue, Northwind Analytics</div>
            </div>
          </figcaption>
          <Rise className="col-span-12 lg:col-span-9 order-1 lg:order-2">
            <blockquote className="text-[30px] sm:text-[44px] lg:text-[54px] leading-[1.04] tracking-[-0.025em] font-medium [font-stretch:85%]">
              <span className="text-signal-ink">“</span>We stopped chasing every form fill. Now we only call
              the leads LeadPilot flags as hot. Our reps close faster, and nothing slips through the
              cracks anymore.<span className="text-signal-ink">”</span>
            </blockquote>
          </Rise>
        </figure>
      </div>
    </section>
  );
}
