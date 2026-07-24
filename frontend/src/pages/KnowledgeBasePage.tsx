import { format } from 'date-fns';
import { Globe, BookOpen, Database, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import StatCard from '../components/ui/StatCard';
import Tag from '../components/ui/Tag';
import { kbSources, KB_COLOR } from '../lib/mock';

export default function KnowledgeBasePage() {
  const totalChunks = kbSources.reduce((s, k) => s + k.chunks, 0);
  const indexed = kbSources.filter((k) => k.status === 'Indexed').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge Base"
        subtitle="The RAG memory your AI agents draw on to answer and act"
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Plus className="w-4 h-4" /> Add source
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Sources" value={kbSources.length} icon={Database} color="blue" subtitle={`${indexed} indexed`} />
        <StatCard label="Chunks" value={totalChunks.toLocaleString()} icon={BookOpen} color="violet" subtitle="Embedded & searchable" />
        <StatCard label="Coverage" value="98%" icon={Globe} color="emerald" subtitle="Queries answered" />
      </div>

      {/* Train on website */}
      <Panel>
        <div className="flex items-center gap-1.5 text-sm font-semibold text-ink-900 mb-3">
          <Globe className="w-4 h-4 text-brand-600" /> Train on a website
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex items-center gap-2 flex-1 rounded-xl ring-1 ring-slate-900/[0.08] bg-white px-3 py-2.5 shadow-soft focus-within:ring-2 focus-within:ring-brand-500 transition-all">
            <span className="text-sm text-slate-400">https://</span>
            <input type="text" placeholder="yourcompany.com" className="flex-1 text-sm bg-transparent focus:outline-none placeholder:text-slate-400" />
          </div>
          <button className="px-5 py-2.5 bg-ink-900 text-white text-sm font-semibold rounded-xl hover:bg-ink-800 transition-colors">Crawl & index</button>
        </div>
      </Panel>

      <Panel bodyClassName="p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-900/[0.06] bg-slate-50/70">
              {['Source', 'Type', 'Chunks', 'Status', 'Updated'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {kbSources.map((k) => (
              <tr key={k.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium text-ink-900 text-sm">{k.name}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{k.type}</td>
                <td className="px-4 py-3 text-sm text-slate-600 tabular-nums">{k.chunks.toLocaleString()}</td>
                <td className="px-4 py-3"><Tag color={KB_COLOR[k.status]}>{k.status}</Tag></td>
                <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{format(new Date(k.updated), 'MMM d')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
