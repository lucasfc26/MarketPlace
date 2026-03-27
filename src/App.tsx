import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesSchedulePage from './pages/Services/ServicesSchedulePage';
import ServicesMainPage from './pages/Services/ServicesMainPage';
import CheckoutPage from './pages/CheckoutPage';
import VendorDashboard from './pages/VendorDashboard';
import ExplorerPage from './pages/ExplorerPage';
import ShopMainPage from './pages/Shop/ShopMainPage';
import ShopStorePage from './pages/Shop/ShopStorePage';
import ShopProductPage from './pages/Shop/ShopProductPage';

type Page = 'home' | 'services' | 'shop' | 'shop-store' | 'shop-product' | 'checkout' | 'vendor' | 'explore' | 'services-schedule';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedServiceName, setSelectedServiceName] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<number | undefined>();

  const handleNavigate = (page: string, data?: { serviceName?: string; productId?: number }) => {
    if (data?.serviceName) {
      setSelectedServiceName(data.serviceName);
    }
    if (data?.productId !== undefined) {
      setSelectedProductId(data.productId);
    }
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getNavVariant = () => {
    if (currentPage === 'checkout') return 'checkout' as const;
    if (currentPage === 'vendor') return 'vendor' as const;
    return 'default' as const;
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesMainPage onNavigate={handleNavigate} />;
      case 'services-schedule':
        return <ServicesSchedulePage onNavigate={handleNavigate} serviceName={selectedServiceName} />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      case 'vendor':
        return <VendorDashboard onNavigate={handleNavigate} />;
      case 'explore':
        return <ExplorerPage onNavigate={handleNavigate} />;
      case 'shop':
        return <ShopMainPage onNavigate={handleNavigate} />;
      case 'shop-store':
        return <ShopStorePage onNavigate={handleNavigate} />;
      case 'shop-product':
        return <ShopProductPage onNavigate={handleNavigate} productId={selectedProductId} />;
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        variant={getNavVariant()}
      />
      <main className="flex-1">
        {renderPage()}
      </main>
      {currentPage !== 'vendor' && (
        <Footer onNavigate={handleNavigate} />
      )}
    </div>
  );
}
