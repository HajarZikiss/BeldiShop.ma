
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCTS } from '../data/products.js';
import { ProductCard } from '../components/products/ProductCard.jsx';
import { Search, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

const CATEGORIES = ["Tous", "Cuisine", "Mode", "Décoration", "Artisanat"];

export const Products = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('search');
    if (q) setSearchQuery(q);
  }, [location.search]);

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter(p => {
      const matchCategory = selectedCategory === "Tous" || p.category === selectedCategory;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchPrice = maxPrice === "" ? true : p.price <= maxPrice;
      return matchCategory && matchSearch && matchPrice;
    });

    if (sortOption === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sortOption === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sortOption === "name-asc") result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [selectedCategory, searchQuery, sortOption, maxPrice]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("Tous");
    setMaxPrice(10000);
    setSortOption("default");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-20 text-center space-y-4">
        <h1 className="text-6xl md:text-8xl font-serif text-royal italic leading-none">{t.nav.shop} <span className="text-terracotta">Beldi</span></h1>
        <p className="text-lg text-royal/40 uppercase tracking-[0.4em] font-black">{t.shop.all}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        <aside className="hidden lg:block w-72 space-y-12">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-royal">{t.shop.categories}</h3>
                {(selectedCategory !== "Tous" || searchQuery || maxPrice !== 10000) && (
                    <button onClick={resetFilters} className="text-[10px] font-bold text-terracotta uppercase tracking-widest hover:underline">{t.shop.reset}</button>
                )}
            </div>
            
            <div className="flex flex-col space-y-3">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left text-sm font-medium py-1 transition-all flex items-center justify-between group ${selectedCategory === cat ? 'text-terracotta' : 'text-royal/60 hover:text-royal'}`}
                >
                  <span>{cat}</span>
                  <div className={`w-1.5 h-1.5 rounded-full bg-terracotta transition-all ${selectedCategory === cat ? 'opacity-100 scale-100' : 'opacity-0 scale-0 group-hover:opacity-30 group-hover:scale-100'}`}></div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-8 border-t border-royal/5">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-royal">{t.shop.price}</h3>
            <div className="relative">
              <input 
                type="number" 
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="Ex: 5000"
                className="w-full pl-4 pr-12 py-3 bg-white border border-royal/10 rounded-xl focus:ring-2 focus:ring-terracotta/20 outline-none font-bold text-royal shadow-sm transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-royal/30 uppercase tracking-widest pointer-events-none">DH</span>
            </div>
          </div>
        </aside>

        <main className="flex-grow">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-12">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-royal/20" size={18} />
              <input 
                type="text" 
                placeholder={t.tooltips.search}
                className="w-full pl-12 pr-4 py-4 bg-white border border-royal/5 rounded-full focus:ring-4 focus:ring-royal/5 outline-none transition-all shadow-sm font-medium text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto">
              <button 
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden flex items-center justify-center p-4 bg-white border border-royal/5 rounded-full text-royal"
              >
                <SlidersHorizontal size={20} />
              </button>
              <div className="relative group w-full sm:w-56">
                <select 
                  className="w-full appearance-none bg-white border border-royal/5 rounded-full px-6 py-4 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer pr-10 shadow-sm"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="default">{t.shop.sort}</option>
                  <option value="price-asc">Prix Croissant</option>
                  <option value="price-desc">Prix Décroissant</option>
                  <option value="name-asc">Nom A-Z</option>
                </select>
                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-royal/40" size={16} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-12">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-40 flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 bg-royal/5 rounded-full flex items-center justify-center text-royal/20">
                    <Search size={40} />
                </div>
                <h3 className="text-3xl font-serif text-royal italic">{t.shop.empty}</h3>
                <button 
                  onClick={resetFilters} 
                  className="bg-royal text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all"
                >
                  {t.shop.reset}
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      {showMobileFilters && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm lg:hidden flex justify-end">
            <div className="w-80 h-full bg-white p-8 space-y-12 animate-slide-left">
                <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-serif text-royal italic">Filtres</h3>
                    <button onClick={() => setShowMobileFilters(false)} className="p-2 text-royal hover:text-terracotta transition-colors">
                        <X size={24} />
                    </button>
                </div>
                <div className="space-y-8">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-royal/30">Catégories</h4>
                    <div className="flex flex-col space-y-4">
                        {CATEGORIES.map(cat => (
                            <button key={cat} onClick={() => {setSelectedCategory(cat); setShowMobileFilters(false);}} className={`text-left text-lg font-serif ${selectedCategory === cat ? 'text-terracotta' : 'text-royal'}`}>{cat}</button>
                        ))}
                    </div>
                </div>
                <button onClick={() => {resetFilters(); setShowMobileFilters(false);}} className="w-full py-4 border border-royal text-royal font-black text-[10px] uppercase tracking-widest rounded-full">{t.shop.reset}</button>
            </div>
        </div>
      )}
    </div>
  );
};
