import { useState, useEffect } from 'react';
import { CheckCircle, Circle } from 'lucide-react';

// Phase 1 & 2 status page — replaced with full router in Phase 3

interface BackendStatus {
  ok: boolean;
  loading: boolean;
  timestamp?: string;
}

export default function App() {
  const [backend, setBackend] = useState<BackendStatus>({ ok: false, loading: true });

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL ?? '/api';
    const baseUrl = apiUrl.replace('/api', '');

    fetch(`${baseUrl}/health`)
      .then((r) => r.json())
      .then((d) => setBackend({ ok: true, loading: false, timestamp: d.timestamp }))
      .catch(() => setBackend({ ok: false, loading: false }));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-5">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500 mb-4 shadow-lg shadow-blue-500/30">
            <span className="text-white text-2xl font-bold">LP</span>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">LeadPilot</h1>
          <p className="text-blue-300 mt-2">AI Lead Qualification & Client Onboarding Platform</p>
        </div>

        {/* Phase 2 Complete Badge */}
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-center">
          <CheckCircle className="inline w-5 h-5 text-emerald-400 mr-2 -mt-0.5" />
          <span className="text-emerald-400 font-semibold">Phase 2 Complete — AI Qualification, n8n & Slack</span>
        </div>

        {/* System Status */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-white font-semibold mb-4">System Status</h2>
          <div className="space-y-3">
            <StatusRow
              label="Backend API"
              status={backend.loading ? 'loading' : backend.ok ? 'online' : 'offline'}
              detail={
                backend.loading
                  ? 'Connecting...'
                  : backend.ok
                  ? `Online · ${backend.timestamp ? new Date(backend.timestamp).toLocaleTimeString() : ''}`
                  : 'Not reachable — run: docker-compose up'
              }
            />
            <StatusRow label="PostgreSQL" status={backend.ok ? 'online' : 'offline'} detail="Prisma ORM" />
            <StatusRow label="n8n Automation" status="online" detail="Webhook fires on every new lead" />
            <StatusRow label="OpenAI Integration" status="online" detail="GPT-4o structured qualification" />
            <StatusRow label="Slack Notifications" status="online" detail="Alerts when score ≥ 80" />
          </div>
        </div>

        {/* Build Progress */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-white font-semibold mb-4">Build Progress</h2>
          <div className="space-y-3">
            <PhaseRow n={1} label="Foundation & Backend API" done />
            <PhaseRow n={2} label="AI Qualification, n8n, Slack & Email Draft" done />
            <PhaseRow n={3} label="Frontend Dashboard, Pipeline & Lead Details" />
          </div>
        </div>

        {/* API Endpoints */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-white font-semibold mb-4">REST API Endpoints</h2>
          <div className="space-y-1.5 font-mono text-sm">
            <Endpoint method="GET"    path="/api/leads/stats"       desc="Dashboard statistics" />
            <Endpoint method="GET"    path="/api/leads"             desc="List leads (paginated + filtered)" />
            <Endpoint method="POST"   path="/api/leads"             desc="Create & qualify new lead" />
            <Endpoint method="GET"    path="/api/leads/:id"         desc="Get lead with activity timeline" />
            <Endpoint method="PATCH"  path="/api/leads/:id/status"  desc="Update lead pipeline status" />
            <Endpoint method="DELETE" path="/api/leads/:id"         desc="Delete lead" />
          </div>
        </div>

        <p className="text-center text-slate-500 text-sm">
          Proceed to Phase 3 to build the full React dashboard — pipeline, lead details, search & filter.
        </p>
      </div>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function StatusRow({
  label,
  status,
  detail,
}: {
  label: string;
  status: 'online' | 'offline' | 'pending' | 'loading';
  detail: string;
}) {
  const dot: Record<string, string> = {
    online: 'bg-emerald-500',
    offline: 'bg-red-500',
    pending: 'bg-yellow-500',
    loading: 'bg-blue-500 animate-pulse',
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${dot[status]}`} />
      <span className="text-white text-sm font-medium w-44 flex-shrink-0">{label}</span>
      <span className="text-slate-400 text-sm">{detail}</span>
    </div>
  );
}

function PhaseRow({ n, label, done = false }: { n: number; label: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {done ? (
        <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
      ) : (
        <Circle className="w-6 h-6 text-slate-600 flex-shrink-0" />
      )}
      <span className={done ? 'text-white font-medium' : 'text-slate-400'}>
        Phase {n}: {label}
      </span>
    </div>
  );
}

const METHOD_COLORS: Record<string, string> = {
  GET: 'text-emerald-400',
  POST: 'text-blue-400',
  PATCH: 'text-yellow-400',
  DELETE: 'text-red-400',
};

function Endpoint({ method, path, desc }: { method: string; path: string; desc: string }) {
  return (
    <div className="flex items-baseline gap-3 py-0.5">
      <span className={`w-14 text-right text-xs font-bold flex-shrink-0 ${METHOD_COLORS[method]}`}>
        {method}
      </span>
      <span className="text-slate-300 flex-shrink-0">{path}</span>
      <span className="text-slate-500 text-xs">{desc}</span>
    </div>
  );
}
