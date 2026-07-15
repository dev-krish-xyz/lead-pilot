import LeadTable from '../components/leads/LeadTable';

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
        <p className="text-slate-500 text-sm mt-1">All leads with AI qualification scores</p>
      </div>
      <LeadTable />
    </div>
  );
}
