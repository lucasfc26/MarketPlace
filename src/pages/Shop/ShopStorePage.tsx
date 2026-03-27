import { useState, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Star,
  ShoppingBag,
  Heart,
  X,
  Check,
  Store,
  MapPin,
  BadgePercent,
} from 'lucide-react';

interface ShopStorePageProps {
  onNavigate: (page: string) => void;
}

/* ─── Types ─────────────────────────────────────────────────────────────────── */
interface Product {
  id: number;
  name: string;
  description: string;
  originalPrice: number;
  promoPrice: number;
  category: string;
  tag?: string;
  images: string[]; // gradient CSS strings used as placeholder images
}

/* ─── Mock Data ──────────────────────────────────────────────────────────────── */
const STORE = {
  name: 'Boutique Elegance',
  tagline: 'Moda curada para o estilo contemporâneo e atemporal.',
  location: 'Fortaleza, CE',
  rating: 4.9,
  reviews: 210,
  banner: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 45%, #0f3460 100%)',
  logo: 'linear-gradient(135deg, #c9a85c 0%, #e8c97a 100%)',
};

const CATEGORIES = ['Todos', 'Vestidos', 'Blusas', 'Calças', 'Acessórios', 'Calçados'];

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Vestido Midi Elegance',
    description: 'Tecido fluido premium com caimento perfeito para qualquer ocasião.',
    originalPrice: 389.9,
    promoPrice: 259.9,
    category: 'Vestidos',
    tag: 'NOVO',
    images: [
      'linear-gradient(135deg, #f8e1e7 0%, #e8c5d0 100%)',
      'linear-gradient(135deg, #e8c5d0 0%, #d4a0b0 100%)',
      'linear-gradient(135deg, #d4a0b0 0%, #c07a8a 100%)',
      'linear-gradient(135deg, #c07a8a 0%, #a85570 100%)',
    ],
  },
  {
    id: 2,
    name: 'Blusa Seda Atemporal',
    description: 'Seda natural com acabamento premium, ideal para o dia a dia sofisticado.',
    originalPrice: 249.9,
    promoPrice: 169.9,
    category: 'Blusas',
    tag: 'OFERTA',
    images: [
      'linear-gradient(135deg, #e8f4fd 0%, #c5dff5 100%)',
      'linear-gradient(135deg, #c5dff5 0%, #a0c8ee 100%)',
      'linear-gradient(135deg, #a0c8ee 0%, #78aee0 100%)',
    ],
  },
  {
    id: 3,
    name: 'Calça Alfaiataria Slim',
    description: 'Corte impecável em tecido de alta qualidade. Versatilidade máxima.',
    originalPrice: 319.9,
    promoPrice: 219.9,
    category: 'Calças',
    images: [
      'linear-gradient(135deg, #2d2d2d 0%, #4a4a4a 100%)',
      'linear-gradient(135deg, #4a4a4a 0%, #686868 100%)',
      'linear-gradient(135deg, #686868 0%, #868686 100%)',
      'linear-gradient(135deg, #868686 0%, #a4a4a4 100%)',
    ],
  },
  {
    id: 4,
    name: 'Bolsa Couro Genuíno',
    description: 'Couro italiano legítimo com ferragens douradas banhadas a ouro 18k.',
    originalPrice: 689.9,
    promoPrice: 479.9,
    category: 'Acessórios',
    tag: 'EXCLUSIVO',
    images: [
      'linear-gradient(135deg, #c9a85c 0%, #e8c97a 100%)',
      'linear-gradient(135deg, #b8935a 0%, #d4a85c 100%)',
      'linear-gradient(135deg, #a07840 0%, #c09050 100%)',
    ],
  },
  {
    id: 5,
    name: 'Scarpin Salto Alto',
    description: 'Design italiano exclusivo com conforto excepcional mesmo em uso prolongado.',
    originalPrice: 459.9,
    promoPrice: 329.9,
    category: 'Calçados',
    images: [
      'linear-gradient(135deg, #1a0a0a 0%, #3d1515 100%)',
      'linear-gradient(135deg, #3d1515 0%, #6b2020 100%)',
      'linear-gradient(135deg, #6b2020 0%, #8b3030 100%)',
      'linear-gradient(135deg, #8b3030 0%, #a84040 100%)',
    ],
  },
  {
    id: 6,
    name: 'Conjunto Cropped Linho',
    description: 'Linho 100% natural, fresco e elegante. Coleção verão limitada.',
    originalPrice: 299.9,
    promoPrice: 199.9,
    category: 'Blusas',
    tag: 'LIMITADO',
    images: [
      'linear-gradient(135deg, #fdf6e3 0%, #f5e6c8 100%)',
      'linear-gradient(135deg, #f5e6c8 0%, #e8d0a0 100%)',
      'linear-gradient(135deg, #e8d0a0 0%, #d4b878 100%)',
    ],
  },
  {
    id: 7,
    name: 'Maxi Vestido Floral',
    description: 'Estampa exclusiva desenhada por artistas locais. Edição especial.',
    originalPrice: 429.9,
    promoPrice: 289.9,
    category: 'Vestidos',
    images: [
      'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)',
      'linear-gradient(135deg, #c8e6c9 0%, #a5d6a7 100%)',
      'linear-gradient(135deg, #a5d6a7 0%, #81c784 100%)',
      'linear-gradient(135deg, #81c784 0%, #66bb6a 100%)',
    ],
  },
  {
    id: 8,
    name: 'Cinto Dourado Fino',
    description: 'Acabamento artesanal em couro envernizado com fivela banhada.',
    originalPrice: 189.9,
    promoPrice: 119.9,
    category: 'Acessórios',
    tag: 'OFERTA',
    images: [
      'linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%)',
      'linear-gradient(135deg, #ffecb3 0%, #ffe082 100%)',
      'linear-gradient(135deg, #ffe082 0%, #ffd54f 100%)',
    ],
  },
];

