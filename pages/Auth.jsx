import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Mail, Lock, User, ArrowRight, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { login } from '../store/authSlice.js';

export const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('client');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '', address: '', rib: '', specialty: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { language, isRTL, t } = useLanguage();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Simulation d'une base de données persistante pour la démo
  useEffect(() => {
    const mockDB = localStorage.getItem('beldi_mock_db');
    if (!mockDB) {
      const initialUsers = [
        { email: 'hajar@zikiss.ma', password: '123', name: 'HAJAR ZIKISS' }
      ];
      localStorage.setItem('beldi_mock_db', JSON.stringify(initialUsers));
    }
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      const mockDB = JSON.parse(localStorage.getItem('beldi_mock_db') || '[]');
      
      if (isLogin) {
        const userFound = mockDB.find(u => u.email.toLowerCase() === formData.email.toLowerCase());
        
        if (!userFound) {
          setError(language === 'ar' ? "هذا الحساب غير موجود" : "Ce compte n'existe pas.");
          setLoading(false);
          return;
        }

        if (userFound.password !== formData.password) {
          setError(t.auth.errorInvalid || "Mot de passe incorrect.");
          setLoading(false);
          return;
        }

          dispatch(login({
          id: userFound.id || Date.now(),
          name: userFound.name,
          email: userFound.email,
          role: userFound.role || 'client',
          avatar: userFound.name[0].toUpperCase()
        }));
      } else {
        if (formData.password.length < 4) {
          setError(language === 'ar' ? "كلمة المرور قصيرة جداً" : "Le mot de passe doit faire au moins 4 caractères.");
          setLoading(false);
          return;
        }

        const userExists = mockDB.some(u => u.email.toLowerCase() === formData.email.toLowerCase());
        if (userExists) {
          setError(language === 'ar' ? "البريد الإلكتروني موجود بالفعل" : "Cet email est déjà utilisé.");
          setLoading(false);
          return;
        }

        const newUser = {
          id: Date.now(),
          email: formData.email,
          password: formData.password,
          name: formData.name.toUpperCase(),
          role: role,
          ...(role === 'artisan' && {
             phone: formData.phone,
             address: formData.address,
             rib: formData.rib,
             specialty: formData.specialty
          })
        };
        
        mockDB.push(newUser);
        localStorage.setItem('beldi_mock_db', JSON.stringify(mockDB));

        dispatch(login({
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          avatar: newUser.name[0]
        }));
      }

      setLoading(false);
      const activeRole = isLogin && userFound ? (userFound.role || 'client') : role;
      if (activeRole === 'artisan') {
        navigate('/artisan-dashboard');
      } else {
        navigate('/');
      }
    }, 1000);
  };

  return (
    <div className={`min-h-[calc(100vh-80px)] flex flex-col lg:flex-row ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
      {/* Côté Formulaire */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white z-10">
        <div className="max-w-md w-full space-y-10">
          <div className={`text-center space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
            <h1 className="text-5xl font-serif text-royal font-bold italic leading-tight">
              {isLogin 
                ? (language === 'fr' ? 'Bon retour' : (language === 'ar' ? 'مرحباً بعودتك' : 'Welcome Back')) 
                : (language === 'fr' ? 'Créer un compte' : (language === 'ar' ? 'إنشاء حساب' : 'Join Us'))}
            </h1>
            <p className="text-royal/40 font-black uppercase tracking-widest text-[10px]">
               {isLogin 
                ? (language === 'fr' ? 'Accédez à votre univers Beldi' : (language === 'ar' ? 'ادخل بياناتك للوصول' : 'Access your Beldi universe'))
                : (language === 'fr' ? 'Définissez vos propres accès' : (language === 'ar' ? 'حدد بيانات الدخول الخاصة بك' : 'Set your own credentials'))}
            </p>
          </div>

          {error && (
            <div className={`p-4 bg-red-50 border-l-4 border-red-500 rounded-r-xl flex items-center gap-3 animate-shake text-red-700 text-sm font-medium ${isRTL ? 'flex-row-reverse text-right border-l-0 border-r-4 rounded-r-none rounded-l-xl' : ''}`}>
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="flex gap-4 p-1 bg-royal/5 rounded-2xl mb-8">
                <button
                  type="button"
                  onClick={() => setRole('client')}
                  className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${role === 'client' ? 'bg-white text-terracotta shadow-md' : 'text-royal/40 hover:text-royal'}`}
                >
                  Client
                </button>
                <button
                  type="button"
                  onClick={() => setRole('artisan')}
                  className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${role === 'artisan' ? 'bg-white text-terracotta shadow-md' : 'text-royal/40 hover:text-royal'}`}
                >
                  Artisan
                </button>
              </div>
            )}

            {!isLogin && (
              <div className="space-y-2">
                <label className={`text-[10px] font-black text-royal uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Nom et prénom</label>
                <div className="relative group">
                  <User className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-royal/30 group-focus-within:text-terracotta transition-colors`} size={18} />
                  <input 
                    name="name" 
                    required={!isLogin} 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    type="text" 
                    className={`w-full ${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner`} 
                    placeholder="Ahmed Benali" 
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <label className={`text-[10px] font-black text-royal uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Email</label>
              <div className="relative group">
                <Mail className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-royal/30 group-focus-within:text-terracotta transition-colors`} size={18} />
                <input 
                  name="email" 
                  required 
                  value={formData.email} 
                  onChange={handleInputChange} 
                  type="email" 
                  className={`w-full ${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner`} 
                  placeholder="votre@email.com" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={`text-[10px] font-black text-royal uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Mot de passe</label>
              <div className="relative group">
                <Lock className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-royal/30 group-focus-within:text-terracotta transition-colors`} size={18} />
                <input 
                  name="password" 
                  required 
                  value={formData.password} 
                  onChange={handleInputChange} 
                  type="password" 
                  className={`w-full ${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner`} 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            {!isLogin && role === 'artisan' && (
              <div className="space-y-6 pt-2 border-t border-royal/10">
                <div className="space-y-2">
                  <label className={`text-[10px] font-black text-royal uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Numéro de téléphone</label>
                  <input name="phone" required value={formData.phone} onChange={handleInputChange} type="tel" className={`w-full px-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner ${isRTL ? 'text-right' : 'text-left'}`} placeholder="+212 600 000 000" />
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-black text-royal uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Adresse Complète de l'Atelier</label>
                  <input name="address" required value={formData.address} onChange={handleInputChange} type="text" className={`w-full px-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner ${isRTL ? 'text-right' : 'text-left'}`} placeholder="Médina, Fès..." />
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-black text-royal uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Spécialité Artisanale</label>
                  <input name="specialty" required value={formData.specialty} onChange={handleInputChange} type="text" className={`w-full px-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner ${isRTL ? 'text-right' : 'text-left'}`} placeholder="Céramique, Tissage..." />
                </div>
                <div className="space-y-2">
                  <label className={`text-[10px] font-black text-royal uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>RIB Bancaire</label>
                  <input name="rib" required value={formData.rib} onChange={handleInputChange} type="text" className={`w-full px-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner ${isRTL ? 'text-right' : 'text-left'}`} placeholder="24 caractères" />
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full bg-royal text-white py-5 rounded-full font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:shadow-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg disabled:opacity-50"
            >
              <span>{loading ? '...' : (isLogin ? t.auth.login : t.auth.signup)}</span>
              {!loading && <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />}
            </button>
          </form>

          {/* Social Connexion - Google Only */}
          <div className="space-y-6 pt-4">
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-royal/5"></div></div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest"><span className="bg-white px-4 text-royal/30">Ou continuer avec</span></div>
            </div>

            <button className="w-full flex items-center justify-center gap-4 py-4 border border-royal/10 rounded-2xl hover:bg-royal/5 transition-all font-black text-sm shadow-sm hover:shadow active:scale-95 group text-royal">
               <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                 <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                 <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                 <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                 <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
               </svg>
               Google
            </button>
          </div>

          <p className="text-center text-sm font-medium text-royal/50">
            {isLogin 
              ? (language === 'fr' ? 'Pas encore de compte ?' : (language === 'ar' ? 'ليس لديك حساب؟' : 'New to Beldi?')) 
              : (language === 'fr' ? 'Déjà membre ?' : (language === 'ar' ? 'لديك حساب بالفعل؟' : 'Already a member?'))}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-terracotta font-black uppercase tracking-widest text-[11px] ml-2 hover:underline decoration-2 underline-offset-4"
            >
              {isLogin 
                ? (language === 'fr' ? 'S\'inscrire' : (language === 'ar' ? 'أنشئ حساباً' : 'Join Now')) 
                : (language === 'fr' ? 'Se Connecter' : (language === 'ar' ? 'سجل دخولك' : 'Sign In'))}
            </button>
          </p>
        </div>
      </div>

      {/* Visuel de droite */}
      <div className="hidden lg:block w-1/2 relative bg-royal overflow-hidden">
        <img 
          src="/images/auth-bg.jpg" 
          alt="Artisan Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-royal via-transparent to-transparent"></div>
        <div className={`absolute bottom-20 ${isRTL ? 'right-20 text-right' : 'left-20 text-left'} max-w-lg space-y-8 text-white`}>
          <div className="space-y-4">
            <span className="text-saffron font-black uppercase tracking-[0.4em] text-xs px-4 py-2 border border-saffron/30 rounded-full inline-block">Communauté Beldi</span>
            <h2 className="text-7xl font-serif italic font-bold leading-tight uppercase tracking-tighter">L'âme du <span className="text-saffron">Maroc</span> à portée de main</h2>
          </div>
          <p className="text-xl text-white/60 font-light leading-relaxed italic">
            "Chaque compte est une porte ouverte sur des millénaires d'histoire, d'art et de passion."
          </p>
        </div>
        
        {/* Motif Zellige discret */}
        <div className="absolute top-0 right-0 w-64 h-64 zellige-pattern opacity-10 rotate-45"></div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.3s ease-in-out; }
      `}</style>
    </div>
  );
};
