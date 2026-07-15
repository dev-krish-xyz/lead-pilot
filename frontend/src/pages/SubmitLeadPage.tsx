import { Zap } from 'lucide-react';
import LeadForm from '../components/leads/LeadForm';

export default function SubmitLeadPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 mb-4 shadow-lg shadow-blue-600/25">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Get a Free Consultation</h1>
          <p className="text-slate-500 mt-2 text-sm max-w-md mx-auto">
            Tell us about your project. Our AI will qualify your request and we'll reach out within 24 hours.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <LeadForm />
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Your information is kept confidential and never shared with third parties.
        </p>
      </div>
    </div>
  );
}
