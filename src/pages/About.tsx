import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Award, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 bg-[#101D35] text-white overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            About Aegor Labs
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Affordable, Scalable & Trained <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              AI Workforce Solutions
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Aegor Labs was founded on the conviction that high-quality AI training and data operations shouldn't drain startup and enterprise capital. We bridge high-velocity engineering with rigorous human-in-the-loop intelligence.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/free-demo"
              className="bg-[#16A36A] hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md flex items-center gap-2"
            >
              <span>Explore 5-Day Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all"
            >
              Contact Our BD Team
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & Brand Positioning */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">
                Brand Positioning & Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Empowering AI Innovations with Scalable Human Intelligence
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                As machine learning and foundational models advance rapidly, the bottleneck is no longer compute—it is high-quality, domain-specific human data. From autonomous driving computer vision to LLM preference tuning (RLHF), raw data requires meticulous human judgment.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Aegor Labs provides businesses with affordable, trained and scalable workforce pods. By maintaining deep talent hubs and proprietary training pipelines, we provide enterprise-tier output accuracy at a fraction of the cost of legacy outsourcing firms.
              </p>

              <div className="pt-2">
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black shrink-0">
                    5/5
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Our Signature Primary USP</div>
                    <div className="text-xs text-slate-600">5 FREE workforce seats for 5 DAYS. No questions asked. No upfront commitment.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center">
                <div className="text-4xl font-black text-blue-600 mb-2">99.5%+</div>
                <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">Quality SLA Benchmark</div>
              </div>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center">
                <div className="text-4xl font-black text-emerald-600 mb-2">24h</div>
                <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">Rapid Pod Deployment</div>
              </div>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center">
                <div className="text-4xl font-black text-purple-600 mb-2">50-70%</div>
                <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">Workforce Cost Savings</div>
              </div>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center">
                <div className="text-4xl font-black text-amber-500 mb-2">100%</div>
                <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">Data Provenance & NDA</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">
              Our Operational Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Why Companies Trust Aegor Labs
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Built on transparency, rigorous quality auditing, and long-term client value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <Award className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Domain-Trained Specialists</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We don't deploy untrained generalists. Every annotator is assessed on spatial accuracy, taxonomy parsing, and domain guidelines before handling client data.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <ShieldCheck className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Strict Information Security</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Data security is non-negotiable. We operate under strict NDAs, clean-desk environments, restricted network access, and zero data leakage policies.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <Zap className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Agile & Elastic Scaling</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Whether you need a surge team of 5 operators for a sprint or 100+ analysts for an annual pipeline, we scale without bureaucratic delays or restrictive lock-ins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Commercial Desk Contact */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">
            Commercial Leadership
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
            Connect Directly With Our Team
          </h2>
          <p className="text-slate-600 text-sm mb-10 max-w-xl mx-auto leading-relaxed">
            Have a custom requirement, request for proposal (RFP), or specific tooling requirements? Contact our Business Development desk directly.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 max-w-xl mx-auto text-left shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#101D35] text-white flex items-center justify-center font-black text-xl">
                AA
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Aekansh Agrawal</h3>
                <p className="text-xs text-blue-600 font-semibold">Business Development Team · Aegor Labs</p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-700 pt-3 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">Direct Phone:</span>
                <a href="tel:+918419957436" className="text-blue-600 hover:underline">+91 8419957436</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">Email:</span>
                <a href="mailto:admin@aegorlabs.com" className="text-blue-600 hover:underline">admin@aegorlabs.com</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">Website:</span>
                <a href="http://www.aegorlabs.com" className="text-blue-600 hover:underline">www.aegorlabs.com</a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap gap-3">
              <a
                href="https://wa.me/918419957436?text=Hi%20Aekansh,%20I%20am%20interested%20in%20Aegor%20Labs."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all"
              >
                Chat on WhatsApp
              </a>
              <Link
                to="/free-demo"
                className="bg-[#101D35] hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all"
              >
                Request 5 Free Seats
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
