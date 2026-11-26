import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Users, Gift } from 'lucide-react';
import LeadForm from '../components/LeadForm';

export default function FreeDemo() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Strip */}
      <section className="bg-gradient-to-b from-[#101D35] to-slate-900 py-24 text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            <Gift className="w-4 h-4" /> The Aegor Zero-Risk Trial Guarantee
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 leading-tight">
            5 SEATS. 5 DAYS.{' '}
            <span className="text-emerald-400">₹0 COST.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            No Questions Asked. No Upfront Commitment. Experience our trained AI workforce on your real data workflows before you spend a single rupee.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-left">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
              <div className="text-3xl font-black text-emerald-400 mb-1">5 Seats</div>
              <div className="text-sm font-bold text-white mb-2">Dedicated Operators</div>
              <p className="text-xs text-slate-400">Trained directly on your guidelines, tools, and quality benchmarks.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
              <div className="text-3xl font-black text-blue-400 mb-1">5 Days</div>
              <div className="text-sm font-bold text-white mb-2">Full Production Trial</div>
              <p className="text-xs text-slate-400">40 working hours per seat. Full daily QA summaries and inter-annotator audits.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
              <div className="text-3xl font-black text-emerald-400 mb-1">100% Free</div>
              <div className="text-sm font-bold text-white mb-2">Keep All Data Output</div>
              <p className="text-xs text-slate-400">Zero payment details requested. Zero hidden setup or onboarding charges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form & Walkthrough Container */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Details (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
                How It Unfolds
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900">
                Why We Offer 5 Free Days
              </h2>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                Most AI companies are skeptical of outsourced data quality because traditional vendors overpromise and underdeliver. By giving you 5 free seats for 5 full days, we let our work speak for itself.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: Users,
                  title: 'Pre-Trained Talent Alignment',
                  desc: 'We match annotators with specific experience in your domain (Computer Vision, NLP, RLHF, Audio transcription).'
                },
                {
                  icon: Zap,
                  title: 'Rapid 24-Hour Kickoff',
                  desc: 'We integrate with your Labelbox, CVAT, Roboflow, V7, Scale, or custom web platform immediately.'
                },
                {
                  icon: ShieldCheck,
                  title: 'Enterprise Security & NDA',
                  desc: 'We execute strict mutual NDAs and adhere to SOC 2, HIPAA, and ISO quality security standards.'
                },
                {
                  icon: CheckCircle2,
                  title: 'No Obligation Retainer',
                  desc: 'At the end of day 5, if you love the speed and quality, we scale. If not, you pay nothing and walk away.'
                }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Contact reminder */}
            <div className="p-6 bg-[#101D35] rounded-2xl text-white space-y-2">
              <div className="text-xs font-bold text-emerald-400 uppercase">Commercial Lead Contact</div>
              <div className="text-base font-bold">Aekansh Agrawal</div>
              <p className="text-xs text-slate-300">
                Need urgent onboarding for an active sprint? Call directly at <span className="text-white font-semibold">+91 8419957436</span> or message via WhatsApp.
              </p>
            </div>
          </div>

          {/* Right Lead Capture (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border-2 border-emerald-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative">
              <div className="absolute -top-3 right-8 bg-[#16A36A] text-white text-xs font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                Active Offer
              </div>

              <div className="mb-6 pb-4 border-b border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900">
                  Claim Your 5 Free Demo Seats
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your project requirements below to reserve your 5-day trial slot.
                </p>
              </div>

              <LeadForm source="free_demo_page_primary" defaultWorkforceType="AI Data Annotation & Labelling" />
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Strip */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-8">
            Frequently Asked Questions About the 5-Day Free Demo
          </h3>
          
          <div className="space-y-4 text-sm">
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-1">Is there any credit card or prepayment required?</h4>
              <p className="text-slate-600">No. We do not ask for any credit card or financial commitment. You simply share your guidelines and sample batch, and we deliver.</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-1">What happens to the completed data at the end of 5 days?</h4>
              <p className="text-slate-600">The data belongs entirely to you. You retain 100% intellectual property and ownership over all annotated and processed outputs.</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-1">What if we want to scale to 20 or 50 seats after the trial?</h4>
              <p className="text-slate-600">We keep your 5 original operators as team leads and seamlessly onboard additional trained analysts within 48 to 72 hours under our highly competitive monthly rates.</p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://wa.me/918419957436?text=Hi%20Aekansh,%20I%20have%20questions%20about%20the%205-day%20free%20demo."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
            >
              <span>Have more questions? Ask Aekansh on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
