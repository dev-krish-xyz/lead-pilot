import { useEffect, useRef, useState } from 'react';
import Gauge from './Gauge';
import { usePrefersReducedMotion } from './primitives';

/**
 * The hero centerpiece: a live qualification console. Sample leads stream in,
 * the message types out, the model "reads" it, fields are extracted, the gauge
 * needle swings to the score, and the lead is routed. Motion here demonstrates
 * the product — nothing on the page moves without saying something.
 */

type Lead = {
  id: string;
  name: string;
  company: string;
  source: string;
  message: string;
  score: number;
  verdict: 'Hot' | 'Qualified' | 'Warm' | 'Nurture';
  fields: [string, string][];
  pains: string[];
  route: string;
  latency: string;
};

const LEADS: Lead[] = [
  {
    id: 'LD-2041',
    name: 'Maya Okafor',
    company: 'Northwind Analytics',
    source: 'Website form',
    message:
      "We get ~400 demo requests a month and can't tell who's serious. Need something live before our Q1 board review.",
    score: 94,
    verdict: 'Hot',
    fields: [
      ['Industry', 'Data & Analytics'],
      ['Company size', '51–200'],
      ['Budget tier', 'Enterprise'],
      ['Urgency', 'Critical'],
    ],
    pains: ['Manual triage', 'Slow response'],
    route: 'Slack #hot-leads · AE assigned',
    latency: '2.1s',
  },
  {
    id: 'LD-2042',
    name: 'Priya Raman',
    company: 'Helio Health',
    source: 'Inbound email',
    message:
      'Replacing our CRM next month. Need compliant lead routing plus invoicing across three clinics.',
    score: 82,
    verdict: 'Qualified',
    fields: [
      ['Industry', 'Healthcare'],
      ['Company size', '201–500'],
      ['Budget tier', 'Mid-market'],
      ['Urgency', 'High'],
    ],
    pains: ['CRM migration', 'Billing sprawl'],
    route: 'Proposal drafted · Meeting booked',
    latency: '2.6s',
  },
  {
    id: 'LD-2043',
    name: 'Daniel Ruiz',
    company: 'Lumen Logistics',
    source: 'Webhook · n8n',
    message: 'Looking at options for automating follow-ups for our sales team sometime this year.',
    score: 63,
    verdict: 'Warm',
    fields: [
      ['Industry', 'Logistics'],
      ['Company size', '11–50'],
      ['Budget tier', 'Growth'],
      ['Urgency', 'Medium'],
    ],
    pains: ['Missed follow-ups'],
    route: 'Follow-up email drafted',
    latency: '1.8s',
  },
  {
    id: 'LD-2044',
    name: 'Tom Brandt',
    company: 'Basecraft Studio',
    source: 'Website form',
    message: 'Small agency, just exploring. Curious about onboarding automation at some point.',
    score: 38,
    verdict: 'Nurture',
    fields: [
      ['Industry', 'Agency'],
      ['Company size', '1–10'],
      ['Budget tier', 'SMB'],
      ['Urgency', 'Low'],
    ],
    pains: ['Onboarding effort'],
    route: '14-day nurture sequence',
    latency: '1.6s',
  },
];

const T_TYPE = 1900;
const T_READ = 900;
const T_EXTRACT = 1300;
const T_HOLD = 2600;
const TOTAL = T_TYPE + T_READ + T_EXTRACT + T_HOLD;

