import { useState, FormEvent, useRef } from 'react';
import { Loader2, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { leadsApi } from '../../api/leads';
import { CreateLeadFormData, BUDGET_OPTIONS, SERVICE_OPTIONS } from '../../types';

const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'India',
  'Germany', 'France', 'Singapore', 'UAE', 'Netherlands', 'Brazil', 'Other',
];

const EMPTY: CreateLeadFormData = {
  name: '', email: '', company: '', website: '',
  budget: '', country: '', serviceInterest: '', message: '',
};

const inputCls =
  'w-full px-3.5 py-2.5 text-sm ring-1 ring-slate-900/[0.08] rounded-xl bg-white ' +
  'focus:outline-none focus:ring-2 focus:ring-brand-500 ' +
  'text-ink-900 placeholder:text-slate-400 transition-shadow';

export default function LeadForm() {
  const [form, setForm] = useState<CreateLeadFormData>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set =
    (field: keyof CreateLeadFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await leadsApi.create(form);
      setSubmitted(true);
    } catch (err) {
      toast.error((err as Error).message || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-ink-900 mb-2 tracking-tight">Submission Received!</h2>
        <p className="text-slate-500 text-sm mb-6">
          Our AI has qualified your request. We'll be in touch within 24 hours.
        </p>
        <button
          onClick={() => { setForm(EMPTY); setSubmitted(false); }}
          className="px-5 py-2.5 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all"
        >
          Submit Another Lead
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <Label text="Full Name" required>
          <input type="text" required value={form.name} onChange={set('name')} placeholder="Jane Smith" className={inputCls} />
        </Label>

        <Label text="Email Address" required>
          <input type="email" required value={form.email} onChange={set('email')} placeholder="jane@company.com" className={inputCls} />
        </Label>

        <Label text="Company" required>
          <input type="text" required value={form.company} onChange={set('company')} placeholder="Acme Corp" className={inputCls} />
        </Label>

        <Label text="Website">
          <input type="url" value={form.website} onChange={set('website')} placeholder="https://acme.com" className={inputCls} />
        </Label>

        <Label text="Country" required>
          <select required value={form.country} onChange={set('country')} className={inputCls}>
            <option value="">Select country...</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Label>

        <Label text="Budget Range" required>
          <select required value={form.budget} onChange={set('budget')} className={inputCls}>
            <option value="">Select budget...</option>
            {BUDGET_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </Label>

        <Label text="Service Interested In" required className="col-span-2">
          <select required value={form.serviceInterest} onChange={set('serviceInterest')} className={inputCls}>
            <option value="">Select service...</option>
            {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Label>
      </div>

      <Label text="Tell Us About Your Project" required>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={set('message')}
          placeholder="Describe your challenges, goals, and timeline..."
          className={inputCls + ' resize-none'}
        />
      </Label>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-ink-900 text-white font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card disabled:opacity-70 disabled:hover:translate-y-0 transition-all"
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {loading ? 'Submitting & AI qualifying...' : 'Submit Lead'}
      </button>
    </form>
  );
}

function Label({
  text, required, children, className,
}: {
  text: string; required?: boolean; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {text}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}
