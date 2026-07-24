import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard, Users, Kanban, BarChart3,
  Sparkles, FileText, CalendarClock, CheckSquare,
  Building2, FolderKanban, Receipt, Files,
  Workflow, Bot, BookOpen, Plug,
  Settings, PlusCircle, Zap,
} from 'lucide-react';
import clsx from 'clsx';

// Navigation mirrors the full product — grouped by the four connected modules.
const NAV_GROUPS = [
  {
    label: 'Lead Intelligence',
    items: [
      { to: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/app/leads',     icon: Users,           label: 'Leads'     },
      { to: '/app/pipeline',  icon: Kanban,          label: 'Pipeline'  },
      { to: '/app/analytics', icon: BarChart3,       label: 'Analytics' },
    ],
  },
  {
    label: 'Sales Copilot',
    items: [
      { to: '/app/assistant', icon: Sparkles,      label: 'AI Assistant' },
      { to: '/app/proposals', icon: FileText,      label: 'Proposals'    },
      { to: '/app/meetings',  icon: CalendarClock, label: 'Meetings'     },
      { to: '/app/tasks',     icon: CheckSquare,   label: 'Tasks'        },
    ],
  },
  {
    label: 'Customer Success',
    items: [
      { to: '/app/customers', icon: Building2,    label: 'Customers' },
      { to: '/app/projects',  icon: FolderKanban, label: 'Projects'  },
      { to: '/app/invoices',  icon: Receipt,      label: 'Invoices'  },
      { to: '/app/documents', icon: Files,        label: 'Documents' },
    ],
  },
  {
    label: 'Revenue OS',
    items: [
      { to: '/app/workflows',    icon: Workflow, label: 'Workflow Builder' },
      { to: '/app/agents',       icon: Bot,      label: 'AI Agents'        },
      { to: '/app/knowledge',    icon: BookOpen, label: 'Knowledge Base'   },
      { to: '/app/integrations', icon: Plug,     label: 'Integrations'     },
      { to: '/app/settings',     icon: Settings, label: 'Organization'     },
    ],
  },
] as const;

export default function Sidebar() {
  return (
    <aside className="w-60 bg-ink-900 flex flex-col h-full flex-shrink-0 relative overflow-hidden">
      {/* ambient glow */}
      <div className="absolute -top-24 -left-16 w-64 h-64 bg-brand-600/20 blur-3xl rounded-full pointer-events-none" />

      {/* Logo → back to marketing site */}
      <Link
        to="/"
        className="relative px-5 py-5 border-b border-white/[0.06] block hover:bg-white/[0.03] transition-colors flex-shrink-0"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-brand-gradient flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-600/30">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight tracking-tight">LeadPilot</div>
            <div className="text-slate-400 text-xs leading-tight">AI Revenue OS</div>
          </div>
        </div>
      </Link>

      {/* Nav */}
      <nav className="relative flex-1 overflow-y-auto p-3 space-y-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="px-3 pt-1 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              {group.label}
            </div>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    clsx(
                      'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                      isActive
                        ? 'bg-white/[0.07] text-white'
                        : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[3px] rounded-full bg-brand-400" />
                      )}
                      <item.icon className={clsx('w-4 h-4 flex-shrink-0', isActive && 'text-brand-400')} />
                      {item.label}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* CTA */}
      <div className="relative p-3 border-t border-white/[0.06] flex-shrink-0">
        <a
          href="/submit"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] ring-1 ring-white/[0.08] text-white text-sm font-medium transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          New Lead Form
        </a>
      </div>
    </aside>
  );
}
