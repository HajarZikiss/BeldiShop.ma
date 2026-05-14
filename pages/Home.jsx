
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products.js';
import { ProductCard } from '../components/products/ProductCard.jsx';
import { ArrowRight, ShieldCheck, Truck, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const { t, isRTL, language } = useLanguage();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/souk-marketplace.jpg"
            alt="Artisanat Marocain"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-royal-dark/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-royal-dark/60 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center space-y-8 fade-in">
          <div className="max-w-4xl space-y-6">
            <span className="text-saffron font-bold uppercase tracking-[0.4em] text-xs block mb-4">
              {t.hero.heritage}
            </span>
            <h1 className="text-6xl md:text-8xl font-serif text-white leading-tight drop-shadow-2xl italic">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-serif italic max-w-2xl mx-auto leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>
          <div className="pt-4">
            <Link 
              to="/boutique" 
              className="inline-block bg-saffron text-royal-dark px-12 py-5 rounded-full text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white transition-all transform hover:scale-105 shadow-2xl"
            >
              {t.hero.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`flex flex-col md:flex-row justify-between items-end mb-20 gap-8 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
            <div className={`space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}>
              <span className="text-terracotta font-black uppercase tracking-[0.3em] text-[10px] block">
                {t.shop.exclusive}
              </span>
              <h2 className="text-5xl md:text-7xl font-serif text-royal-dark leading-none">
                {language === 'ar' ? 'منتجاتنا' : 'Nos Produits'} <span className="text-terracotta italic">{t.shop.vedettes}</span>
              </h2>
            </div>
            <Link to="/boutique" className={`group flex items-center space-x-6 text-royal-dark font-black uppercase text-[10px] tracking-[0.3em] pb-3 border-b-2 border-royal/5 hover:border-terracotta transition-all ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <span>{t.shop.explore}</span>
              <ArrowRight className={`group-hover:${isRTL ? '-translate-x-3' : 'translate-x-3'} transition-transform`} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Narrative Section (Chaque objet raconte une histoire) */}
      <section className="bg-royal-dark py-32 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full zellige-pattern opacity-5"></div>
        <div className={`max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
            <div className={`space-y-12 ${isRTL ? 'text-right' : 'text-left'}`}>
              <div className="space-y-6">
                <span className="text-saffron font-black uppercase tracking-[0.4em] text-[10px] block">
                  {t.narrative.badge}
                </span>
                <h2 className="text-5xl md:text-7xl font-serif italic leading-[0.9]">
                  {t.narrative.titleStart} <br /> 
                  {t.narrative.titleEnd} <span className="text-saffron">{t.narrative.titleSaffron}</span>
                </h2>
              </div>
              <p className={`text-xl md:text-2xl text-white/70 leading-relaxed font-serif italic border-${isRTL ? 'r' : 'l'}-4 border-saffron/30 p${isRTL ? 'r' : 'l'}-8`}>
                "{t.narrative.quote}"
              </p>
            </div>
            <div className="relative">
               <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white/5">
                  <img src="/images/artisan-working.jpg" alt="Artisan" className="w-full h-full object-cover" />
               </div>
            </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-[#FAFAFA] py-32 border-y border-royal/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { icon: <ShieldCheck />, key: 'authenticity' },
            { icon: <Truck />, key: 'delivery' },
            { icon: <Award />, key: 'excellence' }
          ].map((item) => (
            <div key={item.key} className="flex flex-col items-center text-center space-y-6 group">
              <div className="w-20 h-20 bg-white shadow-xl text-royal rounded-3xl flex items-center justify-center group-hover:bg-royal group-hover:text-white transition-all transform group-hover:-translate-y-2">
                {React.cloneElement(item.icon, { size: 32 })}
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-black text-royal-dark uppercase tracking-[0.3em]">{t.reassurance[item.key].title}</h3>
                <p className="text-royal/60 text-sm leading-relaxed max-w-[250px]">{t.reassurance[item.key].desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
