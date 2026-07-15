import { Link } from 'react-router-dom';
import { Zap, ArrowLeft } from 'lucide-react';
import LeadForm from '../components/leads/LeadForm';

export default function SubmitLeadPage() {
  return (
    <div className="relative min-h-screen bg-slate-50 py-14 px-4 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12),transparent_65%)]" />
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-ink-900 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-gradient mb-5 shadow-glow">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-semibold text-ink-900 tracking-tighter">Get a free consultation</h1>
          <p className="text-slate-500 mt-3 text-[15px] max-w-md mx-auto leading-relaxed">
            Tell us about your project. Our AI qualifies your request instantly and we'll reach out within 24 hours.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl ring-1 ring-slate-900/[0.07] shadow-card p-8 sm:p-10">
          <LeadForm />
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Your information is kept confidential and never shared with third parties.
        </p>
      </div>
    </div>
  );
}
