import React from 'react';
import { BRAND_CONFIG } from '../data/bathwareData';
import { Link } from '../context/RouterContext';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export function PrivacyPolicyPage() {
  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen py-12 lg:py-16">
      <SEOHead
        title="Privacy Policy | FAUCIX Bathware"
        description="Official privacy policy of FAUCIX Bathware. Learn how we handle dealer applications, trade enquiries, and client data confidentiality."
        canonicalPath="/privacy-policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#0D9488] mb-6"
        >
          <ArrowLeft className="w-4 h-4 text-[#0D9488]" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#E2E8F0] shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D9488] mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Legal & Compliance</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mb-6 tracking-tight">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-sm text-[#64748B] leading-relaxed">
            <p>
              At <strong className="text-[#0F172A]">{BRAND_CONFIG.legalName}</strong> (brand: FAUCIX Bathware), accessible via {BRAND_CONFIG.website}, one of our primary priorities is the privacy of our website visitors, dealers, distributors, and trade partners.
            </p>

            <h2 className="text-base font-bold text-[#0F172A]">Information We Collect</h2>
            <p>
              When you submit a dealer application, product enquiry, or catalogue request, we may collect your name, firm/company name, contact telephone number, email address, city, and business requirements.
            </p>

            <h2 className="text-base font-bold text-[#0F172A]">How We Use Your Information</h2>
            <p>
              We use the collected information exclusively to:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Process your dealer, distributor, or product enquiry</li>
              <li>Provide digital product catalogues, wholesale rates, and technical specifications</li>
              <li>Communicate dispatch schedules, order updates, and customer support</li>
              <li>Improve our bathware product lines and regional distribution network</li>
            </ul>

            <h2 className="text-base font-bold text-[#0F172A]">Data Security & Confidentiality</h2>
            <p>
              We do not sell, rent, or lease commercial contact information to third-party marketing companies. Trade enquiries are processed directly by our authorized sales and support executives.
            </p>

            <h2 className="text-base font-bold text-[#0F172A]">Contacting Us</h2>
            <p>
              If you have any questions about this Privacy Policy, you may contact us at:
              <br />
              <strong className="text-[#0F172A]">Email:</strong> {BRAND_CONFIG.email}
              <br />
              <strong className="text-[#0F172A]">Support Hotline:</strong> {BRAND_CONFIG.supportPhone}
              <br />
              <strong className="text-[#0F172A]">Registered Office:</strong> {BRAND_CONFIG.officeAddress.line1}, {BRAND_CONFIG.officeAddress.line2}, {BRAND_CONFIG.officeAddress.city} ({BRAND_CONFIG.officeAddress.pincode}), {BRAND_CONFIG.officeAddress.state}, {BRAND_CONFIG.officeAddress.country}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen py-12 lg:py-16">
      <SEOHead
        title="Terms and Conditions | FAUCIX Bathware"
        description="Official terms of trade and website usage for FAUCIX Bathware dealers, distributors, and buyers."
        canonicalPath="/terms"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#0D9488] mb-6"
        >
          <ArrowLeft className="w-4 h-4 text-[#0D9488]" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#E2E8F0] shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D9488] mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Terms of Trade</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mb-6 tracking-tight">
            Terms and Conditions
          </h1>

          <div className="space-y-6 text-sm text-[#64748B] leading-relaxed">
            <p>
              Welcome to <strong className="text-[#0F172A]">FAUCIX Bathware</strong> ({BRAND_CONFIG.website}). By accessing this website or submitting trade enquiries, you agree to comply with and be bound by the following terms of trade and use.
            </p>

            <h2 className="text-base font-bold text-[#0F172A]">1. Product Specifications & Pricing</h2>
            <p>
              All product model codes, dimensions, packaging details, and Maximum Retail Prices (MRP) shown on this website reflect our current 2026 Buyer’s Guide. FAUCIX Bathware reserves the right to make technical enhancements or packaging modifications in the interest of continuous quality improvement.
            </p>

            <h2 className="text-base font-bold text-[#0F172A]">2. B2B Trade & Dealership Policy</h2>
            <p>
              Dealership appointments and wholesale pricing structures are confirmed subject to territory feasibility, commercial verification, and minimum order carton quantities (M.C.).
            </p>

            <h2 className="text-base font-bold text-[#0F172A]">3. Warranty & Quality Policy</h2>
            <p>
              FAUCIX products come with necessary warranties covering manufacturing defects in accordance with our quality policy. Post-purchase assistance is handled via our customer support desk at {BRAND_CONFIG.supportPhone}.
            </p>

            <h2 className="text-base font-bold text-[#0F172A]">4. Intellectual Property</h2>
            <p>
              The FAUCIX brand name, logo, product imagery, and catalogue layouts are the intellectual property of {BRAND_CONFIG.legalName}. Unauthorized replication is strictly prohibited.
            </p>

            <h2 className="text-base font-bold text-[#0F172A]">5. Jurisdiction</h2>
            <p>
              Any disputes arising out of trade relations or website usage shall be subject to the jurisdiction of the courts in Gwalior, Madhya Pradesh, India.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
