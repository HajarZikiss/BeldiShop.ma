
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
// Fix: Use namespace import for react-router-dom to resolve "no exported member" errors in some environments
import * as ReactRouterDOM from 'react-router-dom';
import { RootState } from '../store';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const { Link } = ReactRouterDOM as any;

export const Wishlist: React.FC = () => {
  const { t } = useLanguage();
  const wishlistIds = useSelector((state: RootState) => state.cart.wishlist);
  const wishlistedProducts = PRODUCTS.filter(p => wishlistIds.includes(p.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-40 text-center space-y-8">
        <div className="w-24 h-24 bg-royal/5 rounded-full flex items-center justify-center mx-auto text-royal/20">
          <Heart size={48} />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-serif text-royal italic">Votre liste est vide</h1>
          <p className="text-royal/60 max-w-md mx-auto">
            Enregistrez vos coups de cœur pour les retrouver facilement et ne rien manquer de l'artisanat marocain.
          </p>
        </div>
        <Link 
          to="/boutique" 
          className="inline-block bg-royal text-white px-12 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-terracotta transition-all shadow-xl"
        >
          Découvrir la Boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-20 text-center space-y-4">
        <span className="text-terracotta font-black uppercase tracking-[0.4em] text-[10px] block">Mes Trésors</span>
        <h1 className="text-6xl md:text-8xl font-serif text-royal italic leading-none">Coup de <span className="text-terracotta">Cœur</span></h1>
        <p className="text-lg text-royal/40 uppercase tracking-[0.4em] font-black">{wishlistedProducts.length} ARTICLES ENREGISTRÉS</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {wishlistedProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="mt-24 p-12 bg-royal rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 zellige-pattern shadow-2xl overflow-hidden relative">
        <div className="space-y-4 relative z-10 text-center md:text-left">
          <h3 className="text-3xl font-serif italic">Prêt à passer commande ?</h3>
          <p className="text-white/60 text-sm font-medium">Vos articles préférés vous attendent. Livraison gratuite dès 1000 DH d'achat.</p>
        </div>
        <Link to="/panier" className="bg-saffron text-royal px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all shadow-xl flex items-center gap-3 relative z-10">
          <ShoppingBag size={16} />
          Voir mon panier
        </Link>
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-saffron/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};
