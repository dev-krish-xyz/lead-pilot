import { format } from 'date-fns';
import { FileText, FileSpreadsheet, FileSignature, File, Upload } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Panel from '../components/ui/Panel';
import { documents, Doc } from '../lib/mock';

const ICON: Record<Doc['type'], typeof FileText> = {
  PDF: FileText, DOCX: File, XLSX: FileSpreadsheet, Contract: FileSignature,
};

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Documents"
        subtitle="Contracts, statements of work and shared files"
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Upload className="w-4 h-4" /> Upload
          </button>
        }
      />

      <Panel bodyClassName="p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-900/[0.06] bg-slate-50/70">
              {['Name', 'Customer', 'Owner', 'Size', 'Updated'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {documents.map((d) => {
              const Icon = ICON[d.type];
              return (
                <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-slate-500" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-ink-900">{d.name}</div>
                        <div className="text-xs text-slate-400">{d.type}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{d.customer}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{d.owner}</td>
                  <td className="px-4 py-3 text-xs text-slate-400 tabular-nums">{d.size}</td>
                  <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{format(new Date(d.updated), 'MMM d, yyyy')}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
