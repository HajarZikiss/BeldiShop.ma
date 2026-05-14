
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, toggleWishlist } from '../../store/cartSlice';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
// Added imports for types
import { Product } from '../../types';
import { RootState } from '../../store';

const { Link } = ReactRouterDOM;

// Added type for props using Product interface
export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const dispatch = useDispatch();
  const { language, t } = useLanguage();
  // Added RootState type annotation to resolve 'unknown' type error in selector
  const wishlist = useSelector((state: RootState) => state.cart.wishlist);
  const isWishlisted = wishlist.includes(product.id);

  const displayName = language === 'ar' && product.nameAr ? product.nameAr : product.name;
  const displayCategory = language === 'ar' && product.categoryAr ? product.categoryAr : product.category;

  return (
    <div className="group flex flex-col h-full bg-transparent transition-all duration-500">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F0F0F0]">
        <Link to={`/boutique/${product.id}`}>
          <img 
            src={product.image} 
            alt={displayName} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </Link>
        
        <div className="absolute top-4 left-4">
          <span className="bg-white/95 backdrop-blur-sm text-royal-dark px-4 py-2 text-[9px] font-black uppercase tracking-widest rounded-full shadow-sm">
            {displayCategory}
          </span>
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
          <button 
            onClick={() => dispatch(toggleWishlist(product.id))}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${isWishlisted ? 'bg-terracotta text-white' : 'bg-white text-royal-dark hover:bg-terracotta hover:text-white'}`}
          >
            <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>

        <button 
          onClick={() => dispatch(addToCart(product))}
          className="absolute bottom-4 left-4 right-4 bg-royal-dark text-white py-4 rounded-xl translate-y-[200%] group-hover:translate-y-0 transition-all duration-700 flex items-center justify-center font-bold text-[10px] tracking-widest gap-2 shadow-xl hover:bg-terracotta"
          disabled={!product.inStock}
        >
          <ShoppingCart size={14} />
          {product.inStock ? t.product.add.toUpperCase() : t.product.out.toUpperCase()}
        </button>
      </div>

      <div className="pt-6 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center text-saffron">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={11} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={i < Math.floor(product.rating) ? 0 : 2} />
            ))}
          </div>
          <span className="text-[9px] font-bold text-royal/30 tracking-widest uppercase">#{product.id}</span>
        </div>
        
        <Link to={`/boutique/${product.id}`} className="block">
          <h3 className="text-xl font-serif text-royal-dark group-hover:text-terracotta transition-colors font-bold italic line-clamp-1">
            {displayName}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-black text-royal-dark tracking-tight">
            {product.price} <span className="text-[10px] font-bold text-royal/40 ml-1 uppercase">DH</span>
          </span>
          {product.inStock && product.stockCount && product.stockCount < 5 && (
             <span className="text-[8px] font-black text-white bg-terracotta px-2 py-1 rounded-full uppercase tracking-widest">
                {t.product.limited}
             </span>
          )}
        </div>
      </div>
    </div>
  );
};
