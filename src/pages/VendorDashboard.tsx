import { useState } from 'react';
import {
  LayoutDashboard, Package, ShoppingBag, Calendar, Settings,
  Bell, TrendingUp, ShoppingCart, Star, Eye, Zap, Plus, Check, Circle
} from 'lucide-react';

interface VendorDashboardProps {
  onNavigate: (page: string) => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Package, label: 'Inventory', active: false },
  { icon: ShoppingBag, label: 'Orders', active: false },
  { icon: Calendar, label: 'Calendar', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

const revenueData = [30, 35, 28, 40, 45, 38, 55, 60, 50, 70, 80, 75];

export default function VendorDashboard({ onNavigate }: VendorDashboardProps) {
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50/50 flex">
      {/* Sidebar Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-60 bg-white border-r border-gray-100 flex flex-col z-50 transition-transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-6">
          <h1 className="font-bold text-navy-900 text-lg">Vendor Portal</h1>
          <p className="text-[10px] font-semibold tracking-wider uppercase text-gray-400 mt-0.5">Premium Tier</p>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = activeMenu === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setActiveMenu(item.label)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-navy-900 text-white shadow-lg'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-navy-900'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-3">
          <button className="w-full flex items-center gap-2 bg-navy-900 text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-navy-800 transition-colors">
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-navy-200 to-navy-300 rounded-full flex items-center justify-center text-navy-700 text-xs font-bold">SA</div>
          <div>
            <p className="text-sm font-semibold text-navy-900">Studio Artisan</p>
            <p className="text-xs text-gray-400">vendor@artisan.io</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-100 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between z-30">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-gray-500 hover:text-navy-900" onClick={() => setSidebarOpen(true)}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button onClick={() => onNavigate('home')} className="text-sm text-gray-400 hover:text-navy-600 transition-colors">
              ← Back to Marketplace
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full">
              <span className="text-[10px] font-bold tracking-wider uppercase text-gray-400">Store Setup:</span>
              <span className="text-xs font-bold text-navy-900">80% Complete</span>
            </div>
            <div className="hidden sm:block w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="w-4/5 h-full bg-navy-900 rounded-full"></div>
            </div>
            <button className="relative p-2 text-gray-400 hover:text-navy-900 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl">
          {/* Greeting */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-navy-900">Morning, Artisan.</h1>
            <p className="text-gray-500 text-sm mt-1">Here's how your shop is performing today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {/* Revenue Card - Large */}
            <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold tracking-wider uppercase bg-green-50 text-green-700 px-3 py-1 rounded-full">
                  Revenue Growth
                </span>
                <TrendingUp className="w-5 h-5 text-gray-300" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-navy-900 mt-2">$42,890.00</p>
              <p className="text-sm text-green-600 font-semibold mt-1">+12.5% <span className="text-gray-400 font-normal">from last month</span></p>
              
              {/* Mini Chart */}
              <div className="flex items-end gap-1.5 mt-4 h-20">
                {revenueData.map((val, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-md transition-all ${
                      i >= revenueData.length - 3 ? 'bg-navy-900' : 'bg-gray-200'
                    }`}
                    style={{ height: `${val}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Small Stats */}
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <ShoppingCart className="w-5 h-5 text-gray-400 mb-2" />
                <p className="text-2xl font-bold text-navy-900">156</p>
                <p className="text-[10px] font-bold tracking-wider uppercase text-gray-400">Total Orders</p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <Star className="w-5 h-5 text-amber-400 mb-2" />
                <p className="text-2xl font-bold text-navy-900">4.9</p>
                <p className="text-[10px] font-bold tracking-wider uppercase text-gray-400">Store Rating</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:col-start-3 lg:col-start-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <Eye className="w-5 h-5 text-gray-400 mb-2" />
                <p className="text-2xl font-bold text-navy-900">2.4k</p>
                <p className="text-[10px] font-bold tracking-wider uppercase text-gray-400">Profile Views</p>
              </div>
              <div className="bg-navy-900 rounded-2xl p-5 text-white">
                <Zap className="w-5 h-5 text-white/60 mb-2" />
                <p className="text-2xl font-bold">Active</p>
                <p className="text-[10px] font-bold tracking-wider uppercase text-white/60">Listing Status</p>
              </div>
            </div>
          </div>

          {/* Lower Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Inventory */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-navy-900">Featured Inventory</h2>
                <button className="text-xs font-semibold text-navy-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                  Manage All
                </button>
              </div>

              <div className="space-y-3">
                {/* Product 1 */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-2xl shrink-0">⌚</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy-900 text-sm">Nordic Minimalist Watch</p>
                    <p className="text-xs text-gray-400">Electronics & Accessories • ID: #4402</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-navy-900">$189.00</p>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                      12 In Stock
                    </span>
                  </div>
                </div>

                {/* Product 2 */}
                <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-2xl shrink-0">🕶️</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy-900 text-sm">Eclipse Pro Sunglasses</p>
                    <p className="text-xs text-gray-400">Apparel • ID: #8821</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-navy-900">$345.00</p>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                      Out of Stock
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Onboarding Checklist */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-xs font-bold tracking-wider uppercase text-navy-600 mb-4">Complete Store Onboarding</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <span className="text-sm text-navy-700">Verified Business ID</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <span className="text-sm text-navy-700">Connected Bank Account</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                      <Circle className="w-3.5 h-3.5 text-gray-300" />
                    </div>
                    <span className="text-sm text-gray-400">Upload First 5 Products</span>
                  </div>
                </div>
                <button className="w-full mt-5 bg-navy-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-navy-800 transition-colors">
                  Finish Setup
                </button>
              </div>

              {/* Recent Review */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-xs font-bold tracking-wider uppercase text-navy-600 mb-4">Recent Customer Review</h3>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-0.5 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-navy-700 italic leading-relaxed">
                    "The quality of the leather is exceptional. Shipping was faster than expected and the packaging was premium."
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="w-7 h-7 bg-navy-200 rounded-full flex items-center justify-center text-[10px] font-bold text-navy-700">SM</div>
                    <div>
                      <span className="text-xs font-semibold text-navy-900">Sarah M.</span>
                      <span className="text-xs text-gray-400 ml-1">• 2 hours ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
