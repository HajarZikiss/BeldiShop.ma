
import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Landmark, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export const About = () => {
  const { t, isRTL, language } = useLanguage();

  if (!t || !t.about) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-off-white">
        <div className="w-16 h-16 border-4 border-royal/20 border-t-terracotta rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col fade-in">
      {/* Hero Section - Majestic Architecture */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/souk-marketplace.jpg" 
            alt="Palais Marocain"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-royal/40 backdrop-blur-[1px]"></div>
        </div>
        <div className="relative z-10 text-center px-4 space-y-6">
          <span className="text-saffron font-black uppercase tracking-[0.4em] text-xs block mb-4 drop-shadow-lg">
            {language === 'ar' ? 'تراثنا الخالد' : 'Notre Héritage Immuable'}
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-white leading-tight drop-shadow-2xl font-bold italic">
            {language === 'ar' ? 'فن العيش' : "L'Art de Vivre"} <br /> 
            <span className="text-saffron">{language === 'ar' ? 'المغربي الأصيل' : 'Marocain Authentique'}</span>
          </h1>
        </div>
      </section>

      {/* Mission Section - Artisan Close-up */}
      <section className="py-32 bg-white">
        <div className={`max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center ${isRTL ? 'text-right' : 'text-left'}`}>
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-terracotta font-black uppercase tracking-[0.3em] text-[10px] block">
                {language === 'ar' ? 'رسالتنا' : 'Notre Mission'}
              </span>
              <h2 className="text-5xl md:text-6xl font-serif text-royal leading-tight font-bold italic">
                {t.about.missionTitle}
              </h2>
            </div>
            <div className="space-y-8 text-xl text-royal/70 font-medium leading-relaxed font-serif italic">
              <p className={`border-${isRTL ? 'r' : 'l'}-4 border-terracotta/20 p${isRTL ? 'r' : 'l'}-8`}>{t.about.missionP1}</p>
              <p>{t.about.missionP2}</p>
              <div className="pt-6 border-t border-royal/5">
                <p className="font-black text-royal text-2xl uppercase tracking-tighter not-italic">
                  {t.about.missionP3}
                </p>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-off-white transform rotate-2 group-hover:rotate-0 transition-transform duration-1000">
              <img 
                src="/images/blog-tannerie.jpg" 
                alt="Travail manuel artisan"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>
            <div className={`absolute -bottom-12 ${isRTL ? '-right-12' : '-left-12'} bg-saffron p-10 rounded-[2.5rem] shadow-2xl hidden md:block max-w-xs border-4 border-white z-20`}>
              <Sparkles className="text-royal mb-4" size={40} />
              <p className="text-royal font-black text-xl leading-tight uppercase tracking-tight">
                {language === 'ar' ? 'صناعة يدوية مغربية 100٪' : '100% Artisanat Marocain Fait-main'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section - Product Context */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-500">
              <img src="/images/tajine-safi.jpg" className="w-full h-full object-cover" alt="Ceramics" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg mt-12 hover:-translate-y-2 transition-transform duration-500">
              <img src="/images/lanterne-cuivre.jpg" className="w-full h-full object-cover" alt="Leather" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-500">
              <img src="/images/tapis-ouarain.jpg" className="w-full h-full object-cover" alt="Rug" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg mt-12 hover:-translate-y-2 transition-transform duration-500">
              <img src="/images/pouf-cuir.jpg" className="w-full h-full object-cover" alt="Lantern" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-royal text-white zellige-pattern relative overflow-hidden text-center">
        <div className="max-w-5xl mx-auto px-6 space-y-16 relative z-10">
          <h2 className="text-6xl md:text-8xl font-serif italic font-bold leading-tight">
            {t.about.cta}
          </h2>
          <div className="pt-4">
             <Link to="/boutique" className="inline-block bg-saffron text-royal-dark px-20 py-8 rounded-full text-sm font-black uppercase tracking-[0.4em] hover:bg-white transition-all shadow-2xl transform hover:scale-105 active:scale-95">
                {t.nav.shop}
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
