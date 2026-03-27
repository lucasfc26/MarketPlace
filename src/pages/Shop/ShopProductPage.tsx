import { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  MapPin,
  Star,
  ShoppingBag,
  Heart,
  Store,
  ShieldCheck,
  Truck,
  ArrowLeft
} from 'lucide-react';

interface ShopProductPageProps {
  onNavigate: (page: string) => void;
  productId?: number;
}

/* ─── Mock Data ──────────────────────────────────────────────────────────────── */
const MOCK_PRODUCT = {
  id: 1,
  name: 'Vestido Midi Elegance',
  description: 'Tecido fluido premium com caimento perfeito para qualquer ocasião. Ideal para eventos sociais ou um dia no escritório com muito estilo e conforto. Acabamento impecável e costuras reforçadas.',
  originalPrice: 389.9,
  promoPrice: 259.9,
  category: 'Vestidos',
  tag: 'NOVO',
  rating: 4.8,
  reviews: 124,
  images: [
    'linear-gradient(135deg, #f8e1e7 0%, #e8c5d0 100%)',
    'linear-gradient(135deg, #e8c5d0 0%, #d4a0b0 100%)',
    'linear-gradient(135deg, #d4a0b0 0%, #c07a8a 100%)',
    'linear-gradient(135deg, #c07a8a 0%, #a85570 100%)',
  ],
  sizes: ['PP', 'P', 'M', 'G', 'GG'],
  colors: ['#e8c5d0', '#1a1a2e', '#fdf6e3'],
};

const SELLER_INFO = {
  name: 'Boutique Elegance',
  location: 'Fortaleza, CE',
  rating: 4.9,
  logo: 'linear-gradient(135deg, #c9a85c 0%, #e8c97a 100%)',
  sales: '+5k vendas',
};

const MOCK_REVIEWS = [
  {
    id: 1,
    author: 'Mariana S.',
    avatar: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    rating: 5,
    date: '2 dias atrás',
    comment: 'Vestido maravilhoso! O caimento é perfeito e o tecido é de altíssima qualidade. Chegou super rápido. Sem dúvidas minha melhor compra do mês. Recomendo muito!',
    verified: true,
  },
  {
    id: 2,
    author: 'Camila T.',
    avatar: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    rating: 4,
    date: '1 semana atrás',
    comment: 'Adorei a cor e o modelo. A entrega foi rápida. O único ponto é que no busto ficou um pouquinho largo, mas nada que um pequeno ajuste não resolva.',
    verified: true,
  },
  {
    id: 3,
    author: 'Juliana R.',
    avatar: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    rating: 5,
    date: '3 semanas atrás',
    comment: 'Comprei para um casamento de dia e recebi vários elogios. Super fresco e sofisticado. A loja é ótima e mandou até um mimo na caixa!',
    verified: true,
  }
];

