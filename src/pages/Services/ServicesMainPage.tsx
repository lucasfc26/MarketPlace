import { Search, MapPin, ChevronRight, Filter, Star } from 'lucide-react';
import { useState } from 'react';

interface ServicesMainPageProps {
  onNavigate: (page: string, data?: { serviceName?: string }) => void;
}

const CATEGORIES = [
  'Limpeza',
  'Manutencao',
  'Instalacao',
  'Estetica',
  'Aulas e Cursos'
];

const RATINGS = [5, 4, 3, 2, 1];

const MOCK_SERVICES = [
  { id: 1, name: 'Consultoria de Ar Condicionado Premium', provider: 'Marcus Sterling', category: 'MANUTENCAO', location: 'Fortaleza', rating: 5, reviews: 124, price: 125, image: '🔧' },
  { id: 2, name: 'Limpeza Residencial Profunda', provider: 'Clean Home', category: 'LIMPEZA', location: 'Fortaleza', rating: 4, reviews: 89, price: 150, image: '🧹' },
  { id: 3, name: 'Instalação de Ar Condicionado', provider: 'Clima Norte', category: 'INSTALACAO', location: 'Eusebio', rating: 5, reviews: 210, price: 200, image: '❄️' },
  { id: 4, name: 'Design de Sobrancelhas', provider: 'Studio Bela', category: 'ESTETICA', location: 'Fortaleza', rating: 5, reviews: 340, price: 60, image: '✨' },
  { id: 5, name: 'Aulas de Violão Iniciante', provider: 'Música & Arte', category: 'AULAS E CURSOS', location: 'Fortaleza', rating: 4, reviews: 45, price: 80, image: '🎸' },
  { id: 6, name: 'Manutenção de Computadores', provider: 'Tech Fix', category: 'MANUTENCAO', location: 'Aquiraz', rating: 3, reviews: 12, price: 100, image: '💻' },
];

export default function ServicesMainPage({ onNavigate }: ServicesMainPageProps) {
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

  const filteredServices = MOCK_SERVICES.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.provider.toLowerCase().includes(searchQuery.toLowerCase());
    
    const serviceCategoryStr = service.category.toUpperCase();
    
    // Simplistic category matching
    const categoryMatchesSelected = selectedCategories.map(c => c.toUpperCase().replace('Ó', 'O').replace('Ç', 'C').replace('Ã', 'A').replace('É', 'E'));
    const matchesCategory = selectedCategories.length === 0 || categoryMatchesSelected.includes(serviceCategoryStr);
    
    // Rating matching - we show anything >= the exact selected stars if they want a minimum, or just exact match. 
    // Usually people filter by 'at least X stars'. Let's do >= match.
    const matchesRating = selectedRating === null || service.rating >= selectedRating;
    
    return matchesSearch && matchesCategory && matchesRating;
  });

  return (
    <div className="min-h-screen bg-white md:bg-gray-50/50 flex flex-col pt-6 md:pt-8 pb-16">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="hidden md:flex items-center text-sm text-gray-500 mb-8">
          <button onClick={() => onNavigate('home')} className="hover:text-navy-900 transition-colors">Home</button>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-navy-900">Serviços</span>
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

              {/* Ratings */}
              <div>
                <h3 className="text-base font-bold text-navy-900 mb-5">Qualidade Mínima</h3>
                <div className="space-y-3.5">
                  <button 
                    className={`flex items-center gap-2 text-sm w-full text-left transition-colors ${selectedRating === null ? 'font-bold text-navy-900' : 'text-gray-600 hover:text-navy-900'}`}
                    onClick={() => setSelectedRating(null)}
                  >
                    Qualquer qualificação
                  </button>
                  {RATINGS.map(rating => (
                    <button 
                      key={rating}
                      className={`flex items-center gap-2 text-sm w-full text-left transition-colors ${selectedRating === rating ? 'font-bold text-navy-900 bg-gray-50 -ml-2 p-2 rounded-lg' : 'text-gray-600 hover:text-navy-900'}`}
                      onClick={() => setSelectedRating(rating)}
                    >
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                      <span className="ml-1 text-xs text-gray-400">& acima</span>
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
                <h1 className="text-2xl font-bold text-navy-900">Serviços Especializados</h1>
                <p className="text-sm text-gray-500 mt-1">{filteredServices.length} serviços encontrados</p>
              </div>
              
              <div className="relative w-full md:w-80 mt-2 md:mt-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar serviços..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-navy-200 focus:border-navy-300 shadow-sm transition-all"
                />
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredServices.map(service => (
                <div key={service.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-gray-200 transition-all duration-300 group cursor-pointer flex flex-col pt-4 px-4 pb-4">
                  {/* Image/Placeholder Area */}
                  <div className="relative h-40 bg-gradient-to-br from-navy-50 to-navy-100 rounded-lg flex items-center justify-center overflow-hidden mb-4">
                    <span className="absolute top-3 right-3 bg-white px-3 py-1 text-[9px] font-bold tracking-wider text-navy-900 rounded-full z-10 shadow-sm uppercase">
                      {service.category}
                    </span>
                    <span className="text-5xl opacity-80 group-hover:scale-110 transition-all duration-500">{service.image}</span>
                  </div>
                  
                  {/* Details Area */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-navy-900">{service.rating}.0</span>
                      <span className="text-[10px] text-gray-400">({service.reviews})</span>
                    </div>
                    <h3 className="text-base font-bold text-navy-900 leading-tight mb-1">{service.name}</h3>
                    <p className="text-xs text-gray-500 mb-3">por <span className="font-semibold text-navy-700">{service.provider}</span></p>
                    
                    <div className="flex items-center gap-1.5 text-gray-500 mb-5">
                      <MapPin className="w-3 h-3" />
                      <span className="text-[11px]">{service.location}</span>
                    </div>
                    
                    <div className="mt-auto border-t border-gray-100 pt-4 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-medium">A partir de</span>
                        <span className="text-lg font-bold text-navy-900">R$ {service.price}</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate('services-schedule', { serviceName: service.name });
                        }}
                        className="py-2 px-4 bg-navy-900 text-white rounded-lg text-xs font-semibold hover:bg-navy-800 transition-colors duration-300"
                      >
                        AGENDAR
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredServices.length === 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center mt-6">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">Nenhum serviço encontrado</h3>
                <p className="text-gray-500">Tente ajustar seus filtros de categoria, avaliação ou termo de busca.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategories([]);
                    setSelectedRating(null);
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
