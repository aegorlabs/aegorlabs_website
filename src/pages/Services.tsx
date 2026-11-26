import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Phone, Sparkles } from 'lucide-react';
import { WORKFORCE_SERVICES } from '../data/workforceData';
import LeadForm from '../components/LeadForm';

export default function Services() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#101D35] py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            Comprehensive AI Workforce Portfolio
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            AI Workforce & Data Operations
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            High-precision human-in-the-loop data operations, multimodal annotation, LLM training evaluation, and turnkey AI workforce pods at competitive price points.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#quote-form"
              className="bg-[#16A36A] hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md flex items-center gap-2"
            >
              <span>Claim 5 Free Demo Seats</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/918419957436?text=Hi%20Aekansh,%20I%20would%20like%20to%20discuss%20workforce%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all"
            >
              WhatsApp Commercial Desk
            </a>
          </div>
        </div>
      </section>

      {/* Services List Deep-Dive */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {WORKFORCE_SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={service.id}
              id={service.id}
              className={`bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow p-8 lg:p-12 flex flex-col ${
                isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-12 items-center`}
            >
              {/* Visual image */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-lg h-72 sm:h-96 w-full">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#101D35]/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 border border-white/10">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{service.stats}</span>
                  </div>
                </div>
              </div>

              {/* Text & Specs */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
                    Service 0{index + 1}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {service.title}
                  </h2>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {service.longDescription}
                </p>

                {/* Deliverables */}
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                    Key Deliverables & Specifications
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Use Cases */}
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5">
                    Target Enterprise Use Cases
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.useCases.map((uc, i) => (
                      <span
                        key={i}
                        className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-md font-medium"
                      >
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <a
                    href="#quote-form"
                    className="bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all"
                  >
                    Request Pod for {service.title}
                  </a>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg">
                    5-Day Free Demo Eligible
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Embedded Quote / Callback Form Section */}
      <section id="quote-form" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-1">
              Risk-Free Activation
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Request Your AI Workforce Proposal
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Select your required workforce service and get 5 seats for 5 days with zero upfront commitment.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-lg">
            <LeadForm source="services_page_deep_form" />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Full NDA signed prior to dataset preview</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>24 to 48-hour pod launch timeline</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-600" />
              <span>Call Aekansh Agrawal: +91 8419957436</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
