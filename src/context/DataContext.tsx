import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  PRODUCTS as INITIAL_PRODUCTS,
  BRAND_CONFIG as INITIAL_BRAND_CONFIG,
} from '../data/bathwareData';

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Quotation Sent'
  | 'In Discussion'
  | 'Converted'
  | 'Archived';

export interface DealerEnquiryRecord {
  id: string;
  createdAt: string; // ISO date string
  fullName: string;
  businessName: string;
  phone: string;
  city: string;
  state: string;
  businessType: string;
  selectedCategories?: string[];
  productName?: string;
  productCode?: string;
  message?: string;
  source: 'dealer_enquiry_page' | 'quick_enquiry_modal' | 'product_detail';
  status: EnquiryStatus;
  internalNotes?: string;
  estimatedValue?: number;
}

// Pre-seeded high quality realistic B2B trade enquiries so the admin panel is lively immediately
const SEED_ENQUIRIES: DealerEnquiryRecord[] = [
  {
    id: 'ENQ-2026-001',
    createdAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(), // 42 mins ago
    fullName: 'Rajesh Agarwal',
    businessName: 'Agarwal Sanitary & Hardware Store',
    phone: '+919826012345',
    city: 'Indore',
    state: 'Madhya Pradesh',
    businessType: 'Distributor',
    selectedCategories: ['Dual Flush Cisterns', 'Royal Series', 'Matrix Series'],
    productName: 'Royal Dual Flow Cistern',
    productCode: 'FX-401',
    message: 'We are expanding our wholesale distribution across Malwa region. Need 150 cisterns and 300 bib cocks carton quotation with dealer margin structure.',
    source: 'dealer_enquiry_page',
    status: 'New',
    internalNotes: 'High potential distributor in Indore. Target initial carton order ₹1,85,000.',
    estimatedValue: 185000,
  },
  {
    id: 'ENQ-2026-002',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3.5).toISOString(), // 3.5 hours ago
    fullName: 'Vikram Patel',
    businessName: 'Shreeji Bath Fittings & Tiles',
    phone: '+919426588912',
    city: 'Ahmedabad',
    state: 'Gujarat',
    businessType: 'Wholesaler',
    selectedCategories: ['Florentine Series', 'Basin Mixers', 'Bib Cocks'],
    productName: 'Florentine Long Body Bib Cock',
    productCode: 'FX-302',
    message: 'Require master carton packing details and test certificates for heat-resistant connection pipes and Florentine series.',
    source: 'dealer_enquiry_page',
    status: 'Contacted',
    internalNotes: 'Spoke with Mr. Vikram. WhatsApp brochure & master pack price list sent. Follow up on Tuesday.',
    estimatedValue: 95000,
  },
  {
    id: 'ENQ-2026-003',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(), // 22 hours ago
    fullName: 'Amit Sharma',
    businessName: 'Sharma Traders & Sanitary World',
    phone: '+919829033421',
    city: 'Jaipur',
    state: 'Rajasthan',
    businessType: 'Retailer / Shopkeeper',
    selectedCategories: ['Curvy Series', 'Health Faucets', 'Showers'],
    productName: 'Curvy Pillar Cock',
    productCode: 'FX-201',
    message: 'Starting new sanitary retail showroom near Mansarovar. Looking for counter display stand and initial sample stock.',
    source: 'quick_enquiry_modal',
    status: 'Quotation Sent',
    internalNotes: 'Sent official catalogue and display stand offer for 50 pcs mix series.',
    estimatedValue: 48000,
  },
  {
    id: 'ENQ-2026-004',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    fullName: 'Suresh Reddy',
    businessName: 'Skyline Infra Projects Ltd.',
    phone: '+919949011782',
    city: 'Hyderabad',
    state: 'Telangana',
    businessType: 'Project Buyer',
    selectedCategories: ['Dual Flush Cisterns', 'Allied & Waste Couplings', 'Angle Valves'],
    productName: 'Heavy Flush Cistern with Built-in Handle',
    productCode: 'FX-402',
    message: 'Requirement for 240 units of commercial residential flats under construction. Need GST invoice, warranty papers, and phased delivery.',
    source: 'dealer_enquiry_page',
    status: 'In Discussion',
    internalNotes: 'Quotation submitted with 18% GST breakdown. Architect approved sample. Final PO expected next week.',
    estimatedValue: 340000,
  },
  {
    id: 'ENQ-2026-005',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(), // 4 days ago
    fullName: 'Manoj Kumar',
    businessName: 'Balaji Plywood & Sanitary',
    phone: '+919415088231',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    businessType: 'Retailer / Shopkeeper',
    selectedCategories: ['Matrix Series', 'Matrix Flora Series'],
    productName: 'Matrix Swan Neck Basin Cock',
    productCode: 'FX-104',
    message: 'First trial order of 40 pieces delivered successfully. Need to place reorder for 120 pieces.',
    source: 'dealer_enquiry_page',
    status: 'Converted',
    internalNotes: 'Second order dispatched. First order fully paid via RTGS.',
    estimatedValue: 72000,
  },
];

