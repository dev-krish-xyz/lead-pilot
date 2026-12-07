import { Link } from 'react-router-dom';
import { Arrow, Index, Rise } from './primitives';

const TIERS = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    tagline: 'Lead intelligence to get your pipeline moving.',
    features: ['Up to 100 leads / month', 'AI qualification & scoring', 'Live dashboard & pipeline', 'Email draft generation'],
    cta: 'Start free',
    to: '/submit',
    featured: false,
  },
  {
    name: 'Growth',
    price: '$49',
    period: 'per month',
    tagline: 'Adds the AI Sales Copilot for scaling teams.',
    features: ['Everything in Starter', 'Unlimited leads', 'AI sales assistant & proposals', 'Meeting prep, notes & AI tasks', 'n8n automation + Slack alerts', 'Priority support'],
    cta: 'Start 14-day trial',
    to: '/submit',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'annual',
    tagline: 'The complete AI Revenue OS for your org.',
    features: ['Everything in Growth', 'Customer success suite', 'Workflow builder & AI agents', 'Knowledge base + integrations', 'Multi-tenant orgs, SSO & audit logs', 'SLA & dedicated onboarding'],
    cta: 'Talk to sales',
    to: '/submit',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16 py-24 sm:py-32 border-t border-coal/10">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-6 items-end">
          <h2 className="lp-d2 col-span-12 lg:col-span-8">
            <Index n="05" />
            Start free. Grow into the <span className="text-signal-ink">whole</span> OS.
          </h2>
          <p className="col-span-12 lg:col-start-9 lg:col-span-4 text-[17px] leading-[1.6] text-coal/75">
            No credit card to start. Upgrade when the copilot and agents start paying for
            themselves.
          </p>
        </div>

        <div className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-0 lg:border lg:border-coal/15 lg:rounded-[22px] lg:overflow-hidden">
          {TIERS.map((t, i) => (
            <Rise
              key={t.name}
              delay={i * 90}
              className={`flex ${!t.featured && i > 0 ? 'lg:border-l lg:border-coal/15' : ''}`}
            >
              <div
                className={`flex flex-col w-full p-8 sm:p-10 rounded-[22px] lg:rounded-none ${
                  t.featured ? 'bg-coal text-paper' : 'bg-paper border border-coal/15 lg:border-0'
                }`}
              >
                <div className="h-7 flex items-center justify-between">
                  <span className="lp-label">{t.name}</span>
                  {t.featured && <span className="lp-label px-2.5 py-1.5 rounded-full bg-signal text-coal">Most teams</span>}
                </div>
                <div className="mt-10 flex items-baseline gap-3">
                  <span className="text-[64px] leading-none tracking-[-0.06em] font-medium">{t.price}</span>
                  <span className={`lp-mono text-[12px] ${t.featured ? 'text-paper/60' : 'text-stone-500'}`}>{t.period}</span>
                </div>
                <p className={`mt-4 text-[15px] ${t.featured ? 'text-paper/65' : 'text-coal/70'}`}>{t.tagline}</p>

                <ul className={`mt-8 pt-6 border-t space-y-3.5 flex-1 ${t.featured ? 'border-paper/15' : 'border-coal/10'}`}>
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[14.5px]">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-signal shrink-0" />
                      <span className={t.featured ? 'text-paper/85' : 'text-coal/80'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={t.to}
                  className={`group mt-10 inline-flex items-center justify-between h-12 px-5 rounded-full text-[14.5px] transition-colors duration-300 ${
                    t.featured
                      ? 'bg-signal text-coal hover:bg-paper hover:text-coal'
                      : 'border border-coal/20 hover:bg-coal hover:text-paper hover:border-coal'
                  }`}
                >
                  {t.cta}
                  <Arrow className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
