import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Users,
  Sliders
} from 'lucide-react';
import LeadForm from '../components/LeadForm';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Scoping & Requirement Alignment',
      subtitle: '15-Minute Technical Assessment',
      description: 'You share your dataset requirements, project objectives, tooling stack, guidelines, and quality benchmarks with our solutions architecture team.',
      details: [
        'Tooling compatibility check (Labelbox, CVAT, Roboflow, Scale, V7, custom/in-house platforms)',
        'Annotation taxonomy, labeling rules & edge-case review',
        'Data security, NDA, and access controls setup (VPN, SSO, secure s3 buckets)',
        'SLA definition (turnaround time, inter-annotator agreement metrics, accuracy goals)'
      ],
      badge: 'Step 1 · 24-Hour Kickoff'
    },
    {
      number: '02',
      title: '5-Day Free Trial Deployment',
      subtitle: '5 Dedicated Seats · 5 Days · ₹0 Cost',
      description: 'We allocate 5 vetted, domain-trained specialists exclusively to your project. We calibrate them on your real sample batches with zero upfront charge.',
      details: [
        'Dedicated team leader and daily standups with your team',
        'Direct Slack / Microsoft Teams channel for real-time edge-case resolution',
        'Multi-stage QA audits with dual-pass validation on all output batches',
        'Complete delivery of processed ground-truth data with full commercial IP ownership'
      ],
      badge: 'Step 2 · 100% Risk Free'
    },
    {
      number: '03',
      title: 'Review & Quality Calibration',
      subtitle: 'Evaluate Speed & Precision Against Your Rubrics',
      description: 'At the end of the 5-day trial, you evaluate the deliverables against your precision targets. We refine guidelines based on your feedback.',
      details: [
        'Comprehensive quality and productivity reporting dashboard',
        'Throughput metrics (annotations per hour, accuracy percentages)',
        'Guideline refinement and golden set curation for production scale',
        'Zero pressure: if you are not satisfied, you walk away paying ₹0'
      ],
      badge: 'Step 3 · Performance Audit'
    },
    {
      number: '04',
      title: 'Turnkey Scaling & Production Ramp',
      subtitle: 'Scale Seamlessly from 5 to 150+ Seats',
      description: 'Ready to proceed? We seamlessly transition your pilot team into dedicated production pods with full backup coverage and volume flexibility.',
      details: [
        'Retain original trial operators as team leads to preserve domain knowledge',
        'Rapid scaling within 48 to 72 hours for burst sprints or dataset surges',
        'Transparent hourly or per-unit monthly billing (50%–70% cost savings)',
        'Dedicated Project Manager, weekly performance reviews, and 24/7 SLA coverage'
      ],
      badge: 'Step 4 · Long-Term Partnership'
    }
  ];

  const operationalPillars = [
    {
      icon: Users,
      title: 'Dedicated Squads, Never Shared',
      desc: 'Your operators are dedicated 100% to your account. We never split annotator attention across competing projects.'
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Data Security',
      desc: 'SOC 2 compliant environments, biometric access, clean-desk policy, disabled external storage, and enforceable NDAs.'
    },
    {
      icon: Sliders,
      title: 'Dynamic Volume Flexibility',
      desc: 'Scale up during major model training cycles and scale down during evaluation phases with zero penalty fees.'
    },
    {
      icon: Zap,
      title: 'Real-Time Slack/Teams Channel',
      desc: 'Communicate directly with your squad leads in real-time. No slow ticketing systems or layers of bureaucracy.'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#101D35] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            Transparent Onboarding Process
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            How Aegor Labs Works
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            From your first requirement briefing to deploying a scaled 100-seat AI data operation: here is how we ensure seamless quality, rapid turnaround, and zero friction.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#trial-form"
              className="inline-flex items-center gap-2 bg-[#16A36A] hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-md"
            >
              <span>Start With Step 1: 5-Day Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/918419957436?text=Hi%20Aekansh,%20I%20have%20questions%20about%20the%20onboarding%20process."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-all"
            >
              Ask Our Commercial Lead
            </a>
          </div>
        </div>
      </section>

      {/* 4-Step Interactive Process Deep Dive */}
      <section className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
            Step-by-Step Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Four Steps to Production Scale
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            No long sales cycles. We go from scoping call to working data operations within 24 to 48 hours.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
                
                {/* Left Step Identity */}
                <div className="space-y-3 lg:max-w-md">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-black text-blue-600 font-mono">
                      {step.number}
                    </span>
                    <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                    {step.subtitle}
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed pt-1">
                    {step.description}
                  </p>
                </div>

                {/* Right Step Checklist & Deliverables */}
                <div className="w-full lg:max-w-lg bg-white rounded-2xl p-6 border border-slate-200/80 shadow-inner space-y-3">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Key Activities & Deliverables
                  </div>
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Operational Highlights / Pillars */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
              Operational Standards
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Built for Serious Engineering Teams
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              We operate as a high-velocity extension of your internal machine learning team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationalPillars.map((pillar, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <pillar.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Application / Form */}
      <section id="trial-form" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-1">
              Start The Process
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Launch Step 1: Share Your Requirements
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Submit your project scope below. Aekansh Agrawal and our solutions architects will respond within 2 hours.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-lg">
            <LeadForm source="how_it_works_page" />
          </div>
        </div>
      </section>
    </div>
  );
}
