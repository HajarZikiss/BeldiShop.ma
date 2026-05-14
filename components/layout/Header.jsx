import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, Heart, Menu, Search, User, ChevronDown, X, ArrowRight, LogOut, Settings, Package } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { Logo } from '../common/Logo.jsx';
import { logout } from '../../store/authSlice.js';

const Tooltip = ({ text, children }) => (
  <div className="relative group flex items-center justify-center">
    {children}
    <div className="absolute top-[120%] left-1/2 -translate-x-1/2 px-2 py-1 bg-royal text-white text-[9px] font-bold uppercase tracking-[0.15em] rounded shadow-2xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none z-[100] whitespace-nowrap">
      {text}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-royal"></div>
    </div>
  </div>
);

export const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const wishlist = useSelector((state) => state.cart.wishlist);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const { language, setLanguage, t, isRTL } = useLanguage();
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/boutique?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setIsProfileOpen(false);
    navigate('/');
  };

  const navigateTo = (path) => {
    navigate(path);
    setIsProfileOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
       if (isProfileOpen && !event.target.closest('.user-menu-container')) {
          setIsProfileOpen(false);
       }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isProfileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-royal/5">
        <div className={`max-w-7xl mx-auto px-6 h-24 flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Link to="/" className="group">
            <Logo className="h-14" />
          </Link>

          <nav className={`hidden lg:flex items-center space-x-10 ${isRTL ? 'space-x-reverse' : ''} text-royal font-semibold uppercase text-[11px] tracking-[0.2em]`}>
            <NavLink to="/" className={({isActive}) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.home}</NavLink>
            <NavLink to="/boutique" className={({isActive}) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.shop}</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.about}</NavLink>
            <NavLink to="/journal" className={({isActive}) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.journal}</NavLink>
            <NavLink to="/contact" className={({isActive}) => isActive ? "text-terracotta" : "hover:text-terracotta transition-colors"}>{t.nav.contact}</NavLink>
          </nav>

          <div className={`flex items-center space-x-1 md:space-x-2 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
            <div className="relative group mr-4">
              <button className="flex items-center space-x-1 bg-royal/5 px-3 py-1.5 rounded-full text-[9px] font-black tracking-widest text-royal hover:bg-royal/10 transition-all">
                <span>{language.toUpperCase()}</span>
                <ChevronDown size={10} />
              </button>
              <div className="absolute top-full right-0 mt-2 w-24 bg-white shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[110] border border-royal/5">
                {['ar', 'fr', 'en'].map((code) => (
                  <button key={code} onClick={() => setLanguage(code)} className={`w-full text-center py-2 text-[10px] font-bold uppercase hover:text-terracotta transition-colors ${language === code ? 'text-terracotta bg-royal/5' : 'text-royal/60'}`}>
                    {code === 'ar' ? 'العربية' : code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <Tooltip text={t.tooltips.search}>
              <button onClick={() => setIsSearchOpen(true)} className="p-2.5 text-royal hover:text-terracotta hover:bg-royal/5 rounded-full transition-all">
                <Search size={20} />
              </button>
            </Tooltip>
            
            <div className="relative user-menu-container">
              <Tooltip text={isAuthenticated ? user?.name : t.tooltips.profile}>
                <button 
                  onClick={() => isAuthenticated ? setIsProfileOpen(!isProfileOpen) : navigate('/auth')}
                  className={`p-2.5 rounded-full transition-all ${isAuthenticated ? 'bg-royal/5 text-terracotta shadow-inner' : 'text-royal hover:text-terracotta hover:bg-royal/5'}`}
                >
                  <User size={20} fill={isAuthenticated ? "currentColor" : "none"} />
                </button>
              </Tooltip>

              {isProfileOpen && isAuthenticated && (
                <div className={`absolute top-full ${isRTL ? 'left-0' : 'right-0'} mt-4 w-72 bg-white rounded-[2rem] shadow-[0_40px_80px_-20px_rgba(30,42,94,0.4)] border border-royal/5 overflow-hidden zellige-pattern fade-in z-[1000]`}>
                  {/* High-Fidelity Header Section */}
                  <div className="p-8 bg-royal text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
                    <div className="relative z-10 flex items-center gap-5">
                      <div className="w-16 h-16 bg-saffron rounded-full flex items-center justify-center text-royal font-black text-2xl shadow-[0_0_20px_rgba(243,156,18,0.4)]">
                        {user?.avatar === 'H' ? 'H' : user?.name?.[0].toUpperCase()}
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[10px] uppercase font-black tracking-[0.2em] text-saffron/80">{t.auth.welcome}</p>
                        <p className="font-serif italic text-xl font-bold leading-tight uppercase tracking-tight">{user?.name}</p>
                      </div>
                    </div>
                  </div>

                  {/* High-Fidelity Menu Section */}
                  <div className="p-6 space-y-3 bg-[#FAFAFA]/80 backdrop-blur-sm">
                    {user?.role === 'artisan' ? (
                      <>
                        <button 
                          onClick={() => navigateTo('/artisan-dashboard')}
                          className={`w-full flex items-center gap-5 px-6 py-4 text-sm font-bold text-royal bg-white border border-royal/5 rounded-2xl shadow-sm hover:shadow-md hover:border-royal/10 transition-all ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                        >
                          <Package size={18} className="text-royal/20" />
                          <span className="flex-grow">Espace Artisan</span>
                        </button>
                        <button 
                          onClick={() => navigateTo('/profil')}
                          className={`w-full flex items-center gap-5 px-6 py-4 text-sm font-bold text-royal bg-white border border-royal/5 rounded-2xl shadow-sm hover:shadow-md hover:border-royal/10 transition-all ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                        >
                          <Settings size={18} className="text-royal/20" />
                          <span className="flex-grow">Paramètres</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => navigateTo('/profil')}
                          className={`w-full flex items-center gap-5 px-6 py-4 text-sm font-bold text-royal bg-white border border-royal/5 rounded-2xl shadow-sm hover:shadow-md hover:border-royal/10 transition-all ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                        >
                          <Settings size={18} className="text-royal/20" />
                          <span className="flex-grow">{t.auth.profile}</span>
                        </button>
                        <button 
                          onClick={() => navigateTo('/commandes')}
                          className={`w-full flex items-center gap-5 px-6 py-4 text-sm font-bold text-royal bg-white border border-royal/5 rounded-2xl shadow-sm hover:shadow-md hover:border-royal/10 transition-all ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                        >
                          <Package size={18} className="text-royal/20" />
                          <span className="flex-grow">{t.auth.orders}</span>
                        </button>
                      </>
                    )}
                    
                    <div className="h-[1px] bg-royal/5 my-4"></div>
                    
                    <button 
                      onClick={handleLogout}
                      className={`w-full flex items-center gap-5 px-6 py-4 text-sm font-black text-terracotta hover:bg-terracotta/5 rounded-2xl transition-all uppercase tracking-[0.2em] ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                    >
                      <LogOut size={18} />
                      <span className="flex-grow">{t.auth.logout}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <Tooltip text={t.tooltips.wishlist}>
              <Link to="/wishlist" className="p-2.5 text-royal hover:text-terracotta hover:bg-royal/5 rounded-full transition-all relative">
                <Heart size={20} fill={wishlist.length > 0 ? "currentColor" : "none"} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-terracotta text-white text-[9px] font-bold rounded-full flex items-center justify-center">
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
          </div>
        </div>
      </header>

      {isSearchOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <div onClick={() => setIsSearchOpen(false)} className="absolute inset-0 bg-royal/80 backdrop-blur-sm"></div>
          <div className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl p-10 md:p-14 zellige-pattern border border-royal/10 fade-in">
            <button onClick={() => setIsSearchOpen(false)} className="absolute top-6 right-6 text-royal/20 hover:text-terracotta p-2"><X size={24} /></button>
            <form onSubmit={handleSearchSubmit} className="relative mt-8">
              <input autoFocus type="text" placeholder="Ex: Tapis, Tajine..." className={`w-full bg-royal/5 border-b-2 border-royal/10 py-5 ${isRTL ? 'pr-2 pl-14 text-right' : 'pl-2 pr-14'} text-2xl font-serif text-royal outline-none focus:border-terracotta transition-colors`} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <button type="submit" className={`absolute ${isRTL ? 'left-2' : 'right-2'} top-1/2 -translate-y-1/2 text-terracotta`}><ArrowRight size={28} className={isRTL ? 'rotate-180' : ''} /></button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
