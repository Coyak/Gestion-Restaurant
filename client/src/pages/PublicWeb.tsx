import React, { useEffect, useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { ReservationModal } from '../components/ReservationModal';
import type { Category, Product } from '../types';
import { getCategoriesApi, getProductsApi } from '../services/api';
import { Search, Utensils, Leaf, Wheat, MapPin, Phone, Mail, Clock, Calendar, Sparkles } from 'lucide-react';

interface PublicWebProps {
  onNavigateAdmin: () => void;
}

export const PublicWeb: React.FC<PublicWebProps> = ({ onNavigateAdmin }) => {
  const { config } = useConfig();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterVegan, setFilterVegan] = useState<boolean>(false);
  const [filterVegetarian, setFilterVegetarian] = useState<boolean>(false);
  const [filterGlutenFree, setFilterGlutenFree] = useState<boolean>(false);

  // Reservation modal state
  const [isReservationOpen, setIsReservationOpen] = useState<boolean>(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [catsData, prodsData] = await Promise.all([getCategoriesApi(), getProductsApi()]);
      setCategories(catsData);
      setProducts(prodsData);
    } catch (err) {
      console.error('Error loading menu data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filtered Products logic
  const filteredProducts = products.filter((product) => {
    // Category match
    if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) {
      return false;
    }
    // Search query match
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      if (!matchName && !matchDesc) return false;
    }
    // Dietary match
    if (filterVegan && !product.isVegan) return false;
    if (filterVegetarian && !product.isVegetarian && !product.isVegan) return false;
    if (filterGlutenFree && !product.isGlutenFree) return false;

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <Header
        onOpenReservation={() => setIsReservationOpen(true)}
        onNavigateAdmin={onNavigateAdmin}
      />

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        {/* Background Overlay Graphic */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none bg-cover bg-center"
          style={{ backgroundImage: `url(${config.logoUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-brand-primary/20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center md:text-left space-y-4">
            <div className="inline-flex items-center space-x-2 bg-brand-primary/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-brand-primary/30 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
              <span>Experiencia Gastronómica Destacada</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {config.name}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              {config.description}
            </p>

            <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-4">
              <button
                onClick={() => setIsReservationOpen(true)}
                className="bg-brand-primary text-white font-bold text-base px-6 py-3.5 rounded-full shadow-lg shadow-brand-primary/30 hover:opacity-90 active:scale-95 transition-all flex items-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Reservar una Mesa Ahora</span>
              </button>

              <a
                href="#menu-section"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-medium text-base px-6 py-3.5 rounded-full border border-white/20 transition-all flex items-center space-x-2"
              >
                <Utensils className="w-5 h-5" />
                <span>Explorar la Carta</span>
              </a>
            </div>
          </div>

          {/* Restaurant Card Preview */}
          <div className="w-full md:w-80 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl text-slate-200 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white border-b border-white/10 pb-2">Información del Local</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <span>{config.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span>{config.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span>{config.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span>Abierto hoy de 12:30 a 23:00 hrs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content (Menu Section) */}
      <main id="menu-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        {/* Search & Dietary Filters Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Buscar platillo por nombre o ingrediente..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
              />
            </div>

            {/* Dietary Filter Buttons */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
              <button
                onClick={() => setFilterVegan(!filterVegan)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-all ${
                  filterVegan
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>Vegano</span>
              </button>

              <button
                onClick={() => setFilterVegetarian(!filterVegetarian)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-all ${
                  filterVegetarian
                    ? 'bg-emerald-700 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>Vegetariano</span>
              </button>

              <button
                onClick={() => setFilterGlutenFree(!filterGlutenFree)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-all ${
                  filterGlutenFree
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Wheat className="w-3.5 h-3.5" />
                <span>Sin Gluten</span>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 pt-2 scrollbar-none border-t border-slate-100">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 text-sm font-semibold rounded-xl whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              Todos los Platos ({products.length})
            </button>

            {categories.map((cat) => {
              const count = products.filter((p) => p.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 text-sm font-semibold rounded-xl whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-brand-primary text-white shadow-sm'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid */}
        {loading ? (
          <div className="py-20 text-center space-y-3">
            <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-slate-500 text-sm font-medium">Cargando nuestra carta gastronómica...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 space-y-3">
            <Utensils className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No se encontraron productos</h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Intenta cambiar los términos de búsqueda o limpiar los filtros seleccionados.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setFilterVegan(false);
                setFilterVegetarian(false);
                setFilterGlutenFree(false);
              }}
              className="mt-2 text-xs font-semibold text-brand-primary underline hover:opacity-80"
            >
              Limpiar todos los filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      {/* Reservation CTA Banner */}
      <section className="bg-gradient-to-r from-brand-primary to-rose-700 text-white py-12 px-4 text-center space-y-4">
        <h2 className="text-3xl font-extrabold tracking-tight">¿Planeas una ocasión especial?</h2>
        <p className="text-rose-100 max-w-xl mx-auto text-sm sm:text-base">
          Asegura tu mesa en {config.name} con anticipación y disfruta de un servicio excepcional.
        </p>
        <button
          onClick={() => setIsReservationOpen(true)}
          className="bg-white text-slate-900 font-bold px-8 py-3.5 rounded-full shadow-2xl hover:bg-slate-100 transition-colors inline-flex items-center space-x-2"
        >
          <Calendar className="w-5 h-5 text-brand-primary" />
          <span>Solicitar Reserva Online</span>
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-900 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-3">
            <img src={config.logoUrl} alt={config.name} className="w-8 h-8 rounded-full object-cover" />
            <span className="font-bold text-white text-base">{config.name}</span>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {config.name}. Desarrollado con tecnología SaaS White-Label.
          </p>
          <button
            onClick={onNavigateAdmin}
            className="text-xs text-slate-500 hover:text-slate-300 underline"
          >
            Acceso Administración
          </button>
        </div>
      </footer>

      {/* Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
};
