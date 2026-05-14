
import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  // Fix: Destructure language from useLanguage as it is not a property of the t (translation) object
  const { language, t } = useLanguage();

  return (
    <div className="min-h-[calc(100vh-80px)] flex">
      {/* Left: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="max-w-md w-full space-y-10">
          <div className="text-center space-y-2">
            <h1 className="text-5xl font-serif text-royal">
              {/* Fix: Replace t.language with language */}
              {isLogin ? (language === 'fr' ? 'Bon retour' : 'Welcome Back') : (language === 'fr' ? 'Créer un compte' : 'Join Us')}
            </h1>
            <p className="text-royal/50 font-medium tracking-wide text-sm uppercase">
              {isLogin 
                ? (language === 'fr' ? 'Entrez vos identifiants pour accéder au Maroc' : 'Enter your details to access Morocco')
                : (language === 'fr' ? 'Commencez votre voyage artisanal dès aujourd\'hui' : 'Start your artisanal journey today')}
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-royal uppercase tracking-widest pl-1">Nom Complet</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-royal/30" size={18} />
                  <input type="text" className="w-full pl-12 pr-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium" placeholder="Ahmed Benali" />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-royal uppercase tracking-widest pl-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-royal/30" size={18} />
                <input type="email" className="w-full pl-12 pr-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium" placeholder="ahmed@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center pr-1">
                <label className="text-[10px] font-black text-royal uppercase tracking-widest pl-1">Mot de passe</label>
                {isLogin && (
                  <button type="button" className="text-[10px] font-bold text-terracotta uppercase tracking-widest">Oublié ?</button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-royal/30" size={18} />
                <input type="password" className="w-full pl-12 pr-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium" placeholder="••••••••" />
              </div>
            </div>

            <button type="submit" className="w-full bg-royal text-white py-5 rounded-full font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:shadow-2xl transition-all hover:scale-[1.02] active:scale-95">
              <span>{isLogin ? (language === 'fr' ? 'Se Connecter' : 'Sign In') : (language === 'fr' ? "S'inscrire" : 'Create Account')}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-royal/5"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest"><span className="bg-white px-4 text-royal/30">Ou continuer avec</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-4 border border-royal/10 rounded-2xl hover:bg-royal/5 transition-colors font-bold text-sm">
               <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
               Google
            </button>
            <button className="flex items-center justify-center gap-3 py-4 border border-royal/10 rounded-2xl hover:bg-royal/5 transition-colors font-bold text-sm">
               <Github size={20} />
               Github
            </button>
          </div>

          <p className="text-center text-sm font-medium text-royal/50">
            {isLogin ? (language === 'fr' ? 'Nouveau ici ?' : 'New here?') : (language === 'fr' ? 'Déjà un compte ?' : 'Already a member?')}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-terracotta font-black uppercase tracking-widest text-[11px] ml-2"
            >
              {isLogin ? (language === 'fr' ? 'Créer un compte' : 'Sign Up') : (language === 'fr' ? 'Se Connecter' : 'Sign In')}
            </button>
          </p>
        </div>
      </div>

      {/* Right: Visual */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden bg-royal">
        <img 
          src="https://images.unsplash.com/photo-1539667468225-bda0c3c21e96?auto=format&fit=crop&q=80&w=1200" 
          alt="Artisan Background"
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-royal via-transparent to-transparent"></div>
        <div className="absolute bottom-12 left-12 max-w-lg space-y-6 text-white">
          <span className="text-saffron font-black uppercase tracking-[0.4em] text-xs">Communauté Beldi</span>
          <h2 className="text-6xl font-serif italic">Découvrez l'âme du savoir-faire <span className="text-saffron">Marocain</span></h2>
          <p className="text-lg text-white/60 font-light leading-relaxed">
            Rejoignez plus de 10,000 passionnés d'artisanat et bénéficiez d'accès exclusifs aux nouvelles collections et aux histoires de nos artisans.
          </p>
        </div>
      </div>
    </div>
  );
};
