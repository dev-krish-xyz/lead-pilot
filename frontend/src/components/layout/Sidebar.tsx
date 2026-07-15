import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Users, Kanban, PlusCircle, Zap } from 'lucide-react';
import clsx from 'clsx';

const NAV = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/leads',     icon: Users,           label: 'Leads'     },
  { to: '/app/pipeline',  icon: Kanban,          label: 'Pipeline'  },
];

export default function Sidebar() {
  return (
    <aside className="w-60 bg-ink-900 flex flex-col h-full flex-shrink-0 relative overflow-hidden">
      {/* ambient glow */}
      <div className="absolute -top-24 -left-16 w-64 h-64 bg-brand-600/20 blur-3xl rounded-full pointer-events-none" />

      {/* Logo → back to marketing site */}
      <Link
        to="/"
        className="relative px-5 py-5 border-b border-white/[0.06] block hover:bg-white/[0.03] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-brand-gradient flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-600/30">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight tracking-tight">LeadPilot</div>
            <div className="text-slate-400 text-xs leading-tight">AI Qualification</div>
          </div>
        </div>
      </Link>

      {/* Nav */}
      <nav className="relative flex-1 p-3 space-y-1">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                isActive
                  ? 'bg-brand-gradient text-white shadow-lg shadow-brand-600/25'
                  : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
              )
            }
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* CTA */}
      <div className="relative p-3 border-t border-white/[0.06]">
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
