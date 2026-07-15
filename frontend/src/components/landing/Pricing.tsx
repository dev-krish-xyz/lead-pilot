import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import clsx from 'clsx';

const TIERS = [
  {
    name: 'Starter',
    price: '$0',
    period: '/mo',
    tagline: 'For solo founders testing the waters.',
    features: [
      'Up to 100 leads / month',
      'AI qualification & scoring',
      'Live dashboard',
      'Email draft generation',
    ],
    cta: 'Start free',
    highlighted: false,
  },
  {
    name: 'Growth',
    price: '$49',
    period: '/mo',
    tagline: 'For teams scaling their inbound engine.',
    features: [
      'Unlimited leads',
      'Everything in Starter',
      'n8n workflow automation',
      'Slack hot-lead alerts',
      'Pipeline & activity timeline',
      'Priority support',
    ],
    cta: 'Start 14-day trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    tagline: 'For organizations with bespoke needs.',
    features: [
      'Everything in Growth',
      'SSO & role-based access',
      'Custom AI models',
      'Dedicated infrastructure',
      'SLA & onboarding',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium text-blue-600">Pricing</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
            Simple, honest pricing.
          </h2>
          <p className="mt-5 text-lg text-slate-500">
            Start free. Upgrade when your pipeline does.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-3 gap-6 items-start">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={clsx(
                'rounded-3xl p-8 transition-all',
                t.highlighted
                  ? 'bg-slate-900 text-white ring-1 ring-slate-900 shadow-2xl shadow-slate-900/20 lg:-mt-4 lg:mb-4'
                  : 'bg-white ring-1 ring-slate-200'
              )}
            >
              {t.highlighted && (
                <span className="inline-block mb-4 px-3 py-1 rounded-full bg-blue-500 text-white text-xs font-medium">
                  Most popular
                </span>
              )}
              <h3 className={clsx('text-lg font-semibold', t.highlighted ? 'text-white' : 'text-slate-900')}>
                {t.name}
              </h3>
              <p className={clsx('mt-1 text-sm', t.highlighted ? 'text-slate-400' : 'text-slate-500')}>
                {t.tagline}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight">{t.price}</span>
                <span className={clsx('text-sm', t.highlighted ? 'text-slate-400' : 'text-slate-400')}>
                  {t.period}
                </span>
              </div>

              <Link
                to="/submit"
                className={clsx(
                  'mt-6 block text-center px-5 py-2.5 rounded-full text-sm font-medium transition-all',
                  t.highlighted
                    ? 'bg-white text-slate-900 hover:bg-slate-100'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                )}
              >
                {t.cta}
              </Link>

              <ul className="mt-8 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      className={clsx(
                        'w-4 h-4 mt-0.5 flex-shrink-0',
                        t.highlighted ? 'text-blue-400' : 'text-emerald-500'
                      )}
                    />
                    <span className={clsx('text-sm', t.highlighted ? 'text-slate-300' : 'text-slate-600')}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
