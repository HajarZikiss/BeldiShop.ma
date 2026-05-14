
import React from 'react';
// Fix: Use namespace import for react-router-dom to resolve "no exported member" errors in some environments
import * as ReactRouterDOM from 'react-router-dom';
import { BLOG_POSTS } from '../data/products';
import { Calendar, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const { Link } = ReactRouterDOM as any;

export const Journal: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center max-w-3xl mx-auto mb-32 space-y-8">
        <span className="text-terracotta font-black uppercase tracking-[0.4em] text-[10px] block">{language === 'ar' ? 'مجلة بلدي شوب' : 'Le Journal de BeldiShop'}</span>
        <h1 className="text-6xl md:text-8xl font-serif text-royal leading-none">
          {language === 'ar' ? 'قصص' : 'Histoires'} <span className="text-terracotta italic">{language === 'ar' ? 'الحرفيين' : "d'Artisans"}</span>
        </h1>
        <p className="text-lg text-royal/60 font-medium leading-relaxed">
          {language === 'ar' 
            ? 'اكتشف الوجوه والأيدي التي تشكل الهوية الثقافية للمغرب. رحلة إلى قلب الورش لفهم الشغف الذي يحرك كل ابتكار.'
            : "Découvrez les visages et les mains qui façonnent l'identité culturelle du Maroc. Un voyage au cœur des ateliers pour comprendre la passion qui anime chaque création."
          }
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {BLOG_POSTS.map((article) => {
          const title = language === 'ar' && article.titleAr ? article.titleAr : article.title;
          const excerpt = language === 'ar' && article.excerptAr ? article.excerptAr : article.excerpt;
          const author = language === 'ar' && article.authorAr ? article.authorAr : article.author;
          const date = language === 'ar' && article.dateAr ? article.dateAr : article.date;

          return (
            <article key={article.id} className="group flex flex-col h-full">
              <Link to={`/journal/${article.id}`} className="relative aspect-[16/11] rounded-lg overflow-hidden mb-8 shadow-xl block">
                <img src={article.image} alt={title} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                <div className="absolute inset-0 bg-royal/10 group-hover:bg-transparent transition-all"></div>
                <div className={`absolute bottom-4 ${isRTL ? 'right-4' : 'left-4'}`}>
                   <span className="bg-white/95 backdrop-blur px-5 py-2 rounded-sm text-[9px] font-black tracking-widest uppercase text-royal shadow-2xl">
                      {language === 'ar' ? 'صناعة تقليدية' : 'Artisanat'}
                   </span>
                </div>
              </Link>
              
              <div className={`space-y-6 flex-grow flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
                <div className={`flex items-center space-x-6 ${isRTL ? 'space-x-reverse' : ''} text-[10px] text-royal/40 uppercase tracking-[0.2em] font-black`}>
                  <span className="flex items-center gap-2"><Calendar size={12} className="text-terracotta" /> {date}</span>
                  <span className="flex items-center gap-2"><User size={12} className="text-terracotta" /> {author}</span>
                </div>
                <Link to={`/journal/${article.id}`}>
                  <h2 className="text-3xl font-serif text-royal group-hover:text-terracotta transition-colors leading-tight font-medium">
                    {title}
                  </h2>
                </Link>
                <p className="text-royal/60 text-[15px] leading-relaxed line-clamp-3 font-medium">
                  {excerpt}
                </p>
                <div className="pt-4 mt-auto">
                  <Link to={`/journal/${article.id}`} className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''} text-royal font-black text-[10px] uppercase tracking-[0.3em] group/btn`}>
                    <span>{language === 'ar' ? 'اقرأ المزيد' : 'Lire la suite'}</span>
                    <div className={`w-8 h-[1px] bg-terracotta group-hover/btn:w-16 transition-all`}></div>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Featured Editorial */}
      <div className="mt-40 p-12 md:p-24 bg-royal rounded-[2rem] text-white flex flex-col md:flex-row items-center gap-20 zellige-pattern overflow-hidden relative shadow-2xl">
         <div className="absolute -top-20 -right-20 w-80 h-80 bg-saffron/10 rounded-full blur-3xl"></div>
         <div className={`md:w-1/2 space-y-10 relative z-10 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className="space-y-4">
              <span className="text-saffron font-black uppercase tracking-[0.4em] text-[10px]">{language === 'ar' ? 'مقابلة حصرية' : 'Interview Exclusive'}</span>
              <h2 className="text-5xl md:text-7xl font-serif leading-[0.9] italic">
                {language === 'ar' ? 'للا فاطمة، النساجة ذات الأنامل' : 'Lalla Fatima, la tisserande aux'} <span className="text-saffron">{language === 'ar' ? 'الذهبية' : "doigts d'or"}</span>
              </h2>
            </div>
            <p className="text-white/60 font-light leading-relaxed text-2xl font-serif italic">
               {language === 'ar' 
                ? '"كل خيط صوف يحكي حياة أسلافي. النسج ليس عملاً، بل هو صلاة صباحية."'
                : '"Chaque fil de laine raconte la vie de mes ancêtres. Tisser n\'est pas un travail, c\'est une prière matinale."'
               }
            </p>
            <div className="pt-4">
              <button className="bg-white text-royal px-12 py-5 rounded-full font-black text-[11px] uppercase tracking-widest hover:bg-saffron hover:text-royal transition-all shadow-2xl hover:scale-105 active:scale-95">
                 {language === 'ar' ? 'مشاهدة التقرير الكامل' : 'Voir le reportage complet'}
              </button>
            </div>
         </div>
         <div className="md:w-1/2 relative group">
            <div className="relative z-10 overflow-hidden rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] transform rotate-2 group-hover:rotate-0 transition-transform duration-700">
              <img 
                 src="https://images.unsplash.com/photo-1544015759-440590387349?auto=format&fit=crop&q=80&w=1200" 
                 alt="Artisan Fatima" 
                 className="w-full aspect-[4/5] object-cover"
              />
            </div>
            <div className={`absolute inset-0 border-2 border-saffron/30 rounded-2xl -z-0 ${isRTL ? '-translate-x-6' : 'translate-x-6'} translate-y-6 rotate-2`}></div>
         </div>
      </div>
    </div>
  );
};
