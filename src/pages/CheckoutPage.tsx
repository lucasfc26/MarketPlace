import { Lock, CreditCard, Shield, Award } from 'lucide-react';
import { useState } from 'react';

interface CheckoutPageProps {
  onNavigate: (page: string) => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars

const steps = [
  { num: 1, label: 'Shipping' },
  { num: 2, label: 'Payment' },
  { num: 3, label: 'Review' },
];

export default function CheckoutPage({ onNavigate: _onNavigate }: CheckoutPageProps) {
  const [currentStep] = useState(1);
  void _onNavigate;
  const [form, setForm] = useState({
    firstName: 'Alexander',
    lastName: 'Hamilton',
    address: '211 Wall Street',
    city: 'New York',
    state: 'NY',
    zip: '10005',
  });

  const updateForm = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Progress Steps */}
      <section className="max-w-3xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-center justify-center gap-0">
          {steps.map((step, i) => (
            <div key={step.num} className="flex items-center">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step.num === currentStep
                    ? 'bg-navy-900 text-white'
                    : step.num < currentStep
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-400'
                }`}>
                  {step.num}
                </div>
                <span className={`text-sm font-medium ${
                  step.num === currentStep ? 'text-navy-900' : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-16 md:w-24 h-px mx-3 ${
                  step.num < currentStep ? 'bg-green-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-3 space-y-8">
            {/* Shipping Information */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-navy-900 mb-6">Shipping Information</h1>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-bold tracking-wider uppercase text-gray-400 mb-2">First Name</label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) => updateForm('firstName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-navy-900 font-medium focus:outline-none focus:ring-2 focus:ring-navy-200 focus:border-navy-300 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-wider uppercase text-gray-400 mb-2">Last Name</label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => updateForm('lastName', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-navy-900 font-medium focus:outline-none focus:ring-2 focus:ring-navy-200 focus:border-navy-300 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-wider uppercase text-gray-400 mb-2">Address Line 1</label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => updateForm('address', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-navy-900 font-medium focus:outline-none focus:ring-2 focus:ring-navy-200 focus:border-navy-300 transition-all"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold tracking-wider uppercase text-gray-400 mb-2">City</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => updateForm('city', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-navy-900 font-medium focus:outline-none focus:ring-2 focus:ring-navy-200 focus:border-navy-300 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-wider uppercase text-gray-400 mb-2">State</label>
                    <input
                      type="text"
                      value={form.state}
                      onChange={(e) => updateForm('state', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-navy-900 font-medium focus:outline-none focus:ring-2 focus:ring-navy-200 focus:border-navy-300 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-wider uppercase text-gray-400 mb-2">Zip Code</label>
                    <input
                      type="text"
                      value={form.zip}
                      onChange={(e) => updateForm('zip', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-navy-900 font-medium focus:outline-none focus:ring-2 focus:ring-navy-200 focus:border-navy-300 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-navy-900">Shipping Method</h2>
                <span className="text-[10px] font-bold tracking-wider uppercase text-navy-600 bg-navy-50 px-3 py-1.5 rounded-full">
                  Multi-Store Shipment
                </span>
              </div>

              <div className="space-y-4">
                {/* Store 1 */}
                <div className="bg-white rounded-2xl border-l-4 border-l-navy-900 border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-navy-900 text-sm">Store: Artisan Collective</p>
                      <p className="text-xs text-gray-500 mt-0.5">Ships from: Brooklyn, NY</p>
                    </div>
                    <span className="font-bold text-navy-900">$12.00</span>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">🧣</div>
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">🎨</div>
                  </div>
                </div>

                {/* Store 2 */}
                <div className="bg-white rounded-2xl border-l-4 border-l-navy-600 border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-navy-900 text-sm">Store: TechEssentials</p>
                      <p className="text-xs text-gray-500 mt-0.5">Ships from: Austin, TX</p>
                    </div>
                    <span className="font-bold text-navy-900">$8.50</span>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">⌨️</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Continue Button */}
            <button className="w-full bg-navy-900 text-white py-4 rounded-xl text-sm font-bold hover:bg-navy-800 transition-colors">
              Continue to Payment
            </button>

            {/* Payment Icons */}
            <div className="flex items-center justify-center gap-4 text-gray-300">
              <CreditCard className="w-6 h-6" />
              <Shield className="w-6 h-6" />
              <Award className="w-6 h-6" />
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-navy-900 mb-5">Order Summary</h2>

              {/* Items */}
              <div className="space-y-4 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center text-2xl shrink-0">
                    🧶
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy-900 text-sm">Artisanal Wool Throw</p>
                    <p className="text-xs text-gray-400">Natural Grey • Qty 1</p>
                  </div>
                  <span className="font-bold text-navy-900">$145.00</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-2xl shrink-0">
                    ⌨️
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy-900 text-sm">Mechanical Pro v2</p>
                    <p className="text-xs text-gray-400">Tactile Switch • Qty 1</p>
                  </div>
                  <span className="font-bold text-navy-900">$210.00</span>
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-3 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium text-navy-900">$355.00</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Shipping (2 Stores)</span>
                  <span className="font-medium text-navy-900">$20.50</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Estimated Taxes</span>
                  <span className="font-medium text-navy-900">$28.40</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="font-bold text-navy-900">Total Due</span>
                  <span className="text-2xl font-bold text-navy-900">$403.90</span>
                </div>
              </div>
            </div>

            {/* Flexible Payment */}
            <div className="bg-navy-900 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <CreditCard className="w-5 h-5 text-gray-300" />
                <h3 className="font-bold text-sm">Flexible Payment Options</h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                Split this order into 4 interest-free payments of <span className="font-bold text-white">$100.97</span> with our verified credit partners.
              </p>
              <button className="w-full mt-4 bg-white/10 border border-white/20 text-white py-3 rounded-xl text-xs font-bold tracking-wider uppercase hover:bg-white/20 transition-colors">
                Apply for Financing
              </button>
            </div>

            {/* Security Badge */}
            <div className="flex items-center justify-center gap-2 text-gray-400">
              <Lock className="w-3.5 h-3.5" />
              <span className="text-[10px] font-semibold tracking-wider uppercase">AES-256 Bit Encryption Verified</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
