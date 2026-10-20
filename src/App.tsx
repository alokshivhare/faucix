import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { QuickEnquiryModal } from './components/QuickEnquiryModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { WhyFaucixPage } from './pages/WhyFaucixPage';
import { CataloguePage } from './pages/CataloguePage';
import { DealerEnquiryPage } from './pages/DealerEnquiryPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';

function AppContent() {
  const { currentPath } = useRouter();

  // Route routing logic
  const renderPage = () => {
    // Normalise path (remove trailing slash except for root)
    const normalized = currentPath.length > 1 && currentPath.endsWith('/')
      ? currentPath.slice(0, -1)
      : currentPath;

    if (normalized === '/') {
      return <HomePage />;
    }
    if (normalized === '/about') {
      return <AboutPage />;
    }
    if (normalized === '/products') {
      return <ProductsPage />;
    }
    if (normalized.startsWith('/products/')) {
      const slug = normalized.replace('/products/', '');
      return <ProductDetailPage slug={slug} />;
    }
    if (normalized === '/collections') {
      return <CollectionsPage />;
    }
    if (normalized === '/why-faucix') {
      return <WhyFaucixPage />;
    }
    if (normalized === '/catalogue') {
      return <CataloguePage />;
    }
    if (normalized === '/dealer-enquiry') {
      return <DealerEnquiryPage />;
    }
    if (normalized === '/contact') {
      return <ContactPage />;
    }
    if (normalized === '/privacy-policy') {
      return <PrivacyPolicyPage />;
    }
    if (normalized === '/terms') {
      return <TermsPage />;
    }

    // Default to Home if unknown
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#263238] font-sans">
      <SiteHeader />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <SiteFooter />
      <FloatingWhatsAppButton />
      <QuickEnquiryModal />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
