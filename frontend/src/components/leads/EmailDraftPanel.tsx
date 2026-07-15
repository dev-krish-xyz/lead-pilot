import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EmailDraftPanel({ draft }: { draft?: string | null }) {
  const [copied, setCopied] = useState(false);

  if (!draft) {
    return (
      <div className="text-center py-8 text-sm text-slate-400">
        Email draft not generated yet.
      </div>
    );
  }

  const copy = async () => {
    await navigator.clipboard.writeText(draft);
    setCopied(true);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-slate-400">Personalized follow-up draft · do not send automatically</span>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
        >
          {copied
            ? <><Check className="w-3 h-3 text-emerald-500" /> Copied</>
            : <><Copy className="w-3 h-3" /> Copy</>
          }
        </button>
      </div>
      <div className="relative bg-gradient-to-b from-slate-50 to-white ring-1 ring-slate-900/[0.06] rounded-xl p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap font-sans overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />
        {draft}
      </div>
    </div>
  );
}
