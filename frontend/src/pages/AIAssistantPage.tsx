import { Sparkles, Send, User } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';

const THREAD = [
  { from: 'user', text: 'Which leads should I call first today?' },
  { from: 'ai', text: 'Three stand out. Vertex Labs (score 96) has a discovery call at 3pm and a confirmed $72k budget — highest priority. Northwind Analytics is 68% through their rollout and ready for the analytics-dashboard upsell. Lumen Health is at-risk with usage down 22%, so a proactive check-in protects the renewal.' },
  { from: 'user', text: 'Draft a follow-up for Vertex after the call.' },
  { from: 'ai', text: 'Done — I\'ve drafted a follow-up referencing their data-pipeline pain points and the AI automation package, with a CTA to book scoping. It\'s in your outbox as a draft, ready to review.' },
];

const SUGGESTIONS = [
  'Summarize this week\'s pipeline',
  'Who is most likely to churn?',
  'Draft a proposal for Helio Systems',
  'What changed since yesterday?',
];

export default function AIAssistantPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Assistant" subtitle="Ask anything about your pipeline, customers and revenue" />

      <div className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl overflow-hidden flex flex-col" style={{ minHeight: '60vh' }}>
        {/* thread */}
        <div className="flex-1 p-5 sm:p-6 space-y-5 overflow-y-auto">
          {THREAD.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${m.from === 'ai' ? 'bg-brand-gradient shadow-lg shadow-brand-600/25' : 'bg-slate-100'}`}>
                {m.from === 'ai' ? <Sparkles className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-slate-500" />}
              </div>
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.from === 'ai' ? 'bg-slate-50 text-slate-700' : 'bg-ink-900 text-white'}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* suggestions + input */}
        <div className="border-t border-slate-900/[0.06] p-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 ring-1 ring-slate-900/[0.06] rounded-full hover:bg-slate-100 transition-colors">
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-xl ring-1 ring-slate-900/[0.08] bg-white px-3 py-2 shadow-soft focus-within:ring-2 focus-within:ring-brand-500 transition-all">
            <input
              type="text"
              placeholder="Ask your revenue assistant…"
              className="flex-1 text-sm bg-transparent focus:outline-none placeholder:text-slate-400"
            />
            <button className="w-8 h-8 rounded-lg bg-ink-900 flex items-center justify-center shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 transition-all">
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
