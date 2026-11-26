import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight, Gift } from 'lucide-react';
import { useState, useEffect } from 'react';
import WhatsAppButton from './WhatsAppButton';

export default function Layout({ children }: { children: ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Free Demo (5 Seats)', to: '/free-demo', highlight: true },
    { label: 'Why Aegor', to: '/#why-aegor' },
    { label: 'How It Works', to: '/#how-it-works' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-white">
      {/* Top Urgent Free Demo Strip */}
      <div className="bg-[#101D35] text-white text-xs py-2 px-4 border-b border-white/10 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[11px] font-bold">
              <Gift className="w-3 h-3" /> 5 SEATS · 5 DAYS · ₹0
            </span>
            <span className="text-slate-300">
              Try our AI workforce free for 5 days with no upfront commitment.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:+918419957436" className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>+91 8419957436</span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              href="https://wa.me/918419957436?text=Hi%20Aekansh,%20I%20am%20interested%20in%20Aegor%20Labs%20AI%20Workforce%20Solutions."
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-semibold"
            >
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
            : 'bg-white border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo + Tagline */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-[#101D35] flex items-center justify-center text-white font-extrabold text-xl shadow-md border border-slate-800">
                A
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-[#101D35]">
                  AEGOR LABS
                </span>
                <span className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase hidden sm:block">
                  AI Solutions · AI Workforce · Tech Services
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`text-sm font-semibold transition-all ${
                    link.highlight
                      ? 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200'
                      : 'text-slate-600 hover:text-[#101D35]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/free-demo"
                className="inline-flex items-center gap-1.5 bg-[#16A36A] hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all shadow-sm"
              >
                <span>Get 5 Free Seats</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center bg-[#101D35] hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all"
              >
                Hire Workforce
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-700 hover:text-slate-900 p-2"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-semibold ${
                    link.highlight
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <Link
                  to="/free-demo"
                  className="block text-center bg-[#16A36A] text-white font-bold py-3 rounded-xl text-sm shadow-md"
                >
                  Claim 5 Free Demo Seats (₹0)
                </Link>
                <Link
                  to="/contact"
                  className="block text-center bg-[#101D35] text-white font-bold py-3 rounded-xl text-sm"
                >
                  Contact Business Development
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Floating WhatsApp Action Pill */}
      <WhatsAppButton />

      {/* ═══════════════════════════════════════════════════
          FOOTER
          AEGOR LABS
          AI Solutions | AI Workforce | Technology Services
          Include:
          Home, Services, Free Demo, About Us, Contact, Privacy Policy
      ═══════════════════════════════════════════════════ */}
      <footer className="bg-[#101D35] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-4">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-extrabold text-xl shadow-md">
                  A
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-xl tracking-tight text-white">
                    AEGOR LABS
                  </span>
                  <span className="text-[11px] text-emerald-400 font-semibold tracking-wider uppercase">
                    AI Solutions | AI Workforce | Technology Services
                  </span>
                </div>
              </Link>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Affordable, trained and scalable AI workforce solutions for businesses. We provide high-precision data annotation, LLM training, RLHF operations and AI data processing at competitive rates.
              </p>
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-400">
                <span>5 Seats · 5 Days · ₹0 Free Trial</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-sm mb-4 tracking-wide uppercase">Company</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/free-demo" className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">Free Demo (5 Seats)</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Workforce Services */}
            <div>
              <h4 className="text-white font-bold text-sm mb-4 tracking-wide uppercase">AI Services</h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li><Link to="/services#ai-data-annotation-labelling" className="hover:text-white transition-colors">AI Data Annotation & Labelling</Link></li>
                <li><Link to="/services#ai-data-collection" className="hover:text-white transition-colors">AI Data Collection</Link></li>
                <li><Link to="/services#llm-training-evaluation" className="hover:text-white transition-colors">LLM Training & Evaluation</Link></li>
                <li><Link to="/services#rlhf-operations" className="hover:text-white transition-colors">RLHF Operations</Link></li>
                <li><Link to="/services#data-processing-validation" className="hover:text-white transition-colors">Data Processing & Validation</Link></li>
                <li><Link to="/services#audio-transcription" className="hover:text-white transition-colors">Audio Transcription</Link></li>
                <li><Link to="/services#multilingual-data-operations" className="hover:text-white transition-colors">Multilingual Data Operations</Link></li>
                <li><Link to="/services#quality-assurance-ai-ops" className="hover:text-white transition-colors">Quality Assurance & AI Ops</Link></li>
              </ul>
            </div>

            {/* Contact Person Card */}
            <div>
              <h4 className="text-white font-bold text-sm mb-4 tracking-wide uppercase">Commercial Desk</h4>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2 text-xs">
                <div className="text-white font-bold text-sm">Aekansh Agrawal</div>
                <div className="text-slate-400">Business Development Team</div>
                <div className="text-slate-400">Aegor Labs</div>
                <div className="pt-2 border-t border-white/10 space-y-1">
                  <a href="tel:+918419957436" className="flex items-center gap-1.5 text-emerald-400 hover:underline">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>+91 8419957436</span>
                  </a>
                  <a href="mailto:admin@aegorlabs.com" className="flex items-center gap-1.5 text-blue-400 hover:underline">
                    <span className="font-semibold">admin@aegorlabs.com</span>
                  </a>
                  <a href="http://www.aegorlabs.com" className="block text-slate-400 hover:text-white">
                    www.aegorlabs.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <div>
              &copy; {new Date().getFullYear()} Aegor Labs. All rights reserved.
            </div>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="hover:text-slate-400">Privacy Policy</Link>
              <Link to="/free-demo" className="hover:text-slate-400">5-Day Free Trial Terms</Link>
              <Link to="/contact" className="hover:text-slate-400">Security & NDA Protocol</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
