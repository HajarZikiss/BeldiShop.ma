
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { Logo } from '../common/Logo.jsx';

export const Footer = () => {
  const { t, isRTL, language } = useLanguage();

  return (
    <footer className="bg-royal-dark text-white pt-24 pb-8 zellige-pattern border-t border-white/5">
      <div className={`max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/10 pb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
        {/* Brand Section */}
        <div className="space-y-8">
          <Link to="/" className="block">
            <Logo className="h-14" variant="light" />
          </Link>
          <p className="text-white/60 leading-relaxed font-light italic text-sm">
            {t.footer.description}
          </p>
          <div className={`flex space-x-6 ${isRTL ? 'space-x-reverse' : ''}`}>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-saffron hover:text-royal transition-all duration-300">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-saffron hover:text-royal transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-saffron hover:text-royal transition-all duration-300">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Menu Section */}
        <div className="space-y-8">
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-saffron">Menu</h4>
          <ul className="space-y-4 text-white/50 text-sm font-medium">
            <li><Link to="/" className="hover:text-white transition-colors">{t.nav.home}</Link></li>
            <li><Link to="/boutique" className="hover:text-white transition-colors">{t.nav.shop}</Link></li>
            <li><Link to="/journal" className="hover:text-white transition-colors">{t.nav.journal}</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
          </ul>
        </div>

        {/* Service Section */}
        <div className="space-y-8">
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-saffron">Service</h4>
          <ul className="space-y-4 text-white/50 text-sm font-medium">
            <li><Link to="/" className="hover:text-white transition-colors">{language === 'ar' ? 'توصيل' : 'Livraison'}</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">{language === 'ar' ? 'سياسة الخصوصية' : 'Confidentialité'}</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="space-y-8">
          <h4 className="text-xs font-black uppercase tracking-[0.3em] text-saffron">Contact</h4>
          <ul className="space-y-6 text-white/50 text-sm font-medium">
            <li className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <MapPin size={18} className="text-saffron shrink-0" />
              <span>Médina, Marrakech, Maroc</span>
            </li>
            <li className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Phone size={18} className="text-saffron shrink-0" />
              <span>0735621899</span>
            </li>
            <li className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Mail size={18} className="text-saffron shrink-0" />
              <div className="flex flex-col gap-1">
                <span>info@beldishop.ma</span>
                <span>sales@beldishop.ma</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-12 flex flex-col md:flex-row items-center justify-between text-white/30 text-[10px] font-black uppercase tracking-[0.2em]">
        <p className="text-center md:text-left">{t.footer.rights}</p>
        
        <div className={`flex items-center gap-8 mt-8 md:mt-0 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span>{language === 'ar' ? 'تشفير SSL آمن' : 'Sécurisé par SSL'}</span>
          </div>
          <div className="flex items-center gap-6 grayscale opacity-20 hover:opacity-100 hover:grayscale-0 transition-all duration-500">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
          </div>
        </div>
      </div>
    </footer>
  );
};
