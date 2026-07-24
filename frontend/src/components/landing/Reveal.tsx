import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Scroll-reveal wrapper. Fades + lifts its children into place the first time
 * they enter the viewport. Purely additive — the class starts hidden and the
 * IntersectionObserver flips it once. Reduced-motion users get it fully shown.
 *
 * Renders a plain <div>, so pass grid/flex item classes through `className`
 * when the reveal itself needs to be the layout cell.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  blur = false,
  scale = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  blur?: boolean;
  scale?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${blur ? 'reveal-blur' : ''} ${scale ? 'reveal-scale' : ''} ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
