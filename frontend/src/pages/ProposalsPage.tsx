import { format } from 'date-fns';
import { FileText, CheckCircle2, Clock, Percent, Sparkles } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import StatCard from '../components/ui/StatCard';
import Tag from '../components/ui/Tag';
import { proposals, PROPOSAL_COLOR, currency } from '../lib/mock';

export default function ProposalsPage() {
  const totalValue = proposals.reduce((s, p) => s + p.value, 0);
  const accepted = proposals.filter((p) => p.status === 'Accepted').length;
  const awaiting = proposals.filter((p) => p.status === 'Sent' || p.status === 'Viewed').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Proposals"
        subtitle="AI-generated proposals from lead to signature"
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Sparkles className="w-4 h-4" /> Generate proposal
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Pipeline Value" value={currency(totalValue)} icon={FileText} color="blue" subtitle="Across proposals" />
        <StatCard label="Accepted" value={accepted} icon={CheckCircle2} color="emerald" subtitle="Signed deals" />
        <StatCard label="Awaiting" value={awaiting} icon={Clock} color="amber" subtitle="Sent or viewed" />
        <StatCard label="Accept Rate" value="41%" icon={Percent} color="violet" subtitle="Last 90 days" />
      </div>

      <Panel bodyClassName="p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-900/[0.06] bg-slate-50/70">
              {['Proposal', 'Customer', 'Value', 'Status', 'Updated'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {proposals.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-semibold text-ink-900 text-sm">{p.title}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{p.customer}</td>
                <td className="px-4 py-3 text-sm font-medium text-ink-900 tabular-nums">{currency(p.value)}</td>
                <td className="px-4 py-3"><Tag color={PROPOSAL_COLOR[p.status]}>{p.status}</Tag></td>
                <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{format(new Date(p.updated), 'MMM d')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
