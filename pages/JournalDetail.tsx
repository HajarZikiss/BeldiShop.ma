
import React from 'react';
// Fix: Use namespace import for react-router-dom to resolve "no exported member" errors in some environments
import * as ReactRouterDOM from 'react-router-dom';
import { BLOG_POSTS } from '../data/products';
import { Calendar, User, ArrowLeft, ChevronRight, Share2, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const { useParams, useNavigate, Link } = ReactRouterDOM as any;

export const JournalDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, language, isRTL } = useLanguage();
  const article = BLOG_POSTS.find(a => a.id === Number(id));

  if (!article) return <div className="py-40 text-center font-serif text-4xl italic font-bold">
    {language === 'ar' ? 'القصة غير موجودة...' : 'Histoire introuvable...'}
  </div>;

  const title = language === 'ar' && article.titleAr ? article.titleAr : article.title;
  const excerpt = language === 'ar' && article.excerptAr ? article.excerptAr : article.excerpt;
  const content = language === 'ar' && article.contentAr ? article.contentAr : article.content;
  const author = language === 'ar' && article.authorAr ? article.authorAr : article.author;
  const date = language === 'ar' && article.dateAr ? article.dateAr : article.date;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumbs */}
      <nav className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''} mb-12 text-[10px] font-black uppercase tracking-[0.2em] text-royal/40`}>
        <button onClick={() => navigate('/')} className="hover:text-terracotta transition-colors">BeldiShop</button>
        <ChevronRight size={10} className={isRTL ? 'rotate-180' : ''} />
        <button onClick={() => navigate('/journal')} className="hover:text-terracotta transition-colors">Journal</button>
        <ChevronRight size={10} className={isRTL ? 'rotate-180' : ''} />
        <span className="text-royal-dark font-bold">{title}</span>
      </nav>

      <div className="max-w-4xl mx-auto space-y-16">
        {/* Article Header */}
        <header className="space-y-8 text-center">
          <div className="flex items-center justify-center space-x-8 text-[11px] text-royal/40 uppercase tracking-[0.45em] font-black">
             <span className="flex items-center gap-2 text-terracotta"><Calendar size={14} /> {date}</span>
             <span className="flex items-center gap-2 text-terracotta"><User size={14} /> {language === 'ar' ? 'بواسطة' : 'PAR'} {author.toUpperCase()}</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-serif text-royal-dark leading-[0.85] italic font-bold tracking-tight">
            {title}
          </h1>
          <p className="text-2xl md:text-3xl text-royal-dark/70 font-serif italic max-w-3xl mx-auto leading-relaxed border-y border-royal/5 py-8">
            "{excerpt}"
          </p>
        </header>

        {/* Hero Image */}
        <div className="aspect-[21/10] rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-white">
          <img src={article.image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-royal-dark/50 to-transparent"></div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
           {/* Sidebar Actions */}
           <aside className={`lg:col-span-1 flex lg:flex-col items-center justify-center lg:justify-start gap-8 border-${isRTL ? 'l' : 'r'} border-royal/5 p${isRTL ? 'l' : 'r'}-8`}>
              <button className="p-4 bg-royal/5 rounded-full text-royal hover:bg-royal-dark hover:text-white transition-all shadow-sm">
                <Share2 size={20} />
              </button>
              <div className="hidden lg:block w-[1px] h-32 bg-royal/10"></div>
           </aside>

           {/* Main Text */}
           <div className={`lg:col-span-11 space-y-12 ${isRTL ? 'text-right' : 'text-left'}`}>
              <div className="prose prose-2xl prose-royal max-w-none font-medium text-royal-dark/90 leading-[1.85] whitespace-pre-line text-lg md:text-xl">
                 {content}
              </div>

              {/* Pull Quote */}
              <div className={`bg-royal-dark p-12 md:p-20 rounded-[3rem] border-${isRTL ? 'r' : 'l'}-8 border-saffron relative overflow-hidden shadow-2xl`}>
                <Quote className={`absolute -top-12 ${isRTL ? '-right-8 rotate-180' : '-left-8'} text-saffron opacity-20`} size={200} />
                <p className="text-3xl md:text-5xl font-serif text-white italic relative z-10 leading-tight font-bold">
                  {language === 'ar' 
                    ? '"كل حرفي هو حارس لكنز غير مرئي. دورنا هو جعله ملموساً للعالم بأسره."'
                    : '"Chaque artisan est le gardien d\'un trésor invisible. Notre rôle est de le rendre tangible pour le monde entier."'
                  }
                </p>
                <div className={`mt-10 flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''} relative z-10`}>
                   <div className="w-10 h-[2px] bg-saffron"></div>
                   <p className="text-[11px] font-black uppercase tracking-[0.3em] text-saffron">
                      {language === 'ar' ? 'مجموعة بلدي شوب' : 'Collectif BeldiShop'}
                   </p>
                </div>
              </div>

              <div className="prose prose-xl prose-royal max-w-none font-medium text-royal-dark/90 leading-[1.85] text-lg md:text-xl">
                <p>
                   {language === 'ar' 
                    ? 'من خلال اختيار المنتجات من هذه الورش، أنت لا تحصل فقط على قطعة ديكور. أنت تشارك بنشاط في الحفاظ على نظام بيئي هش ولكنه حيوي للهوية المغربية. كل عملية شراء هي تصويت للجودة والإنسان والارتباط.'
                    : "En choisissant des produits issus de ces ateliers, vous ne faites pas qu'acquérir un objet de décoration. Vous participez activement au maintien d'un écosystème fragile mais vital pour l'identité marocaine. Chaque achat est un vote pour la qualité, l'humain et la transmission."
                   }
                </p>
              </div>
           </div>
        </div>

        {/* Footer Navigation */}
        <footer className="pt-24 border-t-2 border-royal/5 flex flex-col sm:flex-row items-center justify-between gap-8">
           <Link to="/journal" className={`flex items-center space-x-6 ${isRTL ? 'space-x-reverse' : ''} group`}>
              <div className="w-14 h-14 rounded-full bg-royal/5 flex items-center justify-center group-hover:bg-royal-dark group-hover:text-white transition-all shadow-sm">
                <ArrowLeft size={20} className={isRTL ? 'rotate-180' : ''} />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-royal-dark/60 group-hover:text-royal-dark transition-colors">
                {language === 'ar' ? 'العودة إلى المجلة' : 'Retour au journal'}
              </span>
           </Link>
           
           <div className="flex gap-4">
              <Link to="/boutique" className="bg-terracotta text-white px-10 py-5 rounded-full font-black text-[11px] uppercase tracking-[0.3em] hover:bg-royal-dark hover:shadow-2xl transition-all">
                {language === 'ar' ? 'مشاهدة المتجر الحرفي' : 'Voir la boutique artisanale'}
              </Link>
           </div>
        </footer>
      </div>
    </div>
  );
};