/* ─── ProductCard ─────────────────────────────────────────────────────────────── */
function ProductCard({ product, onNavigate }: { product: Product; onNavigate: (page: string, data?: any) => void }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);

  const goNext = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrentImage((prev) => (prev + 1) % product.images.length);
    },
    [product.images.length]
  );

  const goPrev = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length);
    },
    [product.images.length]
  );

  const handleAddToBag = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 1800);
  };

  const discount = Math.round(((product.originalPrice - product.promoPrice) / product.originalPrice) * 100);

  return (
    <div 
      onClick={() => onNavigate('shop-product', { productId: product.id })}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-navy-100 hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* ── Image Carousel ── */}
      <div className="relative overflow-hidden" style={{ height: 240 }}>
        {/* Background image (gradient) */}
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{ background: product.images[currentImage] }}
        />

        {/* Product icon overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/20 text-8xl select-none pointer-events-none">
            {product.category === 'Vestidos' && '👗'}
            {product.category === 'Blusas' && '👚'}
            {product.category === 'Calças' && '👖'}
            {product.category === 'Acessórios' && '👜'}
            {product.category === 'Calçados' && '👠'}
          </div>
        </div>

        {/* Tag badge */}
        {product.tag && (
          <span className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-bold tracking-widest rounded-full
            ${product.tag === 'NOVO' ? 'bg-emerald-500 text-white' : ''}
            ${product.tag === 'OFERTA' ? 'bg-amber-500 text-white' : ''}
            ${product.tag === 'EXCLUSIVO' ? 'bg-navy-900 text-amber-300' : ''}
            ${product.tag === 'LIMITADO' ? 'bg-rose-500 text-white' : ''}
          `}>
            {product.tag}
          </span>
        )}

        {/* Discount badge */}
        <span className="absolute top-3 right-3 z-10 bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          -{discount}%
        </span>

        {/* Wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); setIsWishlisted(!isWishlisted); }}
          className={`absolute bottom-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all
            ${isWishlisted ? 'bg-rose-500 text-white' : 'bg-white/80 text-gray-500 hover:bg-white hover:text-rose-500'}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Prev arrow */}
        {product.images.length > 1 && (
          <button
            onClick={goPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-navy-900 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-white shadow-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {/* Next arrow */}
        {product.images.length > 1 && (
          <button
            onClick={goNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-navy-900 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-white shadow-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* Dot indicators */}
        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
            {product.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setCurrentImage(i); }}
                className={`rounded-full transition-all duration-300 ${
                  i === currentImage
                    ? 'w-5 h-1.5 bg-white shadow-md'
                    : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Product Info ── */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-[10px] font-semibold tracking-widest text-navy-400 uppercase mb-1">
          {product.category}
        </p>
        <h3 className="text-sm font-bold text-navy-900 leading-tight mb-1.5 group-hover:text-amber-700 transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        {/* Prices */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-bold text-navy-900">
            R$ {product.promoPrice.toFixed(2).replace('.', ',')}
          </span>
          <span className="text-sm text-gray-400 line-through">
            R$ {product.originalPrice.toFixed(2).replace('.', ',')}
          </span>
        </div>

        {/* Add to bag button */}
        <button
          onClick={handleAddToBag}
          className={`w-full py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2
            ${addedToBag
              ? 'bg-emerald-500 text-white scale-95'
              : 'bg-navy-900 text-white hover:bg-amber-600 hover:shadow-lg active:scale-95'
            }`}
        >
          {addedToBag ? (
            <>
              <Check className="w-3.5 h-3.5" />
              ADICIONADO!
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              ADICIONAR À SACOLA
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────────────────────────────────── */
export default function ShopStorePage({ onNavigate }: ShopStorePageProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(700);
  const [showSaleOnly, setShowSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  /* ── Filtering & Sorting ── */
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = selectedCategory === 'Todos' || p.category === selectedCategory;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPrice = p.promoPrice <= priceRange;
    const matchSale = !showSaleOnly || p.tag === 'OFERTA';
    return matchCat && matchSearch && matchPrice && matchSale;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.promoPrice - b.promoPrice;
    if (sortBy === 'price-desc') return b.promoPrice - a.promoPrice;
    if (sortBy === 'discount') {
      const dA = ((a.originalPrice - a.promoPrice) / a.originalPrice) * 100;
      const dB = ((b.originalPrice - b.promoPrice) / b.originalPrice) * 100;
      return dB - dA;
    }
    return b.id - a.id; // newest
  });

  /* ── Sidebar ── */
  const SidebarContent = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold tracking-widest text-navy-900 uppercase mb-4">Categorias</h3>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => {
            const count = cat === 'Todos' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full flex items-center justify-between text-sm px-3 py-2 rounded-lg transition-all
                  ${selectedCategory === cat
                    ? 'bg-navy-900 text-white font-semibold'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-navy-900'
                  }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full
                  ${selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-bold tracking-widest text-navy-900 uppercase mb-4">Faixa de Preço</h3>
        <input
          type="range"
          min={100}
          max={700}
          step={10}
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-navy-900 cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>R$ 100</span>
          <span className="font-bold text-navy-900">até R$ {priceRange}</span>
        </div>
      </div>

      {/* Refinements */}
      <div>
        <h3 className="text-xs font-bold tracking-widest text-navy-900 uppercase mb-4">Refinamento</h3>
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className="relative flex items-center justify-center">
            <input
              type="checkbox"
              className="peer appearance-none w-4 h-4 border border-gray-400 rounded-sm checked:bg-navy-900 checked:border-navy-900 transition-all cursor-pointer"
              checked={showSaleOnly}
              onChange={() => setShowSaleOnly(!showSaleOnly)}
            />
            <svg
              className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <span className="flex items-center gap-1.5 text-sm text-gray-700 group-hover:text-navy-900 transition-colors select-none">
            <BadgePercent className="w-3.5 h-3.5 text-amber-500" />
            Somente promoções
          </span>
        </label>
      </div>

      {/* Clear filters */}
      <button
        onClick={() => {
          setSelectedCategory('Todos');
          setPriceRange(700);
          setShowSaleOnly(false);
          setSearchQuery('');
        }}
        className="w-full py-2 text-xs font-semibold text-gray-500 hover:text-rose-500 border border-gray-200 hover:border-rose-200 rounded-lg transition-all"
      >
        Limpar filtros
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50">

      {/* ════════════════════════════════════ BANNER ════════════════════════════════════ */}
      <div className="relative h-64 md:h-80 overflow-hidden" style={{ background: STORE.banner }}>
        {/* Decorative overlays */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.01) 40px, rgba(255,255,255,0.01) 80px)`,
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black/20 to-transparent" />

        {/* Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8">
          <div className="flex items-end gap-5">
            {/* Logo */}
            <div
              className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-4 border-white/20 shadow-2xl flex items-center justify-center text-2xl shrink-0"
              style={{ background: STORE.logo }}
            >
              <Store className="w-8 h-8 text-white" />
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex items-center gap-1 bg-amber-500/20 border border-amber-400/30 px-2 py-0.5 rounded-full">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span className="text-amber-300 text-xs font-bold">{STORE.rating}</span>
                  <span className="text-amber-400/70 text-[10px]">({STORE.reviews})</span>
                </div>
                <div className="flex items-center gap-1 text-white/50 text-xs">
                  <MapPin className="w-3 h-3" />
                  {STORE.location}
                </div>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">{STORE.name}</h1>
              <p className="text-white/60 text-sm mt-1 hidden md:block">{STORE.tagline}</p>
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <button className="px-5 py-2.5 bg-white/10 border border-white/20 text-white text-sm font-semibold rounded-xl hover:bg-white/20 backdrop-blur-sm transition-all">
                Seguir Loja
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="px-5 py-2.5 bg-amber-500 text-white text-sm font-bold rounded-xl hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/30"
              >
                Agendar Serviço
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════ BODY ════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Breadcrumb */}
        <div className="hidden md:flex items-center text-xs text-gray-500 mb-6 uppercase tracking-wider">
          <button onClick={() => onNavigate('home')} className="hover:text-navy-900 transition-all">Home</button>
          <ChevronRight className="w-3 h-3 mx-2 text-gray-300" />
          <button onClick={() => onNavigate('shop')} className="hover:text-navy-900 transition-all">Lojas</button>
          <ChevronRight className="w-3 h-3 mx-2 text-gray-300" />
          <span className="text-navy-900 font-bold">{STORE.name}</span>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-gray-200 mb-8">
          {['Produtos', 'Serviços', 'Sobre'].map((tab) => (
            <button
              key={tab}
              className={`px-5 py-2.5 text-sm font-semibold transition-all border-b-2 -mb-px
                ${tab === 'Produtos'
                  ? 'border-navy-900 text-navy-900'
                  : 'border-transparent text-gray-500 hover:text-navy-700'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* ── Mobile Filter Button ── */}
          <button
            className="lg:hidden w-full flex items-center justify-center gap-2 bg-white border border-gray-200 py-3 px-4 rounded-xl text-navy-900 font-semibold text-sm mb-2 shadow-sm"
            onClick={() => setIsMobileFiltersOpen(true)}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtros & Categorias
          </button>

          {/* ── Mobile Filters Drawer ── */}
          {isMobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMobileFiltersOpen(false)} />
              <div className="relative ml-auto w-72 h-full bg-white shadow-2xl overflow-y-auto p-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-bold text-navy-900">Filtros</span>
                  <button onClick={() => setIsMobileFiltersOpen(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <SidebarContent />
              </div>
            </div>
          )}

          {/* ── Desktop Sidebar ── */}
          <aside className="hidden lg:block w-56 shrink-0 sticky top-24">
            <SidebarContent />
          </aside>

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0">

            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <p className="text-sm text-gray-500">
                Exibindo <span className="font-bold text-navy-900">{sorted.length}</span> produto{sorted.length !== 1 ? 's' : ''}
              </p>

              <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative flex-1 sm:w-60">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar produto..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-200 focus:border-navy-300 shadow-sm transition-all"
                  />
                </div>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="py-2 pl-3 pr-8 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-200 shadow-sm appearance-none cursor-pointer"
                >
                  <option value="newest">Mais Recentes</option>
                  <option value="price-asc">Menor Preço</option>
                  <option value="price-desc">Maior Preço</option>
                  <option value="discount">Maior Desconto</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {sorted.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {sorted.map((product) => (
                  <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center shadow-sm">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">Nenhum produto encontrado</h3>
                <p className="text-sm text-gray-500 max-w-xs mx-auto">
                  Não encontramos produtos com os filtros selecionados.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Todos');
                    setPriceRange(700);
                    setShowSaleOnly(false);
                  }}
                  className="mt-6 px-6 py-2.5 bg-navy-900 text-white rounded-xl text-sm font-bold hover:bg-navy-800 transition-all"
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
