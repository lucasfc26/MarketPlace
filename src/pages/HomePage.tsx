import { Star, Heart, ArrowRight, Shield, Truck, Headphones, Award, Clock, Pen, Package, MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const products = [
  { name: 'Signature Chronograph', price: 299, rating: 4.9, reviews: 124, image: '⌚' },
  { name: 'Studio Headphones', price: 450, rating: 4.8, reviews: 89, image: '🎧' },
  { name: 'Ultra Performance', price: 180, rating: 4.7, reviews: 215, image: '🧴' },
  { name: 'Instant Film Classic', price: 120, rating: 5.0, reviews: 42, image: '📷' },
];

const trustBadges = [
  { icon: Shield, label: 'Elite Tier Verified' },
  { icon: Truck, label: 'Global Logistics' },
  { icon: Headphones, label: '24/7 Concierge' },
  { icon: Award, label: 'Luxury Guaranteed' },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set());
  const [email, setEmail] = useState('');

  const toggleLike = (index: number) => {
    setLikedProducts(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative rounded-2xl overflow-hidden min-h-[320px] md:min-h-[380px]" style={{ background: 'linear-gradient(135deg, #0a1929 0%, #102a43 30%, #1a3a5c 50%, #243b53 70%, #0a1929 100%)' }}>
          {/* Background Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)' }} />
            <div className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(100,150,200,0.1) 0%, transparent 70%)' }} />
            <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)' }} />
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          </div>
          {/* Right side decorative figure silhouette */}
          <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 hidden lg:block">
            <div className="relative">
              <div className="w-48 h-64 rounded-2xl bg-gradient-to-b from-amber-600/20 to-navy-900/40 backdrop-blur-sm border border-white/5" />
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-amber-500/20 border border-amber-400/10" />
              <div className="absolute -bottom-2 -right-2 w-24 h-24 rounded-xl bg-blue-400/10 border border-blue-300/5" />
            </div>
          </div>
          <div className="relative z-10 p-8 md:p-12 lg:p-16 max-w-2xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Curated Excellence<br />for Every Need.
            </h1>
            <p className="mt-4 text-gray-300 text-sm md:text-base max-w-lg leading-relaxed">
              Discover a premium marketplace where craftsmanship meets convenience. From artisanal products to expert services.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <button
                onClick={() => onNavigate('shop')}
                className="px-6 py-3 bg-white text-navy-900 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors"
              >
                Shop Collection
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-full text-sm font-semibold hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                Book a Service
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-gray-100 px-6 py-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {trustBadges.map((badge, i) => (
              <div key={i} className="flex items-center gap-2 text-navy-700">
                <badge.icon className="w-5 h-5 text-navy-400" />
                <span className="text-xs font-semibold tracking-wider uppercase">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-navy-900">Featured Products</h2>
            <p className="text-sm text-gray-500 mt-1">Hand-selected items from our premium marketplace vendors.</p>
          </div>
          <button className="hidden sm:flex items-center gap-1 text-sm font-medium text-navy-900 hover:text-navy-700 transition-colors">
            View All Products <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative bg-gray-100 rounded-xl aspect-square flex items-center justify-center overflow-hidden">
                <span className="text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-300">{product.image}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleLike(i); }}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    likedProducts.has(i)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500'
                  }`}
                >
                  <Heart className="w-4 h-4" fill={likedProducts.has(i) ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-navy-900 truncate">{product.name}</h3>
                  <span className="text-sm font-bold text-navy-900 ml-2">${product.price}</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-xs font-medium text-navy-700">{product.rating}</span>
                  <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="sm:hidden flex items-center gap-1 text-sm font-medium text-navy-900 hover:text-navy-700 transition-colors mt-4">
          View All Products <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Expert Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-navy-900">Expert Services</h2>
          <p className="text-sm text-gray-500 mt-1">Professional tier assistance delivered to your doorstep.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Featured Service - Large Card */}
          <div className="md:col-span-2 relative bg-gradient-to-br from-navy-50 to-navy-100 rounded-2xl p-6 md:p-8 overflow-hidden group cursor-pointer" onClick={() => onNavigate('services')}>
            <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
              <div className="text-8xl">🏠</div>
            </div>
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-green-700 mb-4">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Available Now
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-2">Interior Architecture Consultation</h3>
              <p className="text-sm text-navy-600 max-w-md leading-relaxed">
                Transform your space with elite designers. Full mapping, material sourcing, and creative direction for high-fidelity living.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-semibold text-navy-900">4.95</span>
                  <span className="text-xs text-gray-500">(2.4k Bookings)</span>
                </div>
                <div className="flex items-center gap-1 text-navy-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">90 Min</span>
                </div>
              </div>
              <button className="mt-6 inline-flex items-center gap-2 bg-navy-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-navy-800 transition-colors">
                Book Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Side Services */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('services')}>
              <div className="w-10 h-10 bg-navy-50 rounded-xl flex items-center justify-center mb-3">
                <Pen className="w-5 h-5 text-navy-600" />
              </div>
              <h3 className="font-bold text-navy-900">Artisan Framing</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">Hand-crafted sustainable wood frames for your most precious gallery pieces.</p>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">Starting at</span>
                  <p className="text-lg font-bold text-navy-900">$85</p>
                </div>
                <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-all">
                  <span className="text-lg leading-none">+</span>
                </button>
              </div>
            </div>

            <div className="bg-navy-900 rounded-2xl p-5 text-white cursor-pointer hover:bg-navy-800 transition-colors" onClick={() => onNavigate('services')}>
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                <Package className="w-5 h-5 text-white/80" />
              </div>
              <h3 className="font-bold">Elite Logistics</h3>
              <p className="text-xs text-gray-300 mt-1">White-glove delivery and assembly for oversized items.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gray-100 rounded-2xl p-8 md:p-12 text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-navy-600 uppercase">Exclusive Membership</span>
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mt-3 max-w-lg mx-auto leading-tight">
            Elevate your lifestyle with early access and member pricing.
          </h2>
          <p className="text-sm text-gray-500 mt-3 max-w-md mx-auto">
            Join 50,000+ patrons receiving weekly curation of the world's finest boutique products and premium services.
          </p>
          <div className="flex items-center justify-center gap-2 mt-6 max-w-sm mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-navy-200 bg-white"
            />
            <button className="px-6 py-2.5 bg-navy-900 text-white rounded-full text-sm font-semibold hover:bg-navy-800 transition-colors shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Floating Chat Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-navy-900 text-white rounded-full shadow-lg hover:bg-navy-800 transition-all hover:scale-105 flex items-center justify-center z-40">
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}
