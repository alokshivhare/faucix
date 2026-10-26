import React from 'react';
import { Link } from '../context/RouterContext';
import { SEOHead } from '../components/SEOHead';
import { Search, Home, ArrowRight, ShieldAlert, BookOpen, Layers } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <SEOHead
        title="Page Not Found (404) | FAUCIX Bathware"
        description="The requested bathware page or product could not be found. Explore our complete directory of flushing cisterns, PTMT taps, and plumbing accessories."
        canonicalPath="/404"
        isPublic={false}
      />
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-50 text-amber-600 mb-6 border border-amber-200">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <span className="text-sm font-semibold tracking-wider uppercase text-[#00897B] block mb-2">
          404 Error • Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] tracking-tight mb-4">
          This Page Does Not Exist or Has Moved
        </h1>
        <p className="text-slate-600 mb-8 max-w-lg mx-auto text-base">
          The bathware product, catalogue page, or route you are attempting to view is unavailable. You can search our live product catalogue or browse our main sections below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-left">
          <Link
            href="/products"
            className="p-4 rounded-xl border border-slate-200 hover:border-[#00897B] hover:bg-slate-50 transition group flex flex-col justify-between"
          >
            <div>
              <Layers className="w-5 h-5 text-[#00897B] mb-2" />
              <div className="font-semibold text-slate-900 group-hover:text-[#00897B] text-sm">Product Directory</div>
              <div className="text-xs text-slate-500 mt-1">Browse 55+ bathware models</div>
            </div>
            <span className="text-xs text-[#00897B] font-medium mt-3 flex items-center gap-1">
              Explore <ArrowRight className="w-3 h-3" />
            </span>
          </Link>

          <Link
            href="/products?category=flushing-cisterns"
            className="p-4 rounded-xl border border-slate-200 hover:border-[#00897B] hover:bg-slate-50 transition group flex flex-col justify-between"
          >
            <div>
              <Search className="w-5 h-5 text-[#00897B] mb-2" />
              <div className="font-semibold text-slate-900 group-hover:text-[#00897B] text-sm">Flushing Cisterns</div>
              <div className="text-xs text-slate-500 mt-1">Royal, Royal Gold, Premium</div>
            </div>
            <span className="text-xs text-[#00897B] font-medium mt-3 flex items-center gap-1">
              View Cisterns <ArrowRight className="w-3 h-3" />
            </span>
          </Link>

          <Link
            href="/guides"
            className="p-4 rounded-xl border border-slate-200 hover:border-[#00897B] hover:bg-slate-50 transition group flex flex-col justify-between"
          >
            <div>
              <BookOpen className="w-5 h-5 text-[#00897B] mb-2" />
              <div className="font-semibold text-slate-900 group-hover:text-[#00897B] text-sm">Technical Guides</div>
              <div className="text-xs text-slate-500 mt-1">PTMT, cisterns & plumbing</div>
            </div>
            <span className="text-xs text-[#00897B] font-medium mt-3 flex items-center gap-1">
              Read Guides <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#102A43] hover:bg-[#1f4263] text-white font-semibold text-sm transition w-full sm:w-auto"
          >
            <Home className="w-4 h-4" />
            Return to Homepage
          </Link>
          <Link
            href="/dealer-enquiry"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition w-full sm:w-auto"
          >
            Dealer Enquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
