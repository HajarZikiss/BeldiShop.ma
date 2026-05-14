
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products.js';
import { ProductCard } from '../components/products/ProductCard.jsx';
import { Heart, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export const Wishlist = () => {
  const { t } = useLanguage();
  const wishlistIds = useSelector((state) => state.cart.wishlist);
  const wishlistedProducts = PRODUCTS.filter(p => wishlistIds.includes(p.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-40 text-center space-y-8">
        <Heart size={48} className="mx-auto text-royal/20" />
        <h1 className="text-4xl md:text-6xl font-serif text-royal italic">Votre liste est vide</h1>
        <Link 
          to="/boutique" 
          className="inline-block bg-royal text-white px-12 py-5 rounded-full font-black text-[10px] uppercase tracking-widest"
        >
          Découvrir la Boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-20 text-center space-y-4">
        <h1 className="text-6xl md:text-8xl font-serif text-royal italic leading-none">Coup de <span className="text-terracotta">Cœur</span></h1>
        <p className="text-lg text-royal/40 uppercase tracking-[0.4em] font-black">{wishlistedProducts.length} ARTICLES ENREGISTRÉS</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {wishlistedProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};
