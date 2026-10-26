import React, { useState, useMemo } from 'react';
import { useData, EnquiryStatus, DealerEnquiryRecord } from '../context/DataContext';
import { useRouter } from '../context/RouterContext';
import { Product, PRODUCT_CATEGORIES, COLLECTIONS } from '../data/bathwareData';
import {
  LayoutDashboard,
  Users,
  Package,
  Settings,
  BookOpen,
  LogOut,
  Phone,
  MessageCircle,
  Mail,
  Search,
  Filter,
  Plus,
  Trash2,
  Edit3,
  Download,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Building2,
  MapPin,
  Tag,
  AlertCircle,
  Eye,
  EyeOff,
  Lock,
  KeyRound,
  FileSpreadsheet,
  Layers,
  Save,
  Check,
  X,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export function AdminPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProductsToDefault,
    brandConfig,
    updateBrandConfig,
    resetBrandConfigToDefault,
    enquiries,
    updateEnquiryStatus,
    deleteEnquiry,
    clearAllEnquiries,
    exportEnquiriesCSV,
    isAdminAuthenticated,
    adminPassword,
    adminLogin,
    adminLogout,
    changeAdminPassword,
  } = useData();

  const { navigate } = useRouter();

  // Active Tab: 'dashboard' | 'leads' | 'products' | 'settings' | 'guide'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'leads' | 'products' | 'settings' | 'guide'>('dashboard');

  // Login Form State
  const [passwordInput, setPasswordInput] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Password Change Form State
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showMaskedActive, setShowMaskedActive] = useState(false);
  const [passwordChangeMsg, setPasswordChangeMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Leads Filter / Search
  const [leadSearch, setLeadSearch] = useState('');
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('all');
  const [leadTypeFilter, setLeadTypeFilter] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<DealerEnquiryRecord | null>(null);
  const [leadNotesInput, setLeadNotesInput] = useState('');
  const [notesSavedFeedback, setNotesSavedFeedback] = useState(false);

  // Product Filter / Search & Modal
  const [productSearch, setProductSearch] = useState('');
  const [productCollectionFilter, setProductCollectionFilter] = useState('all');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    code: '',
    category: 'Bib Cocks & Faucets',
    categorySlug: 'bib-cocks',
    collection: 'Royal Series',
    collectionSlug: 'royal',
    mrp: 500,
    innerPackaging: '1 Pc Box',
    masterPackaging: '40 Pcs Master Carton',
    description: '',
    keyFeatures: ['Heavy Duty Brass Spindle', '100% Virgin Polymer', 'Tested at 10 Bar Pressure'],
    image: '',
    isFeatured: false,
  });

  // Settings Form State
  const [settingsForm, setSettingsForm] = useState({
    salesPhone: brandConfig.salesPhone,
    salesPhoneTel: brandConfig.salesPhoneTel,
    supportPhone: brandConfig.supportPhone,
    supportPhoneTel: brandConfig.supportPhoneTel,
    email: brandConfig.email,
    whatsappGreeting: brandConfig.whatsappGreeting || '',
  });
  const [settingsSavedFeedback, setSettingsSavedFeedback] = useState(false);

  // Handle Login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) {
      setLoginError('Please enter administrator password.');
      return;
    }
    const success = adminLogin(passwordInput);
    if (success) {
      setLoginSuccess(true);
      setLoginError('');
      setPasswordInput('');
    } else {
      setLoginError('Incorrect password. Access denied.');
    }
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPasswordInput.trim()) {
      setPasswordChangeMsg({ type: 'error', text: 'Please enter your current administrator password.' });
      return;
    }
    if (currentPasswordInput.trim() !== adminPassword) {
      setPasswordChangeMsg({ type: 'error', text: 'Current password verification failed. Please try again.' });
      return;
    }
    if (!newPasswordInput.trim()) {
      setPasswordChangeMsg({ type: 'error', text: 'New password cannot be empty.' });
      return;
    }
    if (newPasswordInput.trim().length < 6) {
      setPasswordChangeMsg({ type: 'error', text: 'New password must be at least 6 characters long.' });
      return;
    }
    if (newPasswordInput.trim() !== confirmPasswordInput.trim()) {
      setPasswordChangeMsg({ type: 'error', text: 'Passwords do not match. Please re-enter.' });
      return;
    }
    const success = changeAdminPassword(newPasswordInput.trim());
    if (success) {
      setPasswordChangeMsg({
        type: 'success',
        text: 'Administrator password has been securely updated.',
      });
      setCurrentPasswordInput('');
      setNewPasswordInput('');
      setConfirmPasswordInput('');
      setTimeout(() => setPasswordChangeMsg(null), 5000);
    } else {
      setPasswordChangeMsg({ type: 'error', text: 'Failed to update password.' });
    }
  };

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return enquiries.filter((lead) => {
      const matchesSearch =
        lead.fullName.toLowerCase().includes(leadSearch.toLowerCase()) ||
        lead.businessName.toLowerCase().includes(leadSearch.toLowerCase()) ||
        lead.city.toLowerCase().includes(leadSearch.toLowerCase()) ||
        lead.state.toLowerCase().includes(leadSearch.toLowerCase()) ||
        lead.phone.includes(leadSearch) ||
        lead.id.toLowerCase().includes(leadSearch.toLowerCase());

      const matchesStatus =
        leadStatusFilter === 'all' ? true : lead.status === leadStatusFilter;

      const matchesType =
        leadTypeFilter === 'all' ? true : lead.businessType === leadTypeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [enquiries, leadSearch, leadStatusFilter, leadTypeFilter]);

  // Lead metrics
  const newLeadsCount = enquiries.filter((l) => l.status === 'New').length;
  const inDiscussionCount = enquiries.filter((l) => l.status === 'In Discussion').length;
  const totalPipelineValue = enquiries.reduce((acc, l) => acc + (l.estimatedValue || 0), 0);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.code.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.description.toLowerCase().includes(productSearch.toLowerCase());

      const matchesCollection =
        productCollectionFilter === 'all'
          ? true
          : p.collectionSlug === productCollectionFilter;

      const matchesCategory =
        productCategoryFilter === 'all'
          ? true
          : p.categorySlug === productCategoryFilter;

      return matchesSearch && matchesCollection && matchesCategory;
    });
  }, [products, productSearch, productCollectionFilter, productCategoryFilter]);

  // Handle open lead modal
  const handleOpenLead = (lead: DealerEnquiryRecord) => {
    setSelectedLead(lead);
    setLeadNotesInput(lead.internalNotes || '');
    setNotesSavedFeedback(false);
  };

  const handleSaveLeadNotes = () => {
    if (!selectedLead) return;
    updateEnquiryStatus(selectedLead.id, selectedLead.status, leadNotesInput);
    setSelectedLead((prev) => (prev ? { ...prev, internalNotes: leadNotesInput } : null));
    setNotesSavedFeedback(true);
    setTimeout(() => setNotesSavedFeedback(false), 2500);
  };

  const handleLeadStatusChange = (newStatus: EnquiryStatus) => {
    if (!selectedLead) return;
    updateEnquiryStatus(selectedLead.id, newStatus, selectedLead.internalNotes);
    setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
  };

  // Product modal handlers
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      code: `FX-${Math.floor(100 + Math.random() * 900)}`,
      category: 'Bib Cocks & Faucets',
      categorySlug: 'bib-cocks',
      collection: 'Royal Series',
      collectionSlug: 'royal',
      mrp: 650,
      innerPackaging: '1 Pc Box',
      masterPackaging: '40 Pcs Master Carton',
      description: 'Engineered high-flow bathware fitting crafted with virgin polymer.',
      keyFeatures: ['Tested at 10 Bar', 'Smooth Ceramic Cartridge', 'Anti-Corrosion Finish'],
      image: '',
      isFeatured: false,
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({ ...prod });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.code) {
      alert('Please provide Product Name and Code.');
      return;
    }

    const slug = (productForm.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...productForm,
        slug: productForm.slug || slug,
      });
    } else {
      addProduct({
        slug,
        code: productForm.code || `FX-${Math.floor(100 + Math.random() * 900)}`,
        name: productForm.name || 'New Product',
        category: productForm.category || 'Bib Cocks & Faucets',
        categorySlug: productForm.categorySlug || 'bib-cocks',
        collection: productForm.collection || 'Royal Series',
        collectionSlug: productForm.collectionSlug || 'royal',
        mrp: Number(productForm.mrp) || 0,
        innerPackaging: productForm.innerPackaging || '1 Pc Box',
        masterPackaging: productForm.masterPackaging || '40 Pcs Master Carton',
        description: productForm.description || '',
        keyFeatures: productForm.keyFeatures || [],
        isFeatured: Boolean(productForm.isFeatured),
        image: productForm.image || '',
      });
    }

    setIsProductModalOpen(false);
    setEditingProduct(null);
  };

  // Handle Save Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateBrandConfig({
      salesPhone: settingsForm.salesPhone,
      salesPhoneTel: settingsForm.salesPhoneTel,
      supportPhone: settingsForm.supportPhone,
      supportPhoneTel: settingsForm.supportPhoneTel,
      email: settingsForm.email,
      whatsappGreeting: settingsForm.whatsappGreeting,
    });
    setSettingsSavedFeedback(true);
    setTimeout(() => setSettingsSavedFeedback(false), 3000);
  };

  // =========================================================================
  // VIEW: LOGIN SCREEN (when not authenticated)
  // =========================================================================
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F4F7F8] flex items-center justify-center p-4">
        <SEOHead
          title="FAUCIX Admin Portal | Restricted Access"
          description="Private administrative portal for FAUCIX Bathware"
          canonicalPath="/admin"
          isPublic={false}
        />
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-[#E5EAEE] overflow-hidden">
          {/* Header */}
          <div className="bg-[#102A43] p-8 text-center text-white relative">
            <div className="w-14 h-14 bg-[#00CFC1]/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#00CFC1]/40">
              <ShieldCheck className="w-8 h-8 text-[#00CFC1]" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              FAUCIX <span className="text-[#00CFC1]">Admin Portal</span>
            </h1>
            <p className="text-xs text-[#DDF8F6]/80 mt-1">
              B2B Lead Management & Catalogue Control Center
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="p-8 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#102A43] mb-2">
                Administrator Password
              </label>
              <div className="relative">
                <input
                  type={showLoginPassword ? "text" : "password"}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-4 pr-11 py-3 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-sm text-[#102A43] placeholder-[#667085] focus:outline-none focus:ring-2 focus:ring-[#00CFC1] focus:bg-white transition-all font-mono"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3.5 top-3.5 text-[#667085] hover:text-[#102A43] transition-colors cursor-pointer"
                  title={showLoginPassword ? "Hide password" : "Show password"}
                >
                  {showLoginPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {loginError && (
                <div className="flex items-center gap-1.5 text-xs text-red-600 mt-2 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#00CFC1] hover:bg-[#00b5a8] text-[#102A43] font-bold text-sm rounded-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Sign In to Admin Dashboard
            </button>

            {/* Security Notice */}
            <div className="flex items-center justify-center gap-2 text-xs text-[#667085] pt-1">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Encrypted session & protected access</span>
            </div>

            <div className="text-center pt-2 border-t border-[#E5EAEE]">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-xs text-[#667085] hover:text-[#102A43] font-medium transition-colors"
              >
                ← Return to Public Website
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW: AUTHENTICATED ADMIN DASHBOARD
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#F4F7F8] flex flex-col xl:flex-row">
      <SEOHead
        title="FAUCIX Admin Portal | Management Dashboard"
        description="Private administrative portal for FAUCIX Bathware"
        canonicalPath="/admin"
        isPublic={false}
      />
      {/* ------------------------------------------------------------- */}
      {/* SIDEBAR NAVIGATION                                            */}
      {/* ------------------------------------------------------------- */}
      <aside className="w-full xl:w-72 bg-[#102A43] text-white flex flex-col shrink-0 shadow-lg">
        {/* Brand Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00CFC1] rounded-xl flex items-center justify-center text-[#102A43] font-black text-xl shadow-md">
              F
            </div>
            <div>
              <div className="font-black tracking-wider text-base text-white">
                FAUCIX
              </div>
              <div className="text-[10px] text-[#00CFC1] font-bold uppercase tracking-wider">
                Admin Control Center
              </div>
            </div>
          </div>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#00CFC1]/20 text-[#00CFC1] border border-[#00CFC1]/40">
            v2.4
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5 flex-grow">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-[#00CFC1] text-[#102A43] shadow-md font-bold'
                : 'text-white/80 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard & Metrics</span>
            </div>
            {newLeadsCount > 0 && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                activeTab === 'dashboard' ? 'bg-[#102A43] text-white' : 'bg-[#00CFC1] text-[#102A43]'
              }`}>
                {newLeadsCount} new
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'leads'
                ? 'bg-[#00CFC1] text-[#102A43] shadow-md font-bold'
                : 'text-white/80 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4" />
              <span>Dealer & Trade CRM</span>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              activeTab === 'leads' ? 'bg-[#102A43] text-white' : 'bg-white/10 text-white'
            }`}>
              {enquiries.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'products'
                ? 'bg-[#00CFC1] text-[#102A43] shadow-md font-bold'
                : 'text-white/80 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-4 h-4" />
              <span>Product Catalogue</span>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              activeTab === 'products' ? 'bg-[#102A43] text-white' : 'bg-white/10 text-white'
            }`}>
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[#00CFC1] text-[#102A43] shadow-md font-bold'
                : 'text-white/80 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Brand & Contact Settings</span>
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-[#00CFC1] text-[#102A43] shadow-md font-bold'
                : 'text-white/80 hover:bg-white/5 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>User Guide / How To Use</span>
          </button>
        </nav>

        {/* Footer Sidebar Actions */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#00CFC1]" />
            View Live Website
          </button>
          <button
            onClick={adminLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ------------------------------------------------------------- */}
      {/* MAIN CONTENT AREA                                             */}
      {/* ------------------------------------------------------------- */}
      <main className="flex-1 p-6 xl:p-10 max-w-7xl mx-auto w-full">
        {/* Top Header Bar */}
        <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#00CFC1]">
              Management Console
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-[#102A43]">
              {activeTab === 'dashboard' && 'Executive Dashboard'}
              {activeTab === 'leads' && 'Dealer & Trade Enquiry CRM'}
              {activeTab === 'products' && 'Product Catalogue Manager'}
              {activeTab === 'settings' && 'Contact Channels & Brand Configuration'}
              {activeTab === 'guide' && 'Admin User Guide & Standard Operating Procedures'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={exportEnquiriesCSV}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-[#F4F7F8] border border-[#E5EAEE] text-[#102A43] text-xs font-bold rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#00CFC1]" />
              Export Leads CSV
            </button>
            <button
              onClick={handleOpenAddProduct}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#00CFC1] hover:bg-[#00b5a8] text-[#102A43] text-xs font-black rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Product
            </button>
          </div>
        </header>

        {/* ----------------------------------------------------------- */}
        {/* TAB 1: DASHBOARD                                            */}
        {/* ----------------------------------------------------------- */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* KPI Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-[#E5EAEE] shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#667085] uppercase tracking-wider">
                    Total Enquiries
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#DDF8F6] text-[#00CFC1] flex items-center justify-center font-bold">
                    <Users className="w-4 h-4 text-[#102A43]" />
                  </div>
                </div>
                <div className="text-3xl font-black text-[#102A43]">
                  {enquiries.length}
                </div>
                <div className="text-xs text-[#00CFC1] font-semibold mt-2 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>{newLeadsCount} awaiting first response</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E5EAEE] shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#667085] uppercase tracking-wider">
                    Active Catalogue
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#DDF8F6] text-[#00CFC1] flex items-center justify-center font-bold">
                    <Package className="w-4 h-4 text-[#102A43]" />
                  </div>
                </div>
                <div className="text-3xl font-black text-[#102A43]">
                  {products.length}
                </div>
                <div className="text-xs text-[#667085] font-semibold mt-2">
                  Across {COLLECTIONS.length} collections & {PRODUCT_CATEGORIES.length} categories
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E5EAEE] shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#667085] uppercase tracking-wider">
                    In Discussion
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <Clock className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-black text-[#102A43]">
                  {inDiscussionCount}
                </div>
                <div className="text-xs text-amber-600 font-semibold mt-2">
                  High-priority dealer pipeline
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E5EAEE] shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#667085] uppercase tracking-wider">
                    Est. Pipeline Value
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    ₹
                  </div>
                </div>
                <div className="text-3xl font-black text-[#102A43]">
                  ₹{(totalPipelineValue / 100000).toFixed(2)}L
                </div>
                <div className="text-xs text-emerald-600 font-semibold mt-2">
                  Estimated trade enquiry value
                </div>
              </div>
            </div>

            {/* Quick Actions & Recent Leads */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Leads Feed */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E5EAEE] shadow-sm p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E5EAEE]">
                  <div>
                    <h2 className="text-lg font-black text-[#102A43]">
                      Recent Incoming Enquiries
                    </h2>
                    <p className="text-xs text-[#667085]">
                      Latest trade enquiries from dealers, wholesalers and project buyers
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('leads')}
                    className="text-xs font-bold text-[#00CFC1] hover:text-[#00b5a8] flex items-center gap-1 cursor-pointer"
                  >
                    View All CRM Leads <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="divide-y divide-[#E5EAEE]">
                  {enquiries.slice(0, 5).map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => {
                        setActiveTab('leads');
                        handleOpenLead(lead);
                      }}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F4F7F8] p-3 rounded-xl transition-colors cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-[#102A43]">
                            {lead.fullName}
                          </span>
                          <span className="text-xs text-[#667085]">
                            • {lead.businessName}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085]">
                          <span className="inline-flex items-center gap-1 text-[#102A43] font-medium">
                            <MapPin className="w-3 h-3 text-[#00CFC1]" />
                            {lead.city}, {lead.state}
                          </span>
                          <span>•</span>
                          <span className="px-2 py-0.5 bg-[#F4F7F8] text-[#102A43] font-semibold rounded text-[11px] border border-[#E5EAEE]">
                            {lead.businessType}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            lead.status === 'New'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : lead.status === 'In Discussion'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : lead.status === 'Converted'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {lead.status}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#667085]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Admin Actions & Hotline Card */}
              <div className="space-y-6">
                <div className="bg-[#102A43] text-white p-6 rounded-2xl shadow-sm border border-white/10">
                  <div className="w-10 h-10 bg-[#00CFC1]/20 rounded-xl flex items-center justify-center text-[#00CFC1] mb-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="font-black text-base text-white mb-1">
                    Direct Sales & Trade Hotline
                  </h3>
                  <p className="text-xs text-[#DDF8F6]/80 mb-4">
                    All dialer and WhatsApp clicks from the public site route to your configured numbers.
                  </p>

                  <div className="bg-white/10 rounded-xl p-3.5 space-y-2 mb-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[#DDF8F6]/60">Sales Desk:</span>
                      <a href={`tel:${brandConfig.salesPhoneTel}`} className="font-bold text-[#00CFC1] hover:underline">
                        {brandConfig.salesPhone}
                      </a>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#DDF8F6]/60">Legal / Support:</span>
                      <a href={`tel:${brandConfig.supportPhoneTel}`} className="font-bold text-white hover:underline">
                        {brandConfig.supportPhone}
                      </a>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#DDF8F6]/60">Email:</span>
                      <span className="font-mono text-white">{brandConfig.email}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('settings')}
                    className="w-full py-2.5 bg-[#00CFC1] hover:bg-[#00b5a8] text-[#102A43] text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    Edit Contact Numbers
                  </button>
                </div>

                {/* Operations Checklist */}
                <div className="bg-white p-6 rounded-2xl border border-[#E5EAEE] shadow-sm">
                  <h3 className="font-bold text-sm text-[#102A43] mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00CFC1]" />
                    Quick Admin Tasks
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    <button
                      onClick={() => setActiveTab('leads')}
                      className="w-full p-2.5 bg-[#F4F7F8] hover:bg-[#DDF8F6] rounded-xl text-left font-semibold text-[#102A43] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>Review & reply to new leads</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#00CFC1]" />
                    </button>
                    <button
                      onClick={handleOpenAddProduct}
                      className="w-full p-2.5 bg-[#F4F7F8] hover:bg-[#DDF8F6] rounded-xl text-left font-semibold text-[#102A43] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>Add new product / SKU</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#00CFC1]" />
                    </button>
                    <button
                      onClick={exportEnquiriesCSV}
                      className="w-full p-2.5 bg-[#F4F7F8] hover:bg-[#DDF8F6] rounded-xl text-left font-semibold text-[#102A43] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>Download lead records (CSV)</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#00CFC1]" />
                    </button>
                    <button
                      onClick={() => setActiveTab('guide')}
                      className="w-full p-2.5 bg-[#F4F7F8] hover:bg-[#DDF8F6] rounded-xl text-left font-semibold text-[#102A43] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>Read Administrator Guide</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#00CFC1]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* TAB 2: LEADS & ENQUIRY CRM                                  */}
        {/* ----------------------------------------------------------- */}
        {activeTab === 'leads' && (
          <div className="space-y-6">
            {/* Search and Filters Bar */}
            <div className="bg-white p-5 rounded-2xl border border-[#E5EAEE] shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search name, phone, shop name, city..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-xl text-xs text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1] focus:bg-white transition-all"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#667085]" />
                  <span className="text-xs font-semibold text-[#667085]">Status:</span>
                  <select
                    value={leadStatusFilter}
                    onChange={(e) => setLeadStatusFilter(e.target.value)}
                    className="px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-xs font-semibold text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                  >
                    <option value="all">All Statuses ({enquiries.length})</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Quotation Sent">Quotation Sent</option>
                    <option value="In Discussion">In Discussion</option>
                    <option value="Converted">Converted</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#667085]">Type:</span>
                  <select
                    value={leadTypeFilter}
                    onChange={(e) => setLeadTypeFilter(e.target.value)}
                    className="px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-xs font-semibold text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                  >
                    <option value="all">All Buyer Types</option>
                    <option value="Distributor">Distributor</option>
                    <option value="Wholesaler">Wholesaler</option>
                    <option value="Retailer / Shopkeeper">Retailer / Shopkeeper</option>
                    <option value="Project Buyer">Project Buyer</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <button
                  onClick={exportEnquiriesCSV}
                  className="px-3.5 py-2 bg-[#F4F7F8] hover:bg-[#DDF8F6] text-[#102A43] border border-[#E5EAEE] rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ml-auto"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-[#00CFC1]" />
                  Export CSV
                </button>
              </div>
            </div>

            {/* Leads Table */}
            <div className="bg-white rounded-2xl border border-[#E5EAEE] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#102A43] text-white text-[11px] uppercase tracking-wider font-bold">
                      <th className="py-3.5 px-4">Lead ID & Date</th>
                      <th className="py-3.5 px-4">Dealer / Business</th>
                      <th className="py-3.5 px-4">Phone / City</th>
                      <th className="py-3.5 px-4">Type</th>
                      <th className="py-3.5 px-4">Interest / Product</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAEE] text-xs">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-[#667085]">
                          <Users className="w-8 h-8 text-[#667085]/40 mx-auto mb-2" />
                          No trade leads match your active search or filters.
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          className="hover:bg-[#F4F7F8] transition-colors cursor-pointer group"
                          onClick={() => handleOpenLead(lead)}
                        >
                          <td className="py-3.5 px-4">
                            <span className="font-mono font-bold text-[#102A43] block">
                              {lead.id}
                            </span>
                            <span className="text-[10px] text-[#667085]">
                              {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="font-bold text-[#102A43] block">
                              {lead.fullName}
                            </span>
                            <span className="text-[#667085] text-[11px]">
                              {lead.businessName}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="font-mono text-[#102A43] font-semibold block">
                              {lead.phone}
                            </span>
                            <span className="text-[11px] text-[#667085]">
                              {lead.city}, {lead.state}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded text-[11px] font-semibold text-[#102A43]">
                              {lead.businessType}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 max-w-xs">
                            {lead.productName ? (
                              <span className="font-semibold text-[#102A43] block truncate">
                                {lead.productName} ({lead.productCode})
                              </span>
                            ) : (
                              <span className="text-[#667085] truncate block">
                                {(lead.selectedCategories || []).slice(0, 2).join(', ') || 'General Dealership'}
                              </span>
                            )}
                          </td>

                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                lead.status === 'New'
                                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                  : lead.status === 'Contacted'
                                  ? 'bg-purple-50 text-purple-700 border border-purple-200'
                                  : lead.status === 'Quotation Sent'
                                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                                  : lead.status === 'In Discussion'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : lead.status === 'Converted'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {lead.status}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                              <a
                                href={`tel:${lead.phone.startsWith('+') ? lead.phone : '+' + lead.phone}`}
                                title="Click to Call"
                                className="w-8 h-8 rounded-lg bg-[#DDF8F6] hover:bg-[#00CFC1] text-[#102A43] flex items-center justify-center transition-colors"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </a>
                              <a
                                href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                                  `Hello ${lead.fullName}, thank you for reaching out to FAUCIX Bathware regarding your enquiry (${lead.id}). How may we assist with your requirements?`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Chat on WhatsApp"
                                className="w-8 h-8 rounded-lg bg-emerald-50 hover:bg-emerald-500 hover:text-white text-emerald-700 flex items-center justify-center transition-colors"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                              <button
                                onClick={() => handleOpenLead(lead)}
                                title="View Lead Details"
                                className="w-8 h-8 rounded-lg bg-white hover:bg-[#F4F7F8] border border-[#E5EAEE] text-[#102A43] flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Lead Details Drawer / Modal */}
            {selectedLead && (
              <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl border border-[#E5EAEE] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  {/* Modal Header */}
                  <div className="p-6 bg-[#102A43] text-white flex items-center justify-between rounded-t-2xl">
                    <div>
                      <div className="text-[10px] text-[#00CFC1] font-bold uppercase tracking-wider">
                        Trade Lead Record: {selectedLead.id}
                      </div>
                      <h3 className="text-xl font-black text-white">
                        {selectedLead.fullName}
                      </h3>
                      <p className="text-xs text-[#DDF8F6]/80">
                        {selectedLead.businessName} • {selectedLead.city}, {selectedLead.state}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedLead(null)}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 space-y-6 text-xs text-[#102A43]">
                    {/* Quick Action Contact Strip */}
                    <div className="bg-[#DDF8F6]/50 border border-[#00CFC1]/30 p-4 rounded-xl flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] text-[#667085] block uppercase font-bold">
                          Direct Contact Channel:
                        </span>
                        <span className="text-sm font-black text-[#102A43]">
                          {selectedLead.phone}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${selectedLead.phone.startsWith('+') ? selectedLead.phone : '+' + selectedLead.phone}`}
                          className="px-4 py-2 bg-white hover:bg-[#00CFC1] text-[#102A43] font-bold rounded-lg border border-[#00CFC1] transition-colors flex items-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Call Now
                        </a>
                        <a
                          href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${selectedLead.fullName}, thank you for contacting FAUCIX Bathware for ${selectedLead.businessName}. We have prepared the dealer catalogue and wholesale quotation.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-[#00CFC1] hover:bg-[#00b5a8] text-[#102A43] font-black rounded-lg transition-colors flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp Quote
                        </a>
                      </div>
                    </div>

                    {/* Status Changer */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#667085] mb-2">
                        Lead Pipeline Status
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {(['New', 'Contacted', 'Quotation Sent', 'In Discussion', 'Converted', 'Archived'] as EnquiryStatus[]).map(
                          (status) => (
                            <button
                              key={status}
                              type="button"
                              onClick={() => handleLeadStatusChange(status)}
                              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                                selectedLead.status === status
                                  ? 'bg-[#102A43] text-white border-[#102A43] shadow-xs'
                                  : 'bg-white hover:bg-[#F4F7F8] text-[#667085] border-[#E5EAEE]'
                              }`}
                            >
                              {status}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    {/* Enquiry Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F4F7F8] p-4 rounded-xl border border-[#E5EAEE]">
                      <div>
                        <span className="text-[#667085] block text-[10px] uppercase font-bold">
                          Buyer Business Type
                        </span>
                        <span className="font-bold text-[#102A43]">
                          {selectedLead.businessType}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#667085] block text-[10px] uppercase font-bold">
                          Submission Date
                        </span>
                        <span className="font-semibold text-[#102A43]">
                          {new Date(selectedLead.createdAt).toLocaleString('en-IN')}
                        </span>
                      </div>
                      {selectedLead.productName && (
                        <div className="sm:col-span-2">
                          <span className="text-[#667085] block text-[10px] uppercase font-bold">
                            Enquired Product
                          </span>
                          <span className="font-bold text-[#00CFC1] text-sm">
                            {selectedLead.productName} ({selectedLead.productCode})
                          </span>
                        </div>
                      )}
                      {selectedLead.selectedCategories && selectedLead.selectedCategories.length > 0 && (
                        <div className="sm:col-span-2">
                          <span className="text-[#667085] block text-[10px] uppercase font-bold mb-1">
                            Categories of Interest
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedLead.selectedCategories.map((c) => (
                              <span
                                key={c}
                                className="px-2 py-0.5 bg-white border border-[#E5EAEE] rounded text-[11px] font-semibold text-[#102A43]"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {selectedLead.message && (
                        <div className="sm:col-span-2">
                          <span className="text-[#667085] block text-[10px] uppercase font-bold">
                            Dealer Message / Requirement
                          </span>
                          <p className="mt-1 bg-white p-3 rounded-lg border border-[#E5EAEE] text-xs text-[#263238] whitespace-pre-wrap">
                            {selectedLead.message}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Internal Sales Notes */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                          Internal Sales Notes & Follow-up Log
                        </label>
                        {notesSavedFeedback && (
                          <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Notes Saved!
                          </span>
                        )}
                      </div>
                      <textarea
                        rows={3}
                        value={leadNotesInput}
                        onChange={(e) => setLeadNotesInput(e.target.value)}
                        placeholder="Log call updates, negotiated carton rates, samples requested, follow-up dates..."
                        className="w-full p-3 bg-white border border-[#E5EAEE] rounded-xl text-xs text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                      />
                      <div className="mt-2 flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm('Are you sure you want to delete this lead?')) {
                              deleteEnquiry(selectedLead.id);
                              setSelectedLead(null);
                            }
                          }}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete Lead Record
                        </button>

                        <button
                          type="button"
                          onClick={handleSaveLeadNotes}
                          className="px-4 py-2 bg-[#102A43] hover:bg-[#1a3b5c] text-white font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5 text-[#00CFC1]" />
                          Save Notes
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* TAB 3: PRODUCT CATALOGUE MANAGER                            */}
        {/* ----------------------------------------------------------- */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Search, Filter & Actions */}
            <div className="bg-white p-5 rounded-2xl border border-[#E5EAEE] shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search model code (e.g. FX-101), product name..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-xl text-xs text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1] focus:bg-white transition-all"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <select
                  value={productCollectionFilter}
                  onChange={(e) => setProductCollectionFilter(e.target.value)}
                  className="px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-xs font-semibold text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                >
                  <option value="all">All Series ({products.length})</option>
                  {COLLECTIONS.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-xs font-semibold text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                >
                  <option value="all">All Categories</option>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                <button
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2 bg-[#00CFC1] hover:bg-[#00b5a8] text-[#102A43] rounded-lg text-xs font-black transition-colors flex items-center gap-1.5 cursor-pointer ml-auto"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Product
                </button>
              </div>
            </div>

            {/* Products Grid / Table */}
            <div className="bg-white rounded-2xl border border-[#E5EAEE] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#102A43] text-white text-[11px] uppercase tracking-wider font-bold">
                      <th className="py-3.5 px-4">Code</th>
                      <th className="py-3.5 px-4">Product Name</th>
                      <th className="py-3.5 px-4">Series & Category</th>
                      <th className="py-3.5 px-4">MRP (₹)</th>
                      <th className="py-3.5 px-4">Packaging Specification</th>
                      <th className="py-3.5 px-4 text-center">Featured</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAEE] text-xs">
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-[#667085]">
                          <Package className="w-8 h-8 text-[#667085]/40 mx-auto mb-2" />
                          No products found matching your search.
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[#F4F7F8] transition-colors">
                          <td className="py-3.5 px-4 font-mono font-bold text-[#102A43]">
                            {p.code}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-bold text-[#102A43] block">
                              {p.name}
                            </span>
                            <span className="text-[11px] text-[#667085] truncate block max-w-xs">
                              {p.description}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-semibold text-[#102A43] block">
                              {p.collection}
                            </span>
                            <span className="text-[11px] text-[#667085]">
                              {p.category}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-black text-[#102A43]">
                            ₹{p.mrp.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3.5 px-4 text-[11px] text-[#667085]">
                            <div><strong className="text-[#102A43]">Inner:</strong> {p.innerPackaging || '1 Pc'}</div>
                            <div><strong className="text-[#102A43]">Master:</strong> {p.masterPackaging || 'Standard'}</div>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            {p.isFeatured ? (
                              <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-[#DDF8F6] text-[#00CFC1] border border-[#00CFC1]">
                                Yes
                              </span>
                            ) : (
                              <span className="text-gray-400 text-xs">—</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEditProduct(p)}
                                title="Edit Product"
                                className="w-8 h-8 rounded-lg bg-white hover:bg-[#DDF8F6] border border-[#E5EAEE] text-[#102A43] flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  if (window.confirm(`Delete product ${p.code} (${p.name})?`)) {
                                    deleteProduct(p.id);
                                  }
                                }}
                                title="Delete Product"
                                className="w-8 h-8 rounded-lg bg-white hover:bg-red-50 border border-[#E5EAEE] text-red-500 flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Bottom reset to factory default button */}
              <div className="p-4 bg-[#F4F7F8] border-t border-[#E5EAEE] flex items-center justify-between text-xs">
                <span className="text-[#667085]">
                  Showing {filteredProducts.length} of {products.length} registered products
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        'Reset all products back to original verified catalogue? Any custom added items will be replaced.'
                      )
                    ) {
                      resetProductsToDefault();
                    }
                  }}
                  className="text-xs font-semibold text-[#667085] hover:text-[#102A43] flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset to Factory Catalogue
                </button>
              </div>
            </div>

            {/* Product Add / Edit Modal */}
            {isProductModalOpen && (
              <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl border border-[#E5EAEE] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="p-6 bg-[#102A43] text-white flex items-center justify-between rounded-t-2xl">
                    <div>
                      <div className="text-[10px] text-[#00CFC1] font-bold uppercase tracking-wider">
                        Catalogue Management
                      </div>
                      <h3 className="text-xl font-black text-white">
                        {editingProduct ? `Edit ${editingProduct.code}` : 'Add New Bathware Product'}
                      </h3>
                    </div>
                    <button
                      onClick={() => setIsProductModalOpen(false)}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="p-6 space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-[#102A43] mb-1">
                          Product Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={productForm.name || ''}
                          onChange={(e) => setProductForm((p) => ({ ...p, name: e.target.value }))}
                          placeholder="e.g. Royal Dual Flow Cistern"
                          className="w-full px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-[#102A43] mb-1">
                          Model Code *
                        </label>
                        <input
                          type="text"
                          required
                          value={productForm.code || ''}
                          onChange={(e) => setProductForm((p) => ({ ...p, code: e.target.value.toUpperCase() }))}
                          placeholder="e.g. FX-401"
                          className="w-full px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-mono font-bold text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-[#102A43] mb-1">
                          Collection / Series *
                        </label>
                        <select
                          value={productForm.collectionSlug || 'royal'}
                          onChange={(e) => {
                            const col = COLLECTIONS.find((c) => c.slug === e.target.value);
                            setProductForm((p) => ({
                              ...p,
                              collectionSlug: e.target.value,
                              collection: col?.name || 'Royal Series',
                            }));
                          }}
                          className="w-full px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                        >
                          {COLLECTIONS.map((c) => (
                            <option key={c.slug} value={c.slug}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-[#102A43] mb-1">
                          Product Category *
                        </label>
                        <select
                          value={productForm.categorySlug || 'bib-cocks'}
                          onChange={(e) => {
                            const cat = PRODUCT_CATEGORIES.find((c) => c.slug === e.target.value);
                            setProductForm((p) => ({
                              ...p,
                              categorySlug: e.target.value,
                              category: cat?.name || 'Bib Cocks & Faucets',
                            }));
                          }}
                          className="w-full px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                        >
                          {PRODUCT_CATEGORIES.map((cat) => (
                            <option key={cat.slug} value={cat.slug}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-[#102A43] mb-1">
                          MRP (₹) *
                        </label>
                        <input
                          type="number"
                          required
                          value={productForm.mrp || 0}
                          onChange={(e) => setProductForm((p) => ({ ...p, mrp: Number(e.target.value) }))}
                          className="w-full px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-bold text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-[#102A43] mb-1">
                          Inner Packaging
                        </label>
                        <input
                          type="text"
                          value={productForm.innerPackaging || ''}
                          onChange={(e) => setProductForm((p) => ({ ...p, innerPackaging: e.target.value }))}
                          placeholder="e.g. 1 Pc Box or 6 Pcs Box"
                          className="w-full px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-[#102A43] mb-1">
                          Master Carton Packaging
                        </label>
                        <input
                          type="text"
                          value={productForm.masterPackaging || ''}
                          onChange={(e) => setProductForm((p) => ({ ...p, masterPackaging: e.target.value }))}
                          placeholder="e.g. 40 Pcs Master Carton"
                          className="w-full px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                        />
                      </div>

                      <div className="flex items-center gap-2 pt-6">
                        <input
                          type="checkbox"
                          id="isFeatured"
                          checked={Boolean(productForm.isFeatured)}
                          onChange={(e) => setProductForm((p) => ({ ...p, isFeatured: e.target.checked }))}
                          className="w-4 h-4 text-[#00CFC1] rounded border-[#E5EAEE] focus:ring-[#00CFC1]"
                        />
                        <label htmlFor="isFeatured" className="font-bold text-[#102A43] cursor-pointer">
                          Highlight as Featured Product
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#102A43] mb-1">
                        Technical Description
                      </label>
                      <textarea
                        rows={2}
                        value={productForm.description || ''}
                        onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))}
                        placeholder="Detailed technical & installation description..."
                        className="w-full px-3 py-2 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1]"
                      />
                    </div>

                    <div className="pt-4 flex justify-end gap-3 border-t border-[#E5EAEE]">
                      <button
                        type="button"
                        onClick={() => setIsProductModalOpen(false)}
                        className="px-4 py-2 bg-white hover:bg-[#F4F7F8] border border-[#E5EAEE] text-[#102A43] font-bold rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#00CFC1] hover:bg-[#00b5a8] text-[#102A43] font-black rounded-lg transition-colors cursor-pointer"
                      >
                        Save Product to Catalogue
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* TAB 4: BRAND & CONTACT SETTINGS                             */}
        {/* ----------------------------------------------------------- */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-[#E5EAEE] shadow-sm">
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#E5EAEE]">
                <div>
                  <h2 className="text-xl font-black text-[#102A43]">
                    Official Trade Communication Channels
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Changes saved here immediately update dialers, WhatsApp click-to-chat links, and contact sections across the live website.
                  </p>
                </div>
                {settingsSavedFeedback && (
                  <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Settings Saved!
                  </span>
                )}
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-6 text-xs">
                <div className="space-y-4">
                  <h3 className="font-bold text-sm text-[#102A43] flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#00CFC1]" />
                    Verified Telephone Numbers
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#102A43] mb-1">
                        Sales WhatsApp & Calling Display
                      </label>
                      <input
                        type="text"
                        value={settingsForm.salesPhone}
                        onChange={(e) => setSettingsForm((s) => ({ ...s, salesPhone: e.target.value }))}
                        className="w-full px-3.5 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-bold text-[#102A43]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#102A43] mb-1">
                        Sales Dialer RFC Standard (tel:+91...)
                      </label>
                      <input
                        type="text"
                        value={settingsForm.salesPhoneTel}
                        onChange={(e) => setSettingsForm((s) => ({ ...s, salesPhoneTel: e.target.value }))}
                        className="w-full px-3.5 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-mono text-[#102A43]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#102A43] mb-1">
                        Legal & Support Display
                      </label>
                      <input
                        type="text"
                        value={settingsForm.supportPhone}
                        onChange={(e) => setSettingsForm((s) => ({ ...s, supportPhone: e.target.value }))}
                        className="w-full px-3.5 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-bold text-[#102A43]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#102A43] mb-1">
                        Legal Dialer RFC Standard (tel:+91...)
                      </label>
                      <input
                        type="text"
                        value={settingsForm.supportPhoneTel}
                        onChange={(e) => setSettingsForm((s) => ({ ...s, supportPhoneTel: e.target.value }))}
                        className="w-full px-3.5 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-mono text-[#102A43]"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#E5EAEE]">
                  <h3 className="font-bold text-sm text-[#102A43] flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#00CFC1]" />
                    General Inquiries Email
                  </h3>
                  <div>
                    <input
                      type="email"
                      value={settingsForm.email}
                      onChange={(e) => setSettingsForm((s) => ({ ...s, email: e.target.value }))}
                      className="w-full sm:w-80 px-3.5 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-mono text-[#102A43]"
                    />
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#E5EAEE]">
                  <h3 className="font-bold text-sm text-[#102A43] flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#00CFC1]" />
                    Default WhatsApp Trade Greeting
                  </h3>
                  <textarea
                    rows={2}
                    value={settingsForm.whatsappGreeting}
                    onChange={(e) => setSettingsForm((s) => ({ ...s, whatsappGreeting: e.target.value }))}
                    className="w-full p-3 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg text-[#102A43]"
                  />
                </div>

                <div className="pt-6 border-t border-[#E5EAEE] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Reset settings to brand defaults (+91 9630899231, info@faucix.com)?')) {
                        resetBrandConfigToDefault();
                        setSettingsForm({
                          salesPhone: brandConfig.salesPhone,
                          salesPhoneTel: brandConfig.salesPhoneTel,
                          supportPhone: brandConfig.supportPhone,
                          supportPhoneTel: brandConfig.supportPhoneTel,
                          email: brandConfig.email,
                          whatsappGreeting: brandConfig.whatsappGreeting || '',
                        });
                      }
                    }}
                    className="text-xs font-semibold text-[#667085] hover:text-[#102A43] flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset to Default Values
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#00CFC1] hover:bg-[#00b5a8] text-[#102A43] font-black rounded-lg transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save & Update Live Website
                  </button>
                </div>
              </form>
            </div>

            {/* Admin Password & Security Card */}
            <div className="bg-white p-8 rounded-2xl border border-[#E5EAEE] shadow-sm">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#E5EAEE]">
                <div className="w-12 h-12 bg-[#102A43]/10 rounded-xl flex items-center justify-center text-[#102A43]">
                  <KeyRound className="w-6 h-6 text-[#102A43]" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-[#102A43]">
                    Admin Security & Password
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Change the master password required to access this FAUCIX Admin Portal.
                  </p>
                </div>
              </div>

              <form onSubmit={handleUpdatePassword} className="space-y-6">
                <div className="bg-[#F4F7F8] p-4 rounded-xl border border-[#E5EAEE] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#102A43]">Security Status</p>
                    <p className="text-xs text-[#667085] mt-0.5">Admin access protected by active master key</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs bg-white px-3 py-1.5 rounded-lg border border-[#E5EAEE] text-[#102A43]">
                      {showMaskedActive ? adminPassword : '••••••••••••'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowMaskedActive(!showMaskedActive)}
                      className="p-1.5 text-[#667085] hover:text-[#102A43] transition-colors rounded hover:bg-white border border-transparent hover:border-[#E5EAEE] cursor-pointer"
                      title={showMaskedActive ? "Hide current password" : "Show current password"}
                    >
                      {showMaskedActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#102A43] mb-1.5 uppercase tracking-wider">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        value={currentPasswordInput}
                        onChange={(e) => setCurrentPasswordInput(e.target.value)}
                        placeholder="Current password"
                        className="w-full pl-3.5 pr-10 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-mono text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1] focus:bg-white transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-2.5 top-2.5 text-[#667085] hover:text-[#102A43] cursor-pointer"
                        title={showCurrentPassword ? "Hide password" : "Show password"}
                      >
                        {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#102A43] mb-1.5 uppercase tracking-wider">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? "text" : "password"}
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                        placeholder="Min. 6 characters"
                        className="w-full pl-3.5 pr-10 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-mono text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1] focus:bg-white transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-2.5 top-2.5 text-[#667085] hover:text-[#102A43] cursor-pointer"
                        title={showNewPassword ? "Hide password" : "Show password"}
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#102A43] mb-1.5 uppercase tracking-wider">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full pl-3.5 pr-10 py-2.5 bg-[#F4F7F8] border border-[#E5EAEE] rounded-lg font-mono text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#00CFC1] focus:bg-white transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-2.5 top-2.5 text-[#667085] hover:text-[#102A43] cursor-pointer"
                        title={showConfirmPassword ? "Hide password" : "Show password"}
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {passwordChangeMsg && (
                  <div
                    className={`flex items-center gap-2 p-3 rounded-lg text-xs font-medium ${
                      passwordChangeMsg.type === 'success'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {passwordChangeMsg.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    )}
                    <span>{passwordChangeMsg.text}</span>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#102A43] hover:bg-[#1b3d5e] text-white font-bold text-xs rounded-lg transition-colors shadow-xs flex items-center gap-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#00CFC1]" />
                    Update Admin Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* TAB 5: USER GUIDE / HOW TO USE                              */}
        {/* ----------------------------------------------------------- */}
        {activeTab === 'guide' && (
          <div className="max-w-4xl space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-[#E5EAEE] shadow-sm">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#E5EAEE]">
                <div className="w-12 h-12 bg-[#00CFC1]/20 rounded-xl flex items-center justify-center text-[#00CFC1]">
                  <BookOpen className="w-6 h-6 text-[#102A43]" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-[#102A43]">
                    FAUCIX Bathware Admin Guide
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Comprehensive manual for managing dealer enquiries, catalogues, pricing, and wholesale dispatches.
                  </p>
                </div>
              </div>

              <div className="space-y-8 text-xs text-[#263238] leading-relaxed">
                {/* Section 1 */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-black text-[#102A43]">
                    <span className="w-6 h-6 rounded-full bg-[#102A43] text-white flex items-center justify-center text-xs">
                      1
                    </span>
                    <span>Accessing the Admin Portal</span>
                  </div>
                  <div className="bg-[#F4F7F8] p-4 rounded-xl border border-[#E5EAEE] space-y-2">
                    <p>
                      • <strong>URL Navigation:</strong> Navigate to <code className="bg-white px-2 py-0.5 rounded font-mono font-bold text-[#102A43] border border-[#E5EAEE]">/admin</code> in your web browser.
                    </p>
                    <p>
                      • <strong>Footer Link:</strong> You can also click the discreet <strong>"Admin Portal"</strong> link located at the bottom of the public website footer.
                    </p>
                    <p>
                      • <strong>Confidential Access:</strong> Access to this management portal is strictly restricted to authorized administrators. Use your confidential administrator password. You can update your password securely anytime in the <em>Brand & System Settings</em> tab above.
                    </p>
                  </div>
                </div>

                {/* Section 2 */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-black text-[#102A43]">
                    <span className="w-6 h-6 rounded-full bg-[#102A43] text-white flex items-center justify-center text-xs">
                      2
                    </span>
                    <span>Managing Dealer Enquiries & CRM</span>
                  </div>
                  <div className="bg-[#F4F7F8] p-4 rounded-xl border border-[#E5EAEE] space-y-2">
                    <p>
                      • <strong>Automatic Ingestion:</strong> Whenever a dealer, wholesaler, or project buyer submits the Dealer Enquiry Form or Quick Product Enquiry modal on the live website, their details are instantly captured in this CRM.
                    </p>
                    <p>
                      • <strong>Instant Response Buttons:</strong>
                      In the CRM table or lead detail drawer, click <strong>"Call Now"</strong> to dial <code className="font-mono text-[#102A43]">+91...</code> directly, or <strong>"WhatsApp Quote"</strong> to open a pre-formatted chat with the dealer's name and enquiry ID.
                    </p>
                    <p>
                      • <strong>Pipeline Tracking:</strong> Update the lead status across <em>New → Contacted → Quotation Sent → In Discussion → Converted → Archived</em> to monitor deal progression.
                    </p>
                    <p>
                      • <strong>Sales Notes:</strong> Type internal notes (e.g. <em>"Offered 50 pcs sample pack with 18% trade margin"</em>) and click <em>"Save Notes"</em>.
                    </p>
                    <p>
                      • <strong>Exporting for Tally / Excel:</strong> Click <strong>"Export Leads CSV"</strong> at any time to download an Excel-ready spreadsheet of all trade leads.
                    </p>
                  </div>
                </div>

                {/* Section 3 */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-black text-[#102A43]">
                    <span className="w-6 h-6 rounded-full bg-[#102A43] text-white flex items-center justify-center text-xs">
                      3
                    </span>
                    <span>Product Catalogue Management</span>
                  </div>
                  <div className="bg-[#F4F7F8] p-4 rounded-xl border border-[#E5EAEE] space-y-2">
                    <p>
                      • <strong>Adding a New Product:</strong> Click the <strong>"+ Add Product"</strong> button. Fill in the Product Name, Model Code (e.g. FX-501), Collection (Royal, Matrix, Curvy, Florentine, etc.), Category, MRP (₹), Inner Box Packing, and Master Carton size.
                    </p>
                    <p>
                      • <strong>Instant Live Sync:</strong> Any product added or edited here automatically appears on the public website under <code>/products</code>, collection pages, and search filters.
                    </p>
                    <p>
                      • <strong>Modifying Prices & Specifications:</strong> Click the edit icon (<Edit3 className="w-3.5 h-3.5 inline text-[#102A43]" />) next to any product to update wholesale carton packings, MRPs, or features.
                    </p>
                    <p>
                      • <strong>Factory Reset:</strong> If you ever need to restore the official verified catalogue, click <em>"Reset to Factory Catalogue"</em> at the bottom of the products table.
                    </p>
                  </div>
                </div>

                {/* Section 4 */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-black text-[#102A43]">
                    <span className="w-6 h-6 rounded-full bg-[#102A43] text-white flex items-center justify-center text-xs">
                      4
                    </span>
                    <span>Updating Sales & Legal Contact Numbers</span>
                  </div>
                  <div className="bg-[#F4F7F8] p-4 rounded-xl border border-[#E5EAEE] space-y-2">
                    <p>
                      • In the <strong>"Brand & Contact Settings"</strong> tab, you can update the sales phone, support phone, or info email.
                    </p>
                    <p>
                      • <strong>Standard RFC Dialer Format:</strong> The dialer numbers are configured with the international <code className="font-mono text-[#102A43] font-bold">+91</code> prefix so that mobile phones dial <code className="font-mono text-[#102A43]">+919630899231</code> directly without dropping the country code.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
