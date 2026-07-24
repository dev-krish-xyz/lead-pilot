import { format } from 'date-fns';
import { Receipt, CheckCircle2, AlertCircle, FileText, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import StatCard from '../components/ui/StatCard';
import Tag from '../components/ui/Tag';
import { invoices, INVOICE_COLOR, currency } from '../lib/mock';

export default function InvoicesPage() {
  const outstanding = invoices.filter((i) => i.status === 'Due' || i.status === 'Overdue').reduce((s, i) => s + i.amount, 0);
  const paid = invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const overdue = invoices.filter((i) => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0);
  const drafts = invoices.filter((i) => i.status === 'Draft').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Invoices"
        subtitle="Billing, payments and outstanding revenue"
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Plus className="w-4 h-4" /> New invoice
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Outstanding" value={currency(outstanding)} icon={Receipt} color="blue" subtitle="Due + overdue" />
        <StatCard label="Paid" value={currency(paid)} icon={CheckCircle2} color="emerald" subtitle="Collected" />
        <StatCard label="Overdue" value={currency(overdue)} icon={AlertCircle} color="amber" subtitle="Needs chasing" />
        <StatCard label="Drafts" value={drafts} icon={FileText} color="violet" subtitle="Not yet sent" />
      </div>

      <Panel bodyClassName="p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-900/[0.06] bg-slate-50/70">
              {['Invoice', 'Customer', 'Amount', 'Status', 'Due'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {invoices.map((i) => (
              <tr key={i.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-semibold text-ink-900 text-sm">{i.number}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{i.customer}</td>
                <td className="px-4 py-3 text-sm font-medium text-ink-900 tabular-nums">{currency(i.amount)}</td>
                <td className="px-4 py-3"><Tag color={INVOICE_COLOR[i.status]}>{i.status}</Tag></td>
                <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{format(new Date(i.dueDate), 'MMM d, yyyy')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
