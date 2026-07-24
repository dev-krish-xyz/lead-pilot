import { Building2, CreditCard, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import Tag, { TagColor } from '../components/ui/Tag';
import { team, Member } from '../lib/mock';

const ROLE_COLOR: Record<Member['role'], TagColor> = {
  Owner: 'brand', Admin: 'violet', Member: 'blue', Viewer: 'slate',
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Organization" subtitle="Workspace, team and billing settings" />

      {/* Org profile */}
      <Panel title="Workspace">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-gradient flex items-center justify-center shadow-lg shadow-brand-600/25 flex-shrink-0">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="text-base font-semibold text-ink-900">LeadPilot HQ</div>
            <div className="text-sm text-slate-400">leadpilot.ai · 5 members · Enterprise plan</div>
          </div>
          <button className="px-4 py-2 text-sm font-semibold text-slate-600 bg-white ring-1 ring-slate-900/[0.08] rounded-xl hover:ring-slate-900/[0.16] transition-all">
            Edit
          </button>
        </div>
      </Panel>

      {/* Team */}
      <Panel
        title="Team members"
        action={
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ink-900 text-white text-xs font-semibold rounded-lg hover:bg-ink-800 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Invite
          </button>
        }
        bodyClassName="p-0"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-900/[0.06] bg-slate-50/70">
              {['Member', 'Role', 'Status'].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {team.map((m) => (
              <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-500 flex-shrink-0">
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-ink-900">{m.name}</div>
                      <div className="text-xs text-slate-400">{m.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3"><Tag color={ROLE_COLOR[m.role]}>{m.role}</Tag></td>
                <td className="px-5 py-3"><Tag color={m.status === 'Active' ? 'emerald' : 'amber'}>{m.status}</Tag></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      {/* Billing */}
      <Panel title="Billing">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
            <CreditCard className="w-5 h-5 text-slate-500" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-ink-900">Enterprise — $499/mo</div>
            <div className="text-xs text-slate-400">Visa ending 4242 · Renews Aug 1, 2026</div>
          </div>
          <button className="px-4 py-2 text-sm font-semibold text-slate-600 bg-white ring-1 ring-slate-900/[0.08] rounded-xl hover:ring-slate-900/[0.16] transition-all">
            Manage
          </button>
        </div>
      </Panel>
    </div>
  );
}
