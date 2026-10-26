import React, { useState } from 'react';
import { BRAND_CONFIG } from '../data/bathwareData';
import { Link } from '../context/RouterContext';
import { validateIndianPhone } from '../utils/enquiryUtils';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  MessageCircle,
  Check,
  Copy,
  ExternalLink,
  HelpCircle,
  AlertCircle,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL, BRAND_SEO } from '../utils/seoConfig';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Dealership & Trade Opportunities',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const [submitted, setSubmitted] = useState(false);
  const [preparedText, setPreparedText] = useState('');
  const [copied, setCopied] = useState(false);
  const [waUrl, setWaUrl] = useState('');
  const [mailUrl, setMailUrl] = useState('');

  const validateField = (field: string, val: string): string => {
    switch (field) {
      case 'name':
        if (!val.trim()) return 'Name or firm name is required.';
        if (val.trim().length < 2) return 'Must be at least 2 characters.';
        return '';
      case 'phone': {
        const check = validateIndianPhone(val);
        return check.isValid ? '' : (check.error || 'Invalid phone number');
      }
      case 'message':
        if (!val.trim()) return 'Please enter your message or requirement.';
        return '';
      default:
        return '';
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, (formData as any)[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const validateAll = (): boolean => {
    const errName = validateField('name', formData.name);
    const errPhone = validateField('phone', formData.phone);
    const errMessage = validateField('message', formData.message);

    setErrors({ name: errName, phone: errPhone, message: errMessage });
    setTouched({ name: true, phone: true, message: true });

    return !errName && !errPhone && !errMessage;
  };

  const handleSubmit = (channel: 'whatsapp' | 'email') => {
    if (!validateAll()) return;

    const phoneCheck = validateIndianPhone(formData.phone);
    const textLines = [
      '🔔 *FAUCIX BATHWARE — COMMERCIAL ENQUIRY*',
      '----------------------------------------',
      `*Name / Firm:* ${formData.name.trim()}`,
      `*Mobile Number:* +91 ${phoneCheck.cleaned}`,
    ];
    if (formData.email.trim()) {
      textLines.push(`*Email:* ${formData.email.trim()}`);
    }
    textLines.push(`*Subject:* ${formData.subject}`);
    textLines.push('----------------------------------------');
    textLines.push(`*Message:* ${formData.message.trim()}`);
    textLines.push('----------------------------------------');
    textLines.push('Sent via faucix.com official commercial portal');

    const formattedText = textLines.join('\n');
    const directWa = `https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${encodeURIComponent(formattedText)}`;
    const directMail = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
      `FAUCIX Enquiry: ${formData.subject} - ${formData.name}`
    )}&body=${encodeURIComponent(formattedText)}`;

    setPreparedText(formattedText);
    setWaUrl(directWa);
    setMailUrl(directMail);

    try {
      if (channel === 'whatsapp') {
        window.open(directWa, '_blank', 'noopener,noreferrer');
      } else {
        window.open(directMail, '_blank');
      }
    } catch {
      // Pop-up fallback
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

  const faqs = [
    {
      q: 'How can I become an authorized FAUCIX dealer in my town?',
      a: 'Submit your shop details via our Dealer Enquiry form or call our sales desk at +91 9630899231. Our team will verify territorial availability and share trade discount sheets.',
    },
    {
      q: 'Where can I access the full product catalogue with MRPs?',
      a: 'You can download the full 17-page 2026 Buyer’s Guide PDF directly from our Catalogue page or request a copy via WhatsApp.',
    },
    {
      q: 'What is the standard master carton packaging?',
      a: 'FAUCIX products are packed in standardized inner packs and sturdy outer master cartons ranging from 60 to 600 pieces depending on the product model.',
    },
    {
      q: 'Are FAUCIX connection pipes tested for hot water geysers?',
      a: 'Yes, our braided connection pipes are tested up to 70°C heat resistance specifically designed to handle geyser hot water cycles safely.',
    },
  ];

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
        name: 'Contact',
        item: `${SITE_URL}/contact`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <div className="w-full bg-[#F4F7F8] min-h-screen">
      <SEOHead
        title="Contact FAUCIX Bathware | Sales Desk & Gwalior Office"
        description="Contact FAUCIX Bathware sales desk and head office in Gwalior. Phone: +91 96308 99231, Email: info@faucix.com. Dealer enquiries and product support."
        canonicalPath="/contact"
        structuredData={[breadcrumbsSchema, faqSchema]}
      />
      {/* Header */}
      <section className="bg-[#102A43] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-3">
              GET IN TOUCH
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              Contact FAUCIX Bathware
            </h1>
            <p className="text-base sm:text-lg text-[#DDF8F6]/80 leading-relaxed">
              Have questions regarding dealership opportunities, wholesale bulk orders, or product specifications? Our commercial desk is ready to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Verified Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Headquarters Card */}
            <div className="bg-white p-7 rounded-3xl border border-[#E5EAEE] shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-2">
                OFFICIAL ADDRESS
              </span>
              <h3 className="text-lg font-bold text-[#102A43] mb-4">
                FAUCIX Bathware Pvt. Ltd.
              </h3>

              <div className="space-y-4 text-xs text-[#263238]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#00CFC1] shrink-0 mt-0.5" />
                  <address className="not-italic leading-relaxed text-[#667085]">
                    {BRAND_CONFIG.officeAddress.line1},<br />
                    {BRAND_CONFIG.officeAddress.line2}, {BRAND_CONFIG.officeAddress.city} ({BRAND_CONFIG.officeAddress.pincode}),<br />
                    {BRAND_CONFIG.officeAddress.state}, {BRAND_CONFIG.officeAddress.country}
                  </address>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E5EAEE]">
                  <Globe className="w-4 h-4 text-[#00CFC1] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#667085] block">Official Portal:</span>
                    <a
                      href={BRAND_CONFIG.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#102A43] hover:text-[#00CFC1]"
                    >
                      faucix.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E5EAEE]">
                  <Clock className="w-4 h-4 text-[#00CFC1] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#667085] block">Commercial Hours:</span>
                    <span className="font-semibold text-[#102A43]">
                      Monday – Saturday: 9:30 AM to 6:30 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Phone Numbers Card */}
            <div className="bg-[#102A43] text-white p-7 rounded-3xl border border-white/10 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-2">
                DIRECT LINES
              </span>
              <h3 className="text-lg font-bold text-white mb-4">
                Phone & Support Desks
              </h3>

              <div className="space-y-4 text-xs text-[#DDF8F6]/80">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#00CFC1] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#DDF8F6]/60 block">For Sales & Dealership:</span>
                    <a
                      href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
                      className="text-base font-bold text-white hover:text-[#00CFC1] transition-colors"
                    >
                      {BRAND_CONFIG.salesPhone}
                    </a>
                    <a
                      href={`https://wa.me/${BRAND_CONFIG.salesPhoneClean}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-[11px] text-[#00CFC1] mt-0.5 hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <Phone className="w-4 h-4 text-[#00CFC1] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#DDF8F6]/60 block">Legal and Support:</span>
                    <a
                      href={`tel:${BRAND_CONFIG.supportPhoneTel}`}
                      className="text-base font-bold text-white hover:text-[#00CFC1] transition-colors"
                    >
                      {BRAND_CONFIG.supportPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <Mail className="w-4 h-4 text-[#00CFC1] shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#DDF8F6]/60 block">General Enquiries:</span>
                    <a
                      href={`mailto:${BRAND_CONFIG.email}`}
                      className="text-sm font-semibold text-white hover:text-[#00CFC1] transition-colors"
                    >
                      {BRAND_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#E5EAEE] shadow-xs">
            <div className="mb-6 pb-4 border-b border-[#E5EAEE]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-1">
                ONLINE ENQUIRY
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#102A43]">
                Send Us a Business Message
              </h2>
              <p className="text-xs text-[#667085] mt-1">
                Fill out the form below. Your request will be formatted and opened in WhatsApp with our sales team.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F4F7F8] border border-[#00CFC1]/40 animate-in fade-in duration-200">
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00CFC1]/10 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-[#00CFC1]" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#102A43]">
                      WhatsApp Enquiry Window Prepared
                    </h3>
                    <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                      We have prepared your message addressed to{' '}
                      <strong className="text-[#102A43]">{BRAND_CONFIG.salesPhone}</strong>. If WhatsApp did not launch automatically, use the buttons below:
                    </p>
                  </div>
                </div>

                <div className="my-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#667085] mb-1.5">
                    <span>Prepared Message Content:</span>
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
                          <span>Copy Message Text</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-white border border-[#E5EAEE] text-xs font-mono text-[#263238] whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
                    {preparedText}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#102A43] hover:bg-[#102A43]/90 rounded-lg shadow-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#00CFC1]" />
                    <span>Open in WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>

                  <a
                    href={mailUrl}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-[#102A43] bg-white hover:bg-[#DDF8F6] border border-[#E5EAEE] rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#00CFC1]" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-[#667085] hover:text-[#102A43] underline ml-auto py-2"
                  >
                    Edit Message
                  </button>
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
                <div>
                  <label htmlFor="contact-name" className="text-xs font-semibold text-[#102A43] block mb-1">
                    Your Name / Firm Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Ramesh Traders / Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (touched.name) setErrors((prev) => ({ ...prev, name: validateField('name', e.target.value) }));
                    }}
                    onBlur={() => handleBlur('name')}
                    className={`w-full px-3.5 py-2.5 text-xs text-[#263238] rounded-lg border transition-colors ${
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="text-xs font-semibold text-[#102A43] block mb-1">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#667085]">
                        +91
                      </span>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        required
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (touched.phone) setErrors((prev) => ({ ...prev, phone: validateField('phone', e.target.value) }));
                        }}
                        onBlur={() => handleBlur('phone')}
                        className={`w-full pl-11 pr-3.5 py-2.5 text-xs text-[#263238] rounded-lg border transition-colors ${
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
                    <label htmlFor="contact-email" className="text-xs font-semibold text-[#102A43] block mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="name@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs text-[#263238] bg-[#F4F7F8] rounded-lg border border-[#E5EAEE] focus:bg-white focus:border-[#00CFC1] focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="text-xs font-semibold text-[#102A43] block mb-1">
                    Enquiry Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs text-[#263238] bg-[#F4F7F8] rounded-lg border border-[#E5EAEE] focus:bg-white focus:border-[#00CFC1] focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]"
                  >
                    <option value="Dealership & Trade Opportunities">Dealership & Trade Opportunities</option>
                    <option value="Product Specifications & Stock Availability">Product Specifications & Stock Availability</option>
                    <option value="Builder / Multi-unit Bulk Purchase">Builder / Multi-unit Bulk Purchase</option>
                    <option value="Catalog & Wholesale Price List">Catalog & Wholesale Price List</option>
                    <option value="Other Business Inquiry">Other Business Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-xs font-semibold text-[#102A43] block mb-1">
                    Message Details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell us about your requirement, models of interest, or store location..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (touched.message) setErrors((prev) => ({ ...prev, message: validateField('message', e.target.value) }));
                    }}
                    onBlur={() => handleBlur('message')}
                    className={`w-full px-3.5 py-2.5 text-xs text-[#263238] rounded-lg border transition-colors ${
                      errors.message && touched.message
                        ? 'border-red-400 bg-red-50/20'
                        : 'border-[#E5EAEE] bg-[#F4F7F8] focus:bg-white focus:border-[#00CFC1]'
                    } focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]`}
                  />
                  {errors.message && touched.message && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="text-[11px] text-[#667085] leading-relaxed pt-1">
                  🔒 Details submitted are strictly used by FAUCIX Bathware to respond to your commercial enquiry. View our{' '}
                  <Link
                    href={BRAND_CONFIG.privacyPolicyUrl}
                    className="text-[#102A43] font-semibold underline hover:text-[#00CFC1]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 py-3 px-6 text-xs font-bold uppercase tracking-wider text-white bg-[#102A43] hover:bg-[#102A43]/90 rounded-lg transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 text-[#00CFC1]" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSubmit('email')}
                    className="inline-flex items-center justify-center gap-2 py-3 px-6 text-xs font-semibold text-[#102A43] bg-[#F4F7F8] hover:bg-[#DDF8F6] border border-[#E5EAEE] rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#00CFC1]" />
                    <span>Send via Email</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Trade FAQs Section */}
        <div className="mt-16 bg-white p-8 sm:p-12 rounded-3xl border border-[#E5EAEE] shadow-xs">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#102A43]">
              Trade & Partnership Inquiries
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#F4F7F8] border border-[#E5EAEE]">
                <h4 className="text-sm font-bold text-[#102A43] mb-2 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-[#00CFC1] shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs text-[#667085] leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
