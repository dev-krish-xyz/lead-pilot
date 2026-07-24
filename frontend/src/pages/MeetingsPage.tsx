import { format } from 'date-fns';
import { Sparkles, Users, Clock, Video } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { meetings } from '../lib/mock';

export default function MeetingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Meetings"
        subtitle="Your schedule, with an AI briefing prepared for every call"
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Video className="w-4 h-4" /> Schedule
          </button>
        }
      />

      <div className="space-y-4">
        {meetings.map((m) => (
          <div key={m.id} className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl p-5 transition-all hover:shadow-card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-4">
                {/* date chip */}
                <div className="w-14 h-14 rounded-xl bg-slate-50 ring-1 ring-slate-900/[0.05] flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-[10px] font-semibold uppercase text-brand-600">{format(new Date(m.when), 'MMM')}</span>
                  <span className="text-lg font-bold text-ink-900 leading-none">{format(new Date(m.when), 'd')}</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink-900">{m.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{m.customer}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {format(new Date(m.when), 'h:mm a')} · {m.duration}</span>
                    <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {m.attendees.join(', ')}</span>
                  </div>
                </div>
              </div>
              <button className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-white ring-1 ring-slate-900/[0.08] rounded-lg hover:ring-slate-900/[0.16] transition-all">
                Join
              </button>
            </div>

            {/* AI prep */}
            <div className="mt-4 rounded-xl bg-brand-50/60 ring-1 ring-brand-500/15 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-700 mb-1.5">
                <Sparkles className="w-3.5 h-3.5" /> AI Meeting Prep
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{m.aiPrep}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
