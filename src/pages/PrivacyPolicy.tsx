import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
              Legal & Data Protection
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Privacy Policy & Data Security
            </h1>
            <p className="text-slate-500 text-sm mt-2">
              Last updated: November 2026 · Aegor Labs (www.aegorlabs.com)
            </p>
          </div>

          <div className="prose prose-slate max-w-none text-sm text-slate-600 space-y-6 leading-relaxed">
            <p>
              At <strong>Aegor Labs</strong> ("we", "our", or "us"), we prioritize the confidentiality, privacy, and security of our clients, website visitors, and partners. This policy outlines how we collect, process, and safeguard information submitted through our website and commercial workflows.
            </p>

            <h3 className="text-base font-bold text-slate-900">1. Information We Collect</h3>
            <p>
              When you submit a workforce enquiry, request a 5-day free demo, or contact our commercial desk, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Full Name and Job Title</li>
              <li>Company Name and Corporate Domain</li>
              <li>Business Email Address and Contact Phone Number</li>
              <li>Workforce Specifications, Project Guidelines, and Dataset Scopes</li>
            </ul>

            <h3 className="text-base font-bold text-slate-900">2. Client Data Confidentiality & Non-Disclosure (NDA)</h3>
            <p>
              All client datasets, annotation guidelines, audio recordings, imagery, and proprietary machine learning assets handled during either the 5-day free demo or active production retain strict, 100% intellectual property ownership by the client. We sign mutual Non-Disclosure Agreements (NDAs) prior to any dataset transfer or credential sharing.
            </p>

            <h3 className="text-base font-bold text-slate-900">3. How We Use Your Information</h3>
            <p>
              Information collected through our website forms is strictly used for:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Reviewing workforce requirements and preparing commercial proposals</li>
              <li>Allocating and structuring your 5-day free demo workforce pod</li>
              <li>Direct business communication between our Business Development desk and your team</li>
              <li>We never sell, rent, or trade your contact or business data to third parties.</li>
            </ul>

            <h3 className="text-base font-bold text-slate-900">4. Security Measures</h3>
            <p>
              Our operations adhere to strict clean-desk policies, encrypted communication channels (SSL/TLS), role-based access control, and ISO-grade security standards to prevent unauthorized access or data leakage.
            </p>

            <h3 className="text-base font-bold text-slate-900">5. Contact Our Privacy & Data Protection Desk</h3>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
              <div><strong>Company:</strong> Aegor Labs</div>
              <div><strong>Contact Person:</strong> Aekansh Agrawal (Business Development Team)</div>
              <div><strong>Email:</strong> <a href="mailto:admin@aegorlabs.com" className="text-blue-600">admin@aegorlabs.com</a></div>
              <div><strong>Phone:</strong> <a href="tel:+918419957436" className="text-blue-600">+91 8419957436</a></div>
              <div><strong>Website:</strong> <a href="http://www.aegorlabs.com" className="text-blue-600">www.aegorlabs.com</a></div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-4 items-center justify-between">
            <Link to="/" className="text-sm font-bold text-blue-600 hover:underline">
              &larr; Back to Home
            </Link>
            <Link
              to="/free-demo"
              className="bg-[#16A36A] hover:bg-emerald-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all"
            >
              Claim 5 Free Demo Seats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