interface DataContextType {
  // Products
  products: Product[];
  addProduct: (newProd: Omit<Product, 'id'>) => Product;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetProductsToDefault: () => void;

  // Brand Config
  brandConfig: typeof INITIAL_BRAND_CONFIG;
  updateBrandConfig: (updated: Partial<typeof INITIAL_BRAND_CONFIG>) => void;
  resetBrandConfigToDefault: () => void;

  // Enquiries / Leads CRM
  enquiries: DealerEnquiryRecord[];
  addEnquiry: (
    enquiry: Omit<DealerEnquiryRecord, 'id' | 'createdAt' | 'status'>
  ) => DealerEnquiryRecord;
  updateEnquiryStatus: (id: string, status: EnquiryStatus, notes?: string) => void;
  deleteEnquiry: (id: string) => void;
  clearAllEnquiries: () => void;
  exportEnquiriesCSV: () => void;

  // Admin Auth
  isAdminAuthenticated: boolean;
  adminPassword: string;
  adminLogin: (password: string) => boolean;
  adminLogout: () => void;
  changeAdminPassword: (newPassword: string) => boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'faucix_products_v2',
  BRAND_CONFIG: 'faucix_brand_config_v2',
  ENQUIRIES: 'faucix_enquiries_v2',
  AUTH: 'faucix_admin_auth_v1',
  PASSWORD: 'faucix_admin_password_v2',
};

