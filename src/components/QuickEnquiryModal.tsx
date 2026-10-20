import React, { useState, useEffect } from 'react';
import { useRouter, Link } from '../context/RouterContext';
import { useData } from '../context/DataContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { validateIndianPhone } from '../utils/enquiryUtils';
import {
  X,
  MessageCircle,
  Mail,
  Check,
  Copy,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

export function QuickEnquiryModal() {
  const { enquiryModalOpen, closeEnquiryModal, selectedEnquiryProduct } = useRouter();
  const { addEnquiry } = useData();

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [enquiryType, setEnquiryType] = useState('Specific Product Enquiry');
  const [message, setMessage] = useState('');

  // Validation
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  // Submission / Fallback state
  const [preparedText, setPreparedText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [waUrl, setWaUrl] = useState('');
  const [mailUrl, setMailUrl] = useState('');

  // Sync enquiryType when selectedEnquiryProduct changes or modal opens
  useEffect(() => {
    if (selectedEnquiryProduct) {
      setEnquiryType('Specific Product Enquiry');
    } else {
      setEnquiryType('Dealership Opportunity');
    }
    // Reset state on open
    if (enquiryModalOpen) {
      setSubmitted(false);
      setCopied(false);
      setErrors({});
      setTouched({});
    }
  }, [selectedEnquiryProduct, enquiryModalOpen]);

  if (!enquiryModalOpen) return null;

  const validateField = (field: string, val: string): string => {
    switch (field) {
      case 'name':
        if (!val.trim()) return 'Name is required.';
        if (val.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'phone': {
        const check = validateIndianPhone(val);
        return check.isValid ? '' : (check.error || 'Invalid phone number');
      }
      case 'city':
        if (!val.trim()) return 'City and state are required.';
        return '';
      default:
        return '';
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    let val = '';
    if (field === 'name') val = name;
    if (field === 'phone') val = phone;
    if (field === 'city') val = city;
    const err = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const validateAll = (): boolean => {
    const errName = validateField('name', name);
    const errPhone = validateField('phone', phone);
    const errCity = validateField('city', city);

    setErrors({ name: errName, phone: errPhone, city: errCity });
    setTouched({ name: true, phone: true, city: true });

    return !errName && !errPhone && !errCity;
  };

  const buildMessageText = (cleanedPhone: string) => {
    const lines: string[] = [
      '🔔 *FAUCIX BATHWARE — TRADE ENQUIRY*',
      '----------------------------------------',
      `*Contact Name:* ${name.trim()}`,
    ];
    if (businessName.trim()) {
      lines.push(`*Business / Shop:* ${businessName.trim()}`);
    }
    lines.push(`*Mobile Number:* +91 ${cleanedPhone}`);
    lines.push(`*Location:* ${city.trim()}`);
    lines.push(`*Enquiry Category:* ${enquiryType}`);

    if (selectedEnquiryProduct) {
      lines.push('----------------------------------------');
      lines.push(`*Enquired Product:* ${selectedEnquiryProduct}`);
    }

    if (message.trim()) {
      lines.push('----------------------------------------');
      lines.push(`*Requirements / Notes:* ${message.trim()}`);
    }

    lines.push('----------------------------------------');
    lines.push('Sent via faucix.com official commercial portal');
    return lines.join('\n');
  };

  const handleSubmit = (channel: 'whatsapp' | 'email') => {
    if (!validateAll()) return;

    const phoneCheck = validateIndianPhone(phone);
    const text = buildMessageText(phoneCheck.cleaned);
    const generatedWaUrl = `https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${encodeURIComponent(text)}`;
    const emailSubject = selectedEnquiryProduct
      ? `FAUCIX Product Enquiry: ${selectedEnquiryProduct} - ${businessName || name}`
      : `FAUCIX Trade Enquiry: ${enquiryType} - ${name} (${city})`;
    const generatedMailUrl = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(text)}`;

    setPreparedText(text);
    setWaUrl(generatedWaUrl);
    setMailUrl(generatedMailUrl);

    // Save lead to local CRM for Admin visibility
    try {
      addEnquiry({
        fullName: name.trim(),
        businessName: businessName.trim() || 'Direct Enquiry',
        phone: phoneCheck.cleaned,
        city: city.trim(),
        state: 'India',
        businessType: enquiryType,
        productName: selectedEnquiryProduct || undefined,
        message: message.trim() || undefined,
        source: 'quick_enquiry_modal',
        estimatedValue: selectedEnquiryProduct ? 45000 : 60000,
      });
    } catch (e) {
      console.error('Failed to log quick enquiry in CRM', e);
    }

    try {
      if (channel === 'whatsapp') {
        window.open(generatedWaUrl, '_blank', 'noopener,noreferrer');
      } else {
        window.open(generatedMailUrl, '_blank');
      }
    } catch {
      // Pop-up blocked fallback is shown
    }

    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 overflow-y-auto"
      onClick={closeEnquiryModal}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#E5EAEE] overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#102A43] text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#00CFC1] block">
              FAUCIX COMMERCIAL TRADE DESK
            </span>
            <h3 id="enquiry-modal-title" className="text-lg font-bold text-white">
              {selectedEnquiryProduct ? 'Product Trade Enquiry' : 'Commercial Trade Enquiry'}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeEnquiryModal}
            className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Product Banner */}
        {selectedEnquiryProduct && (
          <div className="px-6 py-3 bg-[#DDF8F6]/70 border-b border-[#00CFC1]/30 flex items-center justify-between text-xs">
            <span className="text-[#667085]">Selected Model:</span>
            <span className="font-bold text-[#102A43] truncate ml-2">
              {selectedEnquiryProduct}
            </span>
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="py-2 animate-in fade-in duration-150">
              <div className="flex items-start gap-3.5 mb-4 p-4 rounded-2xl bg-[#DDF8F6]/50 border border-[#00CFC1]/40">
                <div className="w-9 h-9 rounded-xl bg-[#00CFC1]/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#00CFC1]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#102A43]">
                    WhatsApp Enquiry Window Opened
                  </h4>
                  <p className="text-xs text-[#667085] mt-0.5 leading-relaxed">
                    Your enquiry details were formatted and directed to our sales desk at{' '}
                    <strong className="text-[#102A43]">{BRAND_CONFIG.salesPhone}</strong>.
                  </p>
                </div>
              </div>

              {/* Prepared Message Preview & Copy Fallback */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[#667085] mb-1.5">
                  <span>Prepared Enquiry Text:</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-[#102A43] hover:text-[#00CFC1] font-bold text-xs"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#00CFC1]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-3.5 rounded-xl bg-[#F4F7F8] border border-[#E5EAEE] text-xs font-mono text-[#263238] whitespace-pre-wrap leading-relaxed max-h-36 overflow-y-auto">
                  {preparedText}
                </pre>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#102A43] hover:bg-[#102A43]/90 rounded-lg shadow-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#00CFC1]" />
                  <span>Open in WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>

                <a
                  href={mailUrl}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-[#102A43] bg-white hover:bg-[#DDF8F6] border border-[#E5EAEE] rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00CFC1]" />
                  <span>Send via Email to info@faucix.com</span>
                </a>

                <div className="pt-2 flex items-center justify-between text-xs text-[#667085]">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="hover:text-[#102A43] underline"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={closeEnquiryModal}
                    className="hover:text-[#102A43] font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit('whatsapp');
              }}
              noValidate
              className="space-y-4"
            >
              {/* Full Name & Business Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="quick-name" className="text-xs font-semibold text-[#102A43] block mb-1">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="quick-name"
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (touched.name) setErrors((prev) => ({ ...prev, name: validateField('name', e.target.value) }));
                    }}
                    onBlur={() => handleBlur('name')}
                    className={`w-full px-3 py-2 text-xs text-[#263238] rounded-lg border transition-colors ${
                      errors.name && touched.name
                        ? 'border-red-400 bg-red-50/20'
                        : 'border-[#E5EAEE] bg-[#F4F7F8] focus:bg-white focus:border-[#00CFC1]'
                    } focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]`}
                  />
                  {errors.name && touched.name && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quick-business" className="text-xs font-semibold text-[#102A43] block mb-1">
                    Shop / Firm Name
                  </label>
                  <input
                    id="quick-business"
                    type="text"
                    placeholder="e.g. Ramesh Traders"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-3 py-2 text-xs text-[#263238] bg-[#F4F7F8] rounded-lg border border-[#E5EAEE] focus:bg-white focus:border-[#00CFC1] focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]"
                  />
                </div>
              </div>

              {/* Mobile Number & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="quick-phone" className="text-xs font-semibold text-[#102A43] block mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#667085]">
                      +91
                    </span>
                    <input
                      id="quick-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (touched.phone) setErrors((prev) => ({ ...prev, phone: validateField('phone', e.target.value) }));
                      }}
                      onBlur={() => handleBlur('phone')}
                      className={`w-full pl-10 pr-3 py-2 text-xs text-[#263238] rounded-lg border transition-colors ${
                        errors.phone && touched.phone
                          ? 'border-red-400 bg-red-50/20'
                          : 'border-[#E5EAEE] bg-[#F4F7F8] focus:bg-white focus:border-[#00CFC1]'
                      } focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]`}
                    />
                  </div>
                  {errors.phone && touched.phone && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quick-city" className="text-xs font-semibold text-[#102A43] block mb-1">
                    City & State <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="quick-city"
                    type="text"
                    required
                    placeholder="e.g. Gwalior, MP"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      if (touched.city) setErrors((prev) => ({ ...prev, city: validateField('city', e.target.value) }));
                    }}
                    onBlur={() => handleBlur('city')}
                    className={`w-full px-3 py-2 text-xs text-[#263238] rounded-lg border transition-colors ${
                      errors.city && touched.city
                        ? 'border-red-400 bg-red-50/20'
                        : 'border-[#E5EAEE] bg-[#F4F7F8] focus:bg-white focus:border-[#00CFC1]'
                    } focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]`}
                  />
                  {errors.city && touched.city && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Enquiry Category */}
              <div>
                <label htmlFor="quick-category" className="text-xs font-semibold text-[#102A43] block mb-1">
                  Enquiry Category
                </label>
                <select
                  id="quick-category"
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-[#263238] bg-[#F4F7F8] rounded-lg border border-[#E5EAEE] focus:bg-white focus:border-[#00CFC1] focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]"
                >
                  <option value="Dealership Opportunity">Dealership / Distributorship</option>
                  <option value="Specific Product Enquiry">Specific Product / Wholesale Quote</option>
                  <option value="Bulk Project Purchase">Bulk Builder / Project Purchase</option>
                  <option value="Price List & Catalogue Request">Trade Price List & Catalogue</option>
                </select>
              </div>

              {/* Additional Note */}
              <div>
                <label htmlFor="quick-message" className="text-xs font-semibold text-[#102A43] block mb-1">
                  Optional Requirements
                </label>
                <textarea
                  id="quick-message"
                  rows={2}
                  placeholder="Estimated quantity, model preference, or shop location..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-[#263238] bg-[#F4F7F8] rounded-lg border border-[#E5EAEE] focus:bg-white focus:border-[#00CFC1] focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]"
                />
              </div>

              {/* Honest Privacy Notice */}
              <div className="text-[11px] text-[#667085] leading-relaxed pt-1">
                Details are used solely by FAUCIX Bathware to reply to your business enquiry. See our{' '}
                <Link
                  href={BRAND_CONFIG.privacyPolicyUrl}
                  onClick={closeEnquiryModal}
                  className="text-[#102A43] font-semibold underline hover:text-[#00CFC1]"
                >
                  Privacy Policy
                </Link>
                .
              </div>

              {/* Action Buttons */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#102A43] hover:bg-[#102A43]/90 rounded-lg transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-[#00CFC1]" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSubmit('email')}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-[#102A43] bg-[#F4F7F8] hover:bg-[#DDF8F6] border border-[#E5EAEE] rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00CFC1]" />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
