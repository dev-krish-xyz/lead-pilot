import { format } from 'date-fns';
import { Building2, DollarSign, HeartPulse, AlertTriangle, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import StatCard from '../components/ui/StatCard';
import Tag from '../components/ui/Tag';
import { customers, HEALTH_COLOR, currency } from '../lib/mock';

export default function CustomersPage() {
  const totalMrr = customers.reduce((s, c) => s + c.mrr, 0);
  const healthy = customers.filter((c) => c.health === 'Healthy').length;
  const atRisk = customers.filter((c) => c.health !== 'Healthy').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        subtitle="Every account, its health and its recurring revenue"
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Plus className="w-4 h-4" /> Add customer
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Customers" value={customers.length} icon={Building2} color="blue" subtitle="Active accounts" />
        <StatCard label="Total MRR" value={currency(totalMrr)} icon={DollarSign} color="emerald" subtitle="Monthly recurring" />
        <StatCard label="Healthy" value={healthy} icon={HeartPulse} color="violet" subtitle="Green accounts" />
        <StatCard label="Needs Attention" value={atRisk} icon={AlertTriangle} color="amber" subtitle="At risk or churning" />
      </div>

      <Panel bodyClassName="p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-900/[0.06] bg-slate-50/70">
              {['Customer', 'Plan', 'MRR', 'Health', 'Since'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="font-semibold text-ink-900 text-sm">{c.company}</div>
                  <div className="text-xs text-slate-400">{c.contact} · {c.email}</div>
                </td>
                <td className="px-4 py-3 text-sm text-slate-600">{c.plan}</td>
                <td className="px-4 py-3 text-sm font-medium text-ink-900 tabular-nums">{currency(c.mrr)}</td>
                <td className="px-4 py-3"><Tag color={HEALTH_COLOR[c.health]}>{c.health}</Tag></td>
                <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{format(new Date(c.since), 'MMM yyyy')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
