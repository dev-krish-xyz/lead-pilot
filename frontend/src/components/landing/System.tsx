import { useEffect, useRef, useState, type ReactNode } from 'react';
import Gauge from './Gauge';
import { SectionMark } from './primitives';

const STEPS = [
  {
    k: 'Capture',
    title: 'Every lead, one stream.',
    body: 'Forms, inboxes, chat and webhooks land in a single intake. Validated, de-duplicated and stored the moment they arrive — and your n8n workflows fire on the spot.',
    meta: ['Forms & email', 'Webhooks · n8n', 'De-duplication'],
  },
  {
    k: 'Qualify',
    title: 'Read like your best rep.',
    body: 'The model scores each lead 0–100 against your ideal customer, with reasoning you can audit — plus industry, size, budget tier, urgency and the pain points in their own words.',
    meta: ['0–100 fit score', 'Structured fields', 'Reasoning trail'],
  },
  {
    k: 'Route',
    title: 'Right lead, right person, right now.',
    body: 'Hot leads hit Slack in seconds with an owner attached. Everyone else gets a drafted follow-up or a nurture path — nobody waits in a queue, nobody falls through.',
    meta: ['Slack alerts at 80+', 'Drafted follow-ups', 'Nurture paths'],
  },
  {
    k: 'Close & grow',
    title: 'The deal keeps moving after it’s won.',
    body: 'The copilot writes proposals and preps meetings. Won deals become projects, invoices and health scores — so revenue compounds instead of resetting every quarter.',
    meta: ['Proposals & meetings', 'Projects & invoices', 'Churn watch'],
  },
];

