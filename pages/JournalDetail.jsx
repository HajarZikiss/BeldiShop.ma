
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/products.js';
import { Calendar, User, ArrowLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export const JournalDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, isRTL } = useLanguage();
  const article = BLOG_POSTS.find(a => a.id === Number(id));

  if (!article) return (
    <div className="py-40 text-center font-serif text-4xl italic font-bold">
      {language === 'ar' ? 'القصة غير موجودة...' : 'Histoire introuvable...'}
    </div>
  );

  const title = (language === 'ar' && article.titleAr) ? article.titleAr : article.title;
  const excerpt = (language === 'ar' && article.excerptAr) ? article.excerptAr : article.excerpt;
  const content = (language === 'ar' && article.contentAr) ? article.contentAr : article.content;
  const author = (language === 'ar' && article.authorAr) ? article.authorAr : article.author;
  const date = (language === 'ar' && article.dateAr) ? article.dateAr : article.date;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <nav className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''} mb-12 text-[10px] font-black uppercase tracking-[0.2em] text-royal/40`}>
        <button onClick={() => navigate('/')} className="hover:text-terracotta transition-colors">BeldiShop</button>
        <ChevronRight size={10} className={isRTL ? 'rotate-180' : ''} />
        <button onClick={() => navigate('/journal')} className="hover:text-terracotta transition-colors">Journal</button>
        <ChevronRight size={10} className={isRTL ? 'rotate-180' : ''} />
        <span className="text-royal-dark font-bold">{title}</span>
      </nav>

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-8 text-center">
          <div className="flex items-center justify-center space-x-8 text-[11px] text-royal/40 uppercase tracking-[0.45em] font-black">
             <span className="flex items-center gap-2 text-terracotta"><Calendar size={14} /> {date}</span>
             <span className="flex items-center gap-2 text-terracotta"><User size={14} /> {author.toUpperCase()}</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif text-royal-dark leading-tight italic font-bold tracking-tight">
            {title}
          </h1>
          <p className="text-2xl text-royal-dark/70 font-serif italic py-8 border-y border-royal/5">
            "{excerpt}"
          </p>
        </header>

        <div className="aspect-[21/10] rounded-[3rem] overflow-hidden shadow-2xl bg-royal/5 border border-royal/5">
          <img src={article.image} alt={title} className="w-full h-full object-cover" />
        </div>

        <div className={`space-y-12 ${isRTL ? 'text-right' : 'text-left'}`}>
           <div className="prose prose-2xl max-w-none font-medium text-royal-dark/90 leading-relaxed text-lg md:text-xl whitespace-pre-line">
              {content}
           </div>
        </div>

        <footer className="pt-24 border-t-2 border-royal/5">
           <Link to="/journal" className={`flex items-center space-x-6 ${isRTL ? 'space-x-reverse' : ''} group`}>
              <div className="w-14 h-14 rounded-full bg-royal/5 flex items-center justify-center group-hover:bg-royal-dark group-hover:text-white transition-all">
                <ArrowLeft size={20} className={isRTL ? 'rotate-180' : ''} />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-royal-dark/60">
                {language === 'ar' ? 'العودة إلى المجلة' : 'Retour au journal'}
              </span>
           </Link>
        </footer>
      </div>
    </div>
  );
};
