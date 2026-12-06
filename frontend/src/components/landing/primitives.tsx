import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';

/** True once the element has entered the viewport (fires once). */
export function useInView<T extends Element>(
  options: IntersectionObserverInit = { threshold: 0.2 },
): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, seen];
}

/**
 * 0 → 1 progress of an element travelling through the viewport.
 * 0 when its top hits `start` (fraction of viewport height), 1 when its bottom hits `end`.
 */
export function useScrollProgress<T extends HTMLElement>(start = 0.85, end = 0.35) {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const from = vh * start;
      const to = vh * end - r.height;
      const v = (from - r.top) / (from - to);
      setP(Math.min(1, Math.max(0, v)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [start, end]);
  return [ref, p] as const;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

/** Numbered editorial section header: "(02) — The system" over a hairline. */
export function SectionMark({
  index,
  label,
  dark = false,
  right,
}: {
  index: string;
  label: string;
  dark?: boolean;
  right?: ReactNode;
}) {
  return (
    <div
      className={`flex items-center justify-between border-t pt-4 ${
        dark ? 'border-paper/15 text-paper/60' : 'border-coal/15 text-stone-500'
      }`}
    >
      <span className="lp-label flex items-center gap-3">
        <span className={dark ? 'text-signal' : 'text-signal'}>({index})</span>
        {label}
      </span>
      {right && <span className="lp-label">{right}</span>}
    </div>
  );
}

/** Thin, custom arrow — lighter than icon-set arrows at display sizes. */
export function Arrow({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Fade/rise wrapper driven by useInView. */
export function Rise({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, seen] = useInView<HTMLDivElement>({ threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none ${
        seen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