export default function System() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const visuals = [
    <CaptureVisual key="c" on={active === 0} />,
    <QualifyVisual key="q" on={active === 1} />,
    <RouteVisual key="r" on={active === 2} />,
    <GrowVisual key="g" on={active === 3} />,
  ];

  return (
    <section id="system" className="scroll-mt-16 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <SectionMark index="02" label="The system" right="Capture → Qualify → Route → Grow" />
        <h2 className="lp-d2 mt-12 sm:mt-16 max-w-[14ch]">
          Four moves, <span className="lp-serif">zero</span> busywork.
        </h2>

        <div className="mt-16 lg:mt-8 grid grid-cols-12 gap-x-6 lg:gap-x-10">
          {/* Steps */}
          <div className="col-span-12 lg:col-span-5">
            {STEPS.map((s, i) => (
              <div
                key={s.k}
                data-i={i}
                ref={(el) => (refs.current[i] = el)}
                className="lg:min-h-[78vh] flex flex-col justify-center py-10 lg:py-0"
              >
                <div
                  className={`transition-opacity duration-500 ${
                    active === i ? 'lg:opacity-100' : 'lg:opacity-30'
                  }`}
                >
                  <div className="flex items-center gap-3 lp-label">
                    <span className="text-signal">0{i + 1}</span>
                    <span className="h-px w-8 bg-coal/30" />
                    <span className="text-stone-500">{s.k}</span>
                  </div>
                  <h3 className="lp-d3 mt-5">{s.title}</h3>
                  <p className="mt-5 text-[17px] leading-[1.6] text-coal/70 max-w-[46ch]">{s.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.meta.map((m) => (
                      <li key={m} className="lp-mono text-[11px] px-2.5 py-1.5 rounded-full border border-coal/15 text-coal/70">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Mobile: visual inline */}
                <div className="lg:hidden mt-8">
                  <Panel>{[<CaptureVisual on />, <QualifyVisual on />, <RouteVisual on />, <GrowVisual on />][i]}</Panel>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: sticky stage */}
          <div className="hidden lg:block col-span-7">
            <div className="sticky top-[12vh] h-[76vh]">
              <Panel>
                {visuals.map((v, i) => (
                  <div
                    key={i}
                    className={`absolute inset-0 p-10 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                      active === i ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.97] pointer-events-none'
                    }`}
                  >
                    {v}
                  </div>
                ))}
                {/* step ticker */}
                <div className="absolute left-6 right-6 bottom-5 flex items-center gap-2">
                  {STEPS.map((s, i) => (
                    <div key={s.k} className="flex-1">
                      <div className="h-px bg-coal/15 relative overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-signal transition-[width] duration-700"
                          style={{ width: i <= active ? '100%' : '0%' }}
                        />
                      </div>
                      <div className={`mt-2 lp-label ${i === active ? 'text-coal' : 'text-stone-400'}`}>{s.k}</div>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-full min-h-[380px] rounded-[22px] bg-paper-2 border border-coal/10 overflow-hidden">
      <div className="absolute inset-0 lp-dots opacity-50" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/* ── Visuals ──────────────────────────────────────────────────────────────── */

const card = 'bg-paper rounded-2xl border border-coal/10 shadow-[0_18px_40px_-24px_rgba(18,17,16,0.35)]';

function CaptureVisual({ on }: { on: boolean }) {
  const rows = [
    ['Website form', 'Maya Okafor · Northwind', '09:41:02'],
    ['Inbound email', 'Priya Raman · Helio Health', '09:41:09'],
    ['Webhook · n8n', 'Daniel Ruiz · Lumen', '09:41:15'],
    ['Live chat', 'Ana Lima · Vertex', '09:41:22'],
    ['Website form', 'Tom Brandt · Basecraft', '09:41:30'],
  ];
  return (
    <div className="w-full max-w-[460px] p-6 lg:p-0">
      <div className="lp-label text-stone-500 mb-4 flex justify-between">
        <span>Intake</span>
        <span>5 new · 0 dropped</span>
      </div>
      <div className="space-y-2.5">
        {rows.map(([src, who, ts], i) => (
          <div
            key={i}
            className={`${card} px-4 py-3.5 flex items-center gap-4 transition-all duration-700`}
            style={{
              transitionDelay: on ? `${i * 90}ms` : '0ms',
              opacity: on ? 1 : 0,
              transform: on ? 'none' : 'translateX(24px)',
            }}
          >
            <span className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-signal' : 'bg-coal/25'}`} />
            <div className="flex-1 min-w-0">
              <div className="text-[14px] truncate">{who}</div>
              <div className="lp-mono text-[10.5px] text-stone-500 mt-0.5">{src}</div>
            </div>
            <span className="lp-mono text-[10.5px] text-stone-400">{ts}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function QualifyVisual({ on }: { on: boolean }) {
  return (
    <div className={`${card} w-full max-w-[480px] p-7 m-6 lg:m-0`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[15px] font-medium">Northwind Analytics</div>
          <div className="lp-mono text-[11px] text-stone-500 mt-0.5">LD-2041 · scored in 2.1s</div>
        </div>
        <span className="lp-label bg-signal text-white px-2.5 py-1.5 rounded-full">Hot</span>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="w-[170px] sm:w-[200px] shrink-0">
          <Gauge value={on ? 94 : 0} dark={false} />
        </div>
        <div className="lp-mono text-[52px] leading-none tabular-nums">
          94<span className="text-[16px] text-stone-400">/100</span>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-px bg-coal/10 rounded-lg overflow-hidden">
        {[
          ['Industry', 'Data & Analytics'],
          ['Size', '51–200'],
          ['Budget', 'Enterprise'],
          ['Urgency', 'Critical'],
        ].map(([k, v]) => (
          <div key={k} className="bg-paper px-3.5 py-2.5">
            <div className="lp-mono text-[10px] uppercase tracking-wider text-stone-500">{k}</div>
            <div className="text-[13px] mt-0.5">{v}</div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[13px] leading-relaxed text-coal/70 border-l-2 border-signal pl-3">
        Clear budget, board-level deadline and 400+ monthly demo requests. Strong ICP match —
        recommend an AE call today.
      </p>
    </div>
  );
}

function RouteVisual({ on }: { on: boolean }) {
  const lanes = [
    { y: 60, label: 'Slack #hot-leads', sub: 'Score ≥ 80 · AE assigned', hot: true },
    { y: 170, label: 'Drafted follow-up', sub: 'Score 50–79 · review & send', hot: false },
    { y: 280, label: 'Nurture sequence', sub: 'Score < 50 · 14-day path', hot: false },
  ];
  return (
    <div className="w-full max-w-[560px] p-6 lg:p-0">
      <svg viewBox="0 0 560 340" className="w-full" aria-hidden>
        {lanes.map((l, i) => (
          <path
            key={i}
            d={`M 120 170 C 220 170, 220 ${l.y}, 320 ${l.y}`}
            fill="none"
            stroke={l.hot ? '#FF5A1F' : 'rgba(18,17,16,0.25)'}
            strokeWidth={l.hot ? 1.8 : 1.2}
            strokeDasharray="300"
            strokeDashoffset={on ? 0 : 300}
            style={{ transition: `stroke-dashoffset 1s cubic-bezier(0.19,1,0.22,1) ${i * 120}ms` }}
          />
        ))}
        {/* source node */}
        <g>
          <rect x="10" y="140" width="110" height="60" rx="14" fill="#121110" />
          <text x="65" y="166" textAnchor="middle" fill="#F3F0E8" fontSize="13" fontFamily="Geist, sans-serif">
            New lead
          </text>
          <text x="65" y="184" textAnchor="middle" fill="rgba(243,240,232,0.5)" fontSize="9" className="lp-mono">
            SCORED
          </text>
        </g>
        {lanes.map((l, i) => (
          <g
            key={i}
            style={{
              opacity: on ? 1 : 0,
              transition: `opacity .6s ease ${300 + i * 120}ms`,
            }}
          >
            <rect
              x="320"
              y={l.y - 32}
              width="230"
              height="64"
              rx="14"
              fill={l.hot ? '#FF5A1F' : '#F3F0E8'}
              stroke={l.hot ? 'none' : 'rgba(18,17,16,0.12)'}
            />
            <text x="342" y={l.y - 4} fill={l.hot ? '#fff' : '#121110'} fontSize="14" fontFamily="Geist, sans-serif">
              {l.label}
            </text>
            <text
              x="342"
              y={l.y + 15}
              fill={l.hot ? 'rgba(255,255,255,0.8)' : 'rgba(18,17,16,0.5)'}
              fontSize="10"
              fontFamily="'Geist Mono', monospace"
            >
              {l.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function GrowVisual({ on }: { on: boolean }) {
  const bars = [32, 41, 38, 52, 61, 58, 72, 84, 96];
  const cols = [
    { t: 'Proposal', n: 6, items: ['Helio Health', 'Vertex'] },
    { t: 'Won', n: 5, items: ['Northwind', 'Lumen'] },
    { t: 'Delivery', n: 9, items: ['Quantic', 'Orbital'] },
  ];
  return (
    <div className="w-full max-w-[520px] p-6 lg:p-0 space-y-4">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {cols.map((c, ci) => (
          <div key={c.t} className={`${card} p-2.5 sm:p-3.5 min-w-0`}>
            <div className="flex justify-between gap-2 lp-label text-stone-500 text-[9.5px] sm:text-[11px]">
              <span>{c.t}</span>
              <span>{c.n}</span>
            </div>
            <div className="mt-3 space-y-2">
              {c.items.map((it, i) => (
                <div
                  key={it}
                  className={`truncate rounded-lg px-2 sm:px-2.5 py-2 text-[11px] sm:text-[12px] transition-all duration-700 ${
                    ci === 1 && i === 0 ? 'bg-coal text-paper' : 'bg-paper-2'
                  }`}
                  style={{
                    opacity: on ? 1 : 0,
                    transform: on ? 'none' : 'translateY(8px)',
                    transitionDelay: on ? `${(ci * 2 + i) * 70}ms` : '0ms',
                  }}
                >
                  {it}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={`${card} p-5`}>
        <div className="flex items-baseline justify-between">
          <div>
            <div className="lp-label text-stone-500">Recognised revenue</div>
            <div className="mt-2 text-[34px] tracking-[-0.04em] font-medium">$128,400</div>
          </div>
          <span className="lp-mono text-[12px] text-signal">+14.2%</span>
        </div>
        <div className="mt-5 flex items-end gap-2 h-28">
          {bars.map((b, i) => (
            <div key={i} className="flex-1 h-full flex items-end">
              <div
                className={`w-full rounded-t-[4px] ${i === bars.length - 1 ? 'bg-signal' : 'bg-coal/80'}`}
                style={{
                  height: on ? `${b}%` : '4%',
                  transition: `height 0.9s cubic-bezier(0.19,1,0.22,1) ${i * 50}ms`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