export default function ShopProductPage({ onNavigate, productId }: ShopProductPageProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Use the mock product for now, regardless of ID
  const product = productId ? { ...MOCK_PRODUCT, id: productId } : MOCK_PRODUCT;
  const discount = Math.round(((product.originalPrice - product.promoPrice) / product.originalPrice) * 100);

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── Breadcrumb & Back ── */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => onNavigate('shop-store')}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-navy-900 shadow-sm border border-gray-100 hover:bg-gray-50 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="hidden md:flex items-center text-xs text-gray-500 uppercase tracking-wider">
            <button onClick={() => onNavigate('home')} className="hover:text-navy-900 transition-all">Home</button>
            <ChevronRight className="w-3 h-3 mx-2 text-gray-300" />
            <button onClick={() => onNavigate('shop')} className="hover:text-navy-900 transition-all">Lojas</button>
            <ChevronRight className="w-3 h-3 mx-2 text-gray-300" />
            <button onClick={() => onNavigate('shop-store')} className="hover:text-navy-900 transition-all">{SELLER_INFO.name}</button>
            <ChevronRight className="w-3 h-3 mx-2 text-gray-300" />
            <span className="text-navy-900 font-bold">{product.name}</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-10 xl:gap-16">
          
          {/* ═══════════════ LEFT: GALLERY ═══════════════ */}
          <div className="w-full lg:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            
            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-3 overflow-y-auto no-scrollbar py-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`relative w-20 h-24 shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                    currentImage === idx ? 'border-navy-900 opacity-100 ring-2 ring-navy-900/20' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  style={{ background: img }}
                />
              ))}
            </div>

            {/* Main Image */}
            <div className="relative md:flex-1 rounded-2xl overflow-hidden bg-gray-100 h-[400px] md:h-[600px] group w-full shrink-0">
              <div 
                className="absolute inset-0 transition-all duration-500"
                style={{ background: product.images[currentImage] }}
              />
              
              {/* Product icon overlay (placeholder representation) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-white/20 text-9xl">👗</span>
              </div>

              {product.tag && (
                <span className="absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold tracking-widest rounded-full bg-emerald-500 text-white shadow-md">
                  {product.tag}
                </span>
              )}
              
              <button 
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`absolute top-4 right-4 z-10 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md shadow-md transition-all ${
                  isWishlisted ? 'bg-rose-500 text-white' : 'bg-white/80 text-gray-400 hover:text-rose-500 hover:bg-white'
                }`}
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>

              {/* Mobile Carousel Controls (only visible on small screens) */}
              {product.images.length > 1 && (
                <div className="md:hidden">
                  <button
                    onClick={goPrev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-navy-900 shadow-md active:scale-95 transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-navy-900 shadow-md active:scale-95 transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {product.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={(e) => { e.stopPropagation(); setCurrentImage(i); }}
                        className={`rounded-full transition-all duration-300 ${
                          i === currentImage
                            ? 'w-6 h-2 bg-white shadow-md'
                            : 'w-2 h-2 bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ═══════════════ RIGHT: DETAILS ═══════════════ */}
          <div className="w-full lg:w-1/2 flex flex-col">
            
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold tracking-widest text-navy-400 uppercase">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-sm font-bold text-amber-700">{product.rating}</span>
                  <span className="text-xs text-amber-600/60">({product.reviews})</span>
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-navy-900 leading-tight mb-4">
                {product.name}
              </h1>
              
              {/* Price */}
              <div className="flex items-end gap-4 mb-2">
                <span className="text-4xl font-black text-navy-900 tracking-tight">
                  R$ {product.promoPrice.toFixed(2).replace('.', ',')}
                </span>
                <span className="text-lg text-gray-400 line-through pb-1">
                  R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                </span>
                <span className="px-2.5 py-1 bg-rose-100 text-rose-600 text-xs font-bold rounded-lg pb-1.5 mb-1.5">
                  -{discount}%
                </span>
              </div>
              <p className="text-sm text-emerald-600 font-medium flex items-center gap-1.5 mb-6">
                <ShieldCheck className="w-4 h-4" /> Em até 10x sem juros no cartão
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-500 leading-relaxed mb-8 text-sm md:text-base">
              {product.description}
            </p>

            {/* Variants */}
            <div className="space-y-6 mb-10 pb-10 border-b border-gray-100">
              
              {/* Colors */}
              <div>
                <h3 className="text-sm font-bold text-navy-900 uppercase tracking-widest mb-3">
                  Cor Selecionada
                </h3>
                <div className="flex gap-3">
                  {product.colors.map((color, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(idx)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        selectedColor === idx ? 'ring-2 ring-offset-4 ring-navy-900 scale-110' : 'ring-1 ring-gray-200 hover:scale-105'
                      }`}
                      style={{ background: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-navy-900 uppercase tracking-widest">
                    Tamanho
                  </h3>
                  <button className="text-xs font-semibold text-navy-400 hover:text-navy-900 underline">
                    Guia de Medidas
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-xl border text-sm font-bold transition-all flex items-center justify-center ${
                        selectedSize === size 
                          ? 'border-navy-900 bg-navy-900 text-white shadow-md' 
                          : 'border-gray-200 text-gray-600 hover:border-navy-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button 
                className="flex-1 py-4 bg-navy-900 text-white rounded-xl text-sm font-bold tracking-wider hover:bg-navy-800 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                ADICIONAR À SACOLA
              </button>
              <button className="px-6 py-4 bg-amber-500 text-white rounded-xl text-sm font-bold tracking-wider hover:bg-amber-400 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-1 transition-all">
                COMPRAR AGORA
              </button>
            </div>

            {/* Logistics info */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-gray-50/80 p-4 rounded-xl flex items-start gap-3">
                <Truck className="w-5 h-5 text-navy-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-navy-900">Frete Grátis</p>
                  <p className="text-[10px] text-gray-500 mt-1">Para compras acima de R$ 299.</p>
                </div>
              </div>
              <div className="bg-gray-50/80 p-4 rounded-xl flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-navy-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-navy-900">Garantia Loja</p>
                  <p className="text-[10px] text-gray-500 mt-1">Troca grátis em até 30 dias.</p>
                </div>
              </div>
            </div>

            {/* Seller Mini Card */}
            <div className="bg-white border text-left border-gray-100 p-5 rounded-2xl flex items-center gap-4 hover:border-navy-100 hover:shadow-lg transition-all cursor-pointer group" onClick={() => onNavigate('shop-store')}>
              <div 
                className="w-16 h-16 rounded-xl border border-gray-50 flex items-center justify-center shadow-sm shrink-0"
                style={{ background: SELLER_INFO.logo }}
              >
                <Store className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-0.5">Vendido e Entregue por</p>
                <h4 className="text-base font-bold text-navy-900 group-hover:text-amber-600 transition-colors truncate">{SELLER_INFO.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="flex items-center gap-1 text-[10px] text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded">
                    <Star className="w-3 h-3 fill-amber-500" /> {SELLER_INFO.rating}
                  </span>
                  <span className="text-[10px] text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {SELLER_INFO.location}
                  </span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-navy-900 group-hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>

          </div>
        </div>

        {/* ═══════════════ REVIEWS SECTION ═══════════════ */}
        <div className="mt-8 bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-navy-900">Avaliações de Clientes</h2>
              <p className="text-sm text-gray-500 mt-1">Baseado em {product.reviews} avaliações</p>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2">
                <span className="text-3xl font-black text-navy-900">{product.rating}</span>
                <div className="flex text-amber-500">
                  <Star className="w-5 h-5 fill-amber-500" />
                  <Star className="w-5 h-5 fill-amber-500" />
                  <Star className="w-5 h-5 fill-amber-500" />
                  <Star className="w-5 h-5 fill-amber-500" />
                  <Star className="w-5 h-5 fill-amber-500" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_REVIEWS.map((review) => (
              <div key={review.id} className="p-5 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-full shrink-0 border-2 border-white shadow-sm"
                      style={{ background: review.avatar }}
                    />
                    <div>
                      <h4 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
                        {review.author}
                        {review.verified && (
                          <span className="bg-emerald-100 text-emerald-600 text-[9px] uppercase font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            <ShieldCheck className="w-3 h-3" /> Verificado
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-gray-400">{review.date}</p>
                    </div>
                  </div>
                </div>

                <div className="flex mb-3 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3.5 h-3.5 ${i < review.rating ? 'text-amber-500 fill-amber-500' : 'text-gray-300 fill-gray-300'}`} 
                    />
                  ))}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  "{review.comment}"
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center border-t border-gray-100 pt-8">
            <button className="px-6 py-2.5 bg-white border border-gray-200 text-navy-900 font-bold rounded-xl text-sm hover:border-navy-200 hover:bg-gray-50 transition-all">
              Ver todas as {product.reviews} avaliações
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
