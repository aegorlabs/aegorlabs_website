import { Building2, Shield, Database, Cpu, Globe2, BarChart2, CheckCircle2 } from 'lucide-react';

const clients = [
  { name: 'Amazon Web Services', label: 'AWS Partner Ecosystem', icon: Database },
  { name: 'Microsoft Azure AI', label: 'Enterprise Cloud AI', icon: Cpu },
  { name: 'Siemens Healthineers', label: 'Medical AI Diagnostics', icon: Shield },
  { name: 'Deloitte Consulting', label: 'Enterprise Transformation', icon: BarChart2 },
  { name: 'BMW Group', label: 'Autonomous Driving Vision', icon: Building2 },
  { name: 'Standard Chartered', label: 'FinTech & LLM Compliance', icon: Globe2 },
  { name: 'Samsung Electronics', label: 'Multimodal Sensor Ops', icon: Cpu },
  { name: 'Accenture Technology', label: 'AI Operations & BPO', icon: Shield },
];

export default function PartnerCarousel() {
  return (
    <div className="w-full bg-slate-50/80 py-14 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/80 px-3.5 py-1 rounded-full text-xs font-bold text-blue-700 uppercase tracking-widest mb-3">
          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
          Enterprise Trust & Global Provenance
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          Trusted by Fortune 500 Enterprises & Frontier AI Labs
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto mt-1">
          Our teams have executed mission-critical AI data pipelines, RLHF evaluations, and computer vision labeling for leading global corporations.
        </p>
      </div>
      
      {/* Seamless Continuous Marquee */}
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 sm:gap-20 px-8 py-2">
          {clients.map((client, index) => {
            const Icon = client.icon;
            return (
              <div 
                key={index} 
                className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm shrink-0 hover:border-blue-500 hover:shadow-md transition-all cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-extrabold text-slate-900 tracking-tight">{client.name}</div>
                  <div className="text-[10px] text-slate-500 font-medium">{client.label}</div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Duplicate loop for infinite marquee */}
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-12 sm:gap-20 px-8 py-2">
          {clients.map((client, index) => {
            const Icon = client.icon;
            return (
              <div 
                key={`dup-${index}`} 
                className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm shrink-0 hover:border-blue-500 hover:shadow-md transition-all cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-extrabold text-slate-900 tracking-tight">{client.name}</div>
                  <div className="text-[10px] text-slate-500 font-medium">{client.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
