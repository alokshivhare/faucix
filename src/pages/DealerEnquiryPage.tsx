import React, { useState, useEffect } from 'react';
import { BRAND_CONFIG, PRODUCT_CATEGORIES, PRODUCTS } from '../data/bathwareData';
import { useRouter, Link } from '../context/RouterContext';
import {
  DealerEnquiryData,
  BUSINESS_TYPES,
  validateIndianPhone,
  buildEnquiryText,
  buildWhatsAppUrl,
  buildEmailUrl,
} from '../utils/enquiryUtils';
import {
  Building2,
  Phone,
  Mail,
  Send,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Package,
  TrendingUp,
  MapPin,
  Store,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL } from '../utils/seoConfig';

export function DealerEnquiryPage() {
  const { queryParam } = useRouter();
  const { addEnquiry } = useData();

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Dealer Enquiry',
        item: `${SITE_URL}/dealer-enquiry`,
      },
    ],
  };

  // Check for prefilled product or category from query params
  const productParam = queryParam('product') || '';
  const codeParam = queryParam('code') || '';
  const categoryParam = queryParam('category') || '';

  const matchedProduct = productParam
    ? PRODUCTS.find((p) => p.slug === productParam || p.name.toLowerCase() === productParam.toLowerCase() || p.code === codeParam)
    : null;

  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    phone: '',
    businessType: 'Retailer / Shopkeeper',
    city: '',
    state: '',
    categories: ['Flushing Cisterns', 'Taps and Faucets'],
    message: '',
    productName: matchedProduct ? matchedProduct.name : productParam,
    productCode: matchedProduct ? matchedProduct.code : codeParam,
    productModel: matchedProduct ? (matchedProduct.modelFamily || matchedProduct.type || '') : '',
  });

  // Validation state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  // Submission / Action state
  const [submissionCompleted, setSubmissionCompleted] = useState(false);
  const [preparedEnquiryText, setPreparedEnquiryText] = useState('');
  const [copied, setCopied] = useState(false);
  const [directWhatsAppUrl, setDirectWhatsAppUrl] = useState('');
  const [directEmailUrl, setDirectEmailUrl] = useState('');

  // Sync when query params change
  useEffect(() => {
    if (productParam || codeParam) {
      const prod = PRODUCTS.find(
        (p) => p.slug === productParam || p.name.toLowerCase() === productParam.toLowerCase() || p.code === codeParam
      );
      if (prod) {
        setFormData((prev) => ({
          ...prev,
          productName: prod.name,
          productCode: prod.code,
          productModel: prod.modelFamily || prod.type || '',
          categories: Array.from(new Set([...prev.categories, prod.category])),
        }));
      }
    }
  }, [productParam, codeParam]);

  const toggleCategory = (catName: string) => {
    setFormData((prev) => {
      const exists = prev.categories.includes(catName);
      if (exists) {
        return {
          ...prev,
          categories: prev.categories.filter((c) => c !== catName),
        };
      } else {
        return {
          ...prev,
          categories: [...prev.categories, catName],
        };
      }
    });
  };

  // Field validation
  const validateField = (field: string, value: any): string => {
    switch (field) {
      case 'fullName':
        if (!value || !value.trim()) return 'Please enter your full name.';
        if (value.trim().length < 2) return 'Name should be at least 2 characters.';
        return '';
      case 'businessName':
        if (!value || !value.trim()) return 'Please enter your business or shop name.';
        return '';
      case 'phone': {
        const phoneCheck = validateIndianPhone(value);
        return phoneCheck.isValid ? '' : (phoneCheck.error || 'Invalid phone number');
      }
      case 'city':
        if (!value || !value.trim()) return 'Please enter your city or town.';
        return '';
      case 'state':
        if (!value || !value.trim()) return 'Please enter your state.';
        return '';
      case 'businessType':
        if (!value) return 'Please select your business type.';
        return '';
      default:
        return '';
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errorMsg = validateField(field, (formData as any)[field]);
    setErrors((prev) => ({ ...prev, [field]: errorMsg }));
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const errorMsg = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: errorMsg }));
    }
  };

  const validateAll = (): boolean => {
    const newErrors: { [key: string]: string } = {
      fullName: validateField('fullName', formData.fullName),
      businessName: validateField('businessName', formData.businessName),
      phone: validateField('phone', formData.phone),
      city: validateField('city', formData.city),
      state: validateField('state', formData.state),
      businessType: validateField('businessType', formData.businessType),
    };

    setErrors(newErrors);
    setTouched({
      fullName: true,
      businessName: true,
      phone: true,
      city: true,
      state: true,
      businessType: true,
    });

    return !Object.values(newErrors).some((err) => err !== '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) {
      // Scroll to first error
      return;
    }

    const phoneCheck = validateIndianPhone(formData.phone);
    const cleanedData: DealerEnquiryData = {
      ...formData,
      phone: phoneCheck.cleaned,
    };

    const text = buildEnquiryText(cleanedData);
    const waUrl = buildWhatsAppUrl(cleanedData);
    const mailUrl = buildEmailUrl(cleanedData);

    setPreparedEnquiryText(text);
    setDirectWhatsAppUrl(waUrl);
    setDirectEmailUrl(mailUrl);

    // Save lead to local CRM database for Admin visibility
    try {
      addEnquiry({
        fullName: cleanedData.fullName,
        businessName: cleanedData.businessName,
        phone: cleanedData.phone,
        city: cleanedData.city,
        state: cleanedData.state,
        businessType: cleanedData.businessType,
        selectedCategories: cleanedData.categories,
        productName: cleanedData.productName,
        productCode: cleanedData.productCode,
        message: cleanedData.message,
        source: 'dealer_enquiry_page',
        estimatedValue: cleanedData.businessType === 'Distributor' ? 150000 : cleanedData.businessType === 'Wholesaler' ? 75000 : 35000,
      });
    } catch (e) {
      console.error('Failed to log enquiry in local CRM', e);
    }

    // Open WhatsApp in a new tab
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // In case pop-ups are blocked, user sees the explicit fallback modal
    }

    setSubmissionCompleted(true);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(preparedEnquiryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback manual selection
    }
  };

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen">
      <SEOHead
        title="Bathware Dealership & Wholesale Distributor Enquiries | FAUCIX"
        description="Partner with FAUCIX Bathware. Competitive distributor margins, structured carton packaging, reliable supply, and marketing support for sanitary retailers in India."
        canonicalPath="/dealer-enquiry"
        structuredData={breadcrumbsSchema}
      />
      {/* Top Header */}
      <section className="bg-white text-[#1E293B] py-14 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-3">
              DEALER & DISTRIBUTOR NETWORK
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A] mb-4 text-balance">
              Partner with FAUCIX Bathware
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed mb-6">
              Connect with our commercial sales desk to explore dealership, distributorship, retail stockist, or project supply partnerships across India.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B] pt-2 border-t border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0D9488]" />
                <span>Sales Desk:</span>
                <a href={`tel:${BRAND_CONFIG.salesPhoneTel}`} className="text-[#0F172A] font-bold hover:underline">
                  {BRAND_CONFIG.salesPhone}
                </a>
              </div>
              <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0D9488]" />
                <span>Email:</span>
                <a href={`mailto:${BRAND_CONFIG.email}`} className="text-[#0F172A] font-bold hover:underline">
                  {BRAND_CONFIG.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form and Side Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form Column */}
          <div className="lg:col-span-8 bg-white p-7 sm:p-10 rounded-3xl border border-[#E2E8F0] shadow-2xs">
            {/* Context notification if arriving from a specific product */}
            {formData.productName && (
              <div className="mb-6 p-4 rounded-xl bg-[#FAFAFA] border border-[#E2E8F0] flex items-start justify-between gap-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488] block">
                    Pre-selected Product Enquiry
                  </span>
                  <div className="text-sm font-bold text-[#0F172A] mt-0.5">
                    {formData.productName}
                    {formData.productCode && ` (Code: ${formData.productCode})`}
                  </div>
                  <p className="text-[#64748B] text-[11px] mt-0.5">
                    This product's details will be automatically included in your enquiry message.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      productName: '',
                      productCode: '',
                      productModel: '',
                    }))
                  }
                  className="text-xs text-[#64748B] hover:text-[#0F172A] underline shrink-0 font-medium"
                >
                  Clear product
                </button>
              </div>
            )}

            <div className="mb-8 pb-4 border-b border-[#E2E8F0]">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                Commercial Dealership & Trade Form
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                Fill in your trade details. Your enquiry will be formatted and opened directly in WhatsApp with our sales team.
              </p>
            </div>

            {/* Post-Submit Honest Feedback Banner (No false database / email claims) */}
            {submissionCompleted ? (
              <div className="p-6 sm:p-8 rounded-2xl bg-[#FAFAFA] border border-[#E2E8F0] mb-8 animate-in fade-in duration-200">
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-[#0D9488]" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                      WhatsApp Enquiry Window Prepared
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      We have prepared your pre-formatted enquiry addressed to{' '}
                      <strong className="text-[#0F172A]">{BRAND_CONFIG.salesPhone}</strong>. If WhatsApp did not open automatically, please use the direct actions below:
                    </p>
                  </div>
                </div>

                {/* Prepared Enquiry Text Preview & Copy */}
                <div className="mt-4 mb-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] mb-1.5">
                    <span>Prepared Message Content:</span>
                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="inline-flex items-center gap-1.5 text-[#0F172A] hover:text-[#0D9488] font-bold text-xs"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                          <span>Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message Text</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-4 rounded-xl bg-white border border-[#E2E8F0] text-xs font-mono text-[#1E293B] whitespace-pre-wrap leading-relaxed overflow-x-auto max-h-48">
                    {preparedEnquiryText}
                  </pre>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg shadow-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#0D9488]" />
                    <span>Open in WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>

                  <a
                    href={directEmailUrl}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-[#0F172A] bg-white hover:bg-[#FAFAFA] border border-[#E2E8F0] rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#0D9488]" />
                    <span>Send via Email to info@faucix.com</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmissionCompleted(false)}
                    className="text-xs text-[#64748B] hover:text-[#0F172A] underline ml-auto py-2"
                  >
                    Edit Form Data
                  </button>
                </div>
              </div>
            ) : null}

            {/* The Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Full Name & Business Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="text-xs font-semibold text-[#0F172A] block mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    placeholder="e.g. Ramesh Sharma"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    className={`w-full px-3.5 py-2.5 text-xs text-[#1E293B] rounded-lg border transition-colors ${
                      errors.fullName && touched.fullName
                        ? 'border-red-400 bg-red-50/20 focus:ring-red-400'
                        : 'border-[#E2E8F0] bg-[#FAFAFA] focus:bg-white focus:border-[#0F172A] focus:ring-[#0F172A]'
                    } focus:outline-hidden focus:ring-2`}
                  />
                  {errors.fullName && touched.fullName && (
                    <p id="fullName-error" className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessName" className="text-xs font-semibold text-[#0F172A] block mb-1.5">
                    Business or Shop Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.businessName}
                    aria-describedby={errors.businessName ? 'businessName-error' : undefined}
                    placeholder="e.g. Sharma Sanitary & Hardware"
                    value={formData.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                    onBlur={() => handleBlur('businessName')}
                    className={`w-full px-3.5 py-2.5 text-xs text-[#1E293B] rounded-lg border transition-colors ${
                      errors.businessName && touched.businessName
                        ? 'border-red-400 bg-red-50/20 focus:ring-red-400'
                        : 'border-[#E2E8F0] bg-[#FAFAFA] focus:bg-white focus:border-[#0F172A] focus:ring-[#0F172A]'
                    } focus:outline-hidden focus:ring-2`}
                  />
                  {errors.businessName && touched.businessName && (
                    <p id="businessName-error" className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.businessName}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Mobile Number & Business Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="text-xs font-semibold text-[#0F172A] block mb-1.5">
                    Mobile Number (WhatsApp Preferred) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#64748B]">
                      +91
                    </span>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      className={`w-full pl-12 pr-3.5 py-2.5 text-xs text-[#1E293B] rounded-lg border transition-colors ${
                        errors.phone && touched.phone
                          ? 'border-red-400 bg-red-50/20 focus:ring-red-400'
                          : 'border-[#E2E8F0] bg-[#FAFAFA] focus:bg-white focus:border-[#0F172A] focus:ring-[#0F172A]'
                      } focus:outline-hidden focus:ring-2`}
                    />
                  </div>
                  {errors.phone && touched.phone ? (
                    <p id="phone-error" className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  ) : (
                    <p id="phone-hint" className="text-[10px] text-[#64748B] mt-1">
                      10 digits without leading +91 or 0
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessType" className="text-xs font-semibold text-[#0F172A] block mb-1.5">
                    Business Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="businessType"
                    name="businessType"
                    required
                    aria-required="true"
                    value={formData.businessType}
                    onChange={(e) => handleChange('businessType', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs text-[#1E293B] bg-[#FAFAFA] rounded-lg border border-[#E2E8F0] focus:bg-white focus:border-[#0F172A] focus:outline-hidden focus:ring-2 focus:ring-[#0F172A]"
                  >
                    {BUSINESS_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* City and State */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="city" className="text-xs font-semibold text-[#0F172A] block mb-1.5">
                    City / Town <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.city}
                    aria-describedby={errors.city ? 'city-error' : undefined}
                    placeholder="e.g. Gwalior, Indore, Agra"
                    value={formData.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    onBlur={() => handleBlur('city')}
                    className={`w-full px-3.5 py-2.5 text-xs text-[#1E293B] rounded-lg border transition-colors ${
                      errors.city && touched.city
                        ? 'border-red-400 bg-red-50/20 focus:ring-red-400'
                        : 'border-[#E2E8F0] bg-[#FAFAFA] focus:bg-white focus:border-[#0F172A] focus:ring-[#0F172A]'
                    } focus:outline-hidden focus:ring-2`}
                  />
                  {errors.city && touched.city && (
                    <p id="city-error" className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="state" className="text-xs font-semibold text-[#0F172A] block mb-1.5">
                    State <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="state"
                    name="state"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.state}
                    aria-describedby={errors.state ? 'state-error' : undefined}
                    placeholder="e.g. Madhya Pradesh, Rajasthan"
                    value={formData.state}
                    onChange={(e) => handleChange('state', e.target.value)}
                    onBlur={() => handleBlur('state')}
                    className={`w-full px-3.5 py-2.5 text-xs text-[#1E293B] rounded-lg border transition-colors ${
                      errors.state && touched.state
                        ? 'border-red-400 bg-red-50/20 focus:ring-red-400'
                        : 'border-[#E2E8F0] bg-[#FAFAFA] focus:bg-white focus:border-[#0F172A] focus:ring-[#0F172A]'
                    } focus:outline-hidden focus:ring-2`}
                  />
                  {errors.state && touched.state && (
                    <p id="state-error" className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.state}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Product Categories of Interest (Multi-select) */}
              <div>
                <label className="text-xs font-semibold text-[#0F172A] block mb-2">
                  Product Categories of Interest
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const isSelected = formData.categories.includes(cat.name);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleCategory(cat.name)}
                        className={`p-3 rounded-xl border text-xs font-medium text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-2xs'
                            : 'bg-[#FAFAFA] text-[#1E293B] border-[#E2E8F0] hover:bg-white hover:border-[#0F172A]/30'
                        }`}
                        aria-pressed={isSelected}
                      >
                        <span className="truncate">{cat.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#0D9488] shrink-0 ml-1.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Message */}
              <div>
                <label htmlFor="message" className="text-xs font-semibold text-[#0F172A] block mb-1.5">
                  Optional Message / Project Requirements
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Tell us about your estimated initial stock, counter location, or questions..."
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs text-[#1E293B] bg-[#FAFAFA] rounded-lg border border-[#E2E8F0] focus:bg-white focus:border-[#0F172A] focus:outline-hidden focus:ring-2 focus:ring-[#0F172A]"
                />
              </div>

              {/* Privacy Notice (Honest feedback, configurable privacy link) */}
              <div className="pt-2 text-[11px] text-[#64748B] leading-relaxed">
                <span>
                  🔒 <strong>Privacy Notice:</strong> Your details will be strictly used by the FAUCIX Bathware sales team to evaluate and respond to your trade enquiry. No data is shared with third parties. Learn more in our{' '}
                </span>
                <Link
                  href={BRAND_CONFIG.privacyPolicyUrl}
                  className="text-[#0F172A] font-semibold underline hover:text-[#0D9488]"
                >
                  Privacy Policy
                </Link>
                .
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-[#1E293B] active:scale-[0.99] rounded-lg transition-all shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-[#0D9488]" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (validateAll()) {
                      const phoneCheck = validateIndianPhone(formData.phone);
                      const mailUrl = buildEmailUrl({ ...formData, phone: phoneCheck.cleaned });
                      window.open(mailUrl, '_blank');
                    }
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold text-[#0F172A] bg-[#FAFAFA] hover:bg-white border border-[#E2E8F0] rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0D9488]" />
                  <span>Send via Email Fallback</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Verified Contact Details & Direct Call */}
          <div className="lg:col-span-4 space-y-6">
            {/* Sales Phone & WhatsApp Card */}
            <div className="bg-[#0F172A] text-white p-7 rounded-3xl border border-white/10 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-2">
                VERIFIED COMMERCIAL DESK
              </span>
              <h3 className="text-lg font-bold text-white mb-4">
                Direct Contact Channels
              </h3>

              <div className="space-y-4 text-xs text-[#94A3B8]">
                <div>
                  <span className="text-[10px] text-[#94A3B8]/80 block mb-0.5">Sales WhatsApp & Phone:</span>
                  <a
                    href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
                    className="text-lg font-bold text-white hover:text-[#0D9488] transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#0D9488]" />
                    <span>{BRAND_CONFIG.salesPhone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${BRAND_CONFIG.salesPhoneClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#0D9488] mt-1 hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Chat directly on WhatsApp</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <span className="text-[10px] text-[#94A3B8]/80 block mb-0.5">Legal & Trade Support:</span>
                  <a
                    href={`tel:${BRAND_CONFIG.supportPhoneTel}`}
                    className="text-sm font-bold text-white hover:text-[#0D9488] transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#0D9488]" />
                    <span>{BRAND_CONFIG.supportPhone}</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <span className="text-[10px] text-[#94A3B8]/80 block mb-0.5">General Enquiries:</span>
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="text-sm font-semibold text-white hover:text-[#0D9488] transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-[#0D9488]" />
                    <span>{BRAND_CONFIG.email}</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-start gap-2.5 text-[11px] text-[#94A3B8]/80 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                  <address className="not-italic">
                    {BRAND_CONFIG.officeAddress.line1}, {BRAND_CONFIG.officeAddress.line2}, {BRAND_CONFIG.officeAddress.city} ({BRAND_CONFIG.officeAddress.pincode}), {BRAND_CONFIG.officeAddress.state}
                  </address>
                </div>
              </div>
            </div>

            {/* Dealer Benefits */}
            <div className="bg-white p-7 rounded-3xl border border-[#E2E8F0] shadow-2xs space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-1">
                COMMERCIAL TERMS
              </span>
              <h4 className="text-base font-bold text-[#0F172A]">
                What FAUCIX Offers Partners
              </h4>

              <div className="space-y-3.5 text-xs text-[#64748B]">
                <div className="flex items-start gap-2.5">
                  <Package className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0F172A] block">Sturdy Master Cartons:</strong>
                    Sealed packaging designed for zero transport breakage.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <TrendingUp className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0F172A] block">Healthy Trade Margins:</strong>
                    Competitive distributor and dealer margins on high-moving models.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0F172A] block">Reliable Dispatch:</strong>
                    Prompt order turnaround with direct factory-audited stock.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
