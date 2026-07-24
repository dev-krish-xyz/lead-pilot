import { Check, Plug } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { integrations } from '../lib/mock';

export default function IntegrationsPage() {
  const connected = integrations.filter((i) => i.connected).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Integrations"
        subtitle={`${connected} of ${integrations.length} connected — plug LeadPilot into your stack`}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {integrations.map((it) => (
          <div key={it.id} className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl p-5 transition-all hover:shadow-card flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <div className="w-11 h-11 rounded-xl bg-slate-100 ring-1 ring-slate-900/[0.05] flex items-center justify-center flex-shrink-0">
                <span className="text-base font-bold text-ink-900">{it.name.charAt(0)}</span>
              </div>
              {it.connected ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <Check className="w-3.5 h-3.5" /> Connected
                </span>
              ) : (
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">{it.category}</span>
              )}
            </div>

            <h3 className="mt-4 text-sm font-semibold text-ink-900">{it.name}</h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed flex-1">{it.description}</p>

            <button
              className={`mt-4 w-full py-2 rounded-xl text-sm font-semibold transition-all ${
                it.connected
                  ? 'bg-white text-slate-600 ring-1 ring-slate-900/[0.08] hover:ring-slate-900/[0.16]'
                  : 'bg-ink-900 text-white hover:bg-ink-800'
              }`}
            >
              {it.connected ? 'Manage' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
