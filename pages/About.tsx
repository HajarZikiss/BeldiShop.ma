
import React from 'react';
// Fix: Use namespace import for react-router-dom to resolve "no exported member" errors in some environments
import * as ReactRouterDOM from 'react-router-dom';
import { Award, Users, Landmark, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const { Link } = ReactRouterDOM as any;

export const About: React.FC = () => {
  const { t, isRTL, language } = useLanguage();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1539667468225-bda0c3c21e96?auto=format&fit=crop&q=80&w=2000" 
            alt="Moroccan Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-royal/40 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-saffron font-bold uppercase tracking-[0.3em] text-sm mb-4 block drop-shadow-lg">
            {language === 'ar' ? 'تراثنا' : 'Notre Héritage'}
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight drop-shadow-2xl">
            {language === 'ar' ? 'فن العيش' : "L'Art de Vivre"} <br /> <span className="italic text-saffron">{language === 'ar' ? 'المغربي' : 'Marocain'}</span>
          </h1>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className={`max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${isRTL ? 'text-right' : 'text-left'}`}>
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif text-royal leading-tight">
              {t.about.missionTitle.split(',')[0]}, <br />
              <span className="text-terracotta italic">{t.about.missionTitle.split(',')[1]}</span>
            </h2>
            <div className="space-y-6 text-lg text-royal/70 font-light leading-relaxed">
              <p>{t.about.missionP1}</p>
              <p>{t.about.missionP2}</p>
              <p className="font-medium text-royal">{t.about.missionP3}</p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl arabesque-arch">
              <img 
                src="https://images.unsplash.com/photo-1544015759-440590387349?auto=format&fit=crop&q=80&w=1200" 
                alt="Artisan hands"
                className="w-full h-full object-cover"
              />
            </div>
            <div className={`absolute -bottom-10 ${isRTL ? '-right-10' : '-left-10'} bg-saffron p-8 rounded-3xl shadow-xl hidden md:block max-w-xs`}>
              <Sparkles className="text-royal mb-4" size={32} />
              <p className="text-royal font-bold text-lg leading-snug">
                {language === 'ar' ? 'مصنوع يدوياً بنسبة 100٪ من قبل تعاونيات محلية' : '100% Fait-main par des coopératives locales'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-[#FAFAFA] zellige-pattern">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-serif text-royal mb-6">{t.about.commitmentTitle}</h2>
            <p className="text-royal/60">{t.about.commitmentDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-12 rounded-[2rem] shadow-sm border border-royal/5 text-center space-y-6 hover:shadow-xl transition-all group">
              <div className="w-20 h-20 bg-royal/5 text-royal rounded-full flex items-center justify-center mx-auto group-hover:bg-royal group-hover:text-white transition-colors">
                <Award size={36} />
              </div>
              <h3 className="text-2xl font-serif text-royal font-bold">{t.reassurance.authenticity.title}</h3>
              <p className="text-royal/60 leading-relaxed">{t.reassurance.authenticity.desc}</p>
            </div>

            <div className="bg-white p-12 rounded-[2rem] shadow-sm border border-royal/5 text-center space-y-6 hover:shadow-xl transition-all group">
              <div className="w-20 h-20 bg-terracotta/5 text-terracotta rounded-full flex items-center justify-center mx-auto group-hover:bg-terracotta group-hover:text-white transition-colors">
                <Users size={36} />
              </div>
              <h3 className="text-2xl font-serif text-royal font-bold">{language === 'ar' ? 'تجارة عادلة' : 'Commerce Équitable'}</h3>
              <p className="text-royal/60 leading-relaxed">
                {language === 'ar' ? 'نحن نعمل جنباً إلى جنب مع التعاونيات لضمان أجر عادل وكريم لكل حرفي.' : 'Nous travaillons main dans la main avec des coopératives pour assurer une rémunération juste et digne à chaque artisan.'}
              </p>
            </div>

            <div className="bg-white p-12 rounded-[2rem] shadow-sm border border-royal/5 text-center space-y-6 hover:shadow-xl transition-all group">
              <div className="w-20 h-20 bg-saffron/5 text-saffron rounded-full flex items-center justify-center mx-auto group-hover:bg-saffron group-hover:text-royal transition-colors">
                <Landmark size={36} />
              </div>
              <h3 className="text-2xl font-serif text-royal font-bold">{language === 'ar' ? 'الحفاظ' : 'Préservation'}</h3>
              <p className="text-royal/60 leading-relaxed">
                {language === 'ar' ? 'من خلال تشجيع الطلب على هذه المهن، نساعد في الحفاظ على التقنيات الحية.' : 'En encourageant la demande pour ces métiers, nous helpons à maintenir vivantes des techniques qui risqueraient de disparaître.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Artisans Visuals */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`flex flex-col md:flex-row justify-between items-center mb-16 gap-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className="md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-serif text-royal mb-6">{t.about.artisanTitle}</h2>
              <p className="text-lg text-royal/60 font-light leading-relaxed">{t.about.artisanDesc}</p>
            </div>
            <div className={`flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="px-6 py-3 bg-royal text-white rounded-full font-bold">{language === 'ar' ? '150+ حرفي' : '150+ Artisans'}</div>
                <div className="px-6 py-3 border-2 border-royal text-royal rounded-full font-bold">{language === 'ar' ? '12 جهة' : '12 Régions'}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1511210543666-383790ec3854?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg mt-8">
              <img src="https://images.unsplash.com/photo-1590736962325-5080f305089c?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1574739782594-db4ead022697?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden shadow-lg mt-8">
              <img src="https://images.unsplash.com/photo-1544015759-440590387349?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-royal text-white zellige-pattern">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-serif italic">{t.about.cta}</h2>
          <p className="text-xl text-white/70 font-light">{language === 'ar' ? 'استكشف مجموعتنا المختارة بعناية.' : 'Explorez notre collection sélectionnée avec soin.'}</p>
          <div className="pt-4">
             <Link to="/boutique" className="inline-block bg-saffron text-royal px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform shadow-2xl">
                {t.nav.shop}
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
