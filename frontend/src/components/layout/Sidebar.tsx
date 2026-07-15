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
    <aside className="w-60 bg-slate-900 flex flex-col h-full flex-shrink-0">
      {/* Logo → back to marketing site */}
      <Link to="/" className="px-5 py-5 border-b border-slate-800 block hover:bg-slate-800/40 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight">LeadPilot</div>
            <div className="text-slate-400 text-xs leading-tight">AI Qualification</div>
          </div>
        </div>
      </Link>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              )
            }
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* CTA */}
      <div className="p-3 border-t border-slate-800">
        <a
          href="/submit"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          New Lead Form
        </a>
      </div>
    </aside>
  );
}
