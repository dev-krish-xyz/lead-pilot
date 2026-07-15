import { Activity, ActivityType } from '../../types';
import { format } from 'date-fns';
import { UserPlus, Brain, RefreshCw, Mail, Bell } from 'lucide-react';
import clsx from 'clsx';

const ICON: Record<ActivityType, React.ElementType> = {
  LEAD_CREATED:   UserPlus,
  AI_QUALIFIED:   Brain,
  STATUS_UPDATED: RefreshCw,
  EMAIL_DRAFTED:  Mail,
  SLACK_NOTIFIED: Bell,
};

const COLOR: Record<ActivityType, string> = {
  LEAD_CREATED:   'bg-brand-100   text-brand-600',
  AI_QUALIFIED:   'bg-violet-100  text-violet-600',
  STATUS_UPDATED: 'bg-amber-100   text-amber-600',
  EMAIL_DRAFTED:  'bg-emerald-100 text-emerald-600',
  SLACK_NOTIFIED: 'bg-orange-100  text-orange-600',
};

export default function ActivityTimeline({ activities }: { activities: Activity[] }) {
  if (activities.length === 0) {
    return <p className="text-sm text-slate-400">No activity yet.</p>;
  }

  return (
    <div className="space-y-1">
      {activities.map((act, i) => {
        const Icon = ICON[act.type] ?? RefreshCw;
        const isLast = i === activities.length - 1;

        return (
          <div key={act.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className={clsx('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0', COLOR[act.type])}>
                <Icon className="w-3 h-3" />
              </div>
              {!isLast && <div className="w-px flex-1 bg-slate-200 my-1" style={{ minHeight: 16 }} />}
            </div>
            <div className={clsx('pb-4', isLast && 'pb-0')}>
              <p className="text-sm text-slate-700 leading-snug">{act.message}</p>
              <p className="text-xs text-slate-400 mt-0.5">
                {format(new Date(act.createdAt), 'MMM d, yyyy · h:mm a')}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
