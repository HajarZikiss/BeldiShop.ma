
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { PRODUCTS } from '../data/products.js';
import { addToCart, toggleWishlist } from '../store/cartSlice.js';
import { Star, Heart, ShoppingBag, Truck, RefreshCw, Lock, Sparkles, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export const ProductDetail = () => {
  const { t, language, isRTL } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const product = PRODUCTS.find(p => p.id === Number(id));
  const wishlist = useSelector((state) => state.cart.wishlist);
  const isWishlisted = wishlist.includes(product?.id || 0);

  // L'image active est maintenant simplement l'image du produit
  const activeImage = product?.image;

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
      <nav className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''} mb-12 text-[10px] font-black uppercase tracking-[0.2em] text-royal/40`}>
        <button onClick={() => navigate('/')} className="hover:text-terracotta transition-colors">BeldiShop</button>
        <ChevronRight size={10} className={isRTL ? 'rotate-180' : ''} />
        <button onClick={() => navigate('/boutique')} className="hover:text-terracotta transition-colors">{t.nav.shop}</button>
        <ChevronRight size={10} className={isRTL ? 'rotate-180' : ''} />
        <span className="text-royal-dark font-bold">{displayName}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div className="space-y-8 sticky top-32">
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-white relative group border border-royal/5">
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
          {/* Galerie supprimée comme demandé */}
        </div>

        <div className={`flex flex-col space-y-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          <div className="space-y-4">
            <span className="text-terracotta font-black uppercase tracking-[0.45em] text-[11px] block">{displayCategory}</span>
            <h1 className="text-6xl md:text-8xl font-serif text-royal-dark leading-[0.9] italic font-bold">{displayName}</h1>
          </div>

          <div className={`flex items-baseline space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
            <span className="text-6xl font-serif text-royal-dark font-bold">{product.price} DH</span>
          </div>

          <div className="space-y-8">
            <p className="text-2xl text-royal-dark/80 leading-relaxed font-light font-serif italic">
              {displayDesc}
            </p>
            
            <div className="bg-white p-12 rounded-[2.5rem] border border-royal/10 shadow-xl relative overflow-hidden group">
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

          <button 
            onClick={() => dispatch(addToCart(product))}
            className="w-full bg-royal-dark hover:bg-terracotta text-white py-6 rounded-full font-black text-xs uppercase tracking-[0.35em] flex items-center justify-center space-x-4 transition-all shadow-2xl"
          >
            <ShoppingBag size={20} />
            <span>{t.product.add}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
