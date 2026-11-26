import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Users,
  Clock,
  GraduationCap,
  BadgePercent,
  Scan,
  Database,
  Brain,
  Layers,
  Headphones,
  Globe,
  Phone,
  Mail,
  ChevronRight,
  TrendingDown,
  Gift,
  Building,
  Check,
  Video
} from 'lucide-react';
import LeadForm from '../components/LeadForm';
import PartnerCarousel from '../components/PartnerCarousel';
import {
  WORKFORCE_SERVICES,
  WHY_AEGOR,
  INDUSTRIES,
  HOW_IT_WORKS_STEPS
} from '../data/workforceData';
import { caseStudies } from '../data/caseStudies';

export default function Home() {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Video':
        return <Video className="w-5 h-5 text-blue-600" />;
      case 'Scan':
        return <Scan className="w-5 h-5 text-blue-600" />;
      case 'Database':
        return <Database className="w-5 h-5 text-blue-600" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-blue-600" />;
      case 'Sparkles':
        return <Zap className="w-5 h-5 text-blue-600" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-blue-600" />;
      case 'Headphones':
        return <Headphones className="w-5 h-5 text-blue-600" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-blue-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-blue-600" />;
      default:
        return <Brain className="w-5 h-5 text-blue-600" />;
    }
  };

  const getWhyIcon = (iconName: string) => {
    switch (iconName) {
      case 'BadgePercent':
        return <BadgePercent className="w-6 h-6 text-emerald-600" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-blue-600" />;
      case 'Users':
        return <Users className="w-6 h-6 text-purple-600" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-blue-600" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div className="bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* ═══════════════════════════════════════════════════
          SECTION 1 – HERO SECTION
          Clean, Spacious, Enterprise Grade
      ═══════════════════════════════════════════════════ */}
      <section className="relative bg-[#101D35] text-white overflow-hidden pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            
            {/* Left Content (Cols 7) */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="text-slate-200">AI Solutions · AI Workforce · Technology Services</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
                Your AI Workforce.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">
                  At a Fraction of the Cost.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Get trained AI professionals for data annotation, AI training, data processing and technology operations at highly competitive rates.
              </p>

              {/* Free Demo Highlight Box */}
              <div className="bg-white/5 border border-emerald-500/30 rounded-2xl p-5 sm:p-6 backdrop-blur-md shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                      <Gift className="w-3.5 h-3.5" /> Primary Offer
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                      <span>5 SEATS. 5 DAYS.</span>
                      <span className="text-emerald-400">₹0.</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      No Questions Asked. No Upfront Commitment.
                    </p>
                  </div>

                  <a
                    href="#free-demo"
                    className="self-start sm:self-auto inline-flex items-center gap-2 bg-[#16A36A] hover:bg-emerald-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-md shrink-0"
                  >
                    <span>Claim 5 Free Seats</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href="#free-demo"
                  className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-blue-600 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-md text-center"
                >
                  <span>Get 5 Free Demo Seats</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-all text-center"
                >
                  <span>Explore Our Services</span>
                </a>
              </div>

              {/* Micro Trust Strip */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-6 text-slate-400 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>24-Hour Deployment</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>99.5% Accuracy SLA</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>SOC 2 & NDA Protected</span>
                </div>
              </div>
            </div>

            {/* Right Visual Card (Cols 5) */}
            <div className="lg:col-span-5">
              <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-7 backdrop-blur-xl shadow-2xl relative space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-sm">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Dedicated AI Pod</h4>
                      <p className="text-xs text-slate-400">Enterprise AI Workforce</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    Active Pod
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="bg-white/5 rounded-xl p-3.5 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Scan className="w-4 h-4 text-sky-400 shrink-0" />
                      <div>
                        <div className="text-[11px] text-slate-400">Current Task</div>
                        <div className="text-xs font-semibold text-white">3D LiDAR & Video Bounding Box</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400">99.8% QA</span>
                  </div>

                  <div className="bg-white/5 rounded-xl p-3.5 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Brain className="w-4 h-4 text-purple-400 shrink-0" />
                      <div>
                        <div className="text-[11px] text-slate-400">Alignment Loop</div>
                        <div className="text-xs font-semibold text-white">RLHF Prompt & Rubric Scoring</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-400">&lt; 4h SLA</span>
                  </div>

                  <div className="bg-white/5 rounded-xl p-3.5 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <TrendingDown className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-[11px] text-slate-400">Cost Savings Impact</div>
                        <div className="text-xs font-semibold text-white">Client Budget Optimization</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400">-65% Cost</span>
                  </div>
                </div>

                <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed">
                  <p className="italic">
                    "Aegor Labs deployed 15 trained data annotation specialists within 48 hours. Our model training velocity tripled while cutting workforce spend in half."
                  </p>
                  <div className="mt-1.5 text-right font-semibold text-white text-[11px]">
                    — Head of ML, Autonomous Systems
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    5 Free Seats Available for Immediate Onboarding
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FORTUNE 500 & ENTERPRISE CLIENTS CAROUSEL
      ═══════════════════════════════════════════════════ */}
      <PartnerCarousel />

      {/* ═══════════════════════════════════════════════════
          FEATURED PREVIOUS WORKS / CASE STUDIES SHOWCASE
          Highlighting proven enterprise deliveries
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">
                Proven Track Record
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
                Selected Works & Enterprise Deployments
              </h2>
              <p className="text-base sm:text-lg text-slate-600 mt-2 max-w-2xl">
                See how our trained AI workforce and engineering teams deliver measurable operational impact for global leaders.
              </p>
            </div>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors shrink-0"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudies.map((study) => (
              <div
                key={study.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-900 flex items-center gap-1.5 shadow-sm">
                      <study.icon className="w-3.5 h-3.5 text-blue-600" />
                      {study.client}
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block mb-1">
                      {study.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors leading-snug">
                      {study.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {study.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-200/60 mt-auto">
                  <div className="grid grid-cols-3 gap-2 pt-4 text-center">
                    {study.metrics.map((m, mIdx) => (
                      <div key={mIdx}>
                        <div className="text-sm font-extrabold text-slate-900">{m.value}</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-tighter truncate">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Banner Callout */}
          <div className="mt-14 bg-slate-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" /> 500+ Projects Completed
              </div>
              <h3 className="text-2xl font-bold text-white">Need Similar Output Accuracy for Your Models?</h3>
              <p className="text-slate-400 text-sm max-w-xl">
                Test our workforce on your datasets with 5 seats for 5 days at zero cost before committing.
              </p>
            </div>
            <a
              href="#free-demo"
              className="inline-flex items-center gap-2 bg-[#16A36A] hover:bg-emerald-600 text-white font-bold px-7 py-3.5 rounded-xl text-sm transition-all shadow-md shrink-0"
            >
              Claim 5 Free Demo Seats
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 2 – FREE DEMO PROMOTION
          Headline: "Try Before You Hire."
          Display: 5 Workforce Seats | 5 Days | 100% Free
          CTA: CLAIM YOUR FREE DEMO
      ═══════════════════════════════════════════════════ */}
      <section id="free-demo" className="py-24 bg-gradient-to-b from-[#101D35] to-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-600/15 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
              Zero Risk · 100% Verification
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 text-balance">
              Try Before You Hire.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              We are so confident in our workforce training and output quality that we eliminate all your upfront hesitation. Test our team on your real datasets with zero financial commitment.
            </p>
          </div>

          {/* Three Key Pillar Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center backdrop-blur-md hover:border-emerald-500/50 transition-all group">
              <div className="text-5xl sm:text-6xl font-black text-emerald-400 mb-2 group-hover:scale-105 transition-transform">
                5
              </div>
              <div className="text-xl font-bold text-white mb-1">Workforce Seats</div>
              <p className="text-sm text-slate-400">Dedicated solely to your annotation, LLM, or data tasks.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center backdrop-blur-md hover:border-emerald-500/50 transition-all group">
              <div className="text-5xl sm:text-6xl font-black text-blue-400 mb-2 group-hover:scale-105 transition-transform">
                5
              </div>
              <div className="text-xl font-bold text-white mb-1">Full Days</div>
              <p className="text-sm text-slate-400">40 hours of focused production work per seat.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center backdrop-blur-md hover:border-emerald-500/50 transition-all group">
              <div className="text-5xl sm:text-6xl font-black text-emerald-400 mb-2 group-hover:scale-105 transition-transform">
                100%
              </div>
              <div className="text-xl font-bold text-white mb-1">Free</div>
              <p className="text-sm text-slate-400">₹0 cost. No credit card. No obligation to continue.</p>
            </div>
          </div>

          {/* Offer Explanation Card Grid */}
          <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 backdrop-blur-xl mb-12">
            <h3 className="text-xl font-bold text-white mb-6 text-center">
              How Your 5-Day Free Demo Unfolds
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Experience Our Workforce', desc: 'Work directly with trained annotators and domain specialists aligned to your tooling.' },
                { title: 'Evaluate Work Quality', desc: 'Audit batch outputs against your custom QA rubrics and inter-annotator agreement benchmarks.' },
                { title: 'No Upfront Payment', desc: 'No retainer, no setup fee, and no credit card needed to launch your 5 seats.' },
                { title: 'No Obligation to Continue', desc: 'Keep all processed data. You decide whether to scale with us or walk away.' }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-start space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <h4 className="font-bold text-white text-base">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-slate-300 text-sm text-center sm:text-left">
                <span className="font-bold text-white">Questions before claiming?</span> Talk directly with Aekansh Agrawal (BD Lead) via phone or WhatsApp.
              </div>
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 bg-[#16A36A] hover:bg-emerald-600 text-white font-extrabold px-8 py-4 rounded-xl text-sm transition-all shadow-xl hover:shadow-emerald-500/30 uppercase tracking-wider shrink-0"
              >
                <span>CLAIM YOUR FREE DEMO</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 3 – WORKFORCE SERVICES
      ═══════════════════════════════════════════════════ */}
      <section id="services" className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 block">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 text-balance">
              Enterprise AI Workforce Services
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              End-to-end data operations staffed with vetted specialists trained on industry-standard annotation platforms and strict QA protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFORCE_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-blue-500 hover:shadow-xl transition-all duration-300 group"
              >
                <div>
                  <div className="relative h-40 w-full rounded-xl overflow-hidden mb-5 bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className={`absolute top-2.5 right-2.5 backdrop-blur-sm text-[11px] font-bold px-2 py-0.5 rounded-md ${
                      service.trending ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-900/80 text-white'
                    }`}>
                      {service.stats}
                    </div>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {getServiceIcon(service.icon)}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>

                  <div className="space-y-1.5 mb-5">
                    {service.deliverables.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-500">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/services#${service.id}`}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>View Specifications</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href="#enquiry"
                    className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-md transition-colors"
                  >
                    5 Free Seats
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-[#101D35] rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl font-bold">Have a Custom AI Workforce Requirement?</h3>
              <p className="text-slate-300 text-sm max-w-xl">
                We custom-train teams on your internal proprietary software, custom schemas, and sensitive on-prem pipelines with full NDA protection.
              </p>
            </div>
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-blue-600 text-white font-bold px-7 py-3.5 rounded-xl text-sm transition-all shadow-md shrink-0"
            >
              Consult an AI Workforce Architect
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 4 – WHY AEGOR LABS
      ═══════════════════════════════════════════════════ */}
      <section id="why-aegor" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 block">
              The Aegor Advantage
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 text-balance">
              Reduce Your Workforce Costs Without Compromising on Productivity.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              We eliminate the traditional operational bottlenecks of offshore outsourcing by combining rigorous technical training, transparent metrics, and flexible contract models.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_AEGOR.map((card, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:bg-white hover:border-blue-500 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {getWhyIcon(card.icon)}
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-slate-100 rounded-2xl p-8 border border-slate-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                Benchmarking Value
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-1 mb-2">
                Traditional Outsourcing vs. Aegor Labs
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Traditional BPO providers bill for slow onboarding, heavy management layers, and rigid multi-month minimums. Aegor Labs operates with agile pods, daily QA audits, and zero lock-in contracts starting with a 5-day free trial.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-sm">
              <div className="text-xs text-slate-500 uppercase font-semibold">Average Savings</div>
              <div className="text-4xl font-black text-emerald-600 my-1">50% - 70%</div>
              <div className="text-xs text-slate-500">vs. US/European Workforce Rates</div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 5 – INDUSTRIES WE SERVE
      ═══════════════════════════════════════════════════ */}
      <section id="industries" className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 block">
              Domain Expertise
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 text-balance">
              Industries We Serve
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Empowering specialized teams across the artificial intelligence and enterprise technology spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-2xl p-7 hover:border-blue-500 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Building className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                    {ind.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {ind.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {ind.description}
                </p>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>Pre-Trained Protocols</span>
                  <span className="text-blue-600 font-bold group-hover:translate-x-1 transition-transform inline-flex items-center">
                    Deploy Team &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 6 – HOW IT WORKS
      ═══════════════════════════════════════════════════ */}
      <section id="how-it-works" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 block">
              Effortless Onboarding
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 text-balance">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Launch your dedicated AI workforce in three transparent, frictionless steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-3xl p-8 relative flex flex-col justify-between hover:shadow-xl hover:border-blue-500 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-5xl font-black text-slate-300 group-hover:text-blue-600 transition-colors font-mono">
                      {step.number}
                    </span>
                    <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                      Step {idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs font-bold text-emerald-700 bg-emerald-50 p-3 rounded-xl flex items-center justify-between">
                  <span>{step.action}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 bg-[#101D35] hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-xl text-sm transition-all shadow-md"
            >
              <span>View In-Depth 4-Step Technical Workflow</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl text-sm transition-all shadow-lg hover:shadow-blue-500/20"
            >
              <span>Share Your Requirements</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 7 – LEAD GENERATION
      ═══════════════════════════════════════════════════ */}
      <section id="enquiry" className="py-24 bg-gradient-to-b from-slate-900 to-[#101D35] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-7">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                Priority Fast-Track Response
              </span>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white text-balance">
                Let's Build Your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                  Workforce.
                </span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Connect with our workforce architecture team today. Whether you need 5 demo seats or a scalable 100-seat offshore data center, we deliver structured proposals within hours.
              </p>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md space-y-2">
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Free 5-Day Trial Activation Included
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every enquiry automatically qualifies for our 5-seat, 5-day risk-free verification period. Test quality and speed before signing any contract.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Direct Business Development Desk
                </div>
                <div className="text-sm text-slate-200">
                  <span className="font-bold text-white">Aekansh Agrawal</span> · Business Development Team
                </div>
                <div className="flex flex-col sm:flex-row gap-4 text-xs sm:text-sm text-slate-300">
                  <a href="tel:+918419957436" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>+91 8419957436</span>
                  </a>
                  <a href="mailto:admin@aegorlabs.com" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span>admin@aegorlabs.com</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200 relative">
                <div className="mb-6 pb-4 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Workforce Enquiry & Free Demo</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Fill out your requirements below for an instant callback.</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    5 Seats Free
                  </span>
                </div>

                <LeadForm source="homepage_main_lead_section" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 8 – CONTACT
      ═══════════════════════════════════════════════════ */}
      <section id="contact" className="py-20 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">
                  Get In Touch Directly
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Ready to optimize your AI operations?
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed max-w-xl">
                  Reach out directly to our commercial desk. We will analyze your dataset requirements and structure your 5-day free demo deployment within 24 hours.
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-xs font-bold text-slate-400 uppercase">Contact Person</div>
                    <div className="font-bold text-slate-900 text-sm mt-0.5">Aekansh Agrawal</div>
                    <div className="text-xs text-blue-600 font-medium">Business Development Team · Aegor Labs</div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-xs font-bold text-slate-400 uppercase">Direct Phone & WhatsApp</div>
                    <a href="tel:+918419957436" className="font-bold text-slate-900 text-sm mt-0.5 hover:text-blue-600 block transition-colors">
                      +91 8419957436
                    </a>
                    <div className="text-xs text-emerald-600 font-medium">Available Mon–Sat · 9am–8pm IST</div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-xs font-bold text-slate-400 uppercase">Official Email</div>
                    <a href="mailto:admin@aegorlabs.com" className="font-bold text-slate-900 text-sm mt-0.5 hover:text-blue-600 block transition-colors">
                      admin@aegorlabs.com
                    </a>
                    <div className="text-xs text-slate-500 font-medium">&lt; 2-hour response time</div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="text-xs font-bold text-slate-400 uppercase">Official Web Portal</div>
                    <a href="http://www.aegorlabs.com" className="font-bold text-slate-900 text-sm mt-0.5 hover:text-blue-600 block transition-colors">
                      www.aegorlabs.com
                    </a>
                    <div className="text-xs text-slate-500 font-medium">Secure SSL & Encrypted</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-end gap-3">
                <a
                  href="https://wa.me/918419957436?text=Hi%20Aekansh,%20I%20am%20interested%20in%20Aegor%20Labs%20AI%20Workforce%20and%20the%205-Seat%205-Day%20Free%20Demo."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold px-7 py-3.5 rounded-xl text-sm transition-all shadow-lg hover:shadow-green-500/20"
                >
                  <MessageCircleIcon className="w-5 h-5 fill-white" />
                  <span>Chat With Aekansh on WhatsApp</span>
                </a>

                <a
                  href="tel:+918419957436"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#101D35] hover:bg-slate-800 text-white font-bold px-7 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call +91 8419957436</span>
                </a>

                <p className="text-xs text-slate-500 text-center lg:text-right max-w-xs pt-1">
                  NDA signed upon request before any dataset preview or workflow briefing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function MessageCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}
