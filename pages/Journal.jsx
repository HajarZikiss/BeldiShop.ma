
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/products.js';
import { Calendar, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export const Journal = () => {
  const { language, isRTL } = useLanguage();
  
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center max-w-3xl mx-auto mb-32 space-y-8">
        <span className="text-terracotta font-black uppercase tracking-[0.4em] text-[10px] block">
          {language === 'ar' ? 'مجلة بلدي شوب' : 'Le Journal de BeldiShop'}
        </span>
        <h1 className="text-6xl md:text-8xl font-serif text-royal leading-none">
          {language === 'ar' ? 'قصص' : 'Histoires'} <span className="text-terracotta italic">{language === 'ar' ? 'الحرفيين' : "d'Artisans"}</span>
        </h1>
        <p className="text-lg text-royal/60 font-medium leading-relaxed">
          {language === 'ar' 
            ? 'اكتشف الوجوه والأيدي التي تشكل الهوية الثقافية للمغرب.'
            : "Découvrez les visages et les mains qui façonnent l'identité culturelle du Maroc."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {BLOG_POSTS.map((article) => {
          const title = (language === 'ar' && article.titleAr) ? article.titleAr : article.title;
          const excerpt = (language === 'ar' && article.excerptAr) ? article.excerptAr : article.excerpt;
          const author = (language === 'ar' && article.authorAr) ? article.authorAr : article.author;
          const date = (language === 'ar' && article.dateAr) ? article.dateAr : article.date;

          return (
            <article key={article.id} className="group flex flex-col h-full">
              <Link to={`/journal/${article.id}`} className="relative aspect-[16/11] rounded-2xl overflow-hidden mb-8 shadow-xl block bg-royal/5">
                <img src={article.image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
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
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
