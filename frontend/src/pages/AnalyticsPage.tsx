import { DollarSign, Target, TrendingUp, Clock } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import StatCard from '../components/ui/StatCard';
import { revenueByMonth, funnel, topSources } from '../lib/mock';

export default function AnalyticsPage() {
  const maxRev = Math.max(...revenueByMonth.map((m) => m.value));
  const maxFunnel = funnel[0].value;

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" subtitle="Revenue and pipeline performance across the business" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Revenue (YTD)" value="$1.06M" icon={DollarSign} color="emerald" subtitle="+18% vs last year" />
        <StatCard label="Win Rate" value="34%" icon={Target} color="blue" subtitle="87 of 256 deals" />
        <StatCard label="Avg. Deal Size" value="$32k" icon={TrendingUp} color="violet" subtitle="+4.1% MoM" />
        <StatCard label="Sales Cycle" value="18d" icon={Clock} color="amber" subtitle="−3 days MoM" />
      </div>

      {/* Revenue bar chart */}
      <Panel title="Revenue by month" action={<span className="text-xs text-slate-400">in $k</span>}>
        <div className="flex gap-2 sm:gap-3 h-52 pt-4">
          {revenueByMonth.map((m) => (
            <div key={m.month} className="flex-1 h-full flex flex-col items-center gap-2 group">
              <div className="w-full flex-1 flex items-end justify-center">
                <div
                  className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-brand-500 to-violet-500 transition-all group-hover:opacity-80"
                  style={{ height: `${(m.value / maxRev) * 100}%` }}
                  title={`$${m.value}k`}
                />
              </div>
              <span className="text-[11px] text-slate-400">{m.month}</span>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Funnel */}
        <Panel title="Conversion funnel">
          <div className="space-y-3">
            {funnel.map((f) => (
              <div key={f.stage}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-slate-600 font-medium">{f.stage}</span>
                  <span className="text-slate-400 tabular-nums">{f.value.toLocaleString()}</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500"
                    style={{ width: `${(f.value / maxFunnel) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Sources */}
        <Panel title="Top lead sources" action={<span className="text-xs text-slate-400">share %</span>}>
          <div className="space-y-4">
            {topSources.map((s) => (
              <div key={s.source} className="flex items-center gap-3">
                <span className="text-sm text-slate-600 w-32 flex-shrink-0">{s.source}</span>
                <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500" style={{ width: `${s.value * 2}%` }} />
                </div>
                <span className="text-sm font-semibold text-ink-900 w-10 text-right tabular-nums">{s.value}%</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
