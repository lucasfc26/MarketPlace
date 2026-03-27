import { Search, MapPin, ChevronRight, Filter } from 'lucide-react';
import { useState } from 'react';

interface ExplorerPageProps {
  onNavigate: (page: string) => void;
}

const CATEGORIES = [
  'Moda',
  'Acessorios',
  'Calcados',
  'Esportes',
  'Beleza',
  'Tecnologia',
  'Casa e Decoracao'
];

const MOCK_STORES = [
  { id: 1, name: 'Loja 2', category: 'MODA', location: 'Fortaleza', image: '👕' },
  { id: 2, name: 'Tech Store', category: 'TECNOLOGIA', location: 'Fortaleza', image: '💻' },
  { id: 3, name: 'Beauty Mix', category: 'BELEZA', location: 'Eusebio', image: '💄' },
  { id: 4, name: 'Sports Point', category: 'ESPORTES', location: 'Fortaleza', image: '⚽' },
  { id: 5, name: 'Shoes & Co', category: 'CALCADOS', location: 'Aquiraz', image: '👟' },
  { id: 6, name: 'Acessorios Vip', category: 'ACESSORIOS', location: 'Fortaleza', image: '💍' },
];

export default function ExplorerPage({ onNavigate }: ExplorerPageProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredStores = MOCK_STORES.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase());
    const storeCategoryStr = store.category.toUpperCase();
    
    // Check if store category matches any selected category (ignoring case/accents for simpler matching)
    // Here we just map our simple mock categories to uppercase match
    const categoryMatchesSelected = selectedCategories.map(c => c.toUpperCase().replace('Ó', 'O').replace('Ç', 'C').replace('Ã', 'A').replace('É', 'E'));
    
    const matchesCategory = selectedCategories.length === 0 || categoryMatchesSelected.includes(storeCategoryStr);
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white md:bg-gray-50/50 flex flex-col pt-6 md:pt-8 pb-16">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="hidden md:flex items-center text-sm text-gray-500 mb-8">
          <button onClick={() => onNavigate('home')} className="hover:text-navy-900 transition-colors">Home</button>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-navy-900">Explorar</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Mobile Filter Button */}
          <button 
            className="lg:hidden w-full flex items-center justify-center gap-2 bg-white border border-gray-200 py-3 px-4 rounded-xl text-navy-900 font-medium mb-2 shadow-sm"
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          >
            <Filter className="w-5 h-5" />
            Filtros e Categorias
          </button>

          {/* Sidebar Filters */}
          <aside className={`w-full lg:w-56 shrink-0 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white md:bg-transparent lg:p-0 p-4 rounded-xl md:rounded-none">
              <h3 className="text-base font-bold text-navy-900 mb-5">
                Categorias
              </h3>
              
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
          </aside>

          {/* Main Content */}
          <div className="flex-1 w-full bg-white rounded-2xl md:p-6 lg:bg-transparent lg:p-0">
            
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-navy-900">Explorar Lojas</h1>
                <p className="text-sm text-gray-500 mt-1">{filteredStores.length} lojas encontradas</p>
              </div>
              
              <div className="relative w-full md:w-80 mt-2 md:mt-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar lojas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-navy-200 focus:border-navy-300 shadow-sm transition-all"
                />
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredStores.map(store => (
                <div key={store.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-gray-200 transition-all duration-300 group cursor-pointer flex flex-col pt-4 px-4 pb-4">
                  {/* Image/Placeholder Area */}
                  <div className="relative h-40 bg-[#e7e1d3] rounded-lg flex items-center justify-center overflow-hidden mb-4">
                    <span className="absolute top-3 right-3 bg-white px-3 py-1 text-[9px] font-bold tracking-wider text-navy-900 rounded-full z-10 shadow-sm uppercase">
                      {store.category}
                    </span>
                    <span className="text-5xl opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">{store.image}</span>
                  </div>
                  
                  {/* Details Area */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-base font-bold text-navy-900 mb-1">{store.name}</h3>
                    <div className="flex items-center gap-1.5 text-gray-500 mb-5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="text-xs">{store.location}</span>
                    </div>
                    
                    <div className="mt-auto">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate('shop');
                        }}
                        className="w-full py-2 bg-transparent border border-gray-200 hover:border-navy-900 hover:bg-navy-900 text-navy-900 hover:text-white rounded-lg text-xs font-semibold tracking-wide transition-colors duration-300 flex items-center justify-center"
                      >
                        VER LOJA
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredStores.length === 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center mt-6">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">Nenhuma loja encontrada</h3>
                <p className="text-gray-500">Tente ajustar seus filtros ou termo de busca.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategories([]);
                  }}
                  className="mt-6 px-6 py-2 bg-navy-900 text-white rounded-lg text-sm font-semibold hover:bg-navy-800 transition-colors"
                >
                  Limpar Filtros
                </button>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
