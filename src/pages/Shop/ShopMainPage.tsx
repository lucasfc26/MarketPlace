import { Search, MapPin, ChevronRight, Filter, Star } from 'lucide-react';
import { useState } from 'react';

interface ShopMainPageProps {
  onNavigate: (page: string) => void;
}

const CATEGORIES = [
  'Moda',
  'Acessórios',
  'Calçados',
  'Esportes',
  'Beleza',
  'Tecnologia',
  'Decoração'
];

const RATINGS = [5, 4, 3, 2, 1];

const MOCK_SHOPS = [
  { id: 1, name: 'Boutique Elegance', category: 'MODA', location: 'Fortaleza', rating: 5, reviews: 210, image: '👗' },
  { id: 2, name: 'Tech World', category: 'TECNOLOGIA', location: 'Fortaleza', rating: 4, reviews: 156, image: '📱' },
  { id: 3, name: 'Glow Beauty', category: 'BELEZA', location: 'Eusébio', rating: 5, reviews: 89, image: '💄' },
  { id: 4, name: 'Action Sports', category: 'ESPORTES', location: 'Fortaleza', rating: 3, reviews: 45, image: '🏋️‍♂️' },
  { id: 5, name: 'Step Soft', category: 'CALCADOS', location: 'Aquiraz', rating: 4, reviews: 112, image: '👟' },
  { id: 6, name: 'Urban Style', category: 'MODA', location: 'Fortaleza', rating: 2, reviews: 28, image: '🧢' },
  { id: 7, name: 'Home Sweet Home', category: 'DECORACAO', location: 'Fortaleza', rating: 5, reviews: 167, image: '🏠' },
  { id: 8, name: 'Gadget Hub', category: 'TECNOLOGIA', location: 'Eusébio', rating: 4, reviews: 94, image: '🎧' },
];

export default function ShopMainPage({ onNavigate }: ShopMainPageProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredShops = MOCK_SHOPS.filter(shop => {
    const matchesSearch = shop.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category matching
    const normalize = (s: string) => s.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const shopCategoryStr = normalize(shop.category);
    const categoryMatchesSelected = selectedCategories.length === 0 || 
      selectedCategories.some(c => normalize(c) === shopCategoryStr);
    
    // Exact Rating matching (as requested)
    const matchesRating = selectedRating === null || shop.rating === selectedRating;
    
    return matchesSearch && categoryMatchesSelected && matchesRating;
  });

  return (
    <div className="min-h-screen bg-white md:bg-gray-50/50 flex flex-col pt-6 md:pt-8 pb-16">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="hidden md:flex items-center text-sm text-gray-500 mb-8">
          <button onClick={() => onNavigate('home')} className="hover:text-navy-900 transition-colors">Home</button>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-navy-900">Lojas</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Mobile Filter Button */}
          <button 
            className="lg:hidden w-full flex items-center justify-center gap-2 bg-white border border-gray-200 py-3 px-4 rounded-xl text-navy-900 font-medium mb-2 shadow-sm"
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          >
            <Filter className="w-5 h-5" />
            Filtros
          </button>

          {/* Sidebar Filters */}
          <aside className={`w-full lg:w-56 shrink-0 space-y-6 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white md:bg-transparent lg:p-0 p-4 rounded-xl md:rounded-none">
              
              {/* Categories */}
              <div className="mb-8">
                <h3 className="text-base font-bold text-navy-900 mb-5">Categorias</h3>
                <div className="space-y-3.5">
                  {CATEGORIES.map(category => (
                    <label key={category} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input 
                          type="checkbox" 
                          className="peer appearance-none w-4 h-4 border border-gray-400 rounded-sm text-navy-900 checked:bg-navy-900 checked:border-navy-900 focus:ring-navy-900 focus:ring-2 focus:ring-offset-2 transition-all cursor-pointer"
                          checked={selectedCategories.includes(category)}
                          onChange={() => toggleCategory(category)}
                        />
                        <svg
                          className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700 group-hover:text-navy-900 transition-colors select-none">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Exact Star Ratings */}
              <div>
                <h3 className="text-base font-bold text-navy-900 mb-5">Avaliação Exata</h3>
                <div className="space-y-3">
                  <button 
                    className={`flex items-center gap-2 text-sm w-full text-left transition-all p-2 rounded-lg ${selectedRating === null ? 'bg-navy-900 text-white font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => setSelectedRating(null)}
                  >
                    Todas as avaliações
                  </button>
                  {RATINGS.map(rating => (
                    <button 
                      key={rating}
                      className={`flex items-center justify-between text-sm w-full text-left transition-all p-2 rounded-lg ${selectedRating === rating ? 'bg-navy-900 text-white font-bold shadow-md scale-105' : 'text-gray-600 hover:bg-gray-100'}`}
                      onClick={() => setSelectedRating(rating === selectedRating ? null : rating)}
                    >
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < rating ? (selectedRating === rating ? 'text-amber-300 fill-amber-300' : 'text-amber-400 fill-amber-400') : (selectedRating === rating ? 'text-navy-700' : 'text-gray-200')}`} 
                          />
                        ))}
                      </div>
                      <span className={`text-[10px] ${selectedRating === rating ? 'text-navy-200' : 'text-gray-400'}`}>Apenas {rating}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 w-full bg-white rounded-2xl md:p-6 lg:bg-transparent lg:p-0">
            
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-navy-900">Lojas Parceiras</h1>
                <p className="text-sm text-gray-500 mt-1">{filteredShops.length} lojas encontradas</p>
              </div>
              
              <div className="relative w-full md:w-80 mt-2 md:mt-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar lojas pelo nome..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-navy-200 focus:border-navy-300 shadow-sm transition-all"
                />
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredShops.map(shop => (
                <div key={shop.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-navy-100 transition-all duration-300 group cursor-pointer flex flex-col p-4">
                  {/* Shop Image / Logo Area */}
                  <div className="relative h-44 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center overflow-hidden mb-4 border border-gray-50">
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[9px] font-bold tracking-wider text-navy-900 rounded-full z-10 shadow-sm uppercase border border-gray-100">
                      {shop.category}
                    </span>
                    <span className="text-6xl group-hover:scale-110 transition-all duration-500 transform">{shop.image}</span>
                  </div>
                  
                  {/* Details */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-bold text-navy-900 group-hover:text-amber-600 transition-colors">{shop.name}</h3>
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-bold text-amber-700">{shop.rating}.0</span>
                      </div>
                    </div>
                    
                    <p className="text-[10px] text-gray-400 mb-3 flex items-center gap-1">
                      <span className="font-medium text-gray-500">{shop.reviews} avaliações</span>
                    </p>
                    
                    <div className="flex items-center gap-1.5 text-gray-500 mb-5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="text-xs">{shop.location}</span>
                    </div>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        // Navigating to the shop store page
                        onNavigate('shop-store'); 
                      }}
                      className="mt-auto w-full py-2.5 bg-navy-900 text-white rounded-lg text-xs font-bold tracking-wide hover:bg-navy-800 transition-all shadow-sm flex items-center justify-center gap-2 group/btn"
                    >
                      VISITAR LOJA
                      <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredShops.length === 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center mt-6 shadow-sm">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">Nenhuma loja encontrada</h3>
                <p className="text-gray-500 max-w-xs mx-auto">Não encontramos lojas com os filtros selecionados no momento.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategories([]);
                    setSelectedRating(null);
                  }}
                  className="mt-8 px-8 py-3 bg-navy-900 text-white rounded-xl text-sm font-bold hover:bg-navy-800 transition-all shadow-md active:scale-95"
                >
                  Limpar todos os filtros
                </button>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
