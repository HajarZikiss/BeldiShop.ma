
import React from 'react';
// Fix: Use namespace import for react-router-dom to resolve "no exported member" errors in some environments
import * as ReactRouterDOM from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Logo } from '../common/Logo';

const { Link } = ReactRouterDOM as any;

export const Footer: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <footer className="bg-royal-dark text-white pt-24 pb-8 zellige-pattern border-t border-white/5">
      <div className={`max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/10 pb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="space-y-8">
          <Link to="/" className="block">
            <Logo className="h-14" variant="light" />
          </Link>
          <p className="text-white/60 leading-relaxed font-light italic text-sm">
            {t.footer.description}
          </p>
          <div className={`flex space-x-6 ${isRTL ? 'space-x-reverse' : ''}`}>
            <a href="#" className="hover:text-saffron transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-saffron transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-saffron transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-saffron">Menu</h4>
          <ul className="space-y-4 text-white/50 text-sm font-medium">
            <li><Link to="/" className="hover:text-white transition-colors">{t.nav.home}</Link></li>
            <li><Link to="/boutique" className="hover:text-white transition-colors">{t.nav.shop}</Link></li>
            <li><Link to="/journal" className="hover:text-white transition-colors">{t.nav.journal}</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-saffron">Service</h4>
          <ul className="space-y-4 text-white/50 text-sm font-medium">
            <li><Link to="/" className="hover:text-white transition-colors">{t.reassurance.delivery.title}</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Politique de Confidentialité</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-saffron">Contact</h4>
          <ul className="space-6 text-white/50 text-sm font-medium">
            <li className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
              <MapPin size={18} className="text-saffron shrink-0" />
              <span>Médina, Marrakech, Maroc</span>
            </li>
            <li className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
              <Phone size={18} className="text-saffron shrink-0" />
              <span>0735621899</span>
            </li>
            <li className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
              <Mail size={18} className="text-saffron shrink-0" />
              <div className="flex flex-col gap-1">
                <span>info@beldishop.ma</span>
                <span>sales@beldishop.ma</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 flex flex-col md:flex-row items-center justify-between text-white/30 text-[10px] font-black uppercase tracking-[0.2em]">
        <p>{t.footer.rights}</p>
        <div className={`flex space-x-8 mt-6 md:mt-0 items-center ${isRTL ? 'space-x-reverse' : ''}`}>
          <span className="hidden sm:inline">Sécurisé par SSL</span>
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-20 grayscale" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-20 grayscale" />
        </div>
      </div>
    </footer>
  );
};
