import { useEffect, useRef, useState, type ReactNode } from 'react';
import Gauge from './Gauge';
import { Index } from './primitives';

const STEPS = [
  {
    k: 'Capture',
    title: 'Every lead, one stream.',
    body: 'Forms, inboxes, chat and webhooks land in a single intake. Validated, de-duplicated and stored the moment they arrive, and your n8n workflows fire on the spot.',
    meta: ['Forms & email', 'Webhooks · n8n', 'De-duplication'],
  },
  {
    k: 'Qualify',
    title: 'Read like your best rep.',
    body: 'The model scores each lead 0–100 against your ideal customer, with reasoning you can audit. It also pulls out industry, size, budget tier, urgency and the pain points in their own words.',
    meta: ['0–100 fit score', 'Structured fields', 'Reasoning trail'],
  },
  {
    k: 'Route',
    title: 'Right lead, right person, right now.',
    body: 'Hot leads hit Slack in seconds with an owner attached. Everyone else gets a drafted follow-up or a nurture path. Nobody waits in a queue; nothing falls through.',
    meta: ['Slack alerts at 80+', 'Drafted follow-ups', 'Nurture paths'],
  },
  {
    k: 'Close & grow',
    title: 'The deal keeps moving after it’s won.',
    body: 'The copilot writes proposals and preps meetings. Won deals become projects, invoices and health scores, so revenue compounds instead of resetting every quarter.',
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
        <h2 className="lp-d2 border-t border-coal/15 pt-10 sm:pt-14">
          <Index n="02" />
          Four moves, <span className="text-signal-ink">zero</span> busywork.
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
                  className="grid grid-cols-[2.75rem_1fr]"
                >
                  <span
                    className={`lp-mono text-[13px] font-medium pt-[0.55em] transition-colors duration-500 ${
                      active === i ? 'text-signal-ink' : 'text-stone-500'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <div>
                  <h3 className="lp-d3">{s.title}</h3>
                  <p className="mt-5 text-[17px] leading-[1.6] text-coal/75 max-w-[46ch]">{s.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.meta.map((m) => (
                      <li key={m} className="lp-mono text-[12px] px-2.5 py-1.5 rounded-full border border-coal/15 text-coal/70">
                        {m}
                      </li>
                    ))}
                  </ul>
                  </div>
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
                    className={`absolute inset-0 p-10 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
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
                      <div className={`mt-2 lp-label ${i === active ? 'text-coal' : 'text-stone-500'}`}>{s.k}</div>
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
    <div className="relative h-full min-h-[380px] border-y border-coal/15 overflow-hidden">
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
              <div className="lp-mono text-[12px] text-stone-500 mt-0.5">{src}</div>
            </div>
            <span className="lp-mono text-[12px] text-stone-500">{ts}</span>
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
          <div className="lp-mono text-[12px] text-stone-500 mt-0.5">LD-2041 · scored in 2.1s</div>
        </div>
        <span className="lp-label bg-signal text-coal px-2.5 py-1.5 rounded-full">Hot</span>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="w-[170px] sm:w-[200px] shrink-0">
          <Gauge value={on ? 94 : 0} dark={false} />
        </div>
        <div className="lp-mono text-[52px] leading-none tabular-nums">
          94<span className="text-[16px] text-stone-500">/100</span>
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
            <div className="lp-mono text-[12px] uppercase tracking-wider text-stone-500">{k}</div>
            <div className="text-[13px] mt-0.5">{v}</div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[14px] leading-relaxed text-coal/75">
        <span className="lp-mono text-[12px] uppercase tracking-[0.06em] text-signal-ink mr-2">Why</span>
        Clear budget, board-level deadline and 400+ monthly demo requests. Strong ICP match;
        recommend an AE call today.
      </p>
    </div>
  );
}

const LANES = [
  { label: 'Slack #hot-leads', sub: 'Score 80+ · AE assigned', hot: true },
  { label: 'Drafted follow-up', sub: 'Score 50–79 · review, send', hot: false },
  { label: 'Nurture sequence', sub: 'Score under 50 · 14 days', hot: false },
];

function RouteVisual({ on }: { on: boolean }) {
  // A schematic, not a doodle: straight runs and right angles from one trunk.
  // Lines are drawn with plain borders so labels stay real, full-size text.
  const lane = (l: (typeof LANES)[number], i: number) => (
    <div
      key={l.label}
      className={`relative rounded-[10px] px-4 py-3 transition-all duration-500 ${
        l.hot ? 'bg-signal text-coal' : 'bg-paper border border-coal/20'
      }`}
      style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateX(8px)', transitionDelay: `${250 + i * 110}ms` }}
    >
      <div className="text-[15px] font-medium leading-tight">{l.label}</div>
      <div className="lp-mono text-[12px] mt-1 text-coal/80">{l.sub}</div>
    </div>
  );

  return (
    <div className="w-full max-w-[560px] p-6 lg:p-0" role="img" aria-label="A scored lead routed to Slack, a drafted follow-up or a nurture sequence">
      {/* Phones: vertical trunk */}
      <div className="sm:hidden">
        <div className="inline-flex flex-col rounded-[10px] bg-coal text-paper px-4 py-3">
          <span className="text-[15px] font-medium">New lead</span>
          <span className="lp-mono text-[12px] text-paper/75">SCORED 94</span>
        </div>
        <div className="ml-6 pt-4 space-y-3">
          {LANES.map((l, i) => (
            <div key={l.label} className="relative pl-6">
              <span
                className={`absolute left-0 w-0.5 -ml-px ${i === 0 ? 'bg-signal' : 'bg-coal/35'}`}
                style={{ top: i === 0 ? "-16px" : "-12px", bottom: i === 0 ? "50%" : i === LANES.length - 1 ? "50%" : "0" }}
              />
              {i === 0 && <span className="absolute left-0 w-0.5 -ml-px bg-coal/35" style={{ top: '50%', bottom: 0 }} />}
              <span className={`absolute left-0 top-1/2 w-6 -mt-px h-0.5 ${l.hot ? 'bg-signal' : 'bg-coal/35'}`} />
              {lane(l, i)}
            </div>
          ))}
        </div>
      </div>

      {/* Tablet and up: right-angle schematic. Each lane row draws its own piece
          of the vertical bus, so the lines meet exactly at any row height. */}
      <div className="hidden sm:grid grid-cols-[120px_48px_1fr] items-center">
        <div className="rounded-[10px] bg-coal text-paper px-4 py-4 text-center">
          <div className="text-[15px] font-medium">New lead</div>
          <div className="lp-mono text-[12px] text-paper/75 mt-0.5">SCORED 94</div>
        </div>
        {/* trunk */}
        <div className="relative h-0.5 bg-coal/35">
          <span className="absolute inset-y-0 left-0 bg-signal transition-[width] duration-500" style={{ width: on ? '100%' : '0%' }} />
        </div>
        <div className="space-y-4">
          {LANES.map((l, i) => {
            const first = i === 0;
            const last = i === LANES.length - 1;
            // hot path: trunk enters the bus at the middle row and climbs to the first row
            const busHot = i <= 1;
            return (
              <div key={l.label} className="relative pl-12">
                {/* bus segment */}
                <span
                  className={`absolute left-0 w-0.5 -ml-px ${busHot ? 'bg-signal' : 'bg-coal/35'}`}
                  style={{
                    top: first ? '50%' : '-16px',
                    bottom: last ? '50%' : i === 1 ? '50%' : '0',
                  }}
                />
                {i === 1 && (
                  <span className="absolute left-0 w-0.5 -ml-px bg-coal/35" style={{ top: '50%', bottom: 0 }} />
                )}
                {/* branch */}
                <span className={`absolute left-0 top-1/2 w-12 -mt-px h-0.5 ${l.hot ? 'bg-signal' : 'bg-coal/35'}`} />
                {lane(l, i)}
              </div>
            );
          })}
        </div>
      </div>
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
            <div className="flex justify-between gap-2 lp-label text-stone-500">
              <span>{c.t}</span>
              <span>{c.n}</span>
            </div>
            <div className="mt-3 space-y-2">
              {c.items.map((it, i) => (
                <div
                  key={it}
                  className={`truncate rounded-lg px-2 sm:px-2.5 py-2 text-[12px] sm:text-[12px] transition-all duration-700 ${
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
          <span className="lp-mono text-[12px] text-signal-ink">+14.2%</span>
        </div>
        <div className="mt-5 flex items-end gap-2 h-28">
          {bars.map((b, i) => (
            <div key={i} className="flex-1 h-full flex items-end">
              <div
                className={`w-full rounded-t-[4px] ${i === bars.length - 1 ? 'bg-signal' : 'bg-coal/80'}`}
                style={{
                  height: on ? `${b}%` : '4%',
                  transition: `height 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 50}ms`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
