import { Mail, Phone, MapPin, Globe, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';
import LeadForm from '../components/LeadForm';

export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#101D35] py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            Direct Commercial Line · Aegor Labs
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Let's Build Your AI Workforce
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Connect with our business development leadership to structure dedicated AI data squads, request quotation matrices, or claim your 5-day free demo.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-24 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-slate-200">
          
          {/* Form Section (60%) */}
          <div className="lg:w-3/5 p-8 md:p-12">
            <div className="mb-8">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Enquiry & Demo Application
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Share Your Workforce Specifications
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Complete the details below. Our Business Development team will prepare a tailored proposal within 2 hours.
              </p>
            </div>

            <LeadForm source="contact_page_form" />
          </div>
          
          {/* Official Contact Persona & Company Desk (40%) */}
          <div className="lg:w-2/5 bg-[#101D35] text-white p-8 md:p-12 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full mb-6">
                <CheckCircle2 className="w-3.5 h-3.5" /> 5-Day Free Demo Eligible
              </div>

              <h3 className="text-2xl font-bold mb-2">Direct Contact Details</h3>
              <p className="text-slate-400 text-xs mb-8">
                Speak directly with our commercial decision-maker with zero intermediary delays.
              </p>
              
              <div className="space-y-6">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Contact Person
                  </div>
                  <div className="text-lg font-bold text-white mt-1">
                    Aekansh Agrawal
                  </div>
                  <div className="text-xs text-blue-400 font-semibold">
                    Business Development Team · Aegor Labs
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Phone & WhatsApp</h4>
                    <a href="tel:+918419957436" className="text-base font-bold text-white hover:text-emerald-400 transition-colors block mt-0.5">
                      +91 8419957436
                    </a>
                    <span className="text-xs text-slate-400">Direct mobile & instant WhatsApp desk</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Official Email</h4>
                    <a href="mailto:admin@aegorlabs.com" className="text-base font-bold text-white hover:text-blue-400 transition-colors block mt-0.5">
                      admin@aegorlabs.com
                    </a>
                    <span className="text-xs text-slate-400">Guaranteed 2-hour response window</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Web Portal</h4>
                    <a href="http://www.aegorlabs.com" className="text-base font-bold text-white hover:text-purple-400 transition-colors block mt-0.5">
                      www.aegorlabs.com
                    </a>
                    <span className="text-xs text-slate-400">Enterprise AI Workforce Solutions</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Delivery Operations</h4>
                    <p className="text-sm text-slate-300 mt-0.5">
                      Aegor Labs Technology Centers<br />
                      India & Global Offshore Support
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-800 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>NDA & Confidentiality Agreements signed prior to kickoff.</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Workforce deployment achievable within 24 to 48 hours.</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
