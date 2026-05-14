
import React, { useState, useEffect } from 'react';
// Fix: Use namespace import for react-router-dom to resolve "no exported member" errors in some environments
import * as ReactRouterDOM from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { ShoppingBag, Heart, Menu, Search, User, ChevronDown, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Logo } from '../common/Logo';

const { NavLink, Link, useNavigate } = ReactRouterDOM as any;

const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => (
  <div className="relative group flex items-center justify-center">
    {children}
    <div className="absolute top-[120%] left-1/2 -translate-x-1/2 px-2 py-1 bg-royal text-white text-[9px] font-bold uppercase tracking-[0.15em] rounded shadow-2xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-[100] whitespace-nowrap">
      {text}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-royal"></div>
    </div>
  </div>
);

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const wishlist = useSelector((state: RootState) => state.cart.wishlist);
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const { language, setLanguage, t } = useLanguage();
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/boutique?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  // Close search on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-royal/5">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          {/* Logo Integration */}
          <Link to="/" className="group">
            <Logo className="h-14" />
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-10 text-royal font-semibold uppercase text-[11px] tracking-[0.2em]">
            <NavLink to="/" className={({isActive}: any) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.home}</NavLink>
            <NavLink to="/boutique" className={({isActive}: any) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.shop}</NavLink>
            <NavLink to="/about" className={({isActive}: any) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.about}</NavLink>
            <NavLink to="/journal" className={({isActive}: any) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.journal}</NavLink>
            <NavLink to="/contact" className={({isActive}: any) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.contact}</NavLink>
          </nav>

          {/* Action Bar */}
          <div className="flex items-center space-x-1 md:space-x-2">
            
            <div className="relative group mr-4">
              <button className="flex items-center space-x-1 bg-royal/5 px-3 py-1.5 rounded-full text-[9px] font-black tracking-widest text-royal hover:bg-royal/10 transition-all">
                <span>{language.toUpperCase()}</span>
                <ChevronDown size={10} />
              </button>
              <div className="absolute top-full right-0 mt-2 w-24 bg-white shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[110] border border-royal/5">
                {[
                  { code: 'ar', label: 'العربية' },
                  { code: 'fr', label: 'FR' },
                  { code: 'en', label: 'ENG' },
                  { code: 'es', label: 'ESP' }
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code as any)}
                    className={`w-full text-center py-2 text-[10px] font-bold uppercase hover:text-terracotta transition-colors ${language === lang.code ? 'text-terracotta bg-royal/5' : 'text-royal/60'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <Tooltip text={t.tooltips.search}>
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2.5 text-royal hover:text-terracotta hover:bg-royal/5 rounded-full transition-all"
              >
                <Search size={20} />
              </button>
            </Tooltip>
            
            <Tooltip text={t.tooltips.profile}>
              <div className="p-2.5 text-royal hover:text-terracotta hover:bg-royal/5 rounded-full transition-all cursor-default">
                <User size={20} />
              </div>
            </Tooltip>

            <Tooltip text={t.tooltips.wishlist}>
              <Link to="/wishlist" className="p-2.5 text-royal hover:text-terracotta hover:bg-royal/5 rounded-full transition-all relative">
                <Heart size={20} fill={wishlist.length > 0 ? "currentColor" : "none"} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-terracotta text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </Tooltip>

            <Tooltip text={t.tooltips.cart}>
              <Link to="/panier" className="p-2.5 text-royal hover:text-terracotta hover:bg-royal/5 rounded-full transition-all relative">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-saffron text-royal font-black text-[9px] rounded-full flex items-center justify-center shadow-lg">
                    {itemCount}
                  </span>
                )}
              </Link>
            </Tooltip>
            
            <button className="lg:hidden p-2.5 text-royal hover:bg-royal/5 rounded-full">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          {/* Overlay Backdrop */}
          <div 
            onClick={() => setIsSearchOpen(false)}
            className="absolute inset-0 bg-royal/80 backdrop-blur-sm transition-opacity"
          ></div>
          
          {/* Modal Content */}
          <div className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden zellige-pattern border border-royal/10 fade-in">
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-6 right-6 text-royal/20 hover:text-terracotta transition-colors p-2 rounded-full hover:bg-royal/5"
            >
              <X size={24} />
            </button>
            
            <div className="p-10 md:p-14 space-y-10">
              <div className="space-y-2">
                <span className="text-saffron font-black uppercase tracking-[0.4em] text-[10px] block">
                  Recherche de Trésors
                </span>
                <h3 className="text-3xl font-serif text-royal italic">Que cherchez-vous ?</h3>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative">
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Ex: Tapis, Tajine, Cuir..." 
                  className="w-full bg-royal/5 border-b-2 border-royal/10 py-5 pl-2 pr-14 text-2xl font-serif text-royal placeholder:text-royal/20 outline-none focus:border-terracotta transition-colors rounded-t-xl"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-terracotta hover:scale-110 transition-transform p-3"
                >
                  <ArrowRight size={28} />
                </button>
              </form>
              
              <div className="pt-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-royal/30 mb-5">Suggestions</h4>
                <div className="flex flex-wrap gap-3">
                  {['Tapis', 'Céramique', 'Babouches', 'Cuir', 'Lanterne'].map(tag => (
                    <button 
                      key={tag}
                      onClick={() => {
                        setSearchQuery(tag);
                        navigate(`/boutique?search=${tag}`);
                        setIsSearchOpen(false);
                      }}
                      className="px-5 py-2 bg-royal/5 hover:bg-royal hover:text-white rounded-full text-royal/60 transition-all text-xs font-bold uppercase tracking-widest"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