export function DataProvider({ children }: { children: React.ReactNode }) {
  // 1. Products state
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load products from localStorage', e);
      }
    }
    return INITIAL_PRODUCTS;
  });

  // 2. Brand Config state
  const [brandConfig, setBrandConfig] = useState<typeof INITIAL_BRAND_CONFIG>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.BRAND_CONFIG);
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load brand config from localStorage', e);
      }
    }
    return INITIAL_BRAND_CONFIG;
  });

  // 3. Enquiries state
  const [enquiries, setEnquiries] = useState<DealerEnquiryRecord[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.ENQUIRIES);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (e) {
        console.error('Failed to load enquiries from localStorage', e);
      }
    }
    return SEED_ENQUIRIES;
  });

  // 4. Admin Auth state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem(STORAGE_KEYS.AUTH) === 'true';
      } catch {
        return false;
      }
    }
    return false;
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BRAND_CONFIG, JSON.stringify(brandConfig));
    } catch (e) {
      console.error(e);
    }
  }, [brandConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(enquiries));
    } catch (e) {
      console.error(e);
    }
  }, [enquiries]);

  // Product CRUD
  const addProduct = (newProd: Omit<Product, 'id'>): Product => {
    const id = `prod-${Date.now()}`;
    const productWithId: Product = { ...newProd, id };
    setProducts((prev) => [productWithId, ...prev]);
    return productWithId;
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id || p.code === id ? { ...p, ...updated } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id && p.code !== id));
  };

  const resetProductsToDefault = () => {
    setProducts(INITIAL_PRODUCTS);
    try {
      localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    } catch (e) {
      console.error(e);
    }
  };

  // Brand Config
  const updateBrandConfig = (updated: Partial<typeof INITIAL_BRAND_CONFIG>) => {
    setBrandConfig((prev) => ({
      ...prev,
      ...updated,
    }));
  };

  const resetBrandConfigToDefault = () => {
    setBrandConfig(INITIAL_BRAND_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEYS.BRAND_CONFIG);
    } catch (e) {
      console.error(e);
    }
  };

  // Enquiries CRM
  const addEnquiry = (
    enquiryData: Omit<DealerEnquiryRecord, 'id' | 'createdAt' | 'status'>
  ): DealerEnquiryRecord => {
    const newEnquiry: DealerEnquiryRecord = {
      ...enquiryData,
      id: `ENQ-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`,
      createdAt: new Date().toISOString(),
      status: 'New',
    };
    setEnquiries((prev) => [newEnquiry, ...prev]);
    return newEnquiry;
  };

  const updateEnquiryStatus = (id: string, status: EnquiryStatus, notes?: string) => {
    setEnquiries((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          return {
            ...e,
            status,
            internalNotes: notes !== undefined ? notes : e.internalNotes,
          };
        }
        return e;
      })
    );
  };

  const deleteEnquiry = (id: string) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  const clearAllEnquiries = () => {
    setEnquiries([]);
  };

  const exportEnquiriesCSV = () => {
    if (enquiries.length === 0) return;

    const headers = [
      'Enquiry ID',
      'Date & Time',
      'Contact Name',
      'Business / Shop Name',
      'Phone Number',
      'City',
      'State',
      'Business Type',
      'Selected Categories',
      'Product Name',
      'Product Code',
      'Status',
      'Estimated Value (INR)',
      'Internal Notes',
      'Message',
    ];

    const rows = enquiries.map((e) => [
      `"${e.id}"`,
      `"${new Date(e.createdAt).toLocaleString('en-IN')}"`,
      `"${(e.fullName || '').replace(/"/g, '""')}"`,
      `"${(e.businessName || '').replace(/"/g, '""')}"`,
      `"${e.phone || ''}"`,
      `"${(e.city || '').replace(/"/g, '""')}"`,
      `"${(e.state || '').replace(/"/g, '""')}"`,
      `"${e.businessType || ''}"`,
      `"${(e.selectedCategories || []).join(', ')}"`,
      `"${(e.productName || '').replace(/"/g, '""')}"`,
      `"${e.productCode || ''}"`,
      `"${e.status}"`,
      `"${e.estimatedValue || 0}"`,
      `"${(e.internalNotes || '').replace(/"/g, '""')}"`,
      `"${(e.message || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `faucix_dealer_enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 5. Admin Password state
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.PASSWORD);
        if (saved && saved.trim()) return saved.trim();
      } catch (e) {
        console.error('Failed to load admin password from localStorage', e);
      }
    }
    return 'alok3693';
  });

  const changeAdminPassword = (newPassword: string): boolean => {
    if (!newPassword || newPassword.trim().length < 4) {
      return false;
    }
    const clean = newPassword.trim();
    setAdminPassword(clean);
    try {
      localStorage.setItem(STORAGE_KEYS.PASSWORD, clean);
    } catch (e) {
      console.error(e);
    }
    return true;
  };

  // Admin Auth
  const adminLogin = (password: string): boolean => {
    const input = password.trim();
    if (input === adminPassword) {
      setIsAdminAuthenticated(true);
      try {
        localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
      } catch (e) {
        console.error(e);
      }
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdminAuthenticated(false);
    try {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <DataContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProductsToDefault,
        brandConfig,
        updateBrandConfig,
        resetBrandConfigToDefault,
        enquiries,
        addEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        clearAllEnquiries,
        exportEnquiriesCSV,
        isAdminAuthenticated,
        adminPassword,
        adminLogin,
        adminLogout,
        changeAdminPassword,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
