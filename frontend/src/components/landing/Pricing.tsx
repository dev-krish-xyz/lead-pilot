import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import clsx from 'clsx';
import Reveal from './Reveal';

const TIERS = [
  {
    name: 'Starter',
    price: '$0',
    period: '/mo',
    tagline: 'Lead Intelligence to get your pipeline moving.',
    features: [
      'Up to 100 leads / month',
      'AI qualification & scoring',
      'Live dashboard & pipeline',
      'Email draft generation',
    ],
    cta: 'Start free',
    highlighted: false,
  },
  {
    name: 'Growth',
    price: '$49',
    period: '/mo',
    tagline: 'Adds the AI Sales Copilot for scaling teams.',
    features: [
      'Everything in Starter',
      'Unlimited leads',
      'AI sales assistant & proposals',
      'Meeting prep, notes & AI tasks',
      'n8n automation + Slack alerts',
      'Priority support',
    ],
    cta: 'Start 14-day trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    tagline: 'The complete AI Revenue OS for your org.',
    features: [
      'Everything in Growth',
      'Customer success suite',
      'Workflow builder & AI agents',
      'Knowledge base + integrations',
      'Multi-tenant orgs, SSO & audit logs',
      'SLA & dedicated onboarding',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-content mx-auto px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Pricing</p>
          <h2 className="mt-4 text-display-sm sm:text-display font-bold text-ink-900">
            Simple, <span className="font-editorial font-normal text-gradient">honest</span> pricing.
          </h2>
          <p className="mt-6 text-lg text-slate-500 tracking-[-0.01em]">
            Start free. Grow into the full Revenue OS.
          </p>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-3 gap-6 items-start">
          {TIERS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 110}
              className={clsx(
                'rounded-3xl p-8 transition-[transform,box-shadow] duration-300',
                t.highlighted
                  ? 'bg-ink-900 text-white shadow-float lg:-mt-4 lg:mb-4 relative overflow-hidden hover:-translate-y-1'
                  : 'bg-white ring-1 ring-slate-900/[0.08] shadow-soft hover:shadow-card hover:-translate-y-1'
              )}
            >
              {t.highlighted && (
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-brand-600/25 blur-3xl rounded-full pointer-events-none" />
              )}
              <div className="relative">
                {t.highlighted && (
                  <span className="inline-flex items-center mb-4 px-3 py-1 rounded-full bg-brand-gradient text-white text-xs font-semibold shadow-sm">
                    Most popular
                  </span>
                )}
                <h3 className={clsx('text-lg font-semibold tracking-tight', t.highlighted ? 'text-white' : 'text-ink-900')}>
                  {t.name}
                </h3>
                <p className={clsx('mt-1.5 text-sm', t.highlighted ? 'text-slate-400' : 'text-slate-500')}>
                  {t.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-semibold tracking-tighter">{t.price}</span>
                  <span className="text-sm text-slate-400">{t.period}</span>
                </div>

                <Link
                  to="/submit"
                  className={clsx(
                    'mt-7 block text-center px-5 py-3 rounded-xl text-sm font-semibold transition-all',
                    t.highlighted
                      ? 'bg-white text-ink-900 hover:bg-slate-100'
                      : 'bg-ink-900 text-white hover:bg-ink-800'
                  )}
                >
                  {t.cta}
                </Link>

                <ul className="mt-8 space-y-3.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        className={clsx(
                          'w-4 h-4 mt-0.5 flex-shrink-0',
                          t.highlighted ? 'text-brand-400' : 'text-emerald-500'
                        )}
                      />
                      <span className={clsx('text-sm', t.highlighted ? 'text-slate-300' : 'text-slate-600')}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
