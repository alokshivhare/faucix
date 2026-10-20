import { BRAND_CONFIG } from '../data/bathwareData';

export interface DealerEnquiryData {
  fullName: string;
  businessName: string;
  phone: string;
  businessType: string;
  city: string;
  state: string;
  categories: string[];
  message?: string;
  productName?: string;
  productCode?: string;
  productModel?: string;
}

export const BUSINESS_TYPES = [
  'Distributor',
  'Wholesaler',
  'Retailer / Shopkeeper',
  'Project Buyer',
  'Other',
] as const;

/**
 * Validates an Indian mobile phone number:
 * Must be 10 digits (optionally allowing country code prefix +91 or 0 stripped).
 * Valid numbers usually start with 6, 7, 8, or 9.
 */
export function validateIndianPhone(phone: string): { isValid: boolean; cleaned: string; error?: string } {
  // Strip spaces, dashes, parentheses, +91
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    cleaned = cleaned.substring(2);
  } else if (cleaned.startsWith('0') && cleaned.length === 11) {
    cleaned = cleaned.substring(1);
  }

  if (!cleaned) {
    return { isValid: false, cleaned: '', error: 'Mobile number is required.' };
  }

  if (cleaned.length !== 10) {
    return {
      isValid: false,
      cleaned,
      error: `Please enter a valid 10-digit mobile number (${cleaned.length}/10 digits entered).`,
    };
  }

  if (!/^[6-9]\d{9}$/.test(cleaned)) {
    return {
      isValid: false,
      cleaned,
      error: 'Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.',
    };
  }

  return { isValid: true, cleaned };
}

/**
 * Builds the structured plain text for the FAUCIX Bathware business enquiry.
 */
export function buildEnquiryText(data: DealerEnquiryData): string {
  const lines: string[] = [
    '🔔 *FAUCIX BATHWARE — TRADE ENQUIRY*',
    '----------------------------------------',
    `*Contact Name:* ${data.fullName.trim()}`,
    `*Business / Shop:* ${data.businessName.trim()}`,
    `*Mobile Number:* +91 ${data.phone.trim()}`,
    `*Business Type:* ${data.businessType}`,
    `*Location:* ${data.city.trim()}, ${data.state.trim()}`,
  ];

  if (data.productName) {
    lines.push('----------------------------------------');
    lines.push(`*Enquired Product:* ${data.productName}`);
    if (data.productCode) {
      lines.push(`*Model Code:* ${data.productCode}`);
    }
    if (data.productModel) {
      lines.push(`*Model Family:* ${data.productModel}`);
    }
  }

  if (data.categories && data.categories.length > 0) {
    lines.push(`*Categories of Interest:* ${data.categories.join(', ')}`);
  }

  if (data.message && data.message.trim()) {
    lines.push('----------------------------------------');
    lines.push(`*Notes / Requirements:* ${data.message.trim()}`);
  }

  lines.push('----------------------------------------');
  lines.push('Sent via faucix.com official commercial portal');

  return lines.join('\n');
}

/**
 * Builds the official WhatsApp link using https://wa.me/919630899231
 */
export function buildWhatsAppUrl(data: DealerEnquiryData): string {
  const text = buildEnquiryText(data);
  return `https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds a mailto link to info@faucix.com as fallback
 */
export function buildEmailUrl(data: DealerEnquiryData): string {
  const subject = data.productName
    ? `FAUCIX Product Enquiry: ${data.productName} - ${data.businessName || data.fullName}`
    : `FAUCIX Dealer Enquiry: ${data.businessType} - ${data.businessName || data.fullName} (${data.city})`;
  const body = buildEnquiryText(data);
  return `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