export default function Console() {
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [t, setT] = useState(0);
  const [active, setActive] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Only run while on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setT(TOTAL - 1);
      const id = setInterval(() => setIdx((i) => (i + 1) % LEADS.length), 6000);
      return () => clearInterval(id);
    }
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const dt = now - last;
      last = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= TOTAL) {
          setIdx((i) => (i + 1) % LEADS.length);
          return 0;
        }
        return next;
      });
    }, 40);
    return () => clearInterval(id);
  }, [active, reduced]);

  const lead = LEADS[idx];
  const typed = Math.min(1, t / T_TYPE);
  const reading = t >= T_TYPE && t < T_TYPE + T_READ;
  const extractT = t - T_TYPE - T_READ;
  const extracting = extractT >= 0;
  const fieldsShown = extracting ? Math.min(lead.fields.length, Math.floor(extractT / 220) + 1) : 0;
  const scoreP = extracting ? Math.min(1, extractT / T_EXTRACT) : 0;
  const shownScore = Math.round(lead.score * (1 - Math.pow(1 - scoreP, 3)));
  const routed = t >= T_TYPE + T_READ + T_EXTRACT;
  const isHot = lead.verdict === 'Hot';

  const jump = (i: number) => {
    setIdx(i);
    setT(reduced ? TOTAL - 1 : 0);
  };

  return (
    <div
      ref={rootRef}
      className="relative bg-coal text-paper rounded-[22px] overflow-hidden shadow-[0_40px_80px_-40px_rgba(18,17,16,0.55)]"
    >
      <div className="absolute inset-0 lp-dots-dark opacity-60 pointer-events-none" />

      {/* Header bar */}
      <div className="relative flex items-center justify-between px-5 sm:px-6 h-12 border-b border-paper/10">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-signal lp-live" />
          <span className="lp-label text-paper/80">Live intake</span>
          <span className="hidden sm:inline lp-label text-paper/35">/ qualification.stream</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline lp-label text-paper/35">Model · OpenAI-compatible</span>
          <span className="lp-label text-paper/60">
            {String(idx + 1).padStart(2, '0')} / {String(LEADS.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="relative grid grid-cols-12">
        {/* Queue */}
        <div className="hidden lg:block col-span-3 border-r border-paper/10">
          <div className="px-5 pt-5 pb-3 lp-label text-paper/40">Queue</div>
          <ul>
            {LEADS.map((l, i) => {
              const on = i === idx;
              const done = i < idx;
              return (
                <li key={l.id}>
                  <button
                    onClick={() => jump(i)}
                    className={`w-full text-left px-5 py-3.5 border-t border-paper/[0.07] transition-colors ${
                      on ? 'bg-paper/[0.06]' : 'hover:bg-paper/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[13px] truncate ${on ? 'text-paper' : 'text-paper/55'}`}>
                        {l.company}
                      </span>
                      <span
                        className={`lp-mono text-[11px] tabular-nums ${
                          on ? 'text-signal' : done ? 'text-paper/55' : 'text-paper/25'
                        }`}
                      >
                        {on ? (routed ? l.score : '··') : done ? l.score : '—'}
                      </span>
                    </div>
                    <div className="lp-mono text-[10px] text-paper/30 mt-1">
                      {l.id} · {l.source}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Message + extraction */}
        <div className="col-span-12 md:col-span-7 lg:col-span-5 p-5 sm:p-7 border-b md:border-b-0 md:border-r border-paper/10">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[15px] font-medium">{lead.name}</div>
              <div className="lp-mono text-[11px] text-paper/45 mt-0.5">
                {lead.company} · {lead.source}
              </div>
            </div>
            <span className="lp-label text-paper/35">{lead.id}</span>
          </div>

          <div className="relative mt-5 rounded-xl border border-paper/10 bg-paper/[0.03] p-4 min-h-[96px] overflow-hidden">
            <p className="text-[14px] leading-relaxed text-paper/85">
              <span className="text-paper/40">“</span>
              {lead.message.slice(0, Math.floor(lead.message.length * typed))}
              {typed < 1 && <span className="lp-caret inline-block w-[7px] h-[15px] -mb-0.5 ml-0.5 bg-signal" />}
              {typed >= 1 && <span className="text-paper/40">”</span>}
            </p>
            {reading && (
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-signal/20 to-transparent lp-scan" />
            )}
          </div>

          <div className="mt-5 lp-label text-paper/40 flex items-center gap-2">
            Extracted
            {reading && <span className="text-signal normal-case tracking-normal">reading…</span>}
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-px bg-paper/10 rounded-lg overflow-hidden">
            {lead.fields.map(([k, v], i) => (
              <div key={k} className="bg-coal px-3.5 py-3">
                <dt className="lp-mono text-[10px] text-paper/40 uppercase tracking-wider">{k}</dt>
                <dd
                  className={`mt-1 text-[13px] transition-all duration-500 ${
                    i < fieldsShown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                  }`}
                >
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 flex flex-wrap gap-1.5 min-h-[26px]">
            {lead.pains.map((p, i) => (
              <span
                key={p}
                className={`lp-mono text-[10.5px] px-2 py-1 rounded-full border border-paper/15 text-paper/70 transition-opacity duration-500 ${
                  fieldsShown >= lead.fields.length ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Gauge + routing */}
        <div className="col-span-12 md:col-span-5 lg:col-span-4 p-5 sm:p-7 flex flex-col">
          <div className="lp-label text-paper/40">Fit score</div>
          <div className="mt-4 flex justify-center">
            <Gauge value={extracting ? lead.score : 0} />
          </div>
          <div className="mt-1 flex items-end justify-between">
            <div className="lp-mono tabular-nums leading-none text-[56px] tracking-tight">
              {String(shownScore).padStart(2, '0')}
              <span className="text-paper/30 text-[18px]">/100</span>
            </div>
            <span
              className={`lp-label px-2.5 py-1.5 rounded-full transition-all duration-500 ${
                routed
                  ? isHot
                    ? 'bg-signal text-white'
                    : 'bg-paper text-coal'
                  : 'border border-paper/15 text-paper/30'
              }`}
            >
              {routed ? lead.verdict : 'Scoring'}
            </span>
          </div>

          <div className="mt-auto pt-6">
            <div className="lp-label text-paper/40">Routed to</div>
            <div
              className={`mt-2 flex items-center gap-2 text-[13px] transition-all duration-500 ${
                routed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
              }`}
            >
              <span className="text-signal">→</span>
              {lead.route}
            </div>
          </div>
        </div>
      </div>

      {/* Log line */}
      <div className="relative flex items-center justify-between gap-4 px-5 sm:px-6 h-10 border-t border-paper/10 lp-mono text-[10.5px] text-paper/40">
        <span className="truncate">
          {routed
            ? `✓ ${lead.id} scored ${lead.score} in ${lead.latency} · ${lead.verdict.toLowerCase()} · routed`
            : reading || extracting
              ? `… ${lead.id} analysing intent, budget, urgency`
              : `← ${lead.id} received from ${lead.source.toLowerCase()}`}
        </span>
        {/* progress */}
        <span className="hidden sm:block w-28 h-px bg-paper/15 relative overflow-hidden">
          <span className="absolute inset-y-0 left-0 bg-signal" style={{ width: `${(t / TOTAL) * 100}%` }} />
        </span>
      </div>
    </div>
  );
}
