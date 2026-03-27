import { Search, Bell, User, ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  variant?: 'default' | 'checkout' | 'vendor';
}

export default function Navbar({ currentPage, onNavigate, variant = 'default' }: NavbarProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (variant === 'checkout') {
    return (
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => onNavigate('home')} className="text-xl font-bold text-navy-900 tracking-tight">
              Marketplace
            </button>
            <div className="flex items-center gap-2 text-navy-900">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-xs font-semibold tracking-widest uppercase">Secure Checkout</span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  if (variant === 'vendor') return null;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <button onClick={() => onNavigate('home')} className="text-xl font-bold text-navy-900 tracking-tight shrink-0">
            Marketplace Vitrine Fortal
          </button>

          {/* Search Bar */}
          <div className={`hidden md:flex items-center flex-1 max-w-md transition-all duration-200 ${searchFocused ? 'max-w-lg' : ''}`}>
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products & services..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-navy-200 focus:border-navy-300 transition-all"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {['Explore', 'Services', 'Shop'].map((item) => {
              const page = item.toLowerCase();
              const isActive = currentPage === page;
              return (
                <button
                  key={item}
                  onClick={() => onNavigate(page)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-navy-900 border-b-2 border-navy-900'
                      : 'text-gray-500 hover:text-navy-900'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button className="md:hidden p-2 text-gray-500 hover:text-navy-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button className="hidden md:flex p-2 text-gray-500 hover:text-navy-900 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="hidden md:flex p-2 text-gray-500 hover:text-navy-900" onClick={() => onNavigate('vendor')}>
              <User className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('checkout')}
              className="flex items-center gap-2 bg-navy-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-navy-800 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2 pt-4 space-y-2">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products & services..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-navy-200"
              />
            </div>
            {['Explore', 'Services', 'Shop'].map((item) => {
              const page = item.toLowerCase();
              return (
                <button
                  key={item}
                  onClick={() => { onNavigate(page); setMobileMenuOpen(false); }}
                  className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  {item}
                </button>
              );
            })}
            <button
              onClick={() => { onNavigate('vendor'); setMobileMenuOpen(false); }}
              className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
            >
              Vendor Portal
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
