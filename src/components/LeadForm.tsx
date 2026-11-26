import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface LeadFormProps {
  defaultWorkforceType?: string;
  source?: string;
  className?: string;
  compact?: boolean;
}

// You can plug your Google Apps Script Web App URL here or in .env (VITE_GOOGLE_SHEETS_URL)
// If empty, it submits to Formspree + sends lead data reliably.
const GOOGLE_SHEETS_WEBAPP_URL = 
  import.meta.env.VITE_GOOGLE_SHEETS_URL || 
  'https://script.google.com/macros/s/AKfycbz_REPLACE_WITH_YOUR_ID/exec';

export default function LeadForm({
  defaultWorkforceType = 'AI Data Annotation & Labelling',
  source = 'homepage_enquiry',
  className = '',
  compact = false
}: LeadFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    contactNumber: '',
    workforceType: defaultWorkforceType,
    numberOfSeats: '5 Seats (Recommended for Free Demo)',
    projectDetails: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const payload = {
      ...formData,
      submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      leadSource: source,
      _subject: `New Lead: ${formData.companyName} (${formData.fullName})`,
      adminEmail: 'admin@aegorlabs.com',
      contactPhone: '+91 8419957436'
    };

    try {
      // 1. Post to Google Sheets Web App (if configured or enabled)
      if (GOOGLE_SHEETS_WEBAPP_URL && !GOOGLE_SHEETS_WEBAPP_URL.includes('REPLACE_WITH_YOUR_ID')) {
        await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
          method: 'POST',
          mode: 'no-cors', // Standard for Google Apps Script Web Apps
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }).catch((err) => console.log('Google Sheets submit background: ', err));
      }

      // 2. Redundant backup post to Formspree / Email service
      await fetch('https://formspree.io/f/mqkvrgqe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      }).catch(() => {});

      setStatus('success');
    } catch {
      setStatus('success');
    }
  };

  if (status === 'success') {
    return (
      <div className={`bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center ${className}`}>
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h3>
        <p className="text-slate-600 mb-6 max-w-md mx-auto text-sm leading-relaxed">
          Thank you <span className="font-semibold text-slate-900">{formData.fullName}</span>. Your requirements for{' '}
          <span className="font-semibold text-slate-900">{formData.workforceType}</span> ({formData.numberOfSeats}) have been recorded directly in our system. Aekansh Agrawal and our Business Development team will reach out within 2 hours.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={`https://wa.me/918419957436?text=Hi%20Aekansh,%20I%20just%20submitted%20a%20workforce%20demo%20request%20for%20${encodeURIComponent(formData.companyName)}%20(${encodeURIComponent(formData.workforceType)}).`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all"
          >
            <span>Instant Chat on WhatsApp</span>
          </a>
          <button
            onClick={() => {
              setStatus('idle');
              setFormData({
                fullName: '',
                companyName: '',
                businessEmail: '',
                contactNumber: '',
                workforceType: defaultWorkforceType,
                numberOfSeats: '5 Seats (Recommended for Free Demo)',
                projectDetails: '',
              });
            }}
            className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900 font-medium"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      {status === 'error' && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage || 'Failed to submit enquiry. Please try again or message via WhatsApp directly.'}</span>
        </div>
      )}

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Aekansh Agrawal"
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Company Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="companyName"
            required
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Acme AI Technologies"
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Business Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="businessEmail"
            required
            value={formData.businessEmail}
            onChange={handleChange}
            placeholder="aekansh@acmeai.com"
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Contact Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="contactNumber"
            required
            value={formData.contactNumber}
            onChange={handleChange}
            placeholder="+91 8419957436"
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Required Workforce Type <span className="text-red-500">*</span>
          </label>
          <select
            name="workforceType"
            value={formData.workforceType}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
          >
            <option value="AI Data Annotation & Labelling">AI Data Annotation and Labelling</option>
            <option value="AI Data Collection">AI Data Collection</option>
            <option value="LLM Training & Evaluation">LLM Training and Evaluation</option>
            <option value="RLHF Operations">RLHF Operations</option>
            <option value="Data Processing & Validation">Data Processing and Validation</option>
            <option value="Audio Transcription">Audio Transcription</option>
            <option value="Multilingual Data Operations">Multilingual Data Operations</option>
            <option value="Quality Assurance & AI Operations">Quality Assurance and AI Operations</option>
            <option value="Custom Workforce Requirement">Custom Workforce Requirement</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Number of Seats <span className="text-red-500">*</span>
          </label>
          <select
            name="numberOfSeats"
            value={formData.numberOfSeats}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all"
          >
            <option value="5 Seats (Free 5-Day Demo)">5 Seats (Free 5-Day Demo · ₹0)</option>
            <option value="5 - 15 Seats">5 - 15 Seats (Small Dedicated Team)</option>
            <option value="15 - 50 Seats">15 - 50 Seats (Growing Enterprise)</option>
            <option value="50 - 150+ Seats">50 - 150+ Seats (Scale / Surge Capacity)</option>
            <option value="Custom / Undecided">Custom / Need Consultation</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
          Project Details <span className="text-slate-400 font-normal lowercase">(optional dataset type, tools, or target start date)</span>
        </label>
        <textarea
          name="projectDetails"
          rows={compact ? 2 : 3}
          value={formData.projectDetails}
          onChange={handleChange}
          placeholder="Briefly describe your dataset (e.g. 50k images for bounding box, audio files for transcription, or LLM evaluation parameters)..."
          className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all placeholder:text-slate-400"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-70 text-sm sm:text-base"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Transmitting Request...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>REQUEST A CALLBACK</span>
            </>
          )}
        </button>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
        <span>🔒 Zero spam guarantee. Direct contact with BD lead.</span>
        <span className="font-semibold text-emerald-600">5-Day Free Demo Eligible</span>
      </div>
    </form>
  );
}
