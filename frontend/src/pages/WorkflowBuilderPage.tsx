import { Fragment } from 'react';
import { Workflow as WorkflowIcon, Zap, ChevronRight, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Tag from '../components/ui/Tag';
import { workflows } from '../lib/mock';

export default function WorkflowBuilderPage() {
  const active = workflows.filter((w) => w.enabled).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workflow Builder"
        subtitle={`${active} of ${workflows.length} automations live — orchestrate your whole revenue engine`}
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Plus className="w-4 h-4" /> New workflow
          </button>
        }
      />

      <div className="space-y-4">
        {workflows.map((w) => (
          <div key={w.id} className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl p-5 transition-all hover:shadow-card">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-600/25 flex-shrink-0">
                  <WorkflowIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink-900">{w.name}</h3>
                  <div className="text-xs text-slate-400 mt-0.5">{w.runs.toLocaleString()} runs</div>
                </div>
              </div>
              <Tag color={w.enabled ? 'emerald' : 'slate'}>{w.enabled ? 'Live' : 'Paused'}</Tag>
            </div>

            {/* node chain */}
            <div className="mt-5 flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ink-900 text-white text-xs font-medium">
                <Zap className="w-3.5 h-3.5" /> {w.trigger}
              </span>
              {w.steps.map((s) => (
                <Fragment key={s}>
                  <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0" />
                  <span className="px-3 py-1.5 rounded-lg bg-slate-50 ring-1 ring-slate-900/[0.06] text-slate-600 text-xs font-medium">{s}</span>
                </Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
