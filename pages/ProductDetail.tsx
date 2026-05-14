
import React, { useState } from 'react';
// Fix: Use namespace import for react-router-dom to resolve "no exported member" errors in some environments
import * as ReactRouterDOM from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { PRODUCTS } from '../data/products';
import { addToCart, toggleWishlist } from '../store/cartSlice';
import { RootState } from '../store';
import { Star, Heart, ShoppingBag, Truck, RefreshCw, Lock, Sparkles, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const { useParams, useNavigate } = ReactRouterDOM as any;

export const ProductDetail: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const product = PRODUCTS.find(p => p.id === Number(id));
  const wishlist = useSelector((state: RootState) => state.cart.wishlist);
  const isWishlisted = wishlist.includes(product?.id || 0);

  const [activeImage, setActiveImage] = useState(product?.image);

  if (!product) return <div className="py-20 text-center text-royal font-serif text-3xl italic font-bold">
    {language === 'ar' ? 'الكنز غير موجود...' : 'Trésor introuvable...'}
  </div>;

  const displayName = language === 'ar' && product.nameAr ? product.nameAr : product.name;
  const displayCategory = language === 'ar' && product.categoryAr ? product.categoryAr : product.category;
  const displayDesc = language === 'ar' && product.descriptionAr ? product.descriptionAr : product.description;
  const displayStory = language === 'ar' && product.storyAr ? product.storyAr : product.story;
  const displayArtisan = language === 'ar' && product.artisanAr ? product.artisanAr : product.artisan;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumbs */}
      <nav className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''} mb-12 text-[10px] font-black uppercase tracking-[0.2em] text-royal/40`}>
        <button onClick={() => navigate('/')} className="hover:text-terracotta transition-colors">BeldiShop</button>
        <ChevronRight size={10} className={isRTL ? 'rotate-180' : ''} />
        <button onClick={() => navigate('/boutique')} className="hover:text-terracotta transition-colors">{t.nav.shop}</button>
        <ChevronRight size={10} className={isRTL ? 'rotate-180' : ''} />
        <span className="text-royal-dark font-bold">{displayName}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Images Gallery */}
        <div className="space-y-8 sticky top-32">
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-white relative group cursor-crosshair border border-royal/5">
            <img src={activeImage} alt={displayName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className={`absolute top-6 ${isRTL ? 'left-6' : 'right-6'}`}>
                <button 
                  onClick={() => dispatch(toggleWishlist(product.id))}
                  className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all ${isWishlisted ? 'bg-terracotta text-white' : 'bg-white text-royal hover:bg-terracotta hover:text-white'}`}
                >
                  <Heart size={24} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[product.image, "https://images.unsplash.com/photo-1544015759-440590387349?auto=format&fit=crop&q=80&w=300", "https://images.unsplash.com/photo-1511210543666-383790ec3854?auto=format&fit=crop&q=80&w=300", "https://images.unsplash.com/photo-1590736962325-5080f305089c?auto=format&fit=crop&q=80&w=300"].map((img, i) => (
              <button 
                key={i}
                onClick={() => setActiveImage(img)}
                className={`aspect-square rounded-2xl overflow-hidden border-4 transition-all p-1 ${activeImage === img ? 'border-terracotta' : 'border-transparent bg-royal/5 hover:bg-royal/10'}`}
              >
                <img src={img} className="w-full h-full object-cover rounded-xl" alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* Content Section */}
        <div className={`flex flex-col space-y-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          <div className="space-y-4">
            <span className="text-terracotta font-black uppercase tracking-[0.45em] text-[11px] block">{displayCategory}</span>
            <h1 className="text-6xl md:text-8xl font-serif text-royal-dark leading-[0.9] italic font-bold">{displayName}</h1>
            <div className={`flex items-center space-x-6 ${isRTL ? 'space-x-reverse' : ''} pt-2`}>
              <div className="flex items-center text-saffron">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={i < Math.floor(product.rating) ? 0 : 2} className="opacity-90" />)}
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-royal/40">12 {t.product.reviews}</span>
            </div>
          </div>

          <div className={`flex items-baseline space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
            <span className="text-6xl font-serif text-royal-dark font-bold">{product.price} DH</span>
            <span className="text-royal/40 text-sm italic font-medium tracking-wide">
              {language === 'ar' ? 'شامل الضريبة — الشحن عند الدفع' : 'TVA incluse — Livraison calculée au panier'}
            </span>
          </div>

          <div className="space-y-8">
            <p className={`text-2xl text-royal-dark/80 leading-relaxed font-light font-serif italic border-${isRTL ? 'r' : 'l'}-4 border-royal/10 p${isRTL ? 'r' : 'l'}-8`}>
              {displayDesc}
            </p>
            
            <div className="bg-white p-12 rounded-[2.5rem] border border-royal/10 shadow-xl relative overflow-hidden group">
              <div className={`absolute -top-4 ${isRTL ? '-left-4' : '-right-4'} p-6 text-saffron/10 group-hover:text-saffron/20 transition-colors`}>
                <Sparkles size={120} />
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-royal-dark/40 mb-8">{t.product.origin}</h4>
              <p className="text-royal-dark text-2xl leading-relaxed italic relative z-10 font-serif font-medium">
                "{displayStory}"
              </p>
              <div className="mt-12 pt-10 border-t border-royal/5 flex items-center justify-between">
                <div className={`flex items-center space-x-5 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <div className="w-14 h-14 bg-royal-dark rounded-full flex items-center justify-center text-white font-serif italic text-2xl font-bold">
                        {displayArtisan?.[0] || 'A'}
                    </div>
                    <div>
                        <span className="text-[10px] text-royal/40 uppercase tracking-[0.25em] block font-black">{t.product.artisan}</span>
                        <span className="text-base font-extrabold text-royal-dark">{displayArtisan}</span>
                    </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 pt-8">
            <button 
              onClick={() => dispatch(addToCart(product))}
              className="flex-grow bg-royal-dark hover:bg-terracotta text-white py-6 px-12 rounded-full font-black text-xs uppercase tracking-[0.35em] flex items-center justify-center space-x-4 transition-all shadow-2xl hover:scale-[1.02] active:scale-95 group"
            >
              <ShoppingBag size={20} className="group-hover:rotate-12 transition-transform" />
              <span>{t.product.add}</span>
            </button>
          </div>

          {/* Trust Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-16 border-t border-royal/10">
            <div className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse text-right' : 'text-left'} group`}>
              <div className="w-12 h-12 bg-royal/5 rounded-full flex items-center justify-center group-hover:bg-royal transition-colors shrink-0">
                <Truck size={20} className="text-royal group-hover:text-white transition-colors" />
              </div>
              <div className="space-y-1">
                <h5 className="text-[10px] font-black text-royal-dark uppercase tracking-widest">{language === 'ar' ? 'شحن' : 'Expédition'}</h5>
                <p className="text-[11px] text-royal/50 leading-relaxed font-bold">{language === 'ar' ? 'في جميع أنحاء العالم' : 'Monde entier via DHL Express'}</p>
              </div>
            </div>
            <div className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse text-right' : 'text-left'} group`}>
              <div className="w-12 h-12 bg-royal/5 rounded-full flex items-center justify-center group-hover:bg-terracotta transition-colors shrink-0">
                <RefreshCw size={20} className="text-royal group-hover:text-white transition-colors" />
              </div>
              <div className="space-y-1">
                <h5 className="text-[10px] font-black text-royal-dark uppercase tracking-widest">{language === 'ar' ? 'تبادل' : 'Échange'}</h5>
                <p className="text-[11px] text-royal/50 leading-relaxed font-bold">{language === 'ar' ? 'إرجاع خلال 14 يومًا' : 'Retours sous 14 jours'}</p>
              </div>
            </div>
            <div className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse text-right' : 'text-left'} group`}>
              <div className="w-12 h-12 bg-royal/5 rounded-full flex items-center justify-center group-hover:bg-saffron transition-colors shrink-0">
                <Lock size={20} className="text-royal group-hover:text-white transition-colors" />
              </div>
              <div className="space-y-1">
                <h5 className="text-[10px] font-black text-royal-dark uppercase tracking-widest">{language === 'ar' ? 'أمان' : 'Sécurité'}</h5>
                <p className="text-[11px] text-royal/50 leading-relaxed font-bold">{language === 'ar' ? 'دفع مشفر وآمن' : 'Paiement 100% Chiffré SSL'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
